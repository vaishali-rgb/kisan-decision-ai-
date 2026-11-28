import { NextResponse } from 'next/server';
import { circuitRegistry } from '@/lib/resilience';
import { SARVAM_TTS_VERIFIED_LANGUAGES } from '@/lib/sarvam-service';
import { getLastKnownGoodMandiCache } from '@/lib/mandi-service';

export const dynamic = 'force-dynamic';

export async function GET() {
  const sarvamKey = Boolean(process.env.SARVAM_API_KEY && process.env.SARVAM_API_KEY !== 'PASTE_YOUR_SARVAM_KEY_HERE');
  const openaiKey = Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'PASTE_YOUR_OPENAI_KEY_HERE');
  const groqKey = Boolean(process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'PASTE_YOUR_GROQ_KEY_HERE');
  const geminiKey = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'PASTE_YOUR_GEMINI_KEY_HERE');
  const mandiKey = Boolean(process.env.DATA_GOV_IN_API_KEY && process.env.DATA_GOV_IN_API_KEY !== 'PASTE_YOUR_DATA_GOV_IN_KEY_HERE');
  const imdKey = Boolean(process.env.IMD_API_KEY && process.env.IMD_API_KEY !== 'PASTE_YOUR_IMD_KEY_HERE');

  const circuits = circuitRegistry.getAll();
  const sttBreaker = circuits['sarvam_stt']?.state || 'CLOSED';
  const ttsBreaker = circuits['sarvam_tts']?.state || 'CLOSED';
  const transBreaker = circuits['sarvam_translate']?.state || 'CLOSED';
  const mandiBreaker = circuits['mandi_datagov']?.state || 'CLOSED';
  const weatherBreaker = circuits['weather_openmeteo']?.state || 'CLOSED';

  const lastKnownGoodMandi = getLastKnownGoodMandiCache();

  // Status computation for the 4 frontend indicators
  const voiceInputStatus = !sarvamKey || sttBreaker === 'OPEN'
    ? (openaiKey ? 'fallback' : (groqKey ? 'fallback' : 'manual'))
    : 'available';

  const voiceOutputStatus = !sarvamKey || ttsBreaker === 'OPEN'
    ? 'fallback'
    : 'available';

  const mandiStatus = mandiBreaker === 'OPEN'
    ? (lastKnownGoodMandi ? 'stale' : 'unavailable')
    : 'available';

  const weatherStatus = weatherBreaker === 'OPEN'
    ? (imdKey ? 'fallback' : 'unavailable')
    : 'available';

  return NextResponse.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    indicators: {
      voiceInput: voiceInputStatus,     // 'available' | 'fallback' | 'manual'
      voiceOutput: voiceOutputStatus,   // 'available' | 'fallback' | 'unavailable'
      mandiData: mandiStatus,           // 'available' | 'stale' | 'unavailable'
      weather: weatherStatus,           // 'available' | 'fallback' | 'unavailable'
    },
    services: {
      speechToText: {
        primary: 'Sarvam Saaras v4 (saaras:v4)',
        status: voiceInputStatus,
        circuit: sttBreaker,
        tripReason: circuits['sarvam_stt']?.tripReason || null,
        configuredFallback: openaiKey ? 'OpenAI STT (gpt-transcribe)' : (groqKey ? 'Groq Whisper v3' : 'Manual Text Mode'),
        hasPrimaryCredentials: sarvamKey,
        hasOpenAICredentials: openaiKey,
        manualEntryAllowed: true,
      },
      textToSpeech: {
        primary: 'Sarvam Bulbul v4 Flash (bulbul:v4-flash)',
        status: voiceOutputStatus,
        circuit: ttsBreaker,
        tripReason: circuits['sarvam_tts']?.tripReason || null,
        verifiedLanguagesCount: Object.keys(SARVAM_TTS_VERIFIED_LANGUAGES).length,
        configuredFallback: 'Browser SpeechSynthesis API',
        hasPrimaryCredentials: sarvamKey,
      },
      translation: {
        primary: 'Sarvam Translate v1 (sarvam-translate:v1)',
        status: !sarvamKey || transBreaker === 'OPEN' ? (geminiKey ? 'fallback' : 'pass_through') : 'available',
        circuit: transBreaker,
        tripReason: circuits['sarvam_translate']?.tripReason || null,
        configuredFallback: geminiKey ? 'Gemini 1.5 Pro' : 'Pass-through',
        hasGeminiCredentials: geminiKey,
      },
      mandiPrices: {
        primary: 'data.gov.in AGMARKNET API',
        status: mandiStatus,
        circuit: mandiBreaker,
        tripReason: circuits['mandi_datagov']?.tripReason || null,
        hasPrimaryCredentials: mandiKey,
        cachedRecordsAvailable: Boolean(lastKnownGoodMandi?.records?.length),
        neverFabricate: true,
      },
      weatherIntelligence: {
        primary: 'Open-Meteo Standardized API (Free / No Key Required)',
        status: weatherStatus,
        circuit: weatherBreaker,
        tripReason: circuits['weather_openmeteo']?.tripReason || null,
        configuredFallback: imdKey ? 'IMD API' : 'Temporarily Unavailable (Honest)',
        hasImdCredentials: imdKey,
        neverFabricate: true,
      },
    },
  });
}
