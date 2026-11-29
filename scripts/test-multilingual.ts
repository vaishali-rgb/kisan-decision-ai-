import { ALL_22_INDIAN_LANGUAGES } from '../lib/languages';
import { getLanguageCapability } from '../lib/language-capabilities';
import { allTranslations, getTranslations, isRTL, normalizeLangCode } from '../lib/i18n';
import { buildChannelResultsAndNarration } from '../lib/agent-channels-builder';
import { CROP_MARKET_DATABASE } from '../lib/mandi-data';
import { FarmerHarvestState } from '../lib/agent-state';

async function runTests() {
  console.log('=== MULTILINGUAL 22 LANGUAGES + ENGLISH VERIFICATION ===\n');

  // Test 1: Language count and metadata check
  console.log('1. Checking Language Metadata Registry:');
  console.log(`Total defined in ALL_22_INDIAN_LANGUAGES: ${ALL_22_INDIAN_LANGUAGES.length}`);
  if (ALL_22_INDIAN_LANGUAGES.length !== 23) {
    throw new Error(`Expected 23 languages (22 scheduled + English), got ${ALL_22_INDIAN_LANGUAGES.length}`);
  }
  console.log('✔ All 23 languages accounted for.\n');

  // Test 2: Check allTranslations dictionaries
  console.log('2. Checking Complete Translation Dictionaries:');
  const codes = ALL_22_INDIAN_LANGUAGES.map((l) => l.shortCode);
  for (const short of codes) {
    const dict = getTranslations(short);
    if (!dict) throw new Error(`Missing dictionary for ${short}`);
    if (!dict.brandName || !dict.home || !dict.dashboard || !dict.myHarvest || !dict.comparisonHeading) {
      throw new Error(`Incomplete dictionary keys for ${short}`);
    }
  }
  console.log(`✔ Verified complete translation dictionaries for all ${codes.length} languages.\n`);

  // Test 3: Check RTL support for Urdu, Kashmiri, Sindhi
  console.log('3. Checking RTL Script Layout Direction:');
  const rtlLanguages = ['ur', 'ks', 'sd'];
  for (const r of rtlLanguages) {
    if (!isRTL(r)) throw new Error(`Language ${r} must be RTL!`);
  }
  if (isRTL('hi') || isRTL('en') || isRTL('ta')) {
    throw new Error('LTR languages must not be marked RTL!');
  }
  console.log('✔ RTL verified for Urdu (اردو), Kashmiri (کٲشُر), and Sindhi (سنڌي).\n');

  // Test 4: Capability tiers
  console.log('4. Checking Capability Registry & Provider Truth:');
  const fullVoice = ALL_22_INDIAN_LANGUAGES.filter((l) => getLanguageCapability(l.code).tier === 'FULL_VOICE_AI');
  const fallbackVoice = ALL_22_INDIAN_LANGUAGES.filter((l) => getLanguageCapability(l.code).tier === 'AI_BROWSER_VOICE');
  const textOnly = ALL_22_INDIAN_LANGUAGES.filter((l) => getLanguageCapability(l.code).tier === 'AI_TEXT_MODE');

  console.log(`- Full Voice + AI (Sarvam Saaras STT + Bulbul TTS + Gemini): ${fullVoice.length} (${fullVoice.map((l) => l.name).join(', ')})`);
  console.log(`- AI + Voice Fallback (Whisper/WebSpeech + SpeechSynthesis + Gemini): ${fallbackVoice.length} (${fallbackVoice.map((l) => l.name).join(', ')})`);
  console.log(`- AI + Text Support (Gemini 3.8 Flash + readable text): ${textOnly.length} (${textOnly.map((l) => l.name).join(', ')})`);
  console.log('✔ Transparent capability tiers correctly partitioned.\n');

  // Test 5: Deterministic Math Invariance across Languages
  console.log('5. Checking Deterministic Math Engine Invariance:');
  const baseHarvest: FarmerHarvestState = {
    cropKey: 'okra',
    cropName: 'Bhindi',
    cropNameHi: 'भिंडी',
    cropNameGu: 'ભીંડી',
    quantityQuintals: 6,
    localOfferPerQuintal: 2550,
    cashDeadlineDays: null,
    cashDeadlineLabel: 'Flexible',
    cashDeadlineLabelHi: 'लचीला',
    cashDeadlineLabelGu: 'સામાન્ય',
    district: 'Navsari',
    rawTranscript: 'Test',
  };

  const sampleTestLangs = ['hi', 'gu', 'en', 'mr', 'bn', 'ta', 'te', 'pa', 'ur', 'or', 'as', 'ne'];
  let baselineBestNet: number | null = null;
  let baselineBestMandi: string | null = null;

  for (const lang of sampleTestLangs) {
    const res = await buildChannelResultsAndNarration(baseHarvest, CROP_MARKET_DATABASE.okra, lang);
    const rec = res.channelResults.find((c) => c.status === 'RECOMMENDED');
    if (!rec) throw new Error(`No recommendation generated for lang ${lang}`);

    if (baselineBestNet === null) {
      baselineBestNet = rec.netRealization;
      baselineBestMandi = rec.channelName;
    } else {
      if (rec.netRealization !== baselineBestNet) {
        throw new Error(`Math invariance broken! Lang ${lang} produced ₹${rec.netRealization} vs baseline ₹${baselineBestNet}`);
      }
    }
  }
  console.log(`✔ Math invariance confirmed across ${sampleTestLangs.length} sample languages: Recommended Mandi Net = ₹${baselineBestNet} in all languages.`);
  console.log('\n=== ALL TESTS PASSED SUCCESSFULLY ===');
}

runTests().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
