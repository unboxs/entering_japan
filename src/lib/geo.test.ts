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
  it('极端偏移被拉回合法范围（边缘与窗口齐平）', () => {
    const v = clampPan({ k: 2, x: 99999, y: -99999 }, vis);
    const mapMinX = VIEW_BOX.x * 2 + v.x;
    const mapMinY = VIEW_BOX.y * 2 + v.y;
    expect(mapMinX).toBeCloseTo(vis.minX, 0); // 右拖过头 → 左缘齐平窗口左边
    expect(mapMinY).toBeCloseTo(vis.minY + vis.h - VIEW_BOX.h * 2, 0); // 上拖过头 → 底缘齐平窗口下边
  });
  it('地图小于窗口时强制居中', () => {
    const v = clampPan({ k: 0.8, x: 5000, y: -5000 }, vis);
    const mapMinX = VIEW_BOX.x * 0.8 + v.x;
    const mapCenterX = mapMinX + (VIEW_BOX.w * 0.8) / 2;
    expect(mapCenterX).toBeCloseTo(vis.minX + vis.w / 2, 0);
  });
  it('缩放后聚焦目标仍合法（不被钳制改位）', () => {
    const [wx, wy] = spotXY(byId('kyoto'));
    const k = 4;
    const v = { k, x: VIEW_BOX.x + VIEW_BOX.w / 2 - wx * k, y: VIEW_BOX.y + VIEW_BOX.h / 2 - wy * k };
    const c = clampPan(v, vis);
    expect(Math.abs(c.x - v.x)).toBeLessThan(0.001);
    expect(Math.abs(c.y - v.y)).toBeLessThan(0.001);
  });
});
