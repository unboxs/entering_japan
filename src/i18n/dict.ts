import type { Locale } from '../data/types';

export type { Locale };

export interface UIStrings {
  appTitle: string;
  appEn: string;
  subtitle: string;
  hint: string;
  themeLabel: string;
  introTitle: string;
  introBody: string;
  legend1: string;
  legend2: string;
  legend3: string;
  spotListTitle: string;
  regionAll: string;
  regionTabsLabel: string;
  locateBtn: string;
  level2Btn: string;
  level2Title: string;
  closeLabel: string;
  clickToOpen: string;
  fullMap: string;
  zoomIn: string;
  zoomOut: string;
  resetView: string;
  mapLabel: string;
  credits: string;
  weatherWindow: string;
  wind: string;
  sourceLive: string;
  sourceDemo: string;
  effectsOn: string;
  effectsOff: string;
  weatherUnavailable: string;
  navSpots: string;
  sideLabel: string;
  condClear: string;
  condPartly: string;
  condCloudy: string;
  condFog: string;
  condRain: string;
  condSnow: string;
  condThunder: string;
  showAirports: string;
  hideAirports: string;
  airportBadge: string;
  airportClose: string;
}

const zh: UIStrings = {
  appTitle: '日本插画旅行图鉴',
  appEn: 'JAPAN ILLUSTRATED ATLAS',
  subtitle: '第一层 · 47 都道府县大景区 —— 像翻画册一样，慢慢发现日本',
  hint: '拖动平移 · 滚轮 / 双指缩放 · 点击插画查看',
  themeLabel: '主题',
  introTitle: '从全图开始探索',
  introBody: '放大地图，更多景观插画与名称会逐渐出现；点击任意插画即可定位到该区域。天气特效会随当前区域实时变化。',
  legend1: '全国概览：代表性插画',
  legend2: '放大后：更多区域与名称',
  legend3: '深度放大：小景区逐一现身',
  spotListTitle: '代表性旅游区域',
  regionAll: '全部',
  regionTabsLabel: '按地理分区筛选',
  locateBtn: '在地图上定位',
  level2Btn: '进入小景区（第二层 · 规划中）',
  level2Title: '第二层小景区地图尚未开发',
  closeLabel: '关闭详情',
  clickToOpen: '点击插画放大查看详情',
  fullMap: '全图',
  zoomIn: '放大',
  zoomOut: '缩小',
  resetView: '回到全图',
  mapLabel: '日本地图（第一层景区）',
  credits: '地图底图：miruky/nihonmap（Natural Earth 数据，MIT）· 景观插画：本项目统一风格原创矢量 · 景区位置由真实经纬度定位 · 天气：Open-Meteo',
  weatherWindow: '当前区域天气',
  wind: '风速',
  sourceLive: '实时天气',
  sourceDemo: '演示天气',
  effectsOn: '天气特效开',
  effectsOff: '天气特效关',
  weatherUnavailable: '天气数据暂不可用',
  navSpots: '景区列表',
  sideLabel: '日本插画地图',
  condClear: '晴',
  condPartly: '多云',
  condCloudy: '阴',
  condFog: '雾',
  condRain: '雨',
  condSnow: '雪',
  condThunder: '雷雨',
  showAirports: '显示机场',
  hideAirports: '隐藏机场',
  airportBadge: '机场',
  airportClose: '关闭机场信息',
};

