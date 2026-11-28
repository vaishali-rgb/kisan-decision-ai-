import { circuitRegistry, logOperation, waitExponentialBackoff } from './resilience';
import OpenAI, { toFile } from 'openai';
import { normalizeSarvamLanguageCode, createHttpError } from './sarvam-constants';

export async function transcribeWithOpenAI(
  audioBlobOrBuffer: Blob | Buffer,
  languageCode?: string,
  forceMockStatus?: number,
  forceSuccessTranscript?: string
): Promise<{ success: boolean; transcript: string; provider: string; error?: string }> {
  const reqId = `oai-stt-${Date.now()}`;
  const startTime = Date.now();
  const apiKey = process.env.OPENAI_API_KEY?.trim();

  if (forceSuccessTranscript) {
    return { success: true, transcript: forceSuccessTranscript, provider: 'OpenAI (gpt-transcribe fallback)' };
  }

  if (forceMockStatus) {
    return { success: false, transcript: '', provider: 'OpenAI', error: `OpenAI STT error (${forceMockStatus})` };
  }

  if (!apiKey || apiKey === 'PASTE_YOUR_OPENAI_KEY_HERE') {
    return { success: false, transcript: '', provider: 'OpenAI', error: 'OPENAI_API_KEY not configured' };
  }

  let lang = 'hi';
  if (languageCode) {
    const c = languageCode.toLowerCase().trim();
    if (c.startsWith('gu')) lang = 'gu';
    else if (c.startsWith('hi')) lang = 'hi';
    else if (c.startsWith('en')) lang = 'en';
    else lang = c.split('-')[0];
  }

  const model = process.env.OPENAI_STT_MODEL?.trim() || 'gpt-transcribe';

  try {
    const client = new OpenAI({ apiKey, timeout: 8000 });
    let buffer: Buffer;
    if (Buffer.isBuffer(audioBlobOrBuffer)) {
      buffer = audioBlobOrBuffer;
    } else {
      const ab = await (audioBlobOrBuffer as Blob).arrayBuffer();
      buffer = Buffer.from(ab);
    }

    const audioFile = await toFile(buffer, 'audio.webm', { type: 'audio/webm' });

    try {
      const response = await client.audio.transcriptions.create({
        file: audioFile,
        model,
        language: lang,
      });
      return { success: true, transcript: (response.text || '').trim(), provider: `OpenAI (${model} fallback)` };
    } catch (err: any) {
      if (err?.message?.includes('model') || err?.status === 404 || err?.code === 'model_not_found') {
        const fallbackRes = await client.audio.transcriptions.create({
          file: audioFile,
          model: 'whisper-1',
          language: lang,
        });
        return { success: true, transcript: (fallbackRes.text || '').trim(), provider: 'OpenAI (whisper-1 fallback)' };
      }
      throw err;
    }
  } catch (err: any) {
    return { success: false, transcript: '', provider: 'OpenAI', error: err.message };
  }
}

export async function resilientSpeechToText(
  audioBlobOrBuffer: Blob | Buffer,
  languageCode?: string,
  forceMockStatus?: number,
  forceOpenAIStatus?: number,
  forceOpenAISuccessTranscript?: string
): Promise<{
  success: boolean;
  transcript: string;
  provider: string;
  fallback: boolean;
  manualEntryAllowed: boolean;
  switchedFrom?: string;
  switchReason?: string;
  statusCode?: number;
  error?: string;
}> {
  const reqId = `stt-${Date.now()}`;
  const startTime = Date.now();
  const apiKey = process.env.SARVAM_API_KEY?.trim();
  const langCode = normalizeSarvamLanguageCode(languageCode);

  const breaker = circuitRegistry.get('sarvam_stt', { failureThreshold: 3, cooldownMs: 30000 });

  if (!breaker.canExecute()) {
    return executeSttFallback(audioBlobOrBuffer, languageCode, 'Sarvam STT Circuit Breaker OPEN', forceOpenAIStatus, forceOpenAISuccessTranscript);
  }

  if (forceMockStatus || (apiKey && apiKey !== 'PASTE_YOUR_SARVAM_KEY_HERE')) {
    let attempt = 0;
    while (attempt < 2) {
      attempt++;
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);

      try {
        if (forceMockStatus) {
          clearTimeout(timeoutId);
          throw createHttpError(forceMockStatus, 'Simulated test error');
        }

        const formData = new FormData();
        if (Buffer.isBuffer(audioBlobOrBuffer)) {
          formData.append('file', new Blob([new Uint8Array(audioBlobOrBuffer)], { type: 'audio/webm' }), 'speech.webm');
        } else {
          formData.append('file', audioBlobOrBuffer, 'speech.webm');
        }
        formData.append('model', 'saaras:v2');
        formData.append('language_code', langCode);

        const res = await fetch('https://api.sarvam.ai/speech-to-text', {
          method: 'POST',
          headers: { 'api-subscription-key': apiKey || '' },
          body: formData,
          signal: controller.signal,
        });

        clearTimeout(timeoutId);
        if (res.ok) {
          const data = await res.json();
          const transcript = data.transcript?.trim() || '';
          breaker.recordSuccess();
          return { success: true, transcript, provider: 'Sarvam AI (Saaras)', fallback: false, manualEntryAllowed: true };
        } else {
          breaker.recordFailure(res.status);
          if (res.status === 402 || res.status === 403 || res.status === 400) break;
          await waitExponentialBackoff(attempt);
        }
      } catch (err: any) {
        clearTimeout(timeoutId);
        breaker.recordFailure(500, err.message);
      }
    }
  }

  return executeSttFallback(audioBlobOrBuffer, languageCode, 'Sarvam STT Failed', forceOpenAIStatus, forceOpenAISuccessTranscript);
}

async function executeSttFallback(
  audioBlobOrBuffer: Blob | Buffer,
  languageCode?: string,
  reason?: string,
  forceOpenAIStatus?: number,
  forceOpenAISuccessTranscript?: string
) {
  const oaiResult = await transcribeWithOpenAI(audioBlobOrBuffer, languageCode, forceOpenAIStatus, forceOpenAISuccessTranscript);
  if (oaiResult.success && oaiResult.transcript) {
    return {
      success: true,
      transcript: oaiResult.transcript,
      provider: oaiResult.provider,
      fallback: true,
      manualEntryAllowed: true,
      switchedFrom: 'Sarvam AI',
      switchReason: reason,
    };
  }

  return {
    success: false,
    transcript: '',
    provider: 'Manual Text Mode',
    fallback: true,
    manualEntryAllowed: true,
    switchedFrom: 'Sarvam AI & OpenAI',
    switchReason: reason,
    error: 'Voice services unavailable, please type your question',
  };
}
