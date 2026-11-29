/**
 * Sovereign Language Capability Registry for Kisan Decision AI
 * Tracks granular capabilities across UI, Gemini LLM, Sarvam STT, and TTS
 */

export type STTProviderType = 'sarvam' | 'openai_whisper' | 'browser_webspeech' | 'manual';
export type TTSProviderType = 'sarvam_bulbul' | 'browser_speechsynthesis' | 'readable_text';

export interface LanguageCapability {
  code: string;
  shortCode: string;
  name: string;
  nativeName: string;
  direction: 'ltr' | 'rtl';
  uiTranslation: boolean;
  geminiUnderstanding: boolean;
  geminiExplanation: boolean;
  sttProvider: STTProviderType;
  sttSupported: boolean;
  ttsProvider: TTSProviderType;
  ttsSupported: boolean;
  tier: 'FULL_VOICE_AI' | 'AI_BROWSER_VOICE' | 'AI_TEXT_MODE';
  tierLabel: string;
}

export const LANGUAGE_CAPABILITY_REGISTRY: Record<string, LanguageCapability> = {
  // Core 11 Languages fully verified with Sarvam AI STT & TTS
  'hi-IN': {
    code: 'hi-IN', shortCode: 'hi', name: 'Hindi', nativeName: 'हिन्दी', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'sarvam', sttSupported: true, ttsProvider: 'sarvam_bulbul', ttsSupported: true,
    tier: 'FULL_VOICE_AI', tierLabel: 'Full Voice + AI',
  },
  'gu-IN': {
    code: 'gu-IN', shortCode: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'sarvam', sttSupported: true, ttsProvider: 'sarvam_bulbul', ttsSupported: true,
    tier: 'FULL_VOICE_AI', tierLabel: 'Full Voice + AI',
  },
  'en-IN': {
    code: 'en-IN', shortCode: 'en', name: 'English', nativeName: 'English', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'sarvam', sttSupported: true, ttsProvider: 'sarvam_bulbul', ttsSupported: true,
    tier: 'FULL_VOICE_AI', tierLabel: 'Full Voice + AI',
  },
  'mr-IN': {
    code: 'mr-IN', shortCode: 'mr', name: 'Marathi', nativeName: 'मराठी', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'sarvam', sttSupported: true, ttsProvider: 'sarvam_bulbul', ttsSupported: true,
    tier: 'FULL_VOICE_AI', tierLabel: 'Full Voice + AI',
  },
  'bn-IN': {
    code: 'bn-IN', shortCode: 'bn', name: 'Bengali', nativeName: 'বাংলা', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'sarvam', sttSupported: true, ttsProvider: 'sarvam_bulbul', ttsSupported: true,
    tier: 'FULL_VOICE_AI', tierLabel: 'Full Voice + AI',
  },
  'pa-IN': {
    code: 'pa-IN', shortCode: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'sarvam', sttSupported: true, ttsProvider: 'sarvam_bulbul', ttsSupported: true,
    tier: 'FULL_VOICE_AI', tierLabel: 'Full Voice + AI',
  },
  'ta-IN': {
    code: 'ta-IN', shortCode: 'ta', name: 'Tamil', nativeName: 'தமிழ்', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'sarvam', sttSupported: true, ttsProvider: 'sarvam_bulbul', ttsSupported: true,
    tier: 'FULL_VOICE_AI', tierLabel: 'Full Voice + AI',
  },
  'te-IN': {
    code: 'te-IN', shortCode: 'te', name: 'Telugu', nativeName: 'తెలుగు', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'sarvam', sttSupported: true, ttsProvider: 'sarvam_bulbul', ttsSupported: true,
    tier: 'FULL_VOICE_AI', tierLabel: 'Full Voice + AI',
  },
  'kn-IN': {
    code: 'kn-IN', shortCode: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'sarvam', sttSupported: true, ttsProvider: 'sarvam_bulbul', ttsSupported: true,
    tier: 'FULL_VOICE_AI', tierLabel: 'Full Voice + AI',
  },
  'ml-IN': {
    code: 'ml-IN', shortCode: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'sarvam', sttSupported: true, ttsProvider: 'sarvam_bulbul', ttsSupported: true,
    tier: 'FULL_VOICE_AI', tierLabel: 'Full Voice + AI',
  },
  'or-IN': {
    code: 'or-IN', shortCode: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'sarvam', sttSupported: true, ttsProvider: 'sarvam_bulbul', ttsSupported: true,
    tier: 'FULL_VOICE_AI', tierLabel: 'Full Voice + AI',
  },

  // 12 Additional Scheduled Languages with Gemini AI + Fallback Providers
  'ur-IN': {
    code: 'ur-IN', shortCode: 'ur', name: 'Urdu', nativeName: 'اردو', direction: 'rtl',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'openai_whisper', sttSupported: true, ttsProvider: 'browser_speechsynthesis', ttsSupported: true,
    tier: 'AI_BROWSER_VOICE', tierLabel: 'AI + Voice Fallback',
  },
  'ne-IN': {
    code: 'ne-IN', shortCode: 'ne', name: 'Nepali', nativeName: 'नेपाली', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'openai_whisper', sttSupported: true, ttsProvider: 'browser_speechsynthesis', ttsSupported: true,
    tier: 'AI_BROWSER_VOICE', tierLabel: 'AI + Voice Fallback',
  },
  'as-IN': {
    code: 'as-IN', shortCode: 'as', name: 'Assamese', nativeName: 'অসমীয়া', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'openai_whisper', sttSupported: true, ttsProvider: 'browser_speechsynthesis', ttsSupported: true,
    tier: 'AI_BROWSER_VOICE', tierLabel: 'AI + Voice Fallback',
  },
  'sd-IN': {
    code: 'sd-IN', shortCode: 'sd', name: 'Sindhi', nativeName: 'سنڌي', direction: 'rtl',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'openai_whisper', sttSupported: true, ttsProvider: 'browser_speechsynthesis', ttsSupported: true,
    tier: 'AI_BROWSER_VOICE', tierLabel: 'AI + Voice Fallback',
  },
  'kok-IN': {
    code: 'kok-IN', shortCode: 'kok', name: 'Konkani', nativeName: 'कोंकणी', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'browser_webspeech', sttSupported: true, ttsProvider: 'browser_speechsynthesis', ttsSupported: true,
    tier: 'AI_BROWSER_VOICE', tierLabel: 'AI + Voice Fallback',
  },
  'mai-IN': {
    code: 'mai-IN', shortCode: 'mai', name: 'Maithili', nativeName: 'मैथिली', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'openai_whisper', sttSupported: true, ttsProvider: 'browser_speechsynthesis', ttsSupported: true,
    tier: 'AI_BROWSER_VOICE', tierLabel: 'AI + Voice Fallback',
  },
  'doi-IN': {
    code: 'doi-IN', shortCode: 'doi', name: 'Dogri', nativeName: 'डोगरी', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'browser_webspeech', sttSupported: true, ttsProvider: 'browser_speechsynthesis', ttsSupported: true,
    tier: 'AI_BROWSER_VOICE', tierLabel: 'AI + Voice Fallback',
  },
  'ks-IN': {
    code: 'ks-IN', shortCode: 'ks', name: 'Kashmiri', nativeName: 'کٲشُر', direction: 'rtl',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'openai_whisper', sttSupported: true, ttsProvider: 'browser_speechsynthesis', ttsSupported: true,
    tier: 'AI_BROWSER_VOICE', tierLabel: 'AI + Voice Fallback',
  },
  'sa-IN': {
    code: 'sa-IN', shortCode: 'sa', name: 'Sanskrit', nativeName: 'संस्कृतम्', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'openai_whisper', sttSupported: true, ttsProvider: 'browser_speechsynthesis', ttsSupported: true,
    tier: 'AI_BROWSER_VOICE', tierLabel: 'AI + Voice Fallback',
  },
  'brx-IN': {
    code: 'brx-IN', shortCode: 'brx', name: 'Bodo', nativeName: 'बड़ो', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'browser_webspeech', sttSupported: true, ttsProvider: 'browser_speechsynthesis', ttsSupported: true,
    tier: 'AI_BROWSER_VOICE', tierLabel: 'AI + Voice Fallback',
  },
  'mni-IN': {
    code: 'mni-IN', shortCode: 'mni', name: 'Manipuri', nativeName: 'মৈতৈલોન્', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'manual', sttSupported: false, ttsProvider: 'readable_text', ttsSupported: false,
    tier: 'AI_TEXT_MODE', tierLabel: 'AI + Text Support',
  },
  'sat-IN': {
    code: 'sat-IN', shortCode: 'sat', name: 'Santali', nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ', direction: 'ltr',
    uiTranslation: true, geminiUnderstanding: true, geminiExplanation: true,
    sttProvider: 'manual', sttSupported: false, ttsProvider: 'readable_text', ttsSupported: false,
    tier: 'AI_TEXT_MODE', tierLabel: 'AI + Text Support',
  },
};

export function getLanguageCapability(codeOrShort: string): LanguageCapability {
  const norm = codeOrShort.toLowerCase().trim();
  const found = Object.values(LANGUAGE_CAPABILITY_REGISTRY).find(
    (cap) => cap.code.toLowerCase() === norm || cap.shortCode.toLowerCase() === norm
  );
  return found || LANGUAGE_CAPABILITY_REGISTRY['hi-IN'];
}
