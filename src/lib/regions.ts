import { attractions, prefectures } from './geo';
import type { Attraction } from '../data/types';

/**
 * 地方分区 tab 的取值：'all' 或 nihonmap 的 region 原文。
 * 分区不手写景区名单，而是由每个景区的 prefectureCode 在
 * prefectures（nihonmap，每项含 code 与 region）中查到的 region 决定。
 */
export const REGION_ORDER = [
  '北海道',
  '東北',
  '関東',
  '中部',
  '近畿',
  '中国',
  '四国',
  '九州・沖縄',
] as const;

export type RegionTab = 'all' | (typeof REGION_ORDER)[number];

const regionByCode = new Map<number, string>(prefectures.map((p) => [p.code, p.region]));

/** 都道府县代码 → 八地方区分（nihonmap 原文） */
export function regionOfPrefecture(code: number): string | undefined {
  return regionByCode.get(code);
}

/** 景区 → 八地方区分（nihonmap 原文），查不到时返回 undefined */
export function regionOfSpot(a: Pick<Attraction, 'prefectureCode'>): string | undefined {
  return regionByCode.get(a.prefectureCode);
}

/** 每个分区包含的景区（顺序与 attractions 一致），由 prefectureCode → region 推导 */
export function spotsByRegion(): Map<string, Attraction[]> {
  const map = new Map<string, Attraction[]>();
  for (const a of attractions) {
    const region = regionOfSpot(a);
    if (!region) continue;
    const arr = map.get(region);
    if (arr) arr.push(a);
    else map.set(region, [a]);
  }
  return map;
}
