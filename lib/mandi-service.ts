/**
 * Resilient data.gov.in AGMARKNET Mandi Service
 * - Primary: Government data.gov.in AGMARKNET API
 * - Fallback: Last successfully fetched cached records (marked stale: true)
 * - Circuit Breaker + Structured Logging
 */

import { circuitRegistry, logOperation } from './resilience';
import {
  COMMODITY_EMOJIS,
  COMMODITY_HINDI_NAMES,
  resolveAgmarknetCommodity,
} from './mandi-constants';

export * from './mandi-constants';

export interface NormalizedMandiRecord {
  id: string;
  state: string;
  district: string;
  market: string;
  commodity: string;
  commodityHi: string;
  cropKey: string;
  cropEmoji: string;
  variety: string;
  grade: string;
  arrivalDate: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  priceUnit: string;
  source: string;
  retrievedAt: string;
  isLive: boolean;
  isStale?: boolean;
}

let lastKnownGoodCache: {
  records: NormalizedMandiRecord[];
  total: number;
  cachedAt: string;
} | null = null;

export function getLastKnownGoodMandiCache() {
  return lastKnownGoodCache;
}

export async function fetchLiveMandiPrices(params: {
  state?: string;
  district?: string;
  commodity?: string;
  limit?: number;
}): Promise<{
  records: NormalizedMandiRecord[];
  total: number;
  source: string;
  isLive: boolean;
  isStale: boolean;
  cachedAt?: string;
  staleWarning?: string;
  error?: string;
}> {
  const reqId = `mandi-${Date.now()}`;
  const startTime = Date.now();
  const apiKey = process.env.DATA_GOV_IN_API_KEY?.trim();
  const resourceId = process.env.DATA_GOV_IN_RESOURCE_ID || '9ef84268-d588-465a-a308-a864a43d0070';
  const limit = params.limit || 60;

  const breaker = circuitRegistry.get('mandi_datagov', { failureThreshold: 3, cooldownMs: 30000 });

  if (!breaker.canExecute()) {
    logOperation({
      service: 'data.gov.in',
      operation: 'fetchMandiPrices',
      status: 'CIRCUIT_TRIPPED',
      latencyMs: Date.now() - startTime,
      requestId: reqId,
      message: breaker.getTripReason() || 'Mandi circuit breaker open',
    });

    if (lastKnownGoodCache && lastKnownGoodCache.records.length > 0) {
      return {
        records: lastKnownGoodCache.records.map((r) => ({ ...r, isLive: false, isStale: true })),
        total: lastKnownGoodCache.total,
        source: 'AGMARKNET Last-Known-Good Cache',
        isLive: false,
        isStale: true,
        cachedAt: lastKnownGoodCache.cachedAt,
        staleWarning: 'पुराना सत्यापित डेटा दिखाया जा रहा है (Cached records)',
      };
    }

    return {
      records: [],
      total: 0,
      source: 'data.gov.in',
      isLive: false,
      isStale: true,
      error: 'Mandi price service temporarily unavailable',
    };
  }

  if (apiKey && apiKey !== 'PASTE_YOUR_DATA_GOV_IN_KEY_HERE') {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    try {
      const url = new URL(`https://api.data.gov.in/resource/${resourceId}`);
      url.searchParams.set('api-key', apiKey);
      url.searchParams.set('format', 'json');
      url.searchParams.set('limit', limit.toString());

      if (params.state && params.state !== 'ALL') {
        url.searchParams.set('filters[state]', params.state);
      }
      if (params.district && params.district !== 'ALL') {
        url.searchParams.set('filters[district]', params.district);
      }
      if (params.commodity && params.commodity !== 'ALL') {
        const resolved = resolveAgmarknetCommodity(params.commodity);
        url.searchParams.set('filters[commodity]', resolved);
      }

      const res = await fetch(url.toString(), {
        next: { revalidate: 300 },
        signal: controller.signal,
      });

      clearTimeout(timeout);
      const latency = Date.now() - startTime;

      if (res.ok) {
        const data = await res.json();
        breaker.recordSuccess();

        const rawRecords = data.records || [];
        const normalized: NormalizedMandiRecord[] = rawRecords.map((r: any, idx: number) => {
          const commodityName = r.commodity || 'Unknown';
          const modalPriceNum = Number(r.modal_price) || 0;
          return {
            id: `gov-${r.state}-${r.district}-${r.market}-${r.commodity}-${idx}`,
            state: r.state || '',
            district: r.district || '',
            market: r.market || '',
            commodity: commodityName,
            commodityHi: COMMODITY_HINDI_NAMES[commodityName] || commodityName,
            cropKey: commodityName.toLowerCase().replace(/[^a-z0-9]/g, '_'),
            cropEmoji: COMMODITY_EMOJIS[commodityName] || '🌱',
            variety: r.variety || 'Standard',
            grade: r.grade || 'FAQ',
            arrivalDate: r.arrival_date || new Date().toISOString().split('T')[0],
            minPrice: Number(r.min_price) || modalPriceNum,
            maxPrice: Number(r.max_price) || modalPriceNum,
            modalPrice: modalPriceNum,
            priceUnit: '₹ / Quintal',
            source: 'data.gov.in AGMARKNET',
            retrievedAt: new Date().toISOString(),
            isLive: true,
          };
        });

        if (normalized.length > 0) {
          lastKnownGoodCache = {
            records: normalized,
            total: Number(data.total) || normalized.length,
            cachedAt: new Date().toISOString(),
          };
        }

        logOperation({
          service: 'data.gov.in',
          operation: 'fetchMandiPrices',
          status: 'SUCCESS',
          statusCode: res.status,
          latencyMs: latency,
          requestId: reqId,
        });

        return {
          records: normalized,
          total: Number(data.total) || normalized.length,
          source: 'Govt. of India data.gov.in (AGMARKNET Official Feed)',
          isLive: true,
          isStale: false,
        };
      } else {
        breaker.recordFailure(res.status);
      }
    } catch (err: any) {
      clearTimeout(timeout);
      breaker.recordFailure(500, err.message);
    }
  }

  if (lastKnownGoodCache && lastKnownGoodCache.records.length > 0) {
    return {
      records: lastKnownGoodCache.records.map((r) => ({ ...r, isLive: false, isStale: true })),
      total: lastKnownGoodCache.total,
      source: 'AGMARKNET Last-Known-Good Cache',
      isLive: false,
      isStale: true,
      cachedAt: lastKnownGoodCache.cachedAt,
      staleWarning: 'पुराना सत्यापित डेटा दिखाया जा रहा है (Cached fallback)',
    };
  }

  return {
    records: [],
    total: 0,
    source: 'data.gov.in',
    isLive: false,
    isStale: true,
    error: 'Government API currently unavailable and no cache exists.',
  };
}
