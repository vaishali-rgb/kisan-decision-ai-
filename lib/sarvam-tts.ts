import { circuitRegistry, logOperation, waitExponentialBackoff, requestDeduplicator } from './resilience';
import {
  SARVAM_TTS_VERIFIED_LANGUAGES,
  normalizeSarvamLanguageCode,
  createHttpError,
} from './sarvam-constants';

export async function resilientTextToSpeech(
  text: string,
  languageCode: string = 'hi-IN',
  speaker?: string,
  forceMockStatus?: number
): Promise<{
  success: boolean;
  audioBase64?: string;
  provider: string;
  isSupported: boolean;
  fallback: boolean;
  statusCode?: number;
  error?: string;
  writtenTextFallback: string;
}> {
  const reqId = `tts-${Date.now()}`;
  const startTime = Date.now();
  const apiKey = process.env.SARVAM_API_KEY?.trim();
  const normalizedLang = normalizeSarvamLanguageCode(languageCode);

  const langConfig = SARVAM_TTS_VERIFIED_LANGUAGES[normalizedLang];
  if (!langConfig) {
    return {
      success: false,
      isSupported: false,
      fallback: true,
      provider: 'Browser SpeechSynthesis / Written Text',
      error: `Language '${normalizedLang}' is unsupported.`,
      writtenTextFallback: text,
    };
  }

  const breaker = circuitRegistry.get('sarvam_tts', { failureThreshold: 3, cooldownMs: 30000 });
  if (!breaker.canExecute()) {
    return {
      success: false,
      isSupported: true,
      fallback: true,
      provider: 'Browser SpeechSynthesis (Circuit Fallback)',
      error: 'Sarvam TTS service is currently recovering.',
      writtenTextFallback: text,
    };
  }

  const isEn = normalizedLang.startsWith('en');
  const isGu = normalizedLang.startsWith('gu');

  const cleanText = text
    .replace(/[#*_`~\[\]\(\)\{\}]/g, '')
    .replace(/₹\s*([\d,]+)/g, isEn ? '$1 rupees ' : isGu ? '$1 રૂપિયા ' : '$1 रुपये ')
    .replace(/qtl|quintal/gi, isEn ? ' quintals ' : isGu ? ' ક્વિન્ટલ ' : ' क्विंटल ')
    .replace(/APMC/gi, isEn ? ' APMC ' : isGu ? ' એપીએમસી ' : ' एपीएमसी ')
    .replace(/\s+/g, ' ')
    .trim();

  const dedupKey = `tts-${normalizedLang}-${cleanText.slice(0, 80)}`;
  const cachedAudio = requestDeduplicator.get<string>(dedupKey);
  if (cachedAudio) {
    return {
      success: true,
      audioBase64: cachedAudio,
      provider: 'Sarvam AI (bulbul:v3, Dedup Cache)',
      isSupported: true,
      fallback: false,
      writtenTextFallback: text,
    };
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

        const res = await fetch('https://api.sarvam.ai/text-to-speech', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'api-subscription-key': apiKey || '',
          },
          body: JSON.stringify({
            inputs: [cleanText],
            target_language_code: normalizedLang,
            speaker: speaker || langConfig.speaker,
            pitch: 0,
            pace: 1.0,
            loudness: 1.5,
            speech_sample_rate: 8000,
            enable_preprocessing: true,
            model: 'bulbul:v3',
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);
        if (res.ok) {
          const data = await res.json();
          const audio = data.audios?.[0];
          if (audio) {
            breaker.recordSuccess();
            requestDeduplicator.set(dedupKey, audio);
            return {
              success: true,
              audioBase64: audio,
              provider: 'Sarvam AI (bulbul:v3)',
              isSupported: true,
              fallback: false,
              writtenTextFallback: text,
            };
          }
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

  return {
    success: false,
    isSupported: true,
    fallback: true,
    provider: 'Browser SpeechSynthesis (Fallback)',
    error: 'Sarvam TTS unavailable. Using browser speech synthesis.',
    writtenTextFallback: text,
  };
}
