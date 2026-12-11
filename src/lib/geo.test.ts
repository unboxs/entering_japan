import { describe, expect, it } from 'vitest';
import { attractions, clampPan, labelVisible, spotXY, visibleAttractions, VIEW_BOX } from './geo';

const byId = (id: string) => attractions.find((a) => a.id === id)!;

describe('经纬度投影（nihonmap 同坐标系）', () => {
  it('札幌在东京的北边（y 更小）', () => {
    expect(spotXY(byId('sapporo'))[1]).toBeLessThan(spotXY(byId('tokyo'))[1]);
  });
  it('东京在京都以东（x 更大）', () => {
    expect(spotXY(byId('tokyo'))[0]).toBeGreaterThan(spotXY(byId('kyoto'))[0]);
  });
  it('那霸在福冈西南且在地图范围内', () => {
    const [x, y] = spotXY(byId('naha'));
    expect(x).toBeLessThan(spotXY(byId('fukuoka'))[0]);
    expect(y).toBeGreaterThan(spotXY(byId('fukuoka'))[1]);
    expect(x).toBeGreaterThan(VIEW_BOX.x);
    expect(x).toBeLessThan(VIEW_BOX.x + VIEW_BOX.w);
    expect(y).toBeGreaterThan(VIEW_BOX.y);
    expect(y).toBeLessThan(VIEW_BOX.y + VIEW_BOX.h);
  });
  it('所有景区有完整字段', () => {
    expect(attractions.length).toBeGreaterThanOrEqual(30);
    for (const a of attractions) {
      expect(a.id && a.name && a.nameJa && a.illustration).toBeTruthy();
      expect(Math.abs(a.latitude)).toBeLessThan(90);
      expect(a.prefectureCode).toBeGreaterThanOrEqual(1);
      expect(a.prefectureCode).toBeLessThanOrEqual(47);
      expect(Array.isArray(a.children)).toBe(true);
    }
  });
});

describe('缩放可见性分级', () => {
  it('初始全图仅显示 priority 1', () => {
    const v = visibleAttractions(1);
    expect(v.every((a) => a.priority === 1)).toBe(true);
    expect(v.length).toBeGreaterThanOrEqual(3);
  });
  it('中档显示 ≤2，深放大显示全部', () => {
    expect(visibleAttractions(2.5).some((a) => a.id === 'osaka')).toBe(true);
    expect(visibleAttractions(2.5).some((a) => a.id === 'nara')).toBe(false);
    expect(visibleAttractions(4).length).toBe(attractions.length);
  });
  it('悬停/选中强制可见', () => {
    expect(visibleAttractions(1, 'nara').some((a) => a.id === 'nara')).toBe(true);
  });
  it('名称标签随级别出现', () => {
    expect(labelVisible(byId('kyoto'), 1)).toBe(false);
    expect(labelVisible(byId('kyoto'), 2.5)).toBe(true);
  });
});

describe('拖拽边界钳制 clampPan', () => {
  const vis = { minX: VIEW_BOX.x, minY: VIEW_BOX.y, w: VIEW_BOX.w, h: VIEW_BOX.h };
  it('居中视图不被改变', () => {
    expect(clampPan({ k: 1, x: 0, y: 0 }, vis)).toEqual({ k: 1, x: 0, y: 0 });
  });
  it('视口内朝边缘平移（如向上看北海道）保持不变', () => {
    // k=1 时地图与视口同尺寸，向上平移一截看地图上缘（北海道方向）
    const v = { k: 1, x: 0, y: VIEW_BOX.h * 0.3 };
    const c = clampPan(v, vis);
    expect(c.x).toBeCloseTo(v.x, 6);
    expect(c.y).toBeCloseTo(v.y, 6);
  });
  it('放大后朝边缘的合法偏移保持不变（高缩放看边缘不弹回）', () => {
    // k=4：地图远大于视口，平移到右下角边缘（视口仍被地图铺满）
    const k = 4;
    const v = { k, x: -VIEW_BOX.w * (k - 1), y: -VIEW_BOX.h * (k - 1) };
    const c = clampPan(v, vis);
    expect(c.x).toBeCloseTo(v.x, 6);
    expect(c.y).toBeCloseTo(v.y, 6);
  });
  it('缩放后聚焦目标仍合法（不被钳制改位）', () => {
    const [wx, wy] = spotXY(byId('kyoto'));
    const k = 4;
    const v = { k, x: VIEW_BOX.x + VIEW_BOX.w / 2 - wx * k, y: VIEW_BOX.y + VIEW_BOX.h / 2 - wy * k };
    const c = clampPan(v, vis);
    expect(Math.abs(c.x - v.x)).toBeLessThan(0.001);
    expect(Math.abs(c.y - v.y)).toBeLessThan(0.001);
  });
  it('地图被拖到几乎/完全离开可视区域时，回到当前 k 的居中视图', () => {
    // k=1 且视口与 VIEW_BOX 对齐 → 居中即 {x:0,y:0}
    expect(clampPan({ k: 1, x: 99999, y: -99999 }, vis)).toEqual({ k: 1, x: 0, y: 0 });
    // k=2 → 地图中心对齐视口中心
    const k = 2;
    const c = clampPan({ k, x: 99999, y: 99999 }, vis);
    expect(c.x).toBeCloseTo((vis.minX + vis.w / 2) - (VIEW_BOX.x + VIEW_BOX.w / 2) * k, 6);
    expect(c.y).toBeCloseTo((vis.minY + vis.h / 2) - (VIEW_BOX.y + VIEW_BOX.h / 2) * k, 6);
  });
});
