import { useEffect, useRef } from 'react';
import type { Condition } from '../lib/weather';

/** 小型天气图标（线条 SVG，统一墨绿）：晴/多云/阴/雾/雨/雪/雷雨 */
export function WeatherIcon({ condition, size = 18 }: { condition: Condition; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    'aria-hidden': true,
  };
  const cloud = <path d="M7 18h9a4 4 0 0 0 .6-7.96A5.5 5.5 0 0 0 6.2 12 3.5 3.5 0 0 0 7 18Z" />;
  switch (condition) {
    case 'clear':
      return (
        <svg {...common} className="wicon-clear">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
        </svg>
      );
    case 'partly':
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <path d="M9 3v1M4 8h1M5.5 4.5l.7.7" />
          {cloud}
        </svg>
      );
    case 'cloudy':
      return (
        <svg {...common}>
          <path d="M6 15h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 6 9.5 3.8 3.8 0 0 0 6 15Z" />
          <path d="M9 19h8" opacity="0.6" />
        </svg>
      );
    case 'fog':
      return (
        <svg {...common}>
          {cloud}
          <path d="M7 20h10M9 22h6" opacity="0.7" />
        </svg>
      );
    case 'rain':
      return (
        <svg {...common}>
          {cloud}
          <path d="M9 20l-1 2M13 20l-1 2M17 20l-1 2" stroke="#5b8db8" />
        </svg>
      );
    case 'snow':
      return (
        <svg {...common}>
          {cloud}
          <path d="M9 20v.01M13 21v.01M17 20v.01M11 22v.01" strokeWidth="2.6" stroke="#7fb2bd" />
        </svg>
      );
    case 'thunder':
      return (
        <svg {...common}>
          {cloud}
          <path d="M12 19l-2 3h3l-1.5 3" stroke="#c8543f" strokeLinejoin="round" />
        </svg>
      );
  }
}

interface Particle {
  x: number;
  y: number;
  s: number;
  v: number;
  ph: number;
}

/**
 * 地图窗口天气特效层（Canvas）：雨丝（随风倾斜）、飘雪、阵风流线与飘尘、雷电闪光、晴日光尘。
 * 强度由天气决定；prefers-reduced-motion 时不渲染。
 */
