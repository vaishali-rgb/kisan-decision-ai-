/**
 * Unified LLM Orchestrator for Kisan Decision AI
 * 
 * Strict Fallback Hierarchy:
 * 1. Google Gemini 3.8 Flash (Primary)
 * 2. OpenAI gpt-4o-mini (Secondary Fallback)
 * 3. Deterministic Offline NLU & Templates (Zero-Latency Local Fallback)
 */

import { extractWithGemini, explainWithGemini, isGeminiConfigured, ExplanationContext } from './gemini-service';
import { extractFarmerIntentOffline, generateVoiceNarration, generateVoiceNarrationEn, generateVoiceNarrationGu } from './agent-brain';
import { getTranslations, normalizeLangCode } from './i18n';
import OpenAI from 'openai';

export interface ExtractionOutput {
  detectedCropKey?: string;
  detectedCropName?: string;
  detectedCropNameHi?: string;
  detectedCropNameGu?: string;
  quantityQuintals?: number;
  localOfferPerQuintal?: number;
  cashDeadlineDays?: number | null;
  farmerLocation?: string;
  marketPreference?: string;
  missingParameters: ('crop' | 'quantity' | 'local_offer' | 'cash_deadline')[];
  suggestedVoicePromptHi: string;
  suggestedVoicePromptEn: string;
  provider: 'gemini-3.8-flash' | 'openai' | 'deterministic-offline';
}

function getOpenAIClient(): OpenAI | null {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) return null;
  return new OpenAI({ apiKey });
}

/**
 * 1. Extract harvest parameters with 3-tier fallback
 */
export async function extractHarvestParameters(
  transcript: string,
  previousState?: any
): Promise<ExtractionOutput> {
  // Offline baseline
  const offline = extractFarmerIntentOffline(transcript, previousState);
  let provider: 'gemini-3.8-flash' | 'openai' | 'deterministic-offline' = 'deterministic-offline';

  // Tier 1: Google Gemini 3.8 Flash
  if (isGeminiConfigured() && transcript.trim().length > 3) {
    try {
      const geminiResult = await extractWithGemini(transcript, previousState);
      if (geminiResult && (geminiResult.cropKey || geminiResult.cropName || geminiResult.quantityQuintals)) {
        return {
          ...offline,
          detectedCropKey: geminiResult.cropKey || offline.detectedCropKey,
          detectedCropName: geminiResult.cropName || offline.detectedCropName,
          quantityQuintals: geminiResult.quantityQuintals ?? offline.quantityQuintals,
          localOfferPerQuintal: geminiResult.localOfferPerQuintal ?? offline.localOfferPerQuintal,
          cashDeadlineDays: geminiResult.cashDeadlineDays ?? offline.cashDeadlineDays,
          farmerLocation: geminiResult.farmerLocation || offline.farmerLocation,
          marketPreference: geminiResult.marketPreference,
          provider: 'gemini-3.8-flash',
        };
      }
    } catch (geminiErr) {
      console.warn('Gemini extraction failed, falling back to OpenAI:', geminiErr);
    }
  }

  // Tier 2: OpenAI Fallback
  const openai = getOpenAIClient();
  if (openai && transcript.trim().length > 3) {
    try {
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content: `Extract agricultural parameters from Hindi/Gujarati/English farmer text. Return JSON with:
cropName, cropKey, quantityQuintals, localOfferPerQuintal, cashDeadlineDays, farmerLocation, marketPreference.`,
          },
          { role: 'user', content: transcript },
        ],
        temperature: 0.1,
      });

      const parsed = JSON.parse(completion.choices[0]?.message?.content || '{}');
      if (parsed.cropKey || parsed.cropName || parsed.quantityQuintals) {
        return {
          ...offline,
          detectedCropKey: parsed.cropKey || offline.detectedCropKey,
          detectedCropName: parsed.cropName || offline.detectedCropName,
          quantityQuintals: parsed.quantityQuintals ?? offline.quantityQuintals,
          localOfferPerQuintal: parsed.localOfferPerQuintal ?? offline.localOfferPerQuintal,
          cashDeadlineDays: parsed.cashDeadlineDays ?? offline.cashDeadlineDays,
          farmerLocation: parsed.farmerLocation || offline.farmerLocation,
          marketPreference: parsed.marketPreference,
          provider: 'openai',
        };
      }
    } catch (openaiErr: any) {
      console.warn('OpenAI fallback skipped, using deterministic offline NLU:', openaiErr.message || openaiErr);
    }
  }

  // Tier 3: Deterministic Offline Parser
  return {
    ...offline,
    provider: 'deterministic-offline',
  };
}

/**
 * 2. Generate farmer explanation with 3-tier fallback
 */
export async function generateFarmerExplanation(
  context: ExplanationContext
): Promise<{ narration: string; provider: 'gemini-3.8-flash' | 'openai' | 'deterministic-template' }> {
  // Tier 1: Google Gemini 3.8 Flash
  if (isGeminiConfigured()) {
    try {
      const geminiExplanation = await explainWithGemini(context);
      if (geminiExplanation && geminiExplanation.length > 15) {
        return { narration: geminiExplanation, provider: 'gemini-3.8-flash' };
      }
    } catch (geminiErr) {
      console.warn('Gemini explanation failed, falling back to OpenAI:', geminiErr);
    }
  }

  // Tier 2: OpenAI Fallback
  const openai = getOpenAIClient();
  const t = getTranslations(context.lang);
  if (openai) {
    try {
      const prompt = `You are Kisan Decision AI. In 2-3 simple sentences in ${t.langName}, explain why ${context.recommendedMandi} is the best option over selling to local trader.
Use ONLY these exact verified numbers:
- Net Profit: ₹${Math.round(context.netRealization).toLocaleString('en-IN')}
- Freight: ₹${Math.round(context.transportCost)}
- Extra Profit: +₹${Math.round(context.variance).toLocaleString('en-IN')}
Do NOT invent or guess any numbers.`;

      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
      });

      const openAiExplanation = completion.choices[0]?.message?.content?.trim();
      if (openAiExplanation && openAiExplanation.length > 15) {
        return { narration: openAiExplanation, provider: 'openai' };
      }
    } catch (openaiErr: any) {
      console.warn('OpenAI explanation skipped:', openaiErr.message || openaiErr);
    }
  }

  // Tier 3: Predefined Deterministic Templates
  const normLang = normalizeLangCode(context.lang);
  let templateNarration = '';
  if (normLang === 'gu') {
    templateNarration = generateVoiceNarrationGu(context.recommendedMandi, context.variance);
  } else if (normLang === 'en') {
    templateNarration = generateVoiceNarrationEn(context.recommendedMandi, context.variance);
  } else if (normLang === 'hi') {
    templateNarration = generateVoiceNarration(context.recommendedMandi, context.variance);
  } else {
    // Other 20 languages: use authentic i18n template
    templateNarration = t.defaultAgentAdvice;
  }

  return {
    narration: templateNarration,
    provider: 'deterministic-template',
  };
}
