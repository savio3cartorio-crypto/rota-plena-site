export type RouteSpot = {
  id: string;
  name: string;
  region: string;
  latitude: number;
  longitude: number;
};

export type SpotForecastDay = {
  date: string;
  min: number;
  max: number;
  rain: number;
  code: number;
};

export type SpotWeather = {
  spot: RouteSpot;
  temperature: number;
  humidity: number;
  windKmh: number;
  code: number;
  todayLow: number;
  todayHigh: number;
  sunrise: string;
  sunset: string;
  days: SpotForecastDay[];
};

export type WeekendWeatherResult = {
  spots: SpotWeather[];
  fetchedAt: string;
};

export type WeekendVerdict = {
  label: string;
  headline: string;
  detail: string;
  bestSpot: SpotWeather;
  bestSab: number | null;
  bestDom: number | null;
  bestAvg: number;
};

export const ROUTE_SPOTS: RouteSpot[] = [
  { id: "taubate", name: "Taubaté", region: "Base · Vale do Paraíba", latitude: -23.0264, longitude: -45.5553 },
  { id: "campos", name: "Campos do Jordão", region: "Serra da Mantiqueira", latitude: -22.7394, longitude: -45.5914 },
  { id: "sao-luiz", name: "São Luiz do Paraitinga", region: "Vale histórico", latitude: -23.2217, longitude: -45.3097 },
  { id: "ubatuba", name: "Ubatuba", region: "Litoral Norte", latitude: -23.4336, longitude: -45.0838 },
];

const WEATHER_LABELS: Record<number, { label: string; icon: string }> = {
  0: { label: "Céu limpo", icon: "☀" },
  1: { label: "Predomínio de sol", icon: "◐" },
  2: { label: "Parcialmente nublado", icon: "◒" },
  3: { label: "Nublado", icon: "☁" },
  45: { label: "Neblina", icon: "≋" },
  48: { label: "Neblina com geada", icon: "≋" },
  51: { label: "Garoa leve", icon: "⋰" },
  53: { label: "Garoa", icon: "⋰" },
  55: { label: "Garoa intensa", icon: "⋰" },
  61: { label: "Chuva leve", icon: "☂" },
  63: { label: "Chuva", icon: "☂" },
  65: { label: "Chuva forte", icon: "☂" },
  80: { label: "Pancadas leves", icon: "☂" },
  81: { label: "Pancadas de chuva", icon: "☂" },
  82: { label: "Pancadas fortes", icon: "☂" },
  95: { label: "Trovoadas", icon: "ϟ" },
  96: { label: "Trovoadas com granizo", icon: "ϟ" },
  99: { label: "Temporal com granizo", icon: "ϟ" },
};

export function weatherLabel(code: number): { label: string; icon: string } {
  return WEATHER_LABELS[code] ?? { label: "Tempo variável", icon: "◌" };
}

type OpenMeteoItem = {
  current?: {
    temperature_2m?: number;
    relative_humidity_2m?: number;
    weather_code?: number;
    wind_speed_10m?: number;
  };
  daily?: {
    time?: string[];
    weather_code?: number[];
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
    precipitation_probability_max?: number[];
    sunrise?: string[];
    sunset?: string[];
  };
};

const CACHE_KEY = "rota-plena-weekend-weather-v1";
const CACHE_TTL_MS = 20 * 60 * 1000;

function formatSunHour(iso?: string): string {
  if (!iso) return "—";
  const timePart = iso.split("T")[1];
  if (!timePart) return "—";
  const [hh, mm] = timePart.split(":");
  if (!hh || !mm) return "—";
  return `${hh}h${mm}`;
}

