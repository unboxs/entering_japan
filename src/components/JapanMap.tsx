import { useEffect, useRef, useState } from 'react';
import type { TempUnit } from '../App';
import {
  VIEW_BOX as VB,
  REGION_COLORS,
  DEFAULT_REGION_COLOR,
  airports,
  attractions,
  clampPan,
  labelVisible,
  latLonFromXY,
  prefecturePaths,
  prefectures,
  spotXY,
  visibleAttractions,
} from '../lib/geo';
import type { Airport, Attraction, Locale } from '../data/types';
import { localizedAirportName, localizedDescription, localizedName } from '../data/types';
import { regionOfPrefecture } from '../lib/regions';
import type { RegionTab } from '../lib/regions';
import type { UIStrings } from '../i18n/dict';
import { localizedRegion } from '../i18n/dict';
import type { Condition, SpotWeather } from '../lib/weather';
import { IllustrationScene } from './Illustration';
import { WeatherEffects, WeatherIcon } from './WeatherEffects';

interface View {
  k: number;
  x: number;
  y: number;
}
const MIN_K = 0.8;
const MAX_K = 14;
const clampK = (k: number) => Math.min(MAX_K, Math.max(MIN_K, k));

/** 飞机剪影（机头朝上，约 12.4×13.8 单位），缩放后填入机场圆点 */
const PLANE_PATH =
  'M0,-6 L1.3,-1.6 L6.2,0.9 L6.2,2.3 L1.3,0.9 L1,4.3 L3.1,5.7 L3.1,6.9 L0,6.1 L-3.1,6.9 L-3.1,5.7 L-1,4.3 L-1.3,0.9 L-6.2,2.3 L-6.2,0.9 L-1.3,-1.6 Z';

/** 县域天气染色（仅降水类） */
const PREF_TINT: Partial<Record<Condition, { fill: string; opacity: number }>> = {
  rain: { fill: '#5b8db8', opacity: 0.16 },
  thunder: { fill: '#6b6fa3', opacity: 0.18 },
  snow: { fill: '#ffffff', opacity: 0.42 },
  fog: { fill: '#cfd4cd', opacity: 0.22 },
};
/** 景区锚点圆点按天气着色 */
const DOT_COLOR: Record<Condition, string> = {
  clear: '#dfa94e',
  partly: '#d9c27a',
  cloudy: '#9db3ad',
  fog: '#b9c4bf',
  rain: '#5b8db8',
  snow: '#7fb2bd',
  thunder: '#6b6fa3',
};

interface Props {
  selectedId: string | null;
  focusNonce: number;
  onSelect: (id: string | null) => void;
  locale: Locale;
  t: UIStrings;
  weatherById: Record<string, SpotWeather>;
  weatherByPref: Record<number, SpotWeather>;
  effectsOn: boolean;
  onToggleEffects: () => void;
  /** 温度制式：摄氏 / 华氏 */
  tempUnit: TempUnit;
  onToggleTempUnit: () => void;
  /** 是否显示主要机场标记（默认开） */
  airportsOn: boolean;
  onToggleAirports: () => void;
  /** 当前分区筛选：非 all 时隐藏区外机场 */
  activeRegion: RegionTab;
}

