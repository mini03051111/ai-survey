import React from 'react';
import { Easing, interpolate, staticFile, useCurrentFrame, Audio, Sequence } from 'remotion';
import narr from './narration.json';

export const FPS = 30;
export const OFF = 14; // 音檔在每個場景內延後的幀數
export const C = {
  bg: '#FAF4E8', ink: '#26364D', sub: '#5E6C7F', gold: '#B8893B', goldDeep: '#8E6A2A', goldSoft: '#EBDDB8',
  teal: '#3A7F72', tealSoft: '#DDEAE5', blue: '#DDE6F0', rose: '#C4727A', roseSoft: '#F3DDDD',
  card: '#FFFDF8', line: '#E4D6B6', lav: '#E6E4EE', sand: '#F0E6D2',
};
export const FONT = "'WenQuanYi Zen Hei','Noto Sans CJK TC','Noto Sans TC',sans-serif";

export type Line = { text: string; start: number; dur: number };
export const N = narr as unknown as Record<string, { dur: number; lines: Line[] }>;
export const sceneFrames = (k: number) => OFF + Math.ceil(N[k].dur * FPS) + 36;
/** 某場景第 i 句旁白的起始幀（場景本地） */
export const LS = (k: number, i: number) => OFF + Math.round(N[k].lines[i].start * FPS);
export const LE = (k: number, i: number) => LS(k, i) + Math.round(N[k].lines[i].dur * FPS);

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const E = {
  calm: Easing.bezier(0.25, 0.46, 0.45, 0.94),
  inOut: Easing.bezier(0.4, 0, 0.2, 1),
  out: Easing.bezier(0, 0, 0.2, 1),
  back: Easing.bezier(0.34, 1.56, 0.64, 1),
};
export const seg = (f: number, a: number, b: number, e: (t: number) => number = E.calm) =>
  e(clamp01((f - a) / Math.max(1, b - a)));
export const lerp = (k: number, a: number, b: number) => a + (b - a) * k;
export const rise = (f: number, s: number, d = 26, dy = 30): React.CSSProperties => {
  const k = seg(f, s, s + d);
  return { opacity: k, transform: `translateY(${(1 - k) * dy}px)` };
};
export const rand = (i: number) => {
  let t = (i * 2654435761) >>> 0; t ^= t << 13; t >>>= 0; t ^= t >>> 17; t ^= t << 5; t >>>= 0;
  return (t % 100000) / 100000;
};

