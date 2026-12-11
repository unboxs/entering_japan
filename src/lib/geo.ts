import rawAttractions from '../data/attractions.json';
import type { Attraction } from '../data/types';
import { lonLatToXY, ringsBounds, ringsToPath, prefectureFeatures, projectionParams } from '../nihonmap';

/** 景区数据（JSON 管理，与地图组件分离，后续可替换为接口数据） */
export const attractions = rawAttractions as unknown as Attraction[];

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
 * 平移边界钳制（经典地图约束）：地图大于可见区域时边缘与窗口齐平（不露海面空隙）；
 * 地图小于可见区域时强制居中。拖拽越界释放时回弹到此合法位置，地图不会丢失在窗口外。
 */
export function clampPan<T extends { k: number; x: number; y: number }>(v: T, vis: VisibleRect): T {
  const axis = (t: number, vbMin: number, vbSize: number, visMin: number, visSize: number) => {
    const mapSize = vbSize * v.k;
    const mapMin = vbMin * v.k + t;
    const clamped =
      mapSize >= visSize
        ? Math.min(visMin, Math.max(visMin + visSize - mapSize, mapMin))
        : visMin + (visSize - mapSize) / 2;
    return clamped - vbMin * v.k;
  };
  return {
    ...v,
    x: axis(v.x, VIEW_BOX.x, VIEW_BOX.w, vis.minX, vis.w),
    y: axis(v.y, VIEW_BOX.y, VIEW_BOX.h, vis.minY, vis.h),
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
