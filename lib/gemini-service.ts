/**
 * Google Gemini 3.8 Flash Service for Kisan Decision AI
 * Model: gemini-3.8-flash
 * 
 * Provides:
 * 1. Multilingual agricultural intent extraction for 22 scheduled Indian languages + English
 * 2. Grounded, farmer-friendly explanation generation (strictly using backend math)
 */

import { GoogleGenAI } from '@google/genai';

export interface GeminiExtractionResult {
  cropName?: string;
  cropKey?: string;
  quantityQuintals?: number;
  unit?: string;
  localOfferPerQuintal?: number;
  farmerLocation?: string;
  marketPreference?: 'highest_price' | 'immediate_cash' | 'nearest';
  cashDeadlineDays?: number;
}

export interface ExplanationContext {
  recommendedMandi: string;
  netRealization: number;
  baselineNet: number;
  variance: number;
  transportCost: number;
  cropName: string;
  quantityQuintals: number;
  lang: string;
}

const INDIAN_LANG_NAMES: Record<string, string> = {
  hi: 'Hindi (हिन्दी)', gu: 'Gujarati (ગુજરાતી)', en: 'Indian English',
  mr: 'Marathi (मराठी)', bn: 'Bengali (বাংলা)', ta: 'Tamil (தமிழ்)',
  te: 'Telugu (తెలుగు)', kn: 'Kannada (ಕನ್ನಡ)', ml: 'Malayalam (മലയാളം)',
  pa: 'Punjabi (ਪੰਜਾਬੀ)', ur: 'Urdu (اردو)', ks: 'Kashmiri (کٲشُر)',
  doi: 'Dogri (डोगरी)', ne: 'Nepali (नेपाली)', sa: 'Sanskrit (संस्कृतम्)',
  or: 'Odia (ଓଡ଼ିଆ)', as: 'Assamese (অসমীয়া)', mai: 'Maithili (मैथिली)',
  sat: 'Santali (ᱥᱟᱱᱛᱟᱲᱤ)', mni: 'Manipuri (মৈতৈলোন্)', brx: 'Bodo (बड़ो)',
  sd: 'Sindhi (سنڌي)', kok: 'Konkani (कोंकणी)',
};

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

function withTimeout<T>(promise: Promise<T>, ms: number = 3500): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`Gemini request timed out after ${ms}ms`)), ms)
    ),
  ]);
}

/**
 * 1. Extract harvest parameters with Gemini 3.8 Flash in all Indian languages
 */
export async function extractWithGemini(
  transcript: string,
  previousState?: any
): Promise<GeminiExtractionResult | null> {
  const client = getGeminiClient();
  if (!client || !transcript?.trim()) return null;

  const prompt = `You are an Indian agricultural voice assistant extracting structured harvest parameters from farmer speech or text in any of India's 22 scheduled languages (Hindi, Gujarati, Marathi, Bengali, Tamil, Telugu, Kannada, Malayalam, Punjabi, Urdu, Odia, Assamese, Maithili, Santali, Kashmiri, Nepali, Konkani, Dogri, Manipuri, Bodo, Sanskrit, Sindhi) or English.
Output valid JSON only with keys:
- cropName: string or null (e.g. "Bhindi", "Banana", "Wheat", "Tomato", "Strawberry")
- cropKey: normalized single lowercase word or null (e.g. "okra", "banana", "wheat", "tomato", "strawberry")
- quantityQuintals: number or null (convert units: 100 kg = 1 quintal, 1 ton = 10 quintals, 1 quintal = 1)
- unit: string or null (e.g. "quintal", "kg", "ton", "bori")
- localOfferPerQuintal: number or null (price offered by local village trader / vyapari)
- farmerLocation: string or null (district or town mentioned, e.g. "Navsari", "Surat")
- marketPreference: "highest_price" | "immediate_cash" | "nearest" | null
- cashDeadlineDays: number or null (0 for urgent/today, 1 for tomorrow, 2 for 2 days, 7 for week)

Farmer query: "${transcript}"
Previous harvest context: ${JSON.stringify(previousState || {})}`;

  try {
    const response = await withTimeout(
      client.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.1,
        },
      }),
      3500
    );

    const text = response.text?.trim();
    if (!text) return null;
    return JSON.parse(text) as GeminiExtractionResult;
  } catch (err: any) {
    console.warn('Gemini 3.8 Flash extraction error:', err.message || err);
    return null;
  }
}

/**
 * 2. Generate farmer-friendly explanation with Gemini 3.8 Flash
 * Strictly receives backend-calculated figures and must NOT invent market prices.
 */
export async function explainWithGemini(
  context: ExplanationContext
): Promise<string | null> {
  const client = getGeminiClient();
  if (!client) return null;

  const targetLang = INDIAN_LANG_NAMES[context.lang] || 'Hindi (हिन्दी)';

  const prompt = `You are Kisan Decision AI, a respectful advisor for Indian farmers.
CRITICAL RULES:
1. You MUST ONLY use the exact numbers provided below. NEVER invent or guess mandi prices, freight, or profits.
2. Clearly explain why ${context.recommendedMandi} is recommended over selling to the local village trader.
3. Keep it simple, warm, and 2-3 sentences max.
4. Language: Respond in ${targetLang}.

VERIFIED BACKEND CALCULATIONS:
- Crop: ${context.cropName} (${context.quantityQuintals} Quintals)
- Recommended Mandi: ${context.recommendedMandi}
- Transport Freight Deducted: ₹${Math.round(context.transportCost)}
- Net Profit Pocketed: ₹${Math.round(context.netRealization).toLocaleString('en-IN')}
- Farmgate Local Trader Baseline: ₹${Math.round(context.baselineNet).toLocaleString('en-IN')}
- Extra Net Profit vs Local Trader: +₹${Math.round(context.variance).toLocaleString('en-IN')}`;

  try {
    const response = await withTimeout(
      client.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          temperature: 0.3,
        },
      }),
      3500
    );

    const text = response.text?.trim();
    return text || null;
  } catch (err: any) {
    console.warn('Gemini 3.8 Flash explanation error:', err.message || err);
    return null;
  }
}
