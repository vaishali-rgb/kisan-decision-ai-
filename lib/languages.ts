export interface LanguageMeta {
  code: string;         // e.g. 'mr-IN', 'ta-IN'
  shortCode: string;    // e.g. 'mr', 'ta'
  name: string;         // e.g. 'Marathi'
  nativeName: string;   // e.g. 'मराठी'
  greeting: string;     // Short native greeting
  region: 'West' | 'North' | 'South' | 'East' | 'North-East' | 'Pan-India';
  scheduleStatus: '8th Schedule' | 'Associate';
}

export const ALL_22_INDIAN_LANGUAGES: LanguageMeta[] = [
  // Core Showcase
  { code: 'hi-IN', shortCode: 'hi', name: 'Hindi', nativeName: 'हिन्दी', greeting: 'नमस्ते', region: 'North', scheduleStatus: '8th Schedule' },
  { code: 'gu-IN', shortCode: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', greeting: 'નમસ્તે', region: 'West', scheduleStatus: '8th Schedule' },
  { code: 'en-IN', shortCode: 'en', name: 'English (India)', nativeName: 'English', greeting: 'Hello', region: 'Pan-India', scheduleStatus: 'Associate' },

  // Western India
  { code: 'mr-IN', shortCode: 'mr', name: 'Marathi', nativeName: 'मराठी', greeting: 'नमस्कार', region: 'West', scheduleStatus: '8th Schedule' },
  { code: 'kok-IN', shortCode: 'kok', name: 'Konkani', nativeName: 'कोंकणी', greeting: 'नमस्कार', region: 'West', scheduleStatus: '8th Schedule' },
  { code: 'sd-IN', shortCode: 'sd', name: 'Sindhi', nativeName: 'سنڌي / सिन्धी', greeting: 'سلام', region: 'West', scheduleStatus: '8th Schedule' },

  // Northern India
  { code: 'pa-IN', shortCode: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', greeting: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ', region: 'North', scheduleStatus: '8th Schedule' },
  { code: 'ur-IN', shortCode: 'ur', name: 'Urdu', nativeName: 'اردو', greeting: 'آداب', region: 'North', scheduleStatus: '8th Schedule' },
  { code: 'ks-IN', shortCode: 'ks', name: 'Kashmiri', nativeName: 'كٲشُر / कॉशुर', greeting: 'سلام', region: 'North', scheduleStatus: '8th Schedule' },
  { code: 'doi-IN', shortCode: 'doi', name: 'Dogri', nativeName: 'डोगरी', greeting: 'नमस्ते', region: 'North', scheduleStatus: '8th Schedule' },
  { code: 'ne-IN', shortCode: 'ne', name: 'Nepali', nativeName: 'नेपाली', greeting: 'नमस्ते', region: 'North', scheduleStatus: '8th Schedule' },
  { code: 'sa-IN', shortCode: 'sa', name: 'Sanskrit', nativeName: 'संस्कृतम्', greeting: 'नमो नमः', region: 'North', scheduleStatus: '8th Schedule' },

  // Southern India
  { code: 'ta-IN', shortCode: 'ta', name: 'Tamil', nativeName: 'தமிழ்', greeting: 'வணக்கம்', region: 'South', scheduleStatus: '8th Schedule' },
  { code: 'te-IN', shortCode: 'te', name: 'Telugu', nativeName: 'తెలుగు', greeting: 'నమస్కారం', region: 'South', scheduleStatus: '8th Schedule' },
  { code: 'kn-IN', shortCode: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', greeting: 'ನಮಸ್ಕಾರ', region: 'South', scheduleStatus: '8th Schedule' },
  { code: 'ml-IN', shortCode: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', greeting: 'നമസ്കാരം', region: 'South', scheduleStatus: '8th Schedule' },

  // Eastern India
  { code: 'bn-IN', shortCode: 'bn', name: 'Bengali', nativeName: 'বাংলা', greeting: 'নমস্কার', region: 'East', scheduleStatus: '8th Schedule' },
  { code: 'or-IN', shortCode: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', greeting: 'ନମସ୍କାର', region: 'East', scheduleStatus: '8th Schedule' },
  { code: 'mai-IN', shortCode: 'mai', name: 'Maithili', nativeName: 'मैथिली', greeting: 'प्रणाम', region: 'East', scheduleStatus: '8th Schedule' },
  { code: 'sat-IN', shortCode: 'sat', name: 'Santali', nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ', greeting: 'ᱡᱚᱦᱟᱨ', region: 'East', scheduleStatus: '8th Schedule' },

  // North-Eastern India
  { code: 'as-IN', shortCode: 'as', name: 'Assamese', nativeName: 'অসমীয়া', greeting: 'নমস্কাৰ', region: 'North-East', scheduleStatus: '8th Schedule' },
  { code: 'mni-IN', shortCode: 'mni', name: 'Manipuri', nativeName: 'মৈতৈলোন্', greeting: 'খুরুমজরি', region: 'North-East', scheduleStatus: '8th Schedule' },
  { code: 'brx-IN', shortCode: 'brx', name: 'Bodo', nativeName: 'बड़ो', greeting: 'खुलुमबाय', region: 'North-East', scheduleStatus: '8th Schedule' },
];

export function getLanguageByCode(code: string): LanguageMeta {
  return (
    ALL_22_INDIAN_LANGUAGES.find(
      (l) => l.code.toLowerCase() === code.toLowerCase() || l.shortCode.toLowerCase() === code.toLowerCase()
    ) || ALL_22_INDIAN_LANGUAGES[0]
  );
}
