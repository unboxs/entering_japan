/** 景区数据模型（与地图组件解耦）。父子关系预留第二、三层：children 存放下层景区 id。 */
export interface Attraction {
  id: string;
  name: string; // 中文名（主显示）
  nameJa: string;
  nameEn: string;
  prefectureCode: number; // JIS X 0401 都道府县代码 1–47
  latitude: number;
  longitude: number;
  category: string;
  description: string; // 中文
  descriptionEn?: string;
  descriptionJa?: string;
  /** 插画组件键，见 components/Illustration.tsx；指向透明背景的统一风格插画资源 */
  illustration: string;
  thumbnail: string; // 预留位图缩略图路径；当前以矢量插画代用
  gallery: string[];
  /** 1=全国视图即显示的代表景区，3=深度放大后显示 */
  priority: 1 | 2 | 3;
  /** 插画相对地理锚点的世界坐标偏移 [dx, dy]，仅用于密集簇错位，不改变锚点经纬度 */
  offset: [number, number];
  parentId: string | null;
  children: string[];
  tags: string[]; // 中文
  tagsEn?: string[];
  tagsJa?: string[];
  themes: string[];
  source: { author: string; license: string; url: string };
}

export type Locale = 'zh' | 'en' | 'ja';

export function localizedName(a: Attraction, locale: Locale): string {
  return locale === 'ja' ? a.nameJa : locale === 'en' ? a.nameEn : a.name;
}
export function localizedDescription(a: Attraction, locale: Locale): string {
  return locale === 'ja' ? (a.descriptionJa ?? a.description) : locale === 'en' ? (a.descriptionEn ?? a.description) : a.description;
}
export function localizedTags(a: Attraction, locale: Locale): string[] {
  if (locale === 'ja') return a.tagsJa ?? a.tags;
  if (locale === 'en') return a.tagsEn ?? a.tags;
  return a.tags;
}

/** 主要机场（真实经纬度定位，地图上以小圆点+飞机剪影标记，与景区插画区分） */
export interface Airport {
  iata: string;
  name: string; // 中文名（主显示）
  nameEn: string;
  nameJa: string;
  prefectureCode: number; // JIS X 0401 都道府县代码 1–47
  latitude: number;
  longitude: number;
}

export function localizedAirportName(a: Airport, locale: Locale): string {
  return locale === 'ja' ? a.nameJa : locale === 'en' ? a.nameEn : a.name;
}

/** 主题地图配置（架构预留）：当前仅 scenic 一个主题，切换 UI 暂不实现。 */
export interface AtlasTheme {
  id: string;
  name: string;
  description: string;
}