const en: UIStrings = {
  appTitle: 'Japan Illustrated Atlas',
  appEn: 'JAPAN ILLUSTRATED ATLAS',
  subtitle: 'Layer 1 · Major scenic areas across the 47 prefectures — discover Japan like turning the pages of a picture book',
  hint: 'Drag to pan · Scroll or pinch to zoom · Click an illustration',
  themeLabel: 'Theme',
  introTitle: 'Start exploring the full map',
  introBody: 'Zoom in and more illustrations and place names appear; click any illustration to fly to that area. Weather effects follow the region you are viewing.',
  legend1: 'Overview: signature illustrations',
  legend2: 'Zoom in: more areas and names',
  legend3: 'Deep zoom: every little spot appears',
  spotListTitle: 'Scenic areas',
  regionAll: 'All',
  regionTabsLabel: 'Filter by region',
  locateBtn: 'Fly to this spot',
  level2Btn: 'Explore sub-areas (Layer 2 · planned)',
  level2Title: 'Layer 2 maps are not built yet',
  closeLabel: 'Close details',
  clickToOpen: 'Click the illustration to zoom in',
  fullMap: 'Full map',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  resetView: 'Reset to full map',
  mapLabel: 'Map of Japan (Layer 1 scenic areas)',
  credits: 'Base map: miruky/nihonmap (Natural Earth data, MIT) · Illustrations: original unified-style vectors · Spots positioned by real lat/lon · Weather: Open-Meteo',
  weatherWindow: 'Weather here',
  wind: 'Wind',
  sourceLive: 'Live weather',
  sourceDemo: 'Demo weather',
  effectsOn: 'Effects on',
  effectsOff: 'Effects off',
  weatherUnavailable: 'Weather unavailable',
  navSpots: 'Scenic area list',
  sideLabel: 'Japan illustrated map',
  condClear: 'Clear',
  condPartly: 'Partly cloudy',
  condCloudy: 'Overcast',
  condFog: 'Fog',
  condRain: 'Rain',
  condSnow: 'Snow',
  condThunder: 'Thunderstorm',
  showAirports: 'Show airports',
  hideAirports: 'Hide airports',
  airportBadge: 'Airport',
  airportClose: 'Close airport info',
};

const ja: UIStrings = {
  appTitle: '日本イラスト旅行図鑑',
  appEn: 'JAPAN ILLUSTRATED ATLAS',
  subtitle: '第一層 · 47都道府県の大観光地 —— 絵本をめくるように、日本を少しずつ見つけます',
  hint: 'ドラッグで移動 · ホイール/ピンチで拡大縮小 · イラストをクリック',
  themeLabel: 'テーマ',
  introTitle: '全体図から探索を始めましょう',
  introBody: '拡大すると、イラストや地名が少しずつ現れます。イラストをクリックするとその地域へ移動します。天気の演出は表示中の地域に連動します。',
  legend1: '全国概観：代表的なイラスト',
  legend2: '拡大後：地域と地名が増えます',
  legend3: '深く拡大：細かなスポットが出現します',
  spotListTitle: '代表的な観光エリア',
  regionAll: 'すべて',
  regionTabsLabel: '地方区分で絞り込む',
  locateBtn: 'この場所へ移動',
  level2Btn: '細部エリアへ（第二層 · 予定中）',
  level2Title: '第二層マップはまだ開発中です',
  closeLabel: '詳細を閉じる',
  clickToOpen: 'イラストをクリックして拡大',
  fullMap: '全図',
  zoomIn: '拡大',
  zoomOut: '縮小',
  resetView: '全図に戻る',
  mapLabel: '日本地図（第一層の観光地）',
  credits: 'ベースマップ：miruky/nihonmap（Natural Earth データ、MIT）· イラスト：統一スタイルのオリジナルベクター · スポットは実緯度経度で配置 · 天気：Open-Meteo',
  weatherWindow: '現在の地域の天気',
  wind: '風速',
  sourceLive: 'リアルタイム天気',
  sourceDemo: 'デモ天気',
  effectsOn: 'エフェクトON',
  effectsOff: 'エフェクトOFF',
  weatherUnavailable: '天気データなし',
  navSpots: '観光地リスト',
  sideLabel: '日本イラスト地図',
  condClear: '晴れ',
  condPartly: '曇りときどき晴れ',
  condCloudy: '曇り',
  condFog: '霧',
  condRain: '雨',
  condSnow: '雪',
  condThunder: '雷雨',
  showAirports: '空港を表示',
  hideAirports: '空港を非表示',
  airportBadge: '空港',
  airportClose: '空港情報を閉じる',
};

export const UI: Record<Locale, UIStrings> = { zh, en, ja };

export const LOCALES_ORDER: Locale[] = ['zh', 'en', 'ja'];

export const LOCALE_NAMES: Record<Locale, string> = {
  zh: '中文',
  en: 'English',
  ja: '日本語',
};

