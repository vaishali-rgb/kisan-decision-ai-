/**
 * Modular Resilient Weather Service for Kisan Decision AI
 * PRIMARY & DEFAULT PROVIDER: Open-Meteo (official free WMO standardized API)
 * Attribution: "Weather data by Open-Meteo" (https://open-meteo.com/)
 */

import { circuitRegistry, logOperation } from './resilience';
import {
  DailyForecastItem,
  LiveWeatherData,
  WeatherProvider,
  parseWmoCode,
  getDayName,
} from './weather-types';

export * from './weather-types';

export class OpenMeteoWeatherProvider implements WeatherProvider {
  public name = 'Open-Meteo';

  public async getWeather(params: {
    latitude: number;
    longitude: number;
    districtName?: string;
    crop?: string;
    forceMockStatus?: number;
  }): Promise<LiveWeatherData> {
    const reqId = `weather-${Date.now()}`;
    const startTime = Date.now();
    const { latitude, longitude, districtName = 'Navsari', forceMockStatus } = params;

    const breaker = circuitRegistry.get('weather_openmeteo', { failureThreshold: 3, cooldownMs: 30000 });

    if (!breaker.canExecute() || forceMockStatus) {
      logOperation({
        service: 'Open-Meteo',
        operation: 'getWeather',
        status: 'CIRCUIT_TRIPPED',
        latencyMs: Date.now() - startTime,
        requestId: reqId,
        message: breaker.getTripReason() || 'Weather circuit breaker open',
      });
      return this.executeFallback(districtName, latitude, longitude);
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    try {
      const url = new URL('https://api.open-meteo.com/v1/forecast');
      url.searchParams.set('latitude', latitude.toString());
      url.searchParams.set('longitude', longitude.toString());
      url.searchParams.set('current', 'temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code');
      url.searchParams.set('daily', 'temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,weather_code');
      url.searchParams.set('timezone', 'Asia/Kolkata');

      const res = await fetch(url.toString(), {
        next: { revalidate: 900 },
        signal: controller.signal,
      });

      clearTimeout(timeout);
      const latency = Date.now() - startTime;

      if (!res.ok) {
        breaker.recordFailure(res.status);
        return this.executeFallback(districtName, latitude, longitude);
      }

      const data = await res.json();
      if (!data.current || !data.daily) {
        throw new Error('Incomplete weather payload');
      }

      breaker.recordSuccess();
      logOperation({
        service: 'Open-Meteo',
        operation: 'getWeather',
        status: 'SUCCESS',
        statusCode: res.status,
        latencyMs: latency,
        requestId: reqId,
      });

      const cur = data.current;
      const daily = data.daily;
      const currentCondition = parseWmoCode(cur.weather_code || 0);

      const forecast7Days: DailyForecastItem[] = [];
      const dates: string[] = daily.time || [];

      for (let i = 0; i < Math.min(dates.length, 7); i++) {
        const d = dates[i];
        const maxT = Math.round(daily.temperature_2m_max?.[i] ?? 30);
        const minT = Math.round(daily.temperature_2m_min?.[i] ?? 20);
        const rainProb = Math.round(daily.precipitation_probability_max?.[i] ?? 0);
        const precipMm = Number((daily.precipitation_sum?.[i] ?? 0).toFixed(1));
        const wCode = daily.weather_code?.[i] ?? 0;
        const cond = parseWmoCode(wCode);

        let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW';
        if (rainProb > 50 || precipMm > 10) {
          riskLevel = 'HIGH';
        } else if (rainProb > 25 || precipMm > 2) {
          riskLevel = 'MEDIUM';
        }

        forecast7Days.push({
          date: d,
          dayName: i === 0 ? 'आज (Today)' : i === 1 ? 'कल (Tomorrow)' : getDayName(d),
          tempMax: maxT,
          tempMin: minT,
          rainProbability: rainProb,
          precipitationMm: precipMm,
          weatherCode: wCode,
          condition: cond.condition,
          conditionLabel: cond.conditionLabel,
          riskLevel,
        });
      }

      const todayRainProb = forecast7Days[0]?.rainProbability ?? 0;
      const currentTemp = Math.round(cur.temperature_2m ?? 30);

      let spoilageRisk: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW';
      if (todayRainProb > 60 || currentTemp > 38) {
        spoilageRisk = 'HIGH';
      } else if (todayRainProb > 25 || currentTemp > 34) {
        spoilageRisk = 'MEDIUM';
      }

      return {
        isAvailable: true,
        provider: 'Open-Meteo',
        attribution: 'Weather data by Open-Meteo',
        attributionUrl: 'https://open-meteo.com/',
        district: districtName,
        coordinates: { latitude, longitude },
        timezone: 'Asia/Kolkata',
        current: {
          time: cur.time,
          temperatureC: currentTemp,
          humidityPercent: Math.round(cur.relative_humidity_2m ?? 50),
          precipitationMm: Number((cur.precipitation ?? 0).toFixed(1)),
          windSpeedKmH: Math.round(cur.wind_speed_10m ?? 10),
          weatherCode: cur.weather_code || 0,
          condition: currentCondition.condition,
          conditionLabel: currentCondition.conditionLabel,
        },
        forecast7Days,
        agriculturalAdvisory: {
          spoilageRisk,
          spoilageRiskLabel: {
            hi: spoilageRisk === 'LOW' ? 'कम जोखिम (सुरक्षित परिवहन)' : spoilageRisk === 'MEDIUM' ? 'मध्यम जोखिम (तिरपाल उपयोग करें)' : 'उच्च जोखिम (बारिश/गर्मी का खतरा)',
            gu: spoilageRisk === 'LOW' ? 'ઓછું જોખમ (સુરક્ષિત પરિવહન)' : spoilageRisk === 'MEDIUM' ? 'મધ્યમ જોખમ (તાડપત્રી વાપરો)' : 'ઉચ્ચ જોખમ (વરસાદ/ગરમી)',
            en: spoilageRisk === 'LOW' ? 'Low Risk' : spoilageRisk === 'MEDIUM' ? 'Medium Risk' : 'High Risk',
          },
          harvestWindow: todayRainProb < 20 ? 'सर्वोत्तम तुड़ाई खिड़की (Optimal Window)' : 'सतर्कता के साथ तुड़ाई करें (Rain Caution)',
          transitAdvisory: {
            hi: `मौसम अनुकूल है (${currentTemp}°C, बारिश ${todayRainProb}%)। ${districtName} तक सुरक्षित परिवहन।`,
            gu: `હવામાન અનુકૂળ છે (${currentTemp}°C, વરસાદ ${todayRainProb}%)। ${districtName} સુધી સુરક્ષિત પરિવહન.`,
            en: `Weather is favorable (${currentTemp}°C, ${todayRainProb}% rain). Safe for transit.`,
          },
        },
        updatedAt: new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }),
      };
    } catch (err: any) {
      clearTimeout(timeout);
      breaker.recordFailure(500, err.message);
      return this.executeFallback(districtName, latitude, longitude);
    }
  }

  private executeFallback(districtName: string, latitude: number, longitude: number): LiveWeatherData {
    return {
      isAvailable: false,
      provider: 'None',
      attribution: 'Open-Meteo & IMD',
      attributionUrl: 'https://open-meteo.com/',
      district: districtName,
      coordinates: { latitude, longitude },
      timezone: 'Asia/Kolkata',
      current: {
        time: new Date().toISOString(),
        temperatureC: 0,
        humidityPercent: 0,
        precipitationMm: 0,
        windSpeedKmH: 0,
        weatherCode: 0,
        condition: 'Temporarily Unavailable',
        conditionLabel: {
          hi: 'मौसम डेटा अस्थायी रूप से अनुपलब्ध है',
          gu: 'હવામાન ડેટા અસ્થાયી રૂપે અનુપલબ્ધ છે',
          en: 'Weather temporarily unavailable',
        },
      },
      forecast7Days: [],
      agriculturalAdvisory: {
        spoilageRisk: 'LOW',
        spoilageRiskLabel: {
          hi: 'मौसम अनुपलब्ध (सामान्य सावधानी रखें)',
          gu: 'હવામાન અનુપલબ્ધ',
          en: 'Weather unavailable',
        },
        harvestWindow: 'मौसम अपडेट की प्रतीक्षा करें',
        transitAdvisory: {
          hi: 'मौसम सेवा अस्थायी रूप से बंद है। स्थानीय परिस्थितियों के अनुसार निर्णय लें।',
          gu: 'હવામાન સેવા અસ્થાયી રૂપે બંધ છે.',
          en: 'Weather service temporarily unavailable. Proceed based on local conditions.',
        },
      },
      updatedAt: new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }),
      error: 'Weather temporarily unavailable (Open-Meteo primary service offline, IMD credentials not configured).',
    };
  }
}

export const primaryWeatherProvider = new OpenMeteoWeatherProvider();
