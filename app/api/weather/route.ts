import { NextRequest, NextResponse } from 'next/server';
import {
  primaryWeatherProvider,
  DISTRICT_COORDINATES,
  LiveWeatherData,
} from '@/lib/weather-service';

export const dynamic = 'force-dynamic';

export interface WeatherAdvisoryData {
  district: string;
  temperatureC: number;
  humidityPercent: number;
  rainfallProbability: number;
  condition: string;
  conditionLabel: {
    hi: string;
    gu: string;
    en: string;
  };
  spoilageRisk: 'LOW' | 'MEDIUM' | 'HIGH';
  spoilageRiskLabel: {
    hi: string;
    gu: string;
    en: string;
  };
  transitImpact: {
    hi: string;
    gu: string;
    en: string;
  };
  source: string;
  updatedAt: string;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const districtParam = searchParams.get('district') || 'Navsari';
    const cropParam = searchParams.get('crop') || 'okra';
    const latParam = searchParams.get('lat') || searchParams.get('latitude');
    const lonParam = searchParams.get('lon') || searchParams.get('longitude');

    // 1. Resolve coordinates: dynamic from query or lookup from district registry
    let lat: number;
    let lon: number;
    let districtName = districtParam;

    if (latParam && lonParam && !isNaN(parseFloat(latParam)) && !isNaN(parseFloat(lonParam))) {
      lat = parseFloat(latParam);
      lon = parseFloat(lonParam);
    } else {
      const matchedKey =
        Object.keys(DISTRICT_COORDINATES).find(
          (k) => k.toLowerCase() === districtParam.toLowerCase()
        ) || 'Navsari';
      const coords = DISTRICT_COORDINATES[matchedKey];
      lat = coords.lat;
      lon = coords.lon;
      districtName = matchedKey;
    }

    // 2. Fetch live weather from PRIMARY provider (Open-Meteo)
    const liveWeather: LiveWeatherData = await primaryWeatherProvider.getWeather({
      latitude: lat,
      longitude: lon,
      districtName,
      crop: cropParam,
    });

    // 3. Return full response with backward compatibility fields for legacy callers
    return NextResponse.json({
      success: true,
      ...liveWeather,
      // Backward compatibility fields
      temperatureC: liveWeather.current.temperatureC,
      humidityPercent: liveWeather.current.humidityPercent,
      rainfallProbability: liveWeather.forecast7Days[0]?.rainProbability ?? 0,
      condition: liveWeather.current.condition,
      conditionLabel: liveWeather.current.conditionLabel,
      spoilageRisk: liveWeather.agriculturalAdvisory.spoilageRisk,
      spoilageRiskLabel: liveWeather.agriculturalAdvisory.spoilageRiskLabel,
      transitImpact: liveWeather.agriculturalAdvisory.transitAdvisory,
      source: `${liveWeather.attribution} (Official WMO Standardized)`,
    });
  } catch (error: any) {
    console.error('Weather API error:', error);
    // Honest failure handling - never fabricate data
    return NextResponse.json(
      {
        success: false,
        error: 'Unable to retrieve live meteorological data from Open-Meteo at this moment.',
        provider: 'Open-Meteo',
        attribution: 'Weather data by Open-Meteo',
        attributionUrl: 'https://open-meteo.com/',
        details: error?.message || 'Network error',
      },
      { status: 502 }
    );
  }
}