export async function fetchWeekendWeather(force = false): Promise<WeekendWeatherResult> {
  if (!force && typeof window !== "undefined") {
    try {
      const raw = window.sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const cached = JSON.parse(raw) as { ts: number; data: WeekendWeatherResult };
        if (Date.now() - cached.ts < CACHE_TTL_MS && Array.isArray(cached.data?.spots) && cached.data.spots.length === ROUTE_SPOTS.length) {
          return cached.data;
        }
      }
    } catch {
      // ignora erro de sessionStorage
    }
  }

  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.search = new URLSearchParams({
    latitude: ROUTE_SPOTS.map((s) => String(s.latitude)).join(","),
    longitude: ROUTE_SPOTS.map((s) => String(s.longitude)).join(","),
    current: "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset",
    timezone: "America/Sao_Paulo",
    forecast_days: "7",
  }).toString();

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error("Previsão temporariamente indisponível.");
  const payload = await res.json() as OpenMeteoItem | OpenMeteoItem[];
  const items = Array.isArray(payload) ? payload : [payload];
  if (items.length < ROUTE_SPOTS.length) {
    throw new Error("Resposta incompleta do serviço meteorológico.");
  }

  const spots: SpotWeather[] = ROUTE_SPOTS.map((spot, idx) => {
    const item = items[idx] ?? {};
    const times = item.daily?.time ?? [];
    const days: SpotForecastDay[] = times.map((date, dIdx) => ({
      date,
      min: Math.round(item.daily?.temperature_2m_min?.[dIdx] ?? 0),
      max: Math.round(item.daily?.temperature_2m_max?.[dIdx] ?? 0),
      rain: Math.round(item.daily?.precipitation_probability_max?.[dIdx] ?? 0),
      code: Math.round(item.daily?.weather_code?.[dIdx] ?? 0),
    }));
    return {
      spot,
      temperature: Math.round(item.current?.temperature_2m ?? 0),
      humidity: Math.round(item.current?.relative_humidity_2m ?? 0),
      windKmh: Math.round(item.current?.wind_speed_10m ?? 0),
      code: Math.round(item.current?.weather_code ?? 0),
      todayLow: days[0]?.min ?? 0,
      todayHigh: days[0]?.max ?? 0,
      sunrise: formatSunHour(item.daily?.sunrise?.[0]),
      sunset: formatSunHour(item.daily?.sunset?.[0]),
      days,
    };
  });

  const result: WeekendWeatherResult = {
    spots,
    fetchedAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: result }));
    } catch {
      // ignora erro de quota
    }
  }
  return result;
}

export function getWeekendRainForSpot(weather: SpotWeather): { sab: number | null; dom: number | null; sabDate: string | null; domDate: string | null; avg: number } {
  let sab: number | null = null;
  let dom: number | null = null;
  let sabDate: string | null = null;
  let domDate: string | null = null;
  for (const day of weather.days) {
    const dow = new Date(`${day.date}T12:00:00`).getDay();
    if (dow === 6 && sab === null) {
      sab = day.rain;
      sabDate = day.date;
    } else if (dow === 0 && dom === null) {
      dom = day.rain;
      domDate = day.date;
    }
  }
  const values = [sab, dom].filter((v): v is number => v !== null);
  const avg = values.length ? values.reduce((acc, v) => acc + v, 0) / values.length : weather.days[0]?.rain ?? 0;
  return { sab, dom, sabDate, domDate, avg };
}

function shortDateBR(iso: string | null): string {
  if (!iso) return "";
  return new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
}

export function computeWeekendVerdict(spots: SpotWeather[]): WeekendVerdict | null {
  if (!spots.length) return null;
  const ranked = spots
    .map((spotWeather) => {
      const wk = getWeekendRainForSpot(spotWeather);
      return { spotWeather, ...wk };
    })
    .sort((a, b) => a.avg - b.avg);

  const best = ranked[0];
  const worst = ranked[ranked.length - 1];
  const avgRounded = Math.round(best.avg);
  const dateLabel = [shortDateBR(best.sabDate), shortDateBR(best.domDate)].filter(Boolean).join(" e ");

  const headline = avgRounded <= 30
    ? `Céu mais firme em ${best.spotWeather.spot.name} — boa pedida para pegar a estrada.`
    : avgRounded <= 60
      ? `${best.spotWeather.spot.name} é a aposta mais seca, mas vale levar capa de chuva.`
      : `Fim de semana mais chuvoso na região; ${best.spotWeather.spot.name} tem menor chance de chuva.`;

  const bestPair = best.sab !== null && best.dom !== null
    ? `${best.sab}% no sábado e ${best.dom}% no domingo`
    : `${avgRounded}% de chance média de chuva`;
  const worstPair = worst.spotWeather.spot.id !== best.spotWeather.spot.id
    ? worst.sab !== null && worst.dom !== null
      ? ` Em ${worst.spotWeather.spot.name}: ${worst.sab}% / ${worst.dom}%.`
      : ` Em ${worst.spotWeather.spot.name}: ${Math.round(worst.avg)}% em média.`
    : "";

  return {
    label: dateLabel ? `Veredito do fim de semana · ${dateLabel}` : "Veredito da rota",
    headline,
    detail: `Chance de chuva em ${best.spotWeather.spot.name}: ${bestPair}.${worstPair}`,
    bestSpot: best.spotWeather,
    bestSab: best.sab,
    bestDom: best.dom,
    bestAvg: avgRounded,
  };
}