export function detectLocale(): Locale {
  try {
    const saved = localStorage.getItem('atlas-lang') as Locale | null;
    if (saved && saved in UI) return saved;
  } catch {
    /* ignore */
  }
  const lang = (navigator.language || '').toLowerCase();
  if (lang.startsWith('ja')) return 'ja';
  if (lang.startsWith('zh')) return 'zh';
  return 'en';
}

/** 景区 category 字段的本地化（key 为数据中的中文 category，未命中时回退原文） */
export const CATEGORY_I18N: Record<string, Record<Locale, string>> = {
  城市与雪国: { zh: '城市与雪国', en: 'City & Snow Country', ja: '雪国と都市' },
  自然田园: { zh: '自然田园', en: 'Countryside Nature', ja: '田園の自然' },
  海岸美景: { zh: '海岸美景', en: 'Coastal Scenery', ja: '海岸の景勝' },
  都市: { zh: '都市', en: 'City', ja: '都市' },
  自然地标: { zh: '自然地标', en: 'Natural Landmark', ja: '自然のランドマーク' },
  山间村落: { zh: '山间村落', en: 'Mountain Village', ja: '山里の集落' },
  历史古都: { zh: '历史古都', en: 'Historic Capital', ja: '古都' },
  历史遗迹: { zh: '历史遗迹', en: 'Historic Site', ja: '史跡' },
  在地吉祥物: { zh: '在地吉祥物', en: 'Local Mascot', ja: 'ご当地マスコット' },
  温泉街: { zh: '温泉街', en: 'Onsen Town', ja: '温泉街' },
  历史神社: { zh: '历史神社', en: 'Historic Shrine', ja: '神社' },
  自然高山: { zh: '自然高山', en: 'Alpine Nature', ja: '高山の自然' },
  历史庭园: { zh: '历史庭园', en: 'Historic Garden', ja: '庭園' },
  自然山岳: { zh: '自然山岳', en: 'Mountain Nature', ja: '山岳の自然' },
  自然湖泊: { zh: '自然湖泊', en: 'Lake Nature', ja: '湖沼の自然' },
  自然瀑布: { zh: '自然瀑布', en: 'Waterfall', ja: '滝' },
  自然地形: { zh: '自然地形', en: 'Natural Terrain', ja: '地形' },
  海岸自然: { zh: '海岸自然', en: 'Coastal Nature', ja: '海岸の自然' },
  自然峡谷: { zh: '自然峡谷', en: 'Gorge', ja: '峡谷' },
  自然火山: { zh: '自然火山', en: 'Volcano', ja: '火山' },
  海岛自然: { zh: '海岛自然', en: 'Island Nature', ja: '離島の自然' },
  海岛城市: { zh: '海岛城市', en: 'Island City', ja: '離島の都市' },
  城堡与吉祥物: { zh: '城堡与吉祥物', en: 'Castle & Mascot', ja: '城とマスコット' },
  都市与城迹: { zh: '都市与城迹', en: 'City & Castle Ruins', ja: '都市と城跡' },
  都市与海湾: { zh: '都市与海湾', en: 'City & Bay', ja: '都市と湾' },
};

export function localizedCategory(category: string, locale: Locale): string {
  return CATEGORY_I18N[category]?.[locale] ?? category;
}

/** nihonmap 的地方区分（日文）本地化 */
export const REGION_I18N: Record<string, Record<Locale, string>> = {
  北海道: { zh: '北海道', en: 'Hokkaido', ja: '北海道' },
  東北: { zh: '东北', en: 'Tohoku', ja: '東北' },
  関東: { zh: '关东', en: 'Kanto', ja: '関東' },
  中部: { zh: '中部', en: 'Chubu', ja: '中部' },
  近畿: { zh: '关西', en: 'Kansai', ja: '近畿' },
  中国: { zh: '中国地方', en: 'Chugoku', ja: '中国地方' },
  四国: { zh: '四国', en: 'Shikoku', ja: '四国' },
  '九州・沖縄': { zh: '九州·冲绳', en: 'Kyushu & Okinawa', ja: '九州・沖縄' },
};

export function localizedRegion(region: string, locale: Locale): string {
  return REGION_I18N[region]?.[locale] ?? region;
}

export const THEME_I18N: Record<string, Record<Locale, string>> = {
  scenic: { zh: '日本美景地图', en: 'Scenic Japan', ja: '日本の美景マップ' },
};
