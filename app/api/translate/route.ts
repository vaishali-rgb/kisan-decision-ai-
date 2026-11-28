import { NextRequest, NextResponse } from 'next/server';
import { resilientTranslate, normalizeSarvamLanguageCode } from '@/lib/sarvam-service';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text = '', sourceLang = 'hi-IN', targetLang = 'en-IN', mockStatus } = body;

    if (!text.trim()) {
      return NextResponse.json(
        { success: false, error: 'No text provided for translation' },
        { status: 400 }
      );
    }

    const src = normalizeSarvamLanguageCode(sourceLang);
    const tgt = normalizeSarvamLanguageCode(targetLang);

    // Call production-grade resilient Translation (Sarvam Translate v1 -> Gemini Fallback -> Pass-through)
    const result = await resilientTranslate(text, src, tgt, mockStatus);

    return NextResponse.json({
      success: result.success,
      translatedText: result.translatedText,
      sourceLang: result.sourceLang,
      targetLang: result.targetLang,
      provider: result.provider,
      fallback: result.fallback,
      error: result.error,
      statusCode: result.statusCode,
    });
  } catch (err: any) {
    console.error('Error in /api/translate route:', err);
    return NextResponse.json(
      { success: false, error: err.message || 'Translation failed' },
      { status: 500 }
    );
  }
}
