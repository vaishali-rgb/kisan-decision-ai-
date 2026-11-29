import { extractHarvestParameters } from '@/lib/llm-service';
import { CROP_MARKET_DATABASE, createDynamicCropProfile, identifyCropFromTranscript } from '@/lib/mandi-data';
import { FarmerHarvestState } from '@/lib/agent-state';
import { resolveCityAndState } from '@/lib/all-india-cities';

export async function extractAndSynthesizeFarmerState(
  transcript: string,
  previousState: any,
  cityOverride?: string
): Promise<{ extraction: any; cropProfile: any; farmerState: FarmerHarvestState }> {
  // 1. Natural Language Extraction using Gemini 3.8 Flash -> OpenAI -> Offline fallback
  const extraction = await extractHarvestParameters(transcript, previousState);

  // 2. Resolve Crop Profile
  const detectedName = extraction.detectedCropName || extraction.detectedCropKey;
  let cropProfile = null;

  if (extraction.detectedCropKey && CROP_MARKET_DATABASE[extraction.detectedCropKey]) {
    cropProfile = CROP_MARKET_DATABASE[extraction.detectedCropKey];
  } else if (detectedName) {
    const directMatch = identifyCropFromTranscript(detectedName) || CROP_MARKET_DATABASE[detectedName.toLowerCase()];
    cropProfile = directMatch || createDynamicCropProfile(detectedName, extraction.localOfferPerQuintal);
  } else if (previousState?.cropKey && CROP_MARKET_DATABASE[previousState.cropKey]) {
    cropProfile = CROP_MARKET_DATABASE[previousState.cropKey];
  } else {
    cropProfile = CROP_MARKET_DATABASE.okra;
  }

  const isDifferentCrop = Boolean(previousState?.cropKey && cropProfile.cropKey !== previousState.cropKey);
  const quantity = extraction.quantityQuintals ?? (isDifferentCrop ? (cropProfile.cropKey === 'okra' ? 6 : 10) : previousState?.quantityQuintals) ?? 10;
  const localOffer =
    extraction.localOfferPerQuintal ??
    (isDifferentCrop ? null : previousState?.localOfferPerQuintal) ??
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

  const rawLoc = extraction.farmerLocation || cityOverride || previousState?.district || 'Navsari';
  const resolvedLoc = resolveCityAndState(rawLoc);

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
    district: resolvedLoc.city,
    state: resolvedLoc.state,
    rawTranscript: transcript,
  };

  return { extraction, cropProfile, farmerState };
}
