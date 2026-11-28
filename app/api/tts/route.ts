import { NextRequest, NextResponse } from 'next/server';
import {
  resilientTextToSpeech,
  normalizeSarvamLanguageCode,
  SARVAM_TTS_VERIFIED_LANGUAGES,
} from '@/lib/sarvam-service';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text = '', language = 'hi-IN', speaker, mockStatus } = body;

    if (!text.trim()) {
      return NextResponse.json(
        { success: false, error: 'No text provided for TTS' },
        { status: 400 }
      );
    }

    const normalizedLang = normalizeSarvamLanguageCode(language);

    // Call production-grade resilient TTS (Sarvam Bulbul v4 Flash -> Browser SpeechSynthesis -> Written Text)
    const result = await resilientTextToSpeech(text, normalizedLang, speaker, mockStatus);

    return NextResponse.json({
      success: result.success,
      audioBase64: result.audioBase64,
      provider: result.provider,
      language: normalizedLang,
      isSupported: result.isSupported,
      fallback: result.fallback,
      writtenTextFallback: result.writtenTextFallback,
      error: result.error,
      statusCode: result.statusCode,
    });
  } catch (err: any) {
    console.error('Error in /api/tts route:', err);
    return NextResponse.json(
      {
        success: false,
        fallback: true,
        isSupported: false,
        error: err.message,
        provider: 'Browser SpeechSynthesis / Written Text',
      },
      { status: 500 }
    );
  }
}
