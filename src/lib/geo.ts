import rawAttractions from '../data/attractions.json';
import rawAirports from '../data/airports.json';
import type { Airport, Attraction } from '../data/types';
import { lonLatToXY, ringsBounds, ringsToPath, prefectureFeatures, projectionParams } from '../nihonmap';

/** 景区数据（JSON 管理，与地图组件分离，后续可替换为接口数据） */
export const attractions = rawAttractions as unknown as Attraction[];

/** 主要机场数据（真实经纬度，与景区共用同一投影 spotXY 定位） */
export const airports = rawAirports as unknown as Airport[];

export const prefectures = prefectureFeatures;

/** 各都道府县的 SVG 路径（来自 nihonmap 数据，一次计算） */
export const prefecturePaths = new Map(prefectures.map((p) => [p.code, ringsToPath(p.rings)]));

/** 全图 viewBox：由 nihonmap 轮廓外接矩形 + 边距得出，与 renderJapanMap 同口径，不手写猜测 */
const PAD = 16;
const b = ringsBounds(prefectures.map((p) => p.rings));
export const VIEW_BOX = {
  x: b.minX - PAD,
  y: b.minY - PAD,
  w: b.maxX - b.minX + PAD * 2,
  h: b.maxY - b.minY + PAD * 2,
};

/** 经纬度 → SVG 世界坐标（复用 nihonmap 的投影，禁止手工猜像素坐标） */
export function spotXY(a: Pick<Attraction, 'longitude' | 'latitude'>): [number, number] {
  return lonLatToXY([a.longitude, a.latitude]);
}

/** SVG 世界坐标 → 经纬度（lonLatToXY 的逆变换，用于求当前视口中心的真实位置以匹配天气） */
export function latLonFromXY(x: number, y: number): { latitude: number; longitude: number } {
  const { cosLat, minX, minY, scale } = projectionParams;
  return { longitude: x / scale / cosLat + minX / cosLat, latitude: -y / scale - minY };
}

export interface VisibleRect {
  minX: number;
  minY: number;
  w: number;
  h: number;
}

/**
 * 平移边界钳制（松手时调用）：
 * - 只要地图与可视区域仍有明显重叠（用户还在看地图，包括看北海道等边缘），
 *   就保持用户当前视图，不做任何回弹；
 * - 只有当地图被拖到几乎/完全离开可视区域（看不见地图了）时，
 *   才回到当前缩放比例下的居中视图（k=1 且视口与 VIEW_BOX 对齐时即 {x:0,y:0}）。
 */
export const PAN_KEEP_OVERLAP_RATIO = 0.1;

export function clampPan<T extends { k: number; x: number; y: number }>(v: T, vis: VisibleRect): T {
  // 缩放平移后的地图包围盒（屏幕坐标）
  const mapMinX = VIEW_BOX.x * v.k + v.x;
  const mapMinY = VIEW_BOX.y * v.k + v.y;
  const mapW = VIEW_BOX.w * v.k;
  const mapH = VIEW_BOX.h * v.k;

  // 与可视区域的交集
  const ox = Math.max(0, Math.min(mapMinX + mapW, vis.minX + vis.w) - Math.max(mapMinX, vis.minX));
  const oy = Math.max(0, Math.min(mapMinY + mapH, vis.minY + vis.h) - Math.max(mapMinY, vis.minY));

  // 任一轴上重叠长度低于「该轴地图尺寸与视口尺寸中较小者」的阈值比例 → 视为地图丢失，回中心。
  // 用 min(mapW, vis.w) 而非 mapW：高缩放时地图远大于视口，按地图尺寸算会过严，
  // 导致看边缘（如北海道）被误判为丢失而弹回中心。
  const lost =
    ox < Math.min(mapW, vis.w) * PAN_KEEP_OVERLAP_RATIO ||
    oy < Math.min(mapH, vis.h) * PAN_KEEP_OVERLAP_RATIO;
  if (!lost) return v;

  // 回到当前 k 下的居中视图：地图中心对齐视口中心
  return {
    ...v,
    x: (vis.minX + vis.w / 2) - (VIEW_BOX.x + VIEW_BOX.w / 2) * v.k,
    y: (vis.minY + vis.h / 2) - (VIEW_BOX.y + VIEW_BOX.h / 2) * v.k,
  };
}

/** 缩放级别阈值：k<1.8 仅 priority 1；k<3.2 显示 ≤2；再放大显示全部 */
export function visibleAttractions(k: number, forcedId?: string | null): Attraction[] {
  const maxP = k < 1.8 ? 1 : k < 3.2 ? 2 : 3;
  return attractions.filter((a) => a.priority <= maxP || a.id === forcedId);
}

export function labelVisible(a: Attraction, k: number): boolean {
  const need = a.priority === 1 ? 2.0 : a.priority === 2 ? 3.0 : 4.2;
  return k >= need;
}

/** 按「地方」区分着色的低饱和水彩色 */
export const REGION_COLORS: Record<string, string> = {
  北海道: '#bfd6dd',
  東北: '#cfdfc9',
  関東: '#f0dcb9',
  中部: '#d7e2c6',
  近畿: '#f2cdbd',
  中国: '#e9dcbf',
  四国: '#c9e0d4',
  九州・沖縄: '#f0d9c8',
};
export const DEFAULT_REGION_COLOR = '#e6dcc4';
