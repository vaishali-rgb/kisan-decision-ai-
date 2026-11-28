import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const lat = parseFloat(searchParams.get('lat') || '');
    const lon = parseFloat(searchParams.get('lon') || '');

    if (isNaN(lat) || isNaN(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      return NextResponse.json(
        { success: false, error: 'Invalid latitude or longitude parameters' },
        { status: 400 }
      );
    }

    // 1. Try BigDataCloud Free Client Reverse Geocoding (Fast, zero-key, CORS-safe)
    try {
      const bdcUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`;
      const bdcRes = await fetch(bdcUrl, {
        headers: { 'Accept': 'application/json' },
        signal: AbortSignal.timeout(4000),
      });

      if (bdcRes.ok) {
        const data = await bdcRes.json();
        const city = data.locality || data.city || data.principalSubdivisionDistrict || data.principalSubdivision;
        const state = data.principalSubdivision || 'India';
        const district = data.principalSubdivisionDistrict || city;

        if (city) {
          const cleanCity = city.replace(/\s*(District|Taluka|Division|Mandal)$/i, '').trim();
          return NextResponse.json({
            success: true,
            city: cleanCity,
            district: district.replace(/\s*(District|Taluka)$/i, '').trim(),
            state,
            formatted: `${cleanCity}, ${state}`,
            source: 'BigDataCloud',
          });
        }
      }
    } catch (bdcErr) {
      console.warn('BigDataCloud reverse geocode timed out or failed, trying Nominatim fallback');
    }

    // 2. Fallback to OpenStreetMap Nominatim
    try {
      const nomUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&zoom=12&addressdetails=1`;
      const nomRes = await fetch(nomUrl, {
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'KisanDecisionAI/1.0 (agri-decision-assistant)',
        },
        signal: AbortSignal.timeout(4500),
      });

      if (nomRes.ok) {
        const data = await nomRes.json();
        const addr = data.address || {};
        const city = addr.city || addr.town || addr.village || addr.county || addr.state_district || addr.suburb;
        const state = addr.state || 'India';
        const district = addr.state_district || addr.county || city;

        if (city) {
          const cleanCity = city.replace(/\s*(District|Taluka|Division)$/i, '').trim();
          return NextResponse.json({
            success: true,
            city: cleanCity,
            district: district.replace(/\s*(District|Taluka)$/i, '').trim(),
            state,
            formatted: `${cleanCity}, ${state}`,
            source: 'OpenStreetMap Nominatim',
          });
        }
      }
    } catch (nomErr) {
      console.warn('Nominatim reverse geocode failed:', nomErr);
    }

    // If reverse geocoding could not resolve
    return NextResponse.json(
      {
        success: false,
        error: 'Unable to reverse geocode coordinates into a city. Please select city manually.',
      },
      { status: 404 }
    );
  } catch (err: any) {
    console.error('Geocoding route exception:', err);
    return NextResponse.json(
      { success: false, error: err.message || 'Geocoding service error' },
      { status: 500 }
    );
  }
}
