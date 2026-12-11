import type { Attraction } from '../data/types';

export type Condition = 'clear' | 'partly' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'thunder';

export interface SpotWeather {
  condition: Condition;
  tempC: number;
  windKmh: number;
  /** 风向（气象学约定：风的来源方位，0=北，顺时针） */
  windDir: number;
  /** 1=弱 2=显著（决定粒子密度） */
  intensity: 1 | 2;
  source: 'live' | 'demo';
}

/** WMO weather_code → 本地天气大类（Open-Meteo current.weather_code） */
export function codeToCondition(code: number): Condition {
  if (code === 0) return 'clear';
  if (code === 1 || code === 2) return 'partly';
  if (code === 3) return 'cloudy';
  if (code === 45 || code === 48) return 'fog';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snow';
  if ([95, 96, 99].includes(code)) return 'thunder';
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'rain';
  return 'cloudy';
}

const HEAVY = new Set([65, 67, 82, 75, 86, 96, 99]);

/* ---------- 离线/失败时的确定性演示天气（按 id+日期种子，同一天不跳变） ---------- */
function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function mulberry(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function demoWeather(a: Pick<Attraction, 'id' | 'latitude'>, now = new Date()): SpotWeather {
  const day = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  const rnd = mulberry(hashSeed(a.id + day));
  const month = now.getMonth() + 1;
  const winter = month === 12 || month === 1 || month === 2;
  const r = rnd();
  let condition: Condition;
  if ((a.latitude >= 37 && r < 0.28) || (winter && a.latitude >= 34 && r < 0.14)) condition = 'snow';
  else if (r < 0.42) condition = 'rain';
  else if (r < 0.5) condition = 'thunder';
  else if (r < 0.68) condition = 'cloudy';
  else if (r < 0.84) condition = 'partly';
  else condition = 'clear';
  const seasonAdj = month >= 6 && month <= 8 ? 3 : winter ? -6 : 0;
  const tempC = Math.round(25 - (a.latitude - 26) * 1.1 + seasonAdj + (rnd() - 0.5) * 4);
  return {
    condition,
    tempC,
    windKmh: Math.round(6 + rnd() * 28),
    windDir: Math.round(rnd() * 360),
    intensity: rnd() < 0.35 ? 2 : 1,
    source: 'demo',
  };
}

/* ---------- Open-Meteo 批量实时天气（免费、无需密钥） ---------- */
const CACHE_KEY = 'atlas-weather-v2'; // v2: 增加 windDir 字段，旧缓存作废
const TTL_MS = 30 * 60 * 1000;

interface CacheEntry {
  ts: number;
  byId: Record<string, SpotWeather>;
}

function readCache(): CacheEntry | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEntry;
    return Date.now() - parsed.ts < TTL_MS ? parsed : null;
  } catch {
    return null;
  }
}
function writeCache(byId: Record<string, SpotWeather>) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), byId }));
  } catch {
    /* ignore */
  }
}

/**
 * 拉取全部景区天气：一个请求批量多坐标；失败或缺项时逐点回退到演示天气，
 * 保证地图特效在离线/接口不可用时仍可演示（UI 会标注来源）。
 */
export async function fetchAllWeather(spots: Attraction[]): Promise<Record<string, SpotWeather>> {
  const cached = readCache();
  if (cached && spots.every((s) => cached.byId[s.id])) return cached.byId;

  const byId: Record<string, SpotWeather> = {};
  try {
    const lats = spots.map((s) => s.latitude.toFixed(3)).join(',');
    const lons = spots.map((s) => s.longitude.toFixed(3)).join(',');
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m&timezone=Asia%2FTokyo`;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    const res = await fetch(url, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`weather ${res.status}`);
    const data = await res.json();
    const list = Array.isArray(data) ? data : [data];
    spots.forEach((s, i) => {
      const cur = list[i]?.current;
      if (cur && typeof cur.temperature_2m === 'number') {
        const code = Number(cur.weather_code ?? 3);
        byId[s.id] = {
          condition: codeToCondition(code),
          tempC: Math.round(cur.temperature_2m),
          windKmh: Math.round(cur.wind_speed_10m ?? 0),
          windDir: Math.round(cur.wind_direction_10m ?? 270),
          intensity: HEAVY.has(code) ? 2 : 1,
          source: 'live',
        };
      } else {
        byId[s.id] = demoWeather(s);
      }
    });
  } catch {
    for (const s of spots) byId[s.id] = demoWeather(s);
  }
  if (Object.values(byId).some((w) => w.source === 'live')) writeCache(byId);
  return byId;
}

/** 由景区天气派生县域染色：同县取优先级最高（数字最小）的景区天气 */
export function weatherByPrefecture(
  spots: Attraction[],
  byId: Record<string, SpotWeather>,
): Record<number, SpotWeather> {
  const out: Record<number, SpotWeather> = {};
  const sorted = [...spots].sort((a, b) => a.priority - b.priority);
  for (const s of sorted) {
    if (!(s.prefectureCode in out) && byId[s.id]) out[s.prefectureCode] = byId[s.id];
  }
  return out;
}
