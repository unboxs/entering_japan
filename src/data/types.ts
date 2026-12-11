/** 景区数据模型（与地图组件解耦）。父子关系预留第二、三层：children 存放下层景区 id。 */
import spotI18n from './attractions-i18n.json';

export type Locale =
  | 'zh' | 'en' | 'ja'
  | 'de' | 'fr' | 'es' | 'pt' | 'ar'
  | 'ko' | 'it' | 'ru' | 'th';

/** 单个语言的可选覆盖字段（未提供时回退 en → zh） */
export interface LocaleEntry {
  name?: string;
  description?: string;
  tags?: string[];
  /** 亮点列表（可选，便于旅人快速了解核心看点） */
  highlights?: string[];
  /** 最佳到访季节（可选） */
  bestSeason?: string;
  /** 交通方式说明（可选） */
  access?: string;
}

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
  /** 各语言覆盖（可选）。名称等轻量翻译也可放在 attractions-i18n.json（按 id 索引）。 */
  i18n?: Partial<Record<Locale, LocaleEntry>>;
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

/** attractions-i18n.json 的形状：按景区 id 索引的轻量翻译表 */
type SpotI18nMap = Record<string, Partial<Record<Locale, LocaleEntry>>>;
const SPOT_I18N = spotI18n as SpotI18nMap;

function spotEntry(a: Attraction, locale: Locale): LocaleEntry | undefined {
  return a.i18n?.[locale] ?? SPOT_I18N[a.id]?.[locale];
}

export function localizedName(a: Attraction, locale: Locale): string {
  const n = spotEntry(a, locale)?.name;
  if (n) return n;
  if (locale === 'ja') return a.nameJa;
  if (locale === 'en') return a.nameEn;
  if (locale === 'zh') return a.name;
  /* 新语言未命中时回退 en → zh */
  return a.nameEn || a.name;
}

export function localizedDescription(a: Attraction, locale: Locale): string {
  const d = spotEntry(a, locale)?.description;
  if (d) return d;
  if (locale === 'ja') return a.descriptionJa ?? a.description;
  if (locale === 'en') return a.descriptionEn ?? a.description;
  if (locale === 'zh') return a.description;
  return a.descriptionEn ?? a.description;
}

export function localizedTags(a: Attraction, locale: Locale): string[] {
  const tg = spotEntry(a, locale)?.tags;
  if (tg?.length) return tg;
  if (locale === 'ja') return a.tagsJa ?? a.tags;
  if (locale === 'en') return a.tagsEn ?? a.tags;
  if (locale === 'zh') return a.tags;
  return a.tagsEn ?? a.tags;
}

/** 主要机场（真实经纬度定位，地图上以小圆点+飞机剪影标记，与景区插画区分） */
export interface Airport {
  iata: string;
  name: string; // 中文名（主显示）
  nameEn: string;
  nameJa: string;
  /** 各语言机场名（可选，未命中回退 nameEn → name） */
  i18n?: Partial<Record<Locale, { name?: string }>>;
  prefectureCode: number; // JIS X 0401 都道府县代码 1–47
  latitude: number;
  longitude: number;
  /** 是否国际机场（可选，用于面板展示与标记样式） */
  intl?: boolean;
  /** 门户机场（略大标记）或地区机场 */
  role?: 'gateway' | 'regional';
  /** 附近景区 id 列表（可选，机场面板中展示） */
  nearbySpotIds?: string[];
}

export function localizedAirportName(a: Airport, locale: Locale): string {
  const n = a.i18n?.[locale]?.name;
  if (n) return n;
  if (locale === 'ja') return a.nameJa;
  if (locale === 'en') return a.nameEn;
  if (locale === 'zh') return a.name;
  return a.nameEn || a.name;
}

/** 亮点列表（未提供时返回空数组） */
export function localizedHighlights(a: Attraction, locale: Locale): string[] {
  return spotEntry(a, locale)?.highlights ?? [];
}

/** 单字段读取（bestSeason / access），未提供时返回空字符串 */
export function localizedField(
  a: Attraction,
  locale: Locale,
  field: 'bestSeason' | 'access',
): string {
  return spotEntry(a, locale)?.[field] ?? '';
}

/** 主题地图配置（架构预留）：当前仅 scenic 一个主题，切换 UI 暂不实现。 */
export interface AtlasTheme {
  id: string;
  name: string;
  description: string;
}
