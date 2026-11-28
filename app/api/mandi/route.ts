import { NextRequest, NextResponse } from 'next/server';
import { fetchLiveMandiPrices } from '@/lib/mandi-service';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const state = searchParams.get('state') || 'Gujarat';
    const district = searchParams.get('district') || undefined;
    const commodity = searchParams.get('commodity') || undefined;
    const limit = parseInt(searchParams.get('limit') || '80', 10);

    const data = await fetchLiveMandiPrices({
      state,
      district,
      commodity,
      limit,
    });

    return NextResponse.json({
      success: true,
      records: data.records,
      total: data.total,
      source: data.source,
      isLive: data.isLive,
      isStale: data.isStale || false,
      staleWarning: data.staleWarning || null,
      cachedAt: data.cachedAt || null,
      state,
      district: district || 'ALL',
      commodity: commodity || 'ALL',
      fetchedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error('Error in /api/mandi route:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch mandi price records',
        records: [],
      },
      { status: 500 }
    );
  }
}