export const Shell: React.FC<{ no: string; title: string; sub?: string; k: number; children: React.ReactNode }> = ({ no, title, sub, k, children }) => {
  const f = useCurrentFrame();
  const total = sceneFrames(k);
  const fade = Math.min(seg(f, 0, 14, E.inOut), 1 - seg(f, total - 12, total, E.inOut));
  return (
    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(1200px 700px at 78% 8%, #F6E9C8 0%, ${C.bg} 60%)`, fontFamily: FONT, color: C.ink, opacity: fade }}>
      <div style={{ position: 'absolute', zIndex: 6, left: 96, top: 62, display: 'flex', alignItems: 'baseline', gap: 22, ...rise(f, 4, 24, 14) }}>
        <div style={{ fontSize: 34, color: C.gold, fontWeight: 700, letterSpacing: 2 }}>{no}</div>
        <div style={{ fontSize: 50, fontWeight: 700 }}>{title}</div>
        {sub && <div style={{ fontSize: 26, color: C.sub, marginLeft: 8 }}>{sub}</div>}
      </div>
      <div style={{ position: 'absolute', zIndex: 6, left: 96, top: 138, width: 160, height: 4, background: C.gold, opacity: 0.85, transform: `scaleX(${seg(f, 6, 40)})`, transformOrigin: 'left' }} />
      <div style={{ position: 'absolute', zIndex: 6, right: 80, top: 66, fontSize: 22, color: C.sub, letterSpacing: 1 }}>Mini AI Learning Series ｜ EP.01</div>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${1 + 0.03 * (f / total)}) translateX(${-14 * (f / total)}px)`, transformOrigin: '50% 45%' }}>{children}</div>
      <Caption k={k} />
    </div>
  );
};

/** 依標點切成子句，按字數比例分配到該句旁白的時間內 */
export const clauses = (k: number) => {
  const out: { text: string; from: number; to: number }[] = [];
  N[k].lines.forEach((ln, i) => {
    const parts = ln.text.match(/[^，。？；！]+[，。？；！]?/g) || [ln.text];
    const tot = parts.reduce((a, p) => a + p.length, 0);
    const s0 = LS(k, i), len = Math.round(ln.dur * FPS) - 7;
    let acc = 0;
    parts.forEach((p) => {
      out.push({ text: p.replace(/[，。；]$/, ''), from: s0 + Math.round((acc / tot) * len), to: s0 + Math.round(((acc + p.length) / tot) * len) });
      acc += p.length;
    });
  });
  return out;
};
export const Caption: React.FC<{ k: number }> = ({ k }) => {
  const f = useCurrentFrame();
  const cl = clauses(k);
  const cur = cl.find((c) => f >= c.from && f < c.to + 4);
  if (!cur) return null;
  const o = Math.min(seg(f, cur.from, cur.from + 6), 1 - seg(f, cur.to - 2, cur.to + 4));
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 46, display: 'flex', justifyContent: 'center', opacity: o }}>
      <div style={{ maxWidth: 1560, padding: '14px 38px', borderRadius: 18, background: 'rgba(38,54,77,.90)', color: '#FFF9EC', fontSize: 44, lineHeight: 1.35, textAlign: 'center', boxShadow: '0 10px 30px rgba(38,54,77,.22)' }}>
        {cur.text}
      </div>
    </div>
  );
};

export const SceneAudio: React.FC<{ k: number }> = ({ k }) => (
  <Sequence from={OFF}><Audio src={staticFile(`audio/s${k}.wav`)} volume={1} /></Sequence>
);
export const Sfx: React.FC<{ src: string; at: number; vol?: number }> = ({ src, at, vol = 0.4 }) => (
  <Sequence from={at}><Audio src={staticFile(`sfx/${src}`)} volume={vol} /></Sequence>
);

export const Card: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode }> = ({ style, children }) => (
  <div style={{ background: C.card, border: `1.5px solid ${C.line}`, borderRadius: 26, boxShadow: '0 14px 36px rgba(142,106,42,.12)', ...style }}>{children}</div>
);
export const Pill: React.FC<{ bg?: string; color?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ bg = C.goldSoft, color = C.goldDeep, style, children }) => (
  <div style={{ display: 'inline-block', whiteSpace: 'nowrap', padding: '10px 26px', borderRadius: 999, background: bg, color, fontSize: 30, fontWeight: 700, ...style }}>{children}</div>
);
export const Key: React.FC<{ text: string; at: number; style?: React.CSSProperties }> = ({ text, at, style }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', left: 96, right: 96, bottom: 168, textAlign: 'center', fontSize: 40, fontWeight: 700, color: C.goldDeep, ...rise(f, at, 28, 16), ...style }}>
      <span style={{ borderBottom: `5px solid ${C.goldSoft}`, paddingBottom: 4 }}>{text}</span>
    </div>
  );
};

export const Arrow: React.FC<{ size?: number; color?: string; style?: React.CSSProperties }> = ({ size = 64, color = C.gold, style }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 100 60" style={style}><path d="M4 30 H84 M60 8 L90 30 L60 52" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** 場景開頭的主題大字，旁白進入細節前淡出 */
export const Intro: React.FC<{ title: string; sub: string; until: number }> = ({ title, sub, until }) => {
  const f = useCurrentFrame();
  const o = Math.min(seg(f, 14, 40), 1 - seg(f, until - 14, until));
  return (
    <div style={{ position: 'absolute', left: 96, width: 1240, top: 330, textAlign: 'left', opacity: o, transform: `translateY(${(1 - seg(f, 14, 44)) * 24}px)` }}>
      <div style={{ fontSize: 40, color: C.gold, letterSpacing: 6, fontWeight: 700 }}>{sub}</div>
      <div style={{ fontSize: 84, fontWeight: 700, marginTop: 18, lineHeight: 1.25 }}>{title}</div>
    </div>
  );
};

/** 人物肖像面板：圓角金色漸層底 + 邊框陰影，人物貼底裁切，和頁面卡片同一套語言 */
const POSE_POS: Record<string, string> = { cheer: 'center 8%', think: 'center 12%', read: 'center 30%' };
export const Persona: React.FC<{ src: string; from: number; to?: number; right?: number; top?: number; w?: number; h?: number; flip?: boolean }> = ({ src, from, to = 99999, right = 96, top = 190, w = 470, h = 650, flip = false }) => {
  const f = useCurrentFrame();
  const o = Math.min(seg(f, from, from + 24), 1 - seg(f, to - 18, to));
  const k = seg(f, from, from + 34, E.back);
  return (
    <div style={{ position: 'absolute', right, top, width: w, height: h, opacity: o, transform: `translateY(${(1 - k) * 50}px) scale(${lerp(k, 0.96, 1)})`, borderRadius: 36, overflow: 'hidden', border: `2px solid ${C.line}`, background: 'linear-gradient(180deg, #F8EFD3 0%, #EFDFB6 100%)', boxShadow: '0 22px 50px rgba(142,106,42,.24)' }}>
      <div style={{ position: 'absolute', left: '50%', top: '38%', width: w * 1.1, height: w * 1.1, marginLeft: -w * 0.55, marginTop: -w * 0.55, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,251,238,.95) 0%, rgba(255,251,238,0) 68%)' }} />
      <img src={staticFile(`img/${src}.png`)} style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: POSE_POS[src] || 'center top', transform: flip ? 'scaleX(-1)' : undefined }} />
    </div>
  );
};

/** 人物臉部圓形頭像（粉紅西裝人物，完整露出臉） */
export const faceImg = (D: number) => { const W = D / 0.36; return { width: W, height: W * 1.5, left: D / 2 - 0.48 * W, top: D / 2 - 0.215 * W }; };
export const FaceCircle: React.FC<{ size: number; style?: React.CSSProperties }> = ({ size, style }) => {
  const p = faceImg(size);
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', position: 'relative', flex: 'none', border: `5px solid ${C.goldSoft}`, background: 'linear-gradient(180deg,#F8EFD3,#EFDFB6)', boxShadow: '0 14px 34px rgba(142,106,42,.25)', ...style }}>
      <img src={staticFile('img/cheer.png')} style={{ position: 'absolute', ...p, maxWidth: 'none' }} />
    </div>
  );
};
/** Notion 截圖卡：圓角、邊框、陰影，可微旋轉 */
export const NotionShot: React.FC<{ src: string; from: number; to?: number; right?: number; top?: number; w?: number; rot?: number; pos?: string; h?: number }> = ({ src, from, to = 99999, right = 96, top = 200, w = 560, rot = 0, pos = 'top', h }) => {
  const f = useCurrentFrame();
  const o = Math.min(seg(f, from, from + 24), 1 - seg(f, to - 18, to));
  const k = seg(f, from, from + 34, E.back);
  return (
    <div style={{ position: 'absolute', right, top, width: w, height: h, opacity: o, transform: `translateY(${(1 - k) * 50}px) rotate(${rot}deg)`, borderRadius: 20, overflow: 'hidden', border: `2px solid ${C.line}`, background: '#fff', boxShadow: '0 22px 50px rgba(142,106,42,.28)' }}>
      <img src={staticFile(`img/${src}.png`)} style={{ display: 'block', width: '100%', height: h ? '100%' : 'auto', objectFit: 'cover', objectPosition: pos }} />
    </div>
  );
};