export function JapanMap({
  selectedId,
  focusNonce,
  onSelect,
  locale,
  t,
  weatherById,
  weatherByPref,
  effectsOn,
  onToggleEffects,
  tempUnit,
  onToggleTempUnit,
  airportsOn,
  onToggleAirports,
  activeRegion,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [view, setViewState] = useState<View>({ k: 1, x: 0, y: 0 });
  const viewRef = useRef(view);
  const [size, setSize] = useState({ w: 900, h: 640 });
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [hoverPref, setHoverPref] = useState<number | null>(null);
  const [pinnedPref, setPinnedPref] = useState<number | null>(null);
  const [hoverAirport, setHoverAirport] = useState<string | null>(null);
  const [selectedAirport, setSelectedAirport] = useState<string | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const moved = useRef(0);
  const pinch = useRef<{ dist: number; view: View; anchor: { x: number; y: number } } | null>(null);
  const animId = useRef(0);

  /** 按当前制式格式化温度 */
  const fmtTemp = (c: number) => (tempUnit === 'C' ? `${c}°C` : `${Math.round((c * 9) / 5 + 32)}°F`);

  /** 当前可见区域（未缩放的 viewBox 坐标系，含 meet 留白扩大的部分） */
  const visibleRect = () => {
    const r = svgRef.current!.getBoundingClientRect();
    const s = Math.min(r.width / VB.w, r.height / VB.h);
    const visW = r.width / s;
    const visH = r.height / s;
    return { minX: VB.x + VB.w / 2 - visW / 2, minY: VB.y + VB.h / 2 - visH / 2, w: visW, h: visH };
  };
  /** 默认钳制到合法平移范围（地图不会被拖出窗口）；raw=true 仅拖动中允许越界，松手回弹 */
  const setView = (v: View, raw = false) => {
    let nv = v;
    if (!raw && svgRef.current) {
      try {
        nv = clampPan(v, visibleRect());
      } catch {
        nv = v;
      }
    }
    viewRef.current = nv;
    setViewState(nv);
  };

  const metrics = () => {
    const r = svgRef.current!.getBoundingClientRect();
    const s = Math.min(r.width / VB.w, r.height / VB.h);
    return { s, ox: (r.width - VB.w * s) / 2, oy: (r.height - VB.h * s) / 2 };
  };
  const toWorld = (cx: number, cy: number, v: View) => {
    const r = svgRef.current!.getBoundingClientRect();
    const { s, ox, oy } = metrics();
    const ux = (cx - r.left - ox) / s + VB.x;
    const uy = (cy - r.top - oy) / s + VB.y;
    return { x: (ux - v.x) / v.k, y: (uy - v.y) / v.k, ux, uy };
  };
  const toScreen = (wx: number, wy: number, v: View) => {
    const { s, ox, oy } = metrics();
    return { x: ox + (wx * v.k + v.x - VB.x) * s, y: oy + (wy * v.k + v.y - VB.y) * s };
  };

  const zoomAtWorld = (w: { x: number; y: number }, ux: number, uy: number, newK: number) => {
    const k = clampK(newK);
    setView({ k, x: ux - w.x * k, y: uy - w.y * k });
  };

  const animateTo = (target: View, dur = 650) => {
    if (document.hidden) {
      // 后台标签 rAF 被暂停时直接落位，避免回弹/聚焦不生效
      setView(target);
      return;
    }
    const id = ++animId.current;
    const from = { ...viewRef.current };
    const t0 = performance.now();
    let done = false;
    // 兜底：窗口被遮挡时 rAF 可能长期不触发，超时强制落位，避免地图停在越界位置
    const timer = setTimeout(() => {
      if (!done && animId.current === id) {
        done = true;
        setView(target);
      }
    }, dur + 300);
    const step = (now: number) => {
      if (done || animId.current !== id) return;
      const t = Math.min(1, (now - t0) / dur);
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setView({
        k: from.k + (target.k - from.k) * e,
        x: from.x + (target.x - from.x) * e,
        y: from.y + (target.y - from.y) * e,
      });
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        done = true;
        clearTimeout(timer);
      }
    };
    requestAnimationFrame(step);
  };

  useEffect(() => {
    if (!selectedId) return;
    const a = attractions.find((s) => s.id === selectedId);
    if (!a) return;
    const [wx, wy] = spotXY(a);
    const k = Math.max(4, viewRef.current.k);
    animateTo({ k, x: VB.x + VB.w / 2 - wx * k, y: VB.y + VB.h / 2 - wy * k });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, focusNonce]);

  useEffect(() => {
    const el = wrapRef.current!;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      setSize({ w: r.width, h: r.height });
      if (svgRef.current) setView(viewRef.current); // 尺寸变化后重新钳制
    });
    ro.observe(el);
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      animId.current++;
      const v = viewRef.current;
      const w = toWorld(e.clientX, e.clientY, v);
      zoomAtWorld(w, w.ux, w.uy, v.k * Math.exp(-e.deltaY * 0.0016));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      ro.disconnect();
      el.removeEventListener('wheel', onWheel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    try {
      (e.target as Element).setPointerCapture?.(e.pointerId);
    } catch {
      /* 合成/异常指针忽略捕获失败 */
    }
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    animId.current++;
    if (pointers.current.size === 1) moved.current = 0;
    if (pointers.current.size === 2) {
      const [p1, p2] = [...pointers.current.values()];
      const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
      pinch.current = {
        dist: Math.hypot(p1.x - p2.x, p1.y - p2.y),
        view: { ...viewRef.current },
        anchor: toWorld(mid.x, mid.y, viewRef.current),
      };
    }
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const v = viewRef.current;
    if (pointers.current.size === 2 && pinch.current) {
      const [p1, p2] = [...pointers.current.values()];
      const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
      const { ux, uy } = toWorld(mid.x, mid.y, v);
      zoomAtWorld(pinch.current.anchor, ux, uy, pinch.current.view.k * (dist / pinch.current.dist));
      moved.current = 99;
      return;
    }
    if (pointers.current.size === 1) {
      const { s } = metrics();
      moved.current += Math.abs(e.movementX) + Math.abs(e.movementY);
      setView({ ...v, x: v.x + e.movementX / s, y: v.y + e.movementY / s }, true);
    }
  };
  const endPointer = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    // 松手回弹：越界拖拽平滑拉回合法（已钳制）位置，地图不丢失在窗口外
    if (pointers.current.size === 0 && moved.current >= 6 && svgRef.current) {
      try {
        animateTo(clampPan(viewRef.current, visibleRect()), 480);
      } catch {
        /* ignore */
      }
    }
  };
  const isClick = () => moved.current < 6;

  const zoomCenter = (factor: number) => {
    const el = wrapRef.current!;
    const r = el.getBoundingClientRect();
    const v = viewRef.current;
    const w = toWorld(r.left + r.width / 2, r.top + r.height / 2, v);
    const nk = clampK(v.k * factor);
    animateTo({ k: nk, x: w.ux - w.x * nk, y: w.uy - w.y * nk }, 320);
  };
  const resetView = () => animateTo({ k: 1, x: 0, y: 0 });

  /* ---------- 天气窗口焦点：悬停 > 选中 > 视口中心最近景区 ---------- */
  const { k, x, y } = view;
  const hoverSpot: Attraction | null = attractions.find((a) => a.id === hoverId) ?? null;
  const selectedSpot: Attraction | null = attractions.find((a) => a.id === selectedId) ?? null;
  const centerLatLon = latLonFromXY((VB.x + VB.w / 2 - x) / k, (VB.y + VB.h / 2 - y) / k);
  const nearestSpot = attractions.reduce((best, a) => {
    const d = Math.hypot(a.latitude - centerLatLon.latitude, (a.longitude - centerLatLon.longitude) * 0.8);
    return !best || d < best.d ? { a, d } : best;
  }, null as null | { a: Attraction; d: number })?.a;
  const focusSpot = hoverSpot ?? selectedSpot ?? nearestSpot ?? undefined;
  const focusWeather = focusSpot ? weatherById[focusSpot.id] : undefined;

  const prefShown = hoverPref ?? pinnedPref;
  const prefInfo = prefShown ? prefectures.find((p) => p.code === prefShown) : null;
  const airportSel: Airport | null = selectedAirport
    ? airports.find((a) => a.iata === selectedAirport) ?? null
    : null;
  const announceText = selectedSpot
    ? locale === 'zh'
      ? `已选择 ${localizedName(selectedSpot, locale)}`
      : `Selected ${localizedName(selectedSpot, locale)}`
    : airportSel
      ? locale === 'zh'
        ? `已选择 ${localizedAirportName(airportSel, locale)}`
        : `Selected ${localizedAirportName(airportSel, locale)}`
      : '';
  const tooltipPos = (() => {
    if (!hoverSpot) return null;
    const [wx, wy] = spotXY(hoverSpot);
    const p = toScreen(wx, wy, view);
    const flipX = p.x > size.w - 260;
    return {
      left: Math.min(Math.max(8, flipX ? p.x - 248 : p.x + 18), Math.max(8, size.w - 240)),
      top: Math.min(Math.max(8, p.y - 40), Math.max(8, size.h - 170)),
    };
  })();

  const condLabel = (c: Condition) =>
    c === 'clear' ? t.condClear : c === 'partly' ? t.condPartly : c === 'cloudy' ? t.condCloudy
    : c === 'fog' ? t.condFog : c === 'rain' ? t.condRain : c === 'snow' ? t.condSnow : t.condThunder;

  return (
    <div
      ref={wrapRef}
      className="map-wrap"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endPointer}
      onPointerCancel={endPointer}
    >
      <svg
        ref={svgRef}
        className="atlas-svg"
        viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
        preserveAspectRatio="xMidYMid meet"
        role="application"
        aria-label={t.mapLabel}
      >
        <defs>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e3efe6" />
            <stop offset="55%" stopColor="#d5e8e0" />
            <stop offset="100%" stopColor="#c9dfd9" />
          </linearGradient>
        </defs>
        <rect
          x={VB.x - 4000}
          y={VB.y - 4000}
          width={VB.w + 8000}
          height={VB.h + 8000}
          fill="url(#sea)"
          onClick={() => {
            if (isClick()) {
              onSelect(null);
              setPinnedPref(null);
              setSelectedAirport(null);
            }
          }}
        />
        <g transform={`translate(${x} ${y}) scale(${k})`}>
          {/* 第 1 层：都道府县底图 */}
          {prefectures.map((p) => (
            <path
              key={p.code}
              d={prefecturePaths.get(p.code)}
              fill={
                hoverPref === p.code
                  ? '#f7e7c9'
                  : (REGION_COLORS[p.region] ?? DEFAULT_REGION_COLOR)
              }
              stroke={pinnedPref === p.code ? '#c8543f' : '#87a294'}
              strokeWidth={pinnedPref === p.code ? 2.4 : 1.2}
              vectorEffect="non-scaling-stroke"
              strokeLinejoin="round"
              className="pref-path"
              onPointerEnter={() => setHoverPref(p.code)}
              onPointerLeave={() => setHoverPref((c) => (c === p.code ? null : c))}
              onClick={() => {
                if (isClick()) setPinnedPref(p.code);
              }}
            />
          ))}
          {/* 第 1.5 层：按县天气染色（雨/雪/雷/雾） */}
          {prefectures.map((p) => {
            const w = weatherByPref[p.code];
            const tint = w ? PREF_TINT[w.condition] : undefined;
            if (!tint) return null;
            return (
              <path
                key={`tint-${p.code}`}
                d={prefecturePaths.get(p.code)}
                fill={tint.fill}
                fillOpacity={tint.opacity}
                stroke="none"
                pointerEvents="none"
              />
            );
          })}
          {/* 第 1.8 层：主要机场（真实经纬度；小圆点+飞机剪影，先于景区渲染，景区插画在其上层可优先点击） */}
          {airportsOn &&
            airports
              .filter(
                (ap) =>
                  activeRegion === 'all' || regionOfPrefecture(ap.prefectureCode) === activeRegion,
              )
              .map((ap) => {
                const [wx, wy] = spotXY(ap);
                const active = ap.iata === hoverAirport || ap.iata === selectedAirport;
                const base = ap.role === 'gateway' ? 9 : 7.5;
                const r = (active ? base + 1.5 : base) / Math.sqrt(k);
                const font = 12.5 / Math.sqrt(k);
                const label =
                  k >= 3 ? `${ap.iata} · ${localizedAirportName(ap, locale)}` : ap.iata;
                return (
                  <g
                    key={`ap-${ap.iata}`}
                    className="airport-marker"
                    role="button"
                    tabIndex={0}
                    aria-label={`${ap.iata} ${localizedAirportName(ap, locale)}`}
                    onPointerEnter={() => setHoverAirport(ap.iata)}
                    onPointerLeave={() => setHoverAirport((c) => (c === ap.iata ? null : c))}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isClick()) setSelectedAirport((c) => (c === ap.iata ? null : ap.iata));
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedAirport(ap.iata);
                      }
                    }}
                  >
                    <circle cx={wx} cy={wy} r={Math.max(r * 1.8, 22 / k)} fill="transparent" stroke="none" />
                    <circle
                      cx={wx}
                      cy={wy}
                      r={r}
                      fill={active ? '#c8543f' : '#33524e'}
                      stroke="#fff8ea"
                      strokeWidth={1.6 / Math.sqrt(k)}
                    />
                    <path
                      d={PLANE_PATH}
                      transform={`translate(${wx} ${wy}) scale(${r / 6.5})`}
                      fill="#fff8ea"
                    />
                    {(k >= 1.7 || active) && (
                      <text
                        x={wx}
                        y={wy + r + font}
                        textAnchor="middle"
                        fontSize={font}
                        fontWeight={600}
                        fill="#33524e"
                        stroke="#f3ecd9"
                        strokeWidth={3 / Math.sqrt(k)}
                        style={{ paintOrder: 'stroke', pointerEvents: 'none' }}
                      >
                        {label}
                      </text>
                    )}
                  </g>
                );
              })}
          {/* 第 2 层：景观插画（经纬度定位，屏幕尺寸随缩放根号增长） */}
          {visibleAttractions(k, selectedId).map((a) => {
            const [wx, wy] = spotXY(a);
            const active = a.id === hoverId || a.id === selectedId;
            const ill = (74 / Math.sqrt(k)) * (active ? 1.12 : 1);
            const font = (16 / Math.sqrt(k)) * (active ? 1.1 : 1);
            const w = weatherById[a.id];
            return (
              <g key={a.id}>
                {active && (
                  <circle cx={wx} cy={wy} r={46 / Math.sqrt(k)} fill="#c8543f" opacity="0.14" stroke="none" />
                )}
                <circle
                  cx={wx}
                  cy={wy}
                  r={5.5 / Math.sqrt(k)}
                  fill={w ? DOT_COLOR[w.condition] : '#c8543f'}
                  stroke="#fff8ea"
                  strokeWidth={2 / Math.sqrt(k)}
                />
                <g
                  transform={`translate(${wx + a.offset[0]} ${wy + a.offset[1]}) scale(${ill / 88})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${localizedName(a, locale)}（${a.nameJa}）`}
                  className="spot-illus"
                  onPointerEnter={() => setHoverId(a.id)}
                  onPointerLeave={() => setHoverId((c) => (c === a.id ? null : c))}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isClick()) onSelect(a.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelect(a.id);
                    }
                  }}
                >
                  <IllustrationScene kind={a.illustration} />
                </g>
                {(labelVisible(a, k) || active) && (
                  <text
                    x={wx + a.offset[0]}
                    y={wy + a.offset[1] - ill * 0.72 - 8 / Math.sqrt(k)}
                    textAnchor="middle"
                    fontSize={font}
                    fontWeight={active ? 700 : 600}
                    fill="#33524e"
                    stroke="#f3ecd9"
                    strokeWidth={3.5 / Math.sqrt(k)}
                    style={{ paintOrder: 'stroke', pointerEvents: 'none' }}
                  >
                    {localizedName(a, locale)}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>

      {focusWeather && (
        <WeatherEffects
          condition={focusWeather.condition}
          windKmh={focusWeather.windKmh}
          windDir={focusWeather.windDir}
          intensity={focusWeather.intensity}
          enabled={effectsOn}
        />
      )}

      {prefInfo && !hoverSpot && (
        <div className="pref-chip">
          {prefInfo.name} <span>{localizedRegion(prefInfo.region, locale)}</span>
        </div>
      )}

      {airportSel && (
        <div className="airport-panel">
          <button
            type="button"
            className="airport-close"
            onClick={() => setSelectedAirport(null)}
            aria-label={t.airportClose}
          >
            ×
          </button>
          <div className="airport-panel-code">{airportSel.iata}</div>
          <div className="airport-panel-name">{localizedAirportName(airportSel, locale)}</div>
          <div className="airport-panel-meta">
            {t.airportBadge} ·{' '}
            {airportSel.intl
              ? locale === 'zh'
                ? '国际'
                : 'International'
              : locale === 'zh'
                ? '国内'
                : 'Domestic'}{' '}
            ·{' '}
            {prefectures.find((p) => p.code === airportSel.prefectureCode)?.name ?? ''} ·{' '}
            {airportSel.latitude.toFixed(2)}°N, {airportSel.longitude.toFixed(2)}°E
          </div>
          {airportSel.nearbySpotIds?.length ? (
            <div className="airport-panel-nearby">
              {locale === 'zh' ? '附近景点：' : 'Nearby: '}
              {airportSel.nearbySpotIds
                .map((id) => attractions.find((a) => a.id === id))
                .filter((a): a is Attraction => Boolean(a))
                .map((a) => localizedName(a, locale))
                .join(locale === 'zh' ? '、' : ', ')}
            </div>
          ) : null}
        </div>
      )}

      {hoverSpot && tooltipPos && (
        <div className="spot-tooltip" style={{ left: tooltipPos.left, top: tooltipPos.top }}>
          <svg viewBox="-46 -62 92 70" className="tip-illus" aria-hidden>
            <IllustrationScene kind={hoverSpot.illustration} />
          </svg>
          <div className="tip-body">
            <strong>
              {localizedName(hoverSpot, locale)} <span className="tip-ja">{hoverSpot.nameJa}</span>
            </strong>
            <p>{localizedDescription(hoverSpot, locale)}</p>
            {weatherById[hoverSpot.id] && (
              <small className="tip-weather">
                <WeatherIcon condition={weatherById[hoverSpot.id].condition} size={14} />
                {condLabel(weatherById[hoverSpot.id].condition)} {fmtTemp(weatherById[hoverSpot.id].tempC)}
              </small>
            )}
            <small className="tip-action">{t.clickToOpen}</small>
          </div>
        </div>
      )}

      {focusSpot && (
        <div className="weather-window">
          <div className="weather-window-title">
            {t.weatherWindow} · {localizedName(focusSpot, locale)}
          </div>
          {focusWeather ? (
            <>
              <div className="weather-window-main">
                <WeatherIcon condition={focusWeather.condition} size={34} />
                <span className="weather-temp">{fmtTemp(focusWeather.tempC)}</span>
                <span className="weather-cond">{condLabel(focusWeather.condition)}</span>
              </div>
              <div className="weather-window-meta">
                <span className="wind-arrow" style={{ transform: `rotate(${focusWeather.windDir ?? 270}deg)` }} aria-hidden>
                  ↑
                </span>
                {t.wind} {focusWeather.windKmh} km/h ·{' '}
                {focusWeather.source === 'live' ? t.sourceLive : t.sourceDemo}
              </div>
            </>
          ) : (
            <div className="weather-window-meta">{t.weatherUnavailable}</div>
          )}
          <div className="map-switches">
            <button
              type="button"
              className={effectsOn ? 'map-switch on' : 'map-switch'}
              role="switch"
              aria-checked={effectsOn}
              onClick={onToggleEffects}
              aria-label={t.effectsToggleLabel}
            >
              <span className="map-switch-track" aria-hidden>
                <span className="map-switch-knob" />
              </span>
              <span className="map-switch-text">{effectsOn ? t.effectsOn : t.effectsOff}</span>
            </button>
            <button
              type="button"
              className={tempUnit === 'F' ? 'map-switch on' : 'map-switch'}
              role="switch"
              aria-checked={tempUnit === 'F'}
              onClick={onToggleTempUnit}
              aria-label={t.tempUnitLabel}
            >
              <span className="map-switch-track" aria-hidden>
                <span className="map-switch-knob" />
              </span>
              <span className="map-switch-text">{tempUnit === 'C' ? '°C' : '°F'}</span>
            </button>
          </div>
        </div>
      )}

      <div
        aria-live="polite"
        role="status"
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          overflow: 'hidden',
          clip: 'rect(0 0 0 0)',
          clipPath: 'inset(50%)',
          whiteSpace: 'nowrap',
        }}
      >
        {announceText}
      </div>
      <div className="zoom-controls">
        <button
          type="button"
          onClick={onToggleAirports}
          aria-pressed={airportsOn}
          aria-label={airportsOn ? t.hideAirports : t.showAirports}
          title={`${airportsOn ? t.hideAirports : t.showAirports} (${airports.length})`}
          className={airportsOn ? 'airport-toggle on' : 'airport-toggle'}
        >
          ✈
        </button>
        <button type="button" onClick={() => zoomCenter(1.45)} aria-label={t.zoomIn}>
          +
        </button>
        <button type="button" onClick={() => zoomCenter(1 / 1.45)} aria-label={t.zoomOut}>
          −
        </button>
        <button type="button" onClick={resetView} aria-label={t.resetView} className="zoom-reset">
          {t.fullMap}
        </button>
      </div>
      <div className="zoom-level">× {k.toFixed(1)}</div>
    </div>
  );
}
