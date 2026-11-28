/**
 * Production-Grade Resilient Sarvam AI & Fallback Services
 * Unified interface for STT, TTS, and Translation
 */

import { circuitRegistry, logOperation, waitExponentialBackoff } from './resilience';
import { normalizeSarvamLanguageCode, createHttpError } from './sarvam-constants';

export * from './sarvam-constants';
export * from './sarvam-stt';
export * from './sarvam-tts';

export async function resilientTranslate(
  text: string,
  sourceLang: string = 'en-IN',
  targetLang: string = 'hi-IN',
  forceMockStatus?: number
): Promise<{
  success: boolean;
  translatedText: string;
  sourceLang: string;
  targetLang: string;
  provider: string;
  fallback: boolean;
  statusCode?: number;
  error?: string;
}> {
  const reqId = `trans-${Date.now()}`;
  const startTime = Date.now();
  const apiKey = process.env.SARVAM_API_KEY?.trim();

  const srcCode = normalizeSarvamLanguageCode(sourceLang);
  const tgtCode = normalizeSarvamLanguageCode(targetLang);

  if (srcCode === tgtCode || !text.trim()) {
    return {
      success: true,
      translatedText: text,
      sourceLang: srcCode,
      targetLang: tgtCode,
      provider: 'Identity (Source = Target)',
      fallback: false,
    };
  }

  const breaker = circuitRegistry.get('sarvam_translate', { failureThreshold: 3, cooldownMs: 30000 });

  if (!breaker.canExecute()) {
    return {
      success: true,
      translatedText: text,
      sourceLang: srcCode,
      targetLang: tgtCode,
      provider: 'Original Text Fallback (Circuit Open)',
      fallback: true,
      error: 'Sarvam translation temporarily recovering.',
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

        const res = await fetch('https://api.sarvam.ai/translate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'api-subscription-key': apiKey || '',
          },
          body: JSON.stringify({
            input: text,
            source_language_code: srcCode,
            target_language_code: tgtCode,
            speaker_gender: 'Female',
            mode: 'formal',
            model: 'mayura:v1',
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);
        if (res.ok) {
          const data = await res.json();
          const translated = data.translated_text?.trim();
          if (translated) {
            breaker.recordSuccess();
            return {
              success: true,
              translatedText: translated,
              sourceLang: srcCode,
              targetLang: tgtCode,
              provider: 'Sarvam AI (mayura:v1)',
              fallback: false,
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
    success: true,
    translatedText: text,
    sourceLang: srcCode,
    targetLang: tgtCode,
    provider: 'Original Text Fallback',
    fallback: true,
    error: 'Sarvam translate service unavailable.',
  };
}
