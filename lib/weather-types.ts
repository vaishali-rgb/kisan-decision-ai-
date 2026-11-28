export interface DailyForecastItem {
  date: string;
  dayName: string;
  tempMax: number;
  tempMin: number;
  rainProbability: number;
  precipitationMm: number;
  weatherCode: number;
  condition: string;
  conditionLabel: { hi: string; gu: string; en: string };
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface LiveWeatherData {
  isAvailable: boolean;
  provider: 'Open-Meteo' | 'IMD' | 'None';
  attribution: string;
  attributionUrl: string;
  district: string;
  coordinates: { latitude: number; longitude: number };
  timezone: string;
  current: {
    time: string;
    temperatureC: number;
    humidityPercent: number;
    precipitationMm: number;
    windSpeedKmH: number;
    weatherCode: number;
    condition: string;
    conditionLabel: { hi: string; gu: string; en: string };
  };
  forecast7Days: DailyForecastItem[];
  agriculturalAdvisory: {
    spoilageRisk: 'LOW' | 'MEDIUM' | 'HIGH';
    spoilageRiskLabel: { hi: string; gu: string; en: string };
    harvestWindow: string;
    transitAdvisory: { hi: string; gu: string; en: string };
  };
  updatedAt: string;
  error?: string;
}

export interface WeatherProvider {
  name: string;
  getWeather(params: {
    latitude: number;
    longitude: number;
    districtName?: string;
    crop?: string;
    forceMockStatus?: number;
  }): Promise<LiveWeatherData>;
}

export const DISTRICT_COORDINATES: Record<string, { lat: number; lon: number; nameGu: string; nameHi: string }> = {
  Navsari: { lat: 20.9467, lon: 72.952, nameGu: 'નવસારી', nameHi: 'नवसारी' },
  Surat: { lat: 21.1702, lon: 72.8311, nameGu: 'સુરત', nameHi: 'सूरत' },
  Bardoli: { lat: 21.12, lon: 73.11, nameGu: 'બારડોલી', nameHi: 'बारडोली' },
  Nashik: { lat: 19.9975, lon: 73.7898, nameGu: 'નાશિક', nameHi: 'नासिक' },
  Deesa: { lat: 24.2588, lon: 72.1789, nameGu: 'ડીસા', nameHi: 'डीसा' },
  Anand: { lat: 22.5645, lon: 72.9289, nameGu: 'આણંદ', nameHi: 'आणंद' },
};

export function parseWmoCode(code: number): {
  condition: string;
  conditionLabel: { hi: string; gu: string; en: string };
} {
  if (code === 0) {
    return {
      condition: 'Clear Sky',
      conditionLabel: { hi: 'साफ आसमान', gu: 'સ્વચ્છ આકાશ', en: 'Clear Sky' },
    };
  }
  if (code >= 1 && code <= 3) {
    return {
      condition: 'Partly Cloudy',
      conditionLabel: { hi: 'आंशिक बादल', gu: 'અંશતઃ વાદળછાયું', en: 'Partly Cloudy' },
    };
  }
  if (code >= 45 && code <= 48) {
    return {
      condition: 'Fog',
      conditionLabel: { hi: 'कोहरा / धुंध', gu: 'ધુમ્મસ', en: 'Foggy' },
    };
  }
  if (code >= 51 && code <= 67) {
    return {
      condition: 'Rain',
      conditionLabel: { hi: 'बारिश', gu: 'વરસાદ', en: 'Rain' },
    };
  }
  if (code >= 71 && code <= 77) {
    return {
      condition: 'Snow',
      conditionLabel: { hi: 'बर्फबारी', gu: 'બરફવર્ષા', en: 'Snow' },
    };
  }
  if (code >= 80 && code <= 82) {
    return {
      condition: 'Rain Showers',
      conditionLabel: { hi: 'तेज बौछारें', gu: 'ભારે ઝાપટાં', en: 'Rain Showers' },
    };
  }
  if (code >= 95 && code <= 99) {
    return {
      condition: 'Thunderstorm',
      conditionLabel: { hi: 'आंधी-तूफान', gu: 'ગાજવીજ સાથે વાવાઝોડું', en: 'Thunderstorm' },
    };
  }
  return {
    condition: 'Overcast',
    conditionLabel: { hi: 'बादल छाए रहेंगे', gu: 'વાદળછાયું', en: 'Overcast' },
  };
}

export function getDayName(dateStr: string): string {
  const d = new Date(dateStr);
  const days = ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
  return days[d.getDay()] || dateStr;
}