export function WeatherEffects({
  condition,
  windKmh,
  windDir = 270,
  intensity,
  enabled,
}: {
  condition: Condition;
  windKmh: number;
  /** 气象风向（来源方位，0=北）：粒子沿真实风向的反方向（去向）运动 */
  windDir?: number;
  intensity: 1 | 2;
  enabled: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      const r = canvas.parentElement?.getBoundingClientRect();
      w = r?.width ?? canvas.clientWidth;
      h = r?.height ?? canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };
    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const count =
      condition === 'rain' || condition === 'thunder'
        ? (intensity === 2 ? 170 : 90)
        : condition === 'snow'
          ? (intensity === 2 ? 150 : 80)
          : condition === 'clear' || condition === 'partly'
            ? 26
            : 36;
    const parts: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * 1200,
      y: Math.random() * 800,
      s: 0.6 + Math.random() * 1.6,
      v: 0.6 + Math.random() * 1.4,
      ph: Math.random() * Math.PI * 2,
    }));
    // 飘尘粒子（仅晴/多云/阴使用）：随风去向飘动的小点
    const dust: Particle[] = Array.from({ length: 34 }, () => ({
      x: Math.random() * 1200,
      y: Math.random() * 800,
      s: 0.5 + Math.random() * 1.1,
      v: 0.6 + Math.random() * 1.4,
      ph: Math.random() * Math.PI * 2,
    }));
    const wind = Math.min(1, windKmh / 45); // 0..1
    // 来向方位 → 去向单位向量（画布：x 右、y 下；0°=北）
    const toRad = (((windDir + 180) % 360) * Math.PI) / 180;
    const wx = Math.sin(toRad);
    const wy = -Math.cos(toRad);
    let raf = 0;
    let flash = 0;
    let frame = 0;

    const tick = () => {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);
      const W = w || 800;
      const H = h || 600;

      if (condition === 'rain' || condition === 'thunder') {
        ctx.strokeStyle = 'rgba(91,141,184,0.55)';
        ctx.lineWidth = 1.1;
        const slantX = wx * (3 + wind * 11); // 横向倾斜由真实风向决定
        const slantY = 13 + Math.max(0, wy) * 4 * wind;
        ctx.beginPath();
        for (const p of parts) {
          p.y += 9 * p.v;
          p.x += slantX * 0.55 * p.v;
          if (p.y > H + 20) {
            p.y = -20;
            p.x = Math.random() * (W + 100) - 50;
          }
          if (p.x > W + 24) p.x = -12;
          if (p.x < -24) p.x = W + 12;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - slantX, p.y + slantY * p.v);
        }
        ctx.stroke();
        if (condition === 'thunder') {
          if (flash > 0) {
            ctx.fillStyle = `rgba(230,235,255,${(flash / 9) * 0.22})`;
            ctx.fillRect(0, 0, W, H);
            flash--;
          } else if (Math.random() < 0.004) {
            flash = 9;
          }
        }
      } else if (condition === 'snow') {
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.strokeStyle = 'rgba(120,150,160,0.35)';
        for (const p of parts) {
          p.y += 1.5 * p.v + Math.max(0, wy) * wind * 1.4;
          p.x += Math.sin(frame * 0.02 + p.ph) * 0.7 + wx * (0.4 + wind * 2.4);
          if (p.y > H + 8) {
            p.y = -8;
            p.x = Math.random() * (W + 60) - 30;
          }
          if (p.x > W + 10) p.x = -6;
          if (p.x < -10) p.x = W + 6;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.s * 1.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      } else if (condition === 'fog') {
        ctx.fillStyle = 'rgba(235,238,232,0.10)';
        for (let i = 0; i < 5; i++) {
          const y = ((frame * (0.25 + wind * 0.5) + i * 170) % (H + 180)) - 90;
          ctx.beginPath();
          ctx.ellipse(W * 0.5 + Math.sin(frame * 0.004 + i) * 60, y, W * 0.62, 34, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // 晴/多云/阴：长阵风流线 + 飘尘，沿真实风去向流动，明显区别于雨的短斜线
        ctx.strokeStyle = `rgba(95,122,115,${0.08 + wind * 0.20})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (const p of parts) {
          const sp = (1.6 + wind * 8) * p.v;
          p.x += wx * sp;
          p.y += wy * sp * 0.5 + Math.sin(frame * 0.02 + p.ph) * 0.5;
          if (p.x > W + 180 || p.x < -180 || p.y > H + 80 || p.y < -80) {
            p.x = wx > 0 ? -170 : W + 170;
            if (Math.abs(wx) < 0.3) p.x = Math.random() * W;
            p.y = Math.random() * H;
          }
          const len = 90 + wind * 170 + p.s * 40;
          const sway = Math.sin(frame * 0.03 + p.ph) * (6 + wind * 12);
          ctx.moveTo(p.x, p.y);
          ctx.bezierCurveTo(
            p.x + (wx * len) / 3,
            p.y + (wy * len) / 6 + sway,
            p.x + (wx * len * 2) / 3,
            p.y + (wy * len) / 3 - sway,
            p.x + wx * len,
            p.y + (wy * len) * 0.5,
          );
        }
        ctx.stroke();
        // 飘尘：随风去向飘动、带轻微起伏的小点
        ctx.fillStyle = `rgba(120,140,130,${0.16 + wind * 0.26})`;
        for (const p of dust) {
          const sp = (1.2 + wind * 6) * p.v;
          p.x += wx * sp;
          p.y += wy * sp * 0.5 + Math.sin(frame * 0.04 + p.ph) * 0.8;
          if (p.x > W + 12) p.x = -8;
          if (p.x < -12) p.x = W + 8;
          if (p.y > H + 10) p.y = -6;
          if (p.y < -10) p.y = H + 6;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.s * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
        if (condition === 'clear') {
          const g = ctx.createRadialGradient(W * 0.82, H * 0.08, 10, W * 0.82, H * 0.08, 260);
          g.addColorStop(0, 'rgba(255,244,200,0.28)');
          g.addColorStop(1, 'rgba(255,244,200,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, W, H);
        }
      }
      ctx.restore();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [condition, windKmh, windDir, intensity, enabled]);

  if (!enabled) return null;
  return <canvas ref={ref} className="weather-canvas" aria-hidden="true" />;
}
