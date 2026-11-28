import { NextRequest, NextResponse } from 'next/server';
import { resilientSpeechToText } from '@/lib/sarvam-service';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as Blob | null;
    const lang = (formData.get('lang') as string) || 'hi';
    const mockStatus = formData.get('mock_status')
      ? parseInt(formData.get('mock_status') as string, 10)
      : undefined;
    const forceOpenAIStatus = formData.get('mock_openai_status')
      ? parseInt(formData.get('mock_openai_status') as string, 10)
      : undefined;
    const forceOpenAISuccess = formData.get('mock_openai_success') as string | undefined;

    // Strict input validation: do not switch providers for invalid or missing audio
    if (!file || file.size === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'No valid audio file provided in request. Audio input is empty.',
          manualEntryAllowed: true,
        },
        { status: 400 }
      );
    }

    // Call production-grade resilient STT:
    // 1. Primary: Sarvam AI Saaras v4
    // 2. Fallback 1: OpenAI STT (gpt-transcribe model via official SDK)
    // 3. Fallback 2: Manual text entry for the farmer
    const result = await resilientSpeechToText(
      file,
      lang,
      mockStatus,
      forceOpenAIStatus,
      forceOpenAISuccess
    );

    return NextResponse.json({
      success: result.success,
      transcript: result.transcript,
      provider: result.provider,
      fallback: result.fallback,
      manualEntryAllowed: result.manualEntryAllowed,
      switchedFrom: result.switchedFrom || null,
      switchReason: result.switchReason || null,
      error: result.error,
      statusCode: result.statusCode,
    });
  } catch (err: any) {
    console.error('Error in /api/stt route:', err);
    return NextResponse.json(
      {
        success: false,
        fallback: true,
        manualEntryAllowed: true,
        provider: 'Manual Text Mode',
        error: err.message || 'STT processing failed',
      },
      { status: 500 }
    );
  }
}
