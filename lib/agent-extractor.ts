import { extractFarmerIntentOffline } from '@/lib/agent-brain';
import { CROP_MARKET_DATABASE, createDynamicCropProfile, identifyCropFromTranscript } from '@/lib/mandi-data';
import { FarmerHarvestState } from '@/lib/agent-state';

export async function extractAndSynthesizeFarmerState(
  transcript: string,
  previousState: any
): Promise<{ extraction: any; cropProfile: any; farmerState: FarmerHarvestState }> {
  // 1. Natural Language Extraction (offline first, with Groq optional upgrade)
  let extraction = extractFarmerIntentOffline(transcript, previousState);

  if (process.env.GROQ_API_KEY && transcript.trim().length > 3) {
    try {
      const Groq = (await import('groq-sdk')).default;
      const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
      const completion = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content: `You are an Indian agricultural voice assistant extracting structured harvest parameters from Hindi, Gujarati, English, or mixed farmer speech.
Output valid JSON only with keys:
- cropName: name of the crop in English, Hindi, or Gujarati (e.g. "banana", "okra", "wheat", "strawberry", "tomato", "onion", "potato", etc.) or null
- cropKey: normalized lowercase single-word key (e.g. "banana", "okra", "wheat", "strawberry") or null
- quantityQuintals: number or null
- localOfferPerQuintal: number or null
- cashDeadlineDays: number (0 for today, 1 for tomorrow, 2 for 2 days, etc.) or null`,
          },
          { role: 'user', content: transcript },
        ],
        temperature: 0.1,
      });

      const groqParsed = JSON.parse(completion.choices[0]?.message?.content || '{}');
      const detectedName = groqParsed.cropName || groqParsed.cropKey;
      if (detectedName) {
        const directMatch = identifyCropFromTranscript(detectedName) || CROP_MARKET_DATABASE[detectedName.toLowerCase()];
        if (directMatch) {
          extraction.detectedCropKey = directMatch.cropKey;
          extraction.detectedCropName = directMatch.nameEn;
          extraction.detectedCropNameHi = directMatch.nameHi;
        } else {
          const dynamic = createDynamicCropProfile(detectedName, groqParsed.localOfferPerQuintal);
          extraction.detectedCropKey = dynamic.cropKey;
          extraction.detectedCropName = dynamic.nameEn;
          extraction.detectedCropNameHi = dynamic.nameHi;
        }
      }
      if (typeof groqParsed.quantityQuintals === 'number') {
        extraction.quantityQuintals = groqParsed.quantityQuintals;
      }
      if (typeof groqParsed.localOfferPerQuintal === 'number') {
        extraction.localOfferPerQuintal = groqParsed.localOfferPerQuintal;
      }
      if (typeof groqParsed.cashDeadlineDays === 'number') {
        extraction.cashDeadlineDays = groqParsed.cashDeadlineDays;
      }
    } catch (groqErr) {
      console.warn('Groq API call skipped, using local offline NLU engine:', groqErr);
    }
  }

  // 2. Synthesize Active State
  let cropProfile = null;
  if (extraction.detectedCropKey) {
    cropProfile = CROP_MARKET_DATABASE[extraction.detectedCropKey] || createDynamicCropProfile(extraction.detectedCropName || extraction.detectedCropKey);
  } else if (previousState?.cropKey) {
    cropProfile = CROP_MARKET_DATABASE[previousState.cropKey] || createDynamicCropProfile(previousState.cropName || previousState.cropKey);
  } else {
    cropProfile = CROP_MARKET_DATABASE.okra;
  }

  const quantity = extraction.quantityQuintals ?? previousState?.quantityQuintals ?? (cropProfile.cropKey === 'okra' ? 6 : 10);
  const localOffer =
    extraction.localOfferPerQuintal ??
    previousState?.localOfferPerQuintal ??
    cropProfile.typicalLocalTraderOffer;
  const cashDeadlineDays =
    extraction.cashDeadlineDays !== undefined
      ? extraction.cashDeadlineDays
      : previousState?.cashDeadlineDays !== undefined
      ? previousState.cashDeadlineDays
      : null;

  const cashDeadlineLabel =
    cashDeadlineDays === null || cashDeadlineDays === undefined
      ? 'Flexible (No Urgency)'
      : cashDeadlineDays === 0
      ? 'Today (Immediate Cash)'
      : cashDeadlineDays === 1
      ? 'Tomorrow (T+1)'
      : `${cashDeadlineDays} Days`;

  const cashDeadlineLabelHi =
    cashDeadlineDays === null || cashDeadlineDays === undefined
      ? 'कोई जल्दी नहीं (लचीला)'
      : cashDeadlineDays === 0
      ? 'आज ही (अति आवश्यक)'
      : cashDeadlineDays === 1
      ? 'कल तक (T+1)'
      : `${cashDeadlineDays} दिन में चलेगा`;

  const cashDeadlineLabelGu =
    cashDeadlineDays === null || cashDeadlineDays === undefined
      ? 'કોઈ ઉતાવળ નથી (સામાન્ય)'
      : cashDeadlineDays === 0
      ? 'આજે જ (તાત્કાલિક જરૂર)'
      : cashDeadlineDays === 1
      ? 'આવતીકાલે (T+1)'
      : `${cashDeadlineDays} દિવસમાં ચાલશે`;

  const farmerState: FarmerHarvestState = {
    cropKey: cropProfile.cropKey,
    cropName: cropProfile.nameEn,
    cropNameHi: cropProfile.nameHi,
    cropNameGu: cropProfile.nameGu || cropProfile.nameEn,
    quantityQuintals: quantity,
    localOfferPerQuintal: localOffer,
    cashDeadlineDays: cashDeadlineDays,
    cashDeadlineLabel,
    cashDeadlineLabelHi,
    cashDeadlineLabelGu,
    district: 'Navsari / Surat Corridor',
    rawTranscript: transcript,
  };

  return { extraction, cropProfile, farmerState };
}
