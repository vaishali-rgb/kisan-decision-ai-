export const SARVAM_TTS_VERIFIED_LANGUAGES: Record<string, { name: string; native: string; speaker: string }> = {
  'hi-IN': { name: 'Hindi', native: 'हिन्दी', speaker: 'priya' },
  'gu-IN': { name: 'Gujarati', native: 'ગુજરાતી', speaker: 'priya' },
  'mr-IN': { name: 'Marathi', native: 'मराठी', speaker: 'priya' },
  'bn-IN': { name: 'Bengali', native: 'বাংলা', speaker: 'priya' },
  'pa-IN': { name: 'Punjabi', native: 'ਪੰਜਾਬੀ', speaker: 'priya' },
  'ta-IN': { name: 'Tamil', native: 'தமிழ்', speaker: 'priya' },
  'te-IN': { name: 'Telugu', native: 'తెలుగు', speaker: 'priya' },
  'kn-IN': { name: 'Kannada', native: 'ಕನ್ನಡ', speaker: 'priya' },
  'ml-IN': { name: 'Malayalam', native: 'മലയാളം', speaker: 'priya' },
  'od-IN': { name: 'Odia', native: 'ଓଡ଼ିଆ', speaker: 'priya' },
  'en-IN': { name: 'Indian English', native: 'English', speaker: 'priya' },
};

export const SARVAM_STT_22_LANGUAGES: Record<string, string> = {
  'hi-IN': 'Hindi (हिन्दी)',
  'gu-IN': 'Gujarati (ગુજરાતી)',
  'mr-IN': 'Marathi (मराठी)',
  'bn-IN': 'Bengali (বাংলা)',
  'pa-IN': 'Punjabi (ਪੰਜਾਬੀ)',
  'ta-IN': 'Tamil (தமிழ்)',
  'te-IN': 'Telugu (తెలుగు)',
  'kn-IN': 'Kannada (ಕನ್ನಡ)',
  'ml-IN': 'Malayalam (മലയാളം)',
  'od-IN': 'Odia (ଓଡ଼ିଆ)',
  'as-IN': 'Assamese (অসমীয়া)',
  'ur-IN': 'Urdu (اردو)',
  'sa-IN': 'Sanskrit (संस्कृतम्)',
  'ks-IN': 'Kashmiri (کٲشُر)',
  'ne-IN': 'Nepali (नेपाली)',
  'sd-IN': 'Sindhi (سنڌي)',
  'kok-IN': 'Konkani (कोंकणी)',
  'mni-IN': 'Manipuri (মৈতৈলোন্)',
  'doi-IN': 'Dogri (डोगरी)',
  'brx-IN': 'Bodo (बड़ो)',
  'sat-IN': 'Santali (ᱥᱟᱱᱛᱟᱲᱤ)',
  'mai-IN': 'Maithili (मैथिली)',
  'en-IN': 'English (Indian)',
};

export function normalizeSarvamLanguageCode(code?: string): string {
  if (!code) return 'hi-IN';
  const c = code.toLowerCase().trim();
  if (c.startsWith('gu')) return 'gu-IN';
  if (c.startsWith('hi')) return 'hi-IN';
  if (c.startsWith('en')) return 'en-IN';
  if (c.startsWith('mr')) return 'mr-IN';
  if (c.startsWith('bn')) return 'bn-IN';
  if (c.startsWith('pa')) return 'pa-IN';
  if (c.startsWith('ta')) return 'ta-IN';
  if (c.startsWith('te')) return 'te-IN';
  if (c.startsWith('kn')) return 'kn-IN';
  if (c.startsWith('ml')) return 'ml-IN';
  if (c.startsWith('or') || c.startsWith('od')) return 'od-IN';
  if (c.startsWith('as')) return 'as-IN';
  if (c.startsWith('ur')) return 'ur-IN';
  if (c.startsWith('sa')) return 'sa-IN';
  if (c.startsWith('ne')) return 'ne-IN';
  if (c.startsWith('mai')) return 'mai-IN';
  return c.includes('-') ? c : `${c}-IN`;
}

export function createHttpError(status: number, message: string): Error & { status: number } {
  const err = new Error(message) as Error & { status: number };
  err.status = status;
  return err;
}
