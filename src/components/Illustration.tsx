/**
 * 统一风格景观插画（矢量、透明背景）。美术规范：
 * 米白 / 青绿 / 朱红 / 浅蓝 / 暖黄，统一墨线描边、接地柔影、归一化画幅（约 88×62，地面 y=0）。
 * 通过 attractions.json 的 illustration 键引用，后续可替换为同风格位图而不动地图代码。
 */
const INK = '#3d5a52';
const PINE = '#5e8c6a';
const PINE_D = '#3f6b4f';
const SHU = '#c8543f';
const SHU_L = '#d4694a';
const ROOF = '#46606e';
const SKY = '#a8c8d8';
const SAND = '#e8d9b0';
const WATER = '#7fb2bd';
const WOOD = '#8a6a4a';
const THATCH = '#9c7c50';
const WALL = '#f6ecd7';

const Ground = () => <ellipse cx="0" cy="2" rx="40" ry="5" fill={INK} opacity="0.14" stroke="none" />;

/** 松树小景 */
const Pine = ({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 L-2 -10 L2 -10 Z" fill={WOOD} />
    <ellipse cx="0" cy="-16" rx="10" ry="7" fill={PINE_D} />
    <ellipse cx="-6" cy="-12" rx="7" ry="5" fill={PINE} />
    <ellipse cx="6" cy="-12" rx="7" ry="5" fill={PINE} />
  </g>
);

const Waves = ({ y = 0, color = WATER }: { y?: number; color?: string }) => (
  <g transform={`translate(0 ${y})`} fill="none" stroke={color} strokeWidth="2">
    <path d="M-40 0 q6 -4 12 0 t12 0 t12 0 t12 0" />
    <path d="M-34 5 q6 -4 12 0 t12 0 t12 0 t12 0" opacity="0.6" />
  </g>
);

function Sapporo() {
  return (
    <>
      <Ground />
      <path d="M-42 -2 L-18 -34 L-4 -20 L8 -38 L26 -18 L42 -2 Z" fill={SKY} opacity="0.75" />
      <path d="M8 -38 L2 -30 L6 -28 L10 -31 L15 -27 L20 -31 Z" fill="#fbf7ec" />
      <g fill={WALL}>
        <path d="M-6 0 L-2 -30 L2 -30 L6 0 Z" />
        <rect x="-7" y="-34" width="14" height="6" fill={PINE} />
        <path d="M0 -34 L0 -46 M-2 -43 L2 -43" stroke={INK} strokeWidth="2" fill="none" />
        <path d="M-4 -22 L4 -22 M-5 -14 L5 -14 M-6 -6 L6 -6" stroke={PINE_D} strokeWidth="1.6" fill="none" />
      </g>
      <Pine x={-22} y={0} s={1.15} />
      <Pine x={24} y={0} s={0.9} />
      <ellipse cx="-30" cy="-1" rx="10" ry="3" fill="#fbf7ec" />
      <ellipse cx="32" cy="-1" rx="9" ry="3" fill="#fbf7ec" />
    </>
  );
}

function Furano() {
  return (
    <>
      <Ground />
      <path d="M-44 -6 Q-20 -30 4 -24 T44 -12 L44 0 L-44 0 Z" fill={PINE} opacity="0.55" />
      <path d="M-44 -4 Q-10 -12 16 -8 T44 -4 L44 2 L-44 2 Z" fill="#9a86b8" />
      <path d="M-44 1 Q0 -5 44 1 L44 4 L-44 4 Z" fill="#b3a1cc" />
      <path d="M-30 -2 Q0 -7 30 -2 M-24 0 Q0 -4 24 0" fill="none" stroke="#7d6a9e" strokeWidth="1.4" />
      <g>
        <rect x="14" y="-20" width="18" height="12" fill={SHU_L} />
        <path d="M12 -20 L23 -28 L34 -20 Z" fill="#a8573f" />
        <rect x="20" y="-14" width="6" height="6" fill={WALL} />
      </g>
      <circle cx="-30" cy="-34" r="6" fill="#dfa94e" stroke="none" opacity="0.9" />
    </>
  );
}

function Matsushima() {
  return (
    <>
      <Ground />
      <path d="M-42 0 Q0 4 42 0 L42 5 L-42 5 Z" fill={WATER} stroke="none" />
      <Waves y={2} />
      <g>
        <ellipse cx="-22" cy="-12" rx="14" ry="6" fill={PINE_D} />
        <path d="M-24 -12 L-22 -4 L-20 -12" fill={WOOD} />
        <ellipse cx="18" cy="-9" rx="11" ry="5" fill={PINE} />
        <path d="M16 -9 L18 -3 L20 -9" fill={WOOD} />
        <ellipse cx="2" cy="-18" rx="9" ry="4.5" fill={PINE_D} />
      </g>
      <path d="M-38 -2 Q-14 -14 8 -3" fill="none" stroke={SHU} strokeWidth="3" />
    </>
  );
}

function Tokyo() {
  return (
    <>
      <Ground />
      <g fill={SKY} opacity="0.7">
        <rect x="-38" y="-26" width="10" height="26" />
        <rect x="-26" y="-18" width="8" height="18" />
        <rect x="24" y="-30" width="11" height="30" />
        <rect x="34" y="-20" width="8" height="20" />
      </g>
      <g>
        <path d="M-8 0 L0 -40 L8 0 M-5 -12 L5 -12 M-3 -24 L3 -24" fill="none" stroke={SHU_L} strokeWidth="2.6" />
        <rect x="-6" y="-42" width="12" height="4" fill={SHU} />
        <path d="M0 -42 L0 -50" stroke={INK} strokeWidth="2" />
      </g>
      <Pine x={-18} y={0} s={0.8} />
      <path d="M26 -2 q4 -3 8 0 t8 0" fill="none" stroke={WATER} strokeWidth="2" />
    </>
  );
}

function Fuji() {
  return (
    <>
      <Ground />
      <path d="M-42 0 L-6 -44 L30 0 Z" fill="#7d9db3" />
      <path d="M-6 -44 L-15 -32 L-10 -29 L-5 -32 L0 -28 L5 -31 L9 -34 Z" fill="#fbf7ec" />
      <path d="M-14 -22 Q-6 -18 2 -22 M-8 -13 Q-2 -10 4 -13" fill="none" stroke={SKY} strokeWidth="2" opacity="0.8" />
      <ellipse cx="16" cy="-3" rx="24" ry="4" fill={WATER} stroke="none" opacity="0.85" />
      <path d="M22 -4 l4 -6 l4 6 Z" fill={SKY} />
      <Pine x={-30} y={0} s={1.2} />
      <Pine x={34} y={0} s={0.85} />
    </>
  );
}

function Shirakawago() {
  const house = (x: number, s: number) => (
    <g transform={`translate(${x} 0) scale(${s})`}>
      <path d="M-16 0 L0 -30 L16 0 Z" fill={THATCH} />
      <path d="M-16 0 L0 -30 L16 0" fill="none" stroke={INK} strokeWidth="1.6" />
      <path d="M-8 -12 L-4 -12 L-4 -4 L-8 -4 Z M4 -12 L8 -12 L8 -4 L4 -4 Z" fill={WALL} stroke="none" />
      <rect x="-9" y="-6" width="18" height="6" fill={WALL} />
    </g>
  );
  return (
    <>
      <ellipse cx="0" cy="2" rx="42" ry="5" fill="#fbf7ec" stroke={INK} strokeWidth="1" />
      {house(-16, 1.05)}
      {house(14, 0.85)}
      <Pine x={-34} y={0} s={1.1} />
      <circle cx="28" cy="-38" r="5" fill="#dfa94e" stroke="none" opacity="0.85" />
    </>
  );
}

function PagodaTiers({ x, tiers, base, w0 }: { x: number; tiers: number; base: number; w0: number }) {
  const rows = [];
  let y = base;
  let w = w0;
  for (let i = 0; i < tiers; i++) {
    const h = 7;
    rows.push(
      <g key={i}>
        <rect x={x - w / 2} y={y - h} width={w} height={h} fill={i % 2 ? WALL : '#e9dcc0'} />
        <path d={`M${x - w / 2 - 4} ${y - h} L${x} ${y - h - 4} L${x + w / 2 + 4} ${y - h} Z`} fill={ROOF} />
      </g>,
    );
    y -= h + 4;
    w *= 0.82;
  }
  rows.push(<path key="s" d={`M${x} ${y} L${x} ${y - 8}`} stroke={INK} strokeWidth="1.8" fill="none" />);
  return <>{rows}</>;
}

function Kyoto() {
  return (
    <>
      <Ground />
      <PagodaTiers x={-8} tiers={5} base={0} w0={26} />
      <g>
        <path d="M18 0 L20 -18 L22 -18 L24 0 Z" fill={WOOD} />
        <ellipse cx="21" cy="-24" rx="13" ry="9" fill={SHU_L} />
        <ellipse cx="12" cy="-19" rx="8" ry="6" fill="#dfa94e" />
        <ellipse cx="30" cy="-19" rx="8" ry="6" fill={SHU} />
      </g>
      <Pine x={-30} y={0} s={0.9} />
    </>
  );
}

function Osaka() {
  return (
    <>
      <Ground />
      <path d="M-22 0 L-16 -14 L16 -14 L22 0 Z" fill="#9db3ad" />
      <g>
        <rect x="-13" y="-24" width="26" height="10" fill={WALL} />
        <rect x="-10" y="-33" width="20" height="9" fill={WALL} />
        <rect x="-7" y="-41" width="14" height="8" fill={WALL} />
        <path d="M-16 -24 L0 -30 L16 -24 Z" fill={PINE} />
        <path d="M-13 -33 L0 -38 L13 -33 Z" fill={PINE} />
        <path d="M-10 -41 L0 -46 L10 -41 Z" fill={PINE_D} />
        <circle cx="-4" cy="-44" r="1.6" fill="#dfa94e" stroke="none" />
        <circle cx="4" cy="-44" r="1.6" fill="#dfa94e" stroke="none" />
      </g>
      <path d="M-40 -1 Q0 3 40 -1 L40 4 L-40 4 Z" fill={WATER} stroke="none" />
      <Pine x={-28} y={-2} s={1.1} />
    </>
  );
}

function Nara() {
  return (
    <>
      <Ground />
      <PagodaTiers x={-26} tiers={3} base={-2} w0={16} />
      <g>
        <path d="M-4 -12 L14 -12 L16 -4 L-2 -4 Z" fill={WOOD} />
        <path d="M10 -12 L16 -22 L22 -20 L16 -10 Z" fill={WOOD} />
        <ellipse cx="23" cy="-20" rx="5" ry="4" fill={WOOD} />
        <path d="M21 -24 L19 -28 M25 -24 L27 -28" stroke={INK} strokeWidth="1.6" fill="none" />
        <path d="M-2 -4 L-3 0 M2 -4 L2 0 M12 -4 L12 0 M15 -4 L16 0" stroke={WOOD} strokeWidth="2.2" fill="none" />
        <path d="M-4 -9 L-7 -5" stroke={WOOD} strokeWidth="2" fill="none" />
        <circle cx="4" cy="-9" r="1.4" fill={WALL} stroke="none" />
        <circle cx="9" cy="-8" r="1.4" fill={WALL} stroke="none" />
        <circle cx="24" cy="-19" r="1.1" fill={INK} stroke="none" />
      </g>
      <g fill="#9db3ad">
        <rect x="28" y="-10" width="4" height="10" />
        <path d="M26 -10 L34 -10 L30 -15 Z" />
      </g>
      <path d="M-14 0 q2 -4 4 0 M-10 0 q2 -4 4 0 M24 0 q2 -4 4 0" fill="none" stroke={PINE_D} strokeWidth="1.5" />
    </>
  );
}

function Miyajima() {
  return (
    <>
      <Ground />
      <path d="M-44 0 Q-16 -34 14 -26 T44 -6 L44 0 Z" fill={PINE} opacity="0.7" />
      <Waves y={1} />
      <g>
        <path d="M-16 -2 L-13 -22 L-10 -2 Z M6 -2 L9 -22 L12 -2 Z" fill={SHU} />
        <path d="M-22 -26 Q-2 -30 18 -26 L18 -22 Q-2 -25 -22 -22 Z" fill={SHU_L} />
        <path d="M-18 -16 Q-2 -18 14 -16 L14 -13 Q-2 -14 -18 -13 Z" fill={SHU} />
        <rect x="-2" y="-18" width="4" height="16" fill={SHU_L} />
      </g>
      <path d="M22 -1 l6 -4 l6 4 Z" fill={WOOD} />
    </>
  );
}

function Fukuoka() {
  return (
    <>
      <Ground />
      <path d="M-6 0 L-2 -38 L10 -38 L14 0 Z" fill="#eef3f1" />
      <path d="M-3 -30 L9 -30 M-2 -20 L11 -20" stroke={SKY} strokeWidth="1.8" fill="none" />
      <path d="M-4 -38 Q4 -50 14 -40 L12 -34 Q4 -40 -2 -32 Z" fill={SKY} />
      <path d="M-40 1 Q0 5 40 1 L40 5 L-40 5 Z" fill={SAND} stroke="none" />
      <Waves y={-2} />
      <path d="M24 -4 l5 -3 l5 3 Z" fill={SHU} />
    </>
  );
}

function Naha() {
  return (
    <>
      <Ground />
      <circle cx="30" cy="-40" r="6" fill="#dfa94e" stroke="none" opacity="0.9" />
      <g>
        <rect x="-30" y="-18" width="34" height="18" fill={SHU_L} />
        <path d="M-34 -18 L-13 -26 L8 -18 Z" fill="#a8573f" />
        <rect x="-24" y="-30" width="22" height="12" fill={SHU} />
        <path d="M-28 -30 L-13 -37 L2 -30 Z" fill="#a8573f" />
        <rect x="-19" y="-40" width="12" height="10" fill={SHU_L} />
        <path d="M-22 -40 L-13 -45 L-4 -40 Z" fill="#8f4a34" />
      </g>
      <path d="M24 0 Q26 -16 34 -22" fill="none" stroke={WOOD} strokeWidth="3" />
      <path d="M34 -22 q-10 -6 -16 -2 M34 -22 q-2 -10 4 -12 M34 -22 q8 -8 14 -6 M34 -22 q10 -2 12 4" fill="none" stroke={PINE_D} strokeWidth="2" />
      <Waves y={1} />
    </>
  );
}

function Biei() {
  return (
    <>
      <Ground />
      <path d="M-44 -14 Q-16 -26 12 -20 T44 -16 L44 -4 L-44 -4 Z" fill={PINE} opacity="0.5" />
      <path d="M-44 -8 Q0 -14 44 -9 L44 -2 L-44 -2 Z" fill="#dfc26a" />
      <path d="M-44 -2 Q0 -7 44 -3 L44 2 L-44 2 Z" fill="#9a86b8" />
      <path d="M-44 1 Q-10 -3 20 0 T44 1 L44 4 L-44 4 Z" fill="#8fae6a" />
      <g>
        <rect x="-34" y="-16" width="12" height="8" fill={SHU_L} />
        <path d="M-36 -16 L-28 -21 L-20 -16 Z" fill="#a8573f" />
      </g>
      <Pine x={8} y={-2} s={1.25} />
    </>
  );
}

function Towada() {
  return (
    <>
      <Ground />
      <path d="M-44 -4 Q-26 -22 -6 -20 Q14 -26 30 -14 T44 -6 L44 0 L-44 0 Z" fill={PINE_D} opacity="0.75" />
      <ellipse cx="0" cy="-7" rx="32" ry="10" fill={WATER} />
      <Pine x={-22} y={-8} s={1.1} />
      <path d="M14 -8 l5 -8 l5 8 Z" fill="#fbf7ec" />
      <path d="M14 -8 L24 -8" stroke={INK} strokeWidth="1.6" />
    </>
  );
}

function Hiraizumi() {
  return (
    <>
      <Ground />
      <Pine x={-28} y={0} s={1.2} />
      <Pine x={30} y={0} s={1} />
      <rect x="-14" y="-18" width="28" height="18" fill={WALL} />
      <path d="M-20 -18 L0 -28 L20 -18 Z" fill="#dfa94e" />
      <path d="M-8 -18 L-8 -4 M0 -18 L0 -4 M8 -18 L8 -4" stroke={SHU} strokeWidth="2" />
      <ellipse cx="2" cy="-2" rx="20" ry="3.5" fill={WATER} stroke="none" opacity="0.8" />
    </>
  );
}

function AkitaDog() {
  return (
    <>
      <Ground />
      <g>
        <path d="M-12 -18 Q-20 -26 -13 -30" fill="none" stroke="#c9a166" strokeWidth="5" />
        <ellipse cx="0" cy="-12" rx="16" ry="10" fill="#d9b380" />
        <rect x="-11" y="-7" width="4.5" height="7" fill="#d9b380" />
        <rect x="7" y="-7" width="4.5" height="7" fill="#d9b380" />
        <circle cx="15" cy="-22" r="9" fill="#e3c496" />
        <path d="M9 -29 L12 -37 L17 -29 Z" fill="#c9a166" />
        <path d="M18 -30 L23 -36 L24 -27 Z" fill="#c9a166" />
        <path d="M21 -24 L30 -20 L22 -16 Z" fill="#e8d3a8" />
        <circle cx="29" cy="-20" r="1.8" fill={INK} stroke="none" />
        <circle cx="17" cy="-23" r="1.4" fill={INK} stroke="none" />
        <path d="M9 -15 Q15 -12 20 -17" fill="none" stroke={SHU} strokeWidth="2.6" />
      </g>
      <path d="M-26 0 q2 -4 4 0 M24 0 q2 -4 4 0" fill="none" stroke={PINE_D} strokeWidth="1.5" />
    </>
  );
}

function Ginzan() {
  const inn = (x: number, h: number, c: string) => (
    <g>
      <rect x={x} y={-h} width="15" height={h} fill={c} />
      <path d={`M${x - 2} ${-h} L${x + 7.5} ${-h - 5} L${x + 17} ${-h} Z`} fill={ROOF} />
      {[0, 1, 2].map((r) =>
        [2, 8].map((c2) => (
          <rect key={`${r}-${c2}`} x={x + c2} y={-h + 4 + r * 7} width="4" height="4.5" fill="#dfa94e" stroke="none" />
        )),
      )}
    </g>
  );
  return (
    <>
      <Ground />
      {inn(-32, 26, '#e8d9b0')}
      {inn(-14, 34, '#dcc7a0')}
      {inn(4, 29, '#e8d9b0')}
      {inn(20, 23, '#d9c9a8')}
      <path d="M-40 1 Q0 5 40 1 L40 5 L-40 5 Z" fill={WATER} stroke="none" />
      <path d="M-24 -30 q4 -6 0 -10 M8 -34 q4 -6 0 -10 M26 -26 q4 -6 0 -10" fill="none" stroke="#b9c4bf" strokeWidth="2" opacity="0.85" />
    </>
  );
}

function Nikko() {
  return (
    <>
      <Ground />
      <Pine x={-32} y={0} s={1.3} />
      <Pine x={32} y={0} s={1.15} />
      <g>
        <path d="M-12 0 L-10 -26 L-6 -26 L-5 0 Z M6 0 L5 -26 L10 -26 L12 0 Z" fill={SHU} />
        <rect x="-15" y="-30" width="30" height="5" fill={SHU_L} />
        <path d="M-18 -30 L0 -40 L18 -30 Z" fill={ROOF} />
        <circle cx="-10" cy="-33" r="1.6" fill="#dfa94e" stroke="none" />
        <circle cx="0" cy="-34" r="1.6" fill="#dfa94e" stroke="none" />
        <circle cx="10" cy="-33" r="1.6" fill="#dfa94e" stroke="none" />
        <path d="M-8 -18 L8 -18" stroke="#dfa94e" strokeWidth="2" />
      </g>
      <path d="M-26 0 L26 0" stroke={WOOD} strokeWidth="2" />
    </>
  );
}

function Kamakura() {
  return (
    <>
      <Ground />
      <rect x="-16" y="-7" width="32" height="7" fill="#6e7f7a" />
      <path d="M-14 -7 Q-16 -24 -6 -30 L6 -30 Q16 -24 14 -7 Z" fill="#7d9089" />
      <circle cx="0" cy="-36" r="7" fill="#7d9089" />
      <circle cx="0" cy="-43" r="2.6" fill="#7d9089" />
      <path d="M-3 -36 Q0 -34 3 -36 M-8 -18 Q0 -22 8 -18" fill="none" stroke={INK} strokeWidth="1.4" />
      <Pine x={26} y={0} s={1.1} />
      <Waves y={1} />
    </>
  );
}

function Tateyama() {
  return (
    <>
      <Ground />
      <path d="M-16 -46 L-6 -32 L4 -46 L14 -32 L20 -40 L24 -30 L16 -26 L-20 -26 Z" fill={SKY} opacity="0.8" />
      <path d="M-42 2 L-16 -30 L-8 -30 L-12 2 Z" fill="#fbf7ec" />
      <path d="M42 2 L16 -30 L8 -30 L12 2 Z" fill="#fbf7ec" />
      <path d="M-10 2 L-3 -26 L3 -26 L10 2 Z" fill="#cfe0e4" stroke="none" />
      <rect x="-2" y="-6" width="5" height="4" fill={SHU_L} stroke="none" />
    </>
  );
}

function Kanazawa() {
  return (
    <>
      <Ground />
      <ellipse cx="-18" cy="-2" rx="16" ry="5" fill="#fbf7ec" />
      <g>
        <path d="M-14 0 Q-12 -16 -8 -24" fill="none" stroke={WOOD} strokeWidth="3.5" />
        <path d="M-14 0 L-24 -18 M-12 -12 L-20 -4 M-11 -16 L-2 -8" stroke={INK} strokeWidth="1.6" fill="none" />
        <ellipse cx="-16" cy="-24" rx="13" ry="7" fill={PINE_D} />
        <ellipse cx="-16" cy="-28" rx="10" ry="3.5" fill="#fbf7ec" stroke="none" />
        <ellipse cx="-26" cy="-18" rx="8" ry="5" fill={PINE} />
      </g>
      <g fill="#9db3ad">
        <rect x="16" y="-12" width="5" height="12" />
        <path d="M14 -12 L23 -12 L18.5 -17 Z" />
      </g>
      <path d="M8 -26 L30 -26 L26 -30 L12 -30 Z" fill={ROOF} />
    </>
  );
}

function Kamikochi() {
  return (
    <>
      <Ground />
      <path d="M-44 0 L-30 -30 L-18 -16 L-6 -38 L6 -20 L18 -34 L30 -14 L44 -24 L44 0 Z" fill={SKY} opacity="0.75" />
      <path d="M-6 -38 L-10 -32 L-4 -30 L0 -33 Z M18 -34 L15 -29 L20 -28 Z" fill="#fbf7ec" />
      <path d="M-6 2 Q-2 -14 4 -24" fill="none" stroke="#5fa8bf" strokeWidth="6" />
      <path d="M-8 -10 Q0 -15 10 -10" fill="none" stroke={SHU} strokeWidth="2.6" />
      <Pine x={-26} y={0} s={1.25} />
      <Pine x={28} y={0} s={1} />
    </>
  );
}

function Ise() {
  return (
    <>
      <Ground />
      <g fill={PINE_D} opacity="0.85">
        <path d="M-42 0 L-32 -22 L-22 0 Z" />
        <path d="M-26 0 L-16 -26 L-6 0 Z" />
        <path d="M8 0 L18 -24 L28 0 Z" />
        <path d="M24 0 L34 -20 L44 0 Z" />
      </g>
      <g fill="#e9e2cf">
        <path d="M-7 0 L-5 -18 L-2 -18 L-2 0 Z M2 0 L2 -18 L5 -18 L7 0 Z" />
        <path d="M-12 -21 Q0 -24 12 -21 L12 -18 Q0 -20 -12 -18 Z" />
      </g>
      <ellipse cx="0" cy="1" rx="30" ry="3" fill={SAND} stroke="none" />
    </>
  );
}

function Nachi() {
  return (
    <>
      <PagodaTiers x={-26} tiers={3} base={0} w0={15} />
      <path d="M6 0 Q10 -30 22 -44 L44 -44 L44 0 Z" fill={PINE_D} opacity="0.8" />
      <path d="M14 -44 L12 -8 M20 -44 L19 -8 M26 -44 L26 -8" stroke="#eef3f1" strokeWidth="2.6" fill="none" />
      <ellipse cx="18" cy="-2" rx="20" ry="4.5" fill={WATER} stroke="none" opacity="0.85" />
      <Pine x={-6} y={0} s={0.9} />
    </>
  );
}

function Tottori() {
  return (
    <>
      <Ground />
      <path d="M-2 -34 L10 -22 L18 -26 L26 -18 L18 -14 L-12 -16 Z" fill={SKY} opacity="0.8" />
      <path d="M-4 -25 L2 -20 L8 -24 Z" fill="#fbf7ec" stroke="none" />
      <path d="M-44 0 Q-18 -16 6 -10 T44 -2 L44 3 L-44 3 Z" fill={SAND} />
      <path d="M-44 1 Q-6 -8 30 -2" fill="none" stroke="#c9ae76" strokeWidth="2" />
      <circle cx="28" cy="-38" r="5.5" fill="#dfa94e" stroke="none" opacity="0.9" />
      <ellipse cx="-12" cy="-6" rx="2" ry="1.2" fill={INK} opacity="0.4" stroke="none" />
      <ellipse cx="-4" cy="-8" rx="2" ry="1.2" fill={INK} opacity="0.4" stroke="none" />
      <ellipse cx="4" cy="-9" rx="2" ry="1.2" fill={INK} opacity="0.4" stroke="none" />
    </>
  );
}

function Shodoshima() {
  return (
    <>
      <Ground />
      <path d="M-42 4 L42 4 L42 8 L-42 8 Z" fill={WATER} stroke="none" />
      <Waves y={6} />
      <ellipse cx="-26" cy="-6" rx="15" ry="8" fill={PINE} />
      <ellipse cx="27" cy="-5" rx="13" ry="7" fill={PINE_D} />
      <path d="M-13 -2 Q0 1 15 -1 L15 2 Q0 4 -13 1 Z" fill={SAND} />
      <circle cx="-30" cy="-32" r="6" fill="#dfa94e" stroke="none" opacity="0.9" />
      <path d="M20 -3 l5 -4 l5 4 Z" fill={WOOD} />
    </>
  );
}

function Takachiho() {
  return (
    <>
      <Ground />
      <path d="M-44 -40 L-16 -12 L-8 0 L-26 0 L-34 -16 Z" fill="#7d9b84" />
      <path d="M44 -38 L18 -12 L10 0 L28 0 L36 -16 Z" fill="#6d8a74" />
      <path d="M-30 -30 L-24 -12" stroke="#eef3f1" strokeWidth="2.2" fill="none" />
      <path d="M-8 0 L-2 -8 L8 0 Z" fill="#57a98f" stroke="none" />
      <path d="M-4 -3 L6 -3 L4 1 L-2 1 Z" fill={WOOD} />
      <circle cx="1" cy="-6" r="2" fill={SHU} stroke="none" />
      <Pine x={-34} y={-20} s={0.8} />
      <Pine x={34} y={-18} s={0.9} />
    </>
  );
}

function Kumamoto() {
  return (
    <>
      <Ground />
      <path d="M-34 0 L-28 -12 L-6 -12 L-2 0 Z" fill="#9db3ad" />
      <g>
        <rect x="-26" y="-22" width="20" height="10" fill="#565d60" />
        <rect x="-22" y="-31" width="14" height="9" fill={WALL} />
        <path d="M-29 -22 L-16 -28 L-3 -22 Z" fill={ROOF} />
        <path d="M-24 -31 L-15 -36 L-6 -31 Z" fill={ROOF} />
      </g>
      <g>
        <ellipse cx="18" cy="-12" rx="11" ry="11" fill="#2b2b2e" />
        <circle cx="18" cy="-26" r="10" fill="#2b2b2e" />
        <circle cx="10" cy="-34" r="4.6" fill="#2b2b2e" />
        <circle cx="26" cy="-34" r="4.6" fill="#2b2b2e" />
        <ellipse cx="18" cy="-22" rx="5.2" ry="3.8" fill="#f3e9d2" stroke="none" />
        <ellipse cx="18" cy="-24" rx="1.9" ry="1.3" fill={INK} stroke="none" />
        <circle cx="14" cy="-27" r="1.4" fill="#f6ecd7" stroke="none" />
        <circle cx="22" cy="-27" r="1.4" fill="#f6ecd7" stroke="none" />
        <circle cx="11.5" cy="-22" r="2.6" fill="#e06a5a" stroke="none" />
        <circle cx="24.5" cy="-22" r="2.6" fill="#e06a5a" stroke="none" />
        <ellipse cx="18" cy="-11" rx="6" ry="6" fill="#f3e9d2" stroke="none" />
        <path d="M8 -14 Q2 -10 4 -4 M28 -14 Q34 -10 32 -4" fill="none" stroke="#2b2b2e" strokeWidth="4" />
        <ellipse cx="12" cy="-1.5" rx="4" ry="2" fill="#2b2b2e" />
        <ellipse cx="24" cy="-1.5" rx="4" ry="2" fill="#2b2b2e" />
      </g>
    </>
  );
}

function Beppu() {
  return (
    <>
      <Ground />
      <ellipse cx="0" cy="-6" rx="31" ry="12" fill="#4f9bb0" stroke="none" />
      <path d="M-36 -2 Q-20 4 0 3 T36 -2 L36 3 Q0 8 -36 3 Z" fill="#9db3ad" />
      <path d="M-18 -16 q4 -8 0 -14 M2 -20 q4 -8 0 -14 M20 -16 q4 -8 0 -13" fill="none" stroke="#cfd8d2" strokeWidth="2.4" />
      <circle cx="-26" cy="-4" r="3.5" fill="#8fa39c" />
      <circle cx="28" cy="-3" r="3" fill="#8fa39c" />
    </>
  );
}

function Sakurajima() {
  return (
    <>
      <Ground />
      <path d="M-30 0 L-4 -32 L22 -32 L38 0 Z" fill="#8b9491" />
      <path d="M-4 -32 L22 -32 L18 -27 L0 -27 Z" fill="#6e7773" />
      <ellipse cx="16" cy="-38" rx="9" ry="4.5" fill="#b9c0bb" opacity="0.8" stroke="none" />
      <ellipse cx="26" cy="-44" rx="12" ry="5" fill="#c9cfc9" opacity="0.65" stroke="none" />
      <path d="M-40 1 Q0 5 40 1 L40 5 L-40 5 Z" fill={WATER} stroke="none" />
      <Pine x={-32} y={0} s={0.9} />
    </>
  );
}

function Ishigaki() {
  return (
    <>
      <Ground />
      <circle cx="-28" cy="-36" r="6" fill="#dfa94e" stroke="none" opacity="0.9" />
      <path d="M-42 0 Q-26 -16 -8 -12 L6 -6 L6 0 Z" fill={PINE} opacity="0.8" />
      <path d="M16 0 Q18 -14 26 -20" fill="none" stroke={WOOD} strokeWidth="3" />
      <path d="M26 -20 q-10 -6 -16 -2 M26 -20 q-1 -10 5 -12 M26 -20 q9 -7 14 -5 M26 -20 q10 -1 12 5" fill="none" stroke={PINE_D} strokeWidth="2" />
      <path d="M-42 0 L42 0 L42 5 L-42 5 Z" fill="#63b8bd" stroke="none" />
      <circle cx="-20" cy="2.5" r="1.6" fill="#e58a7a" stroke="none" />
      <circle cx="4" cy="2.5" r="1.6" fill="#dfa94e" stroke="none" />
      <circle cx="26" cy="2.5" r="1.6" fill="#e58a7a" stroke="none" />
    </>
  );
}

const SCENES: Record<string, () => React.ReactNode> = {
  sapporo: Sapporo,
  furano: Furano,
  matsushima: Matsushima,
  tokyo: Tokyo,
  fuji: Fuji,
  shirakawago: Shirakawago,
  kyoto: Kyoto,
  osaka: Osaka,
  nara: Nara,
  miyajima: Miyajima,
  fukuoka: Fukuoka,
  naha: Naha,
  biei: Biei,
  towada: Towada,
  hiraizumi: Hiraizumi,
  akitadog: AkitaDog,
  ginzan: Ginzan,
  nikko: Nikko,
  kamakura: Kamakura,
  tateyama: Tateyama,
  kanazawa: Kanazawa,
  kamikochi: Kamikochi,
  ise: Ise,
  nachi: Nachi,
  tottori: Tottori,
  shodoshima: Shodoshima,
  takachiho: Takachiho,
  kumamoto: Kumamoto,
  beppu: Beppu,
  sakurajima: Sakurajima,
  ishigaki: Ishigaki,
};

/** 插画场景（置于以锚点为原点、地面 y=0 的局部坐标系；外层负责缩放/定位） */
export function IllustrationScene({ kind }: { kind: string }) {
  const Scene = SCENES[kind] ?? Fuji;
  return (
    <g stroke={INK} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
      <Scene />
    </g>
  );
}
