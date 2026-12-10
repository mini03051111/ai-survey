import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { C, Card, Persona, faceImg, E, LS, Pill, SceneAudio, Sfx, Shell, clauses, lerp, rise, seg } from './kit';

const RX = 340, RY = 185;
const pt = (t: number) => ({ x: RX * Math.sin(t), y: -RY * Math.cos(t) });
const arcPath = (t0: number, t1: number) => Array.from({ length: 41 }, (_, i) => { const p = pt(lerp(i / 40, t0, t1)); return `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`; }).join(' ');
// 疊閃：亮→滅→滅→亮→暗→亮→暗→鎖定
const flick = (f: number, s: number) => { const l = f - s; if (l < 0) return 0; if (l === 1 || l === 2) return 0; if (l === 4 || l === 6) return 0.42; return 1; };

const zhPos = (k: string, p: { x: number; y: number }): React.CSSProperties =>
  k === 'P' ? { left: p.x - 160, width: 320, top: p.y - 128, textAlign: 'center' }
  : k === 'C' ? { left: p.x - 160, width: 320, top: p.y + 88, textAlign: 'center' }
  : k === 'D' ? { left: p.x + 92, width: 230, top: p.y - 20, textAlign: 'left' }
  : { left: p.x - 322, width: 230, top: p.y - 20, textAlign: 'right' };
const NODES = [
  { k: 'P', en: 'PLAN', zh: '考綱與讀書規劃', t: 0, kw: 'Plan' },
  { k: 'D', en: 'DO', zh: '共學與 AI 練習', t: Math.PI / 2, kw: 'Do' },
  { k: 'C', en: 'CHECK', zh: '錯題與盲測', t: Math.PI, kw: 'Check' },
  { k: 'A', en: 'ACT', zh: '調整與考前收斂', t: Math.PI * 1.5, kw: 'Act' },
];
const TOOLKIT = ['備考專案規劃', '資源盤點與知識整合', '錯題根因診斷', '變形盲測與理解驗證', '動態調整複習計畫', '考前知識收斂', 'AI 出題品質檢核'];

export const Scene9: React.FC = () => {
  const f = useCurrentFrame();
  const L = (i: number) => LS(9, i);
  const cl = clauses(9).filter((c) => c.from >= L(1) && c.from < L(2));
  const startOf = (kw: string) => (cl.find((c) => c.text.startsWith(kw)) || { from: L(1) + 40 }).from;

  const sh = seg(f, L(1), L(1) + 34, E.inOut);              // 主體縮入 + 對角擦除
  const wipeStop = lerp(seg(f, L(1) + 4, L(1) + 30, E.inOut), -40, 140);
  const arcK = seg(f, L(1) + 20, L(1) + 270, E.inOut);        // 四段弧線連續生長
  const push = seg(f, L(2) - 4, L(2) + 44, E.inOut);          // 連續推近
  const scale = lerp(push, 0.66, 1);
  const move = seg(f, L(3) + 4, L(3) + 52, E.inOut);          // 移到左側讓位給 Toolkit
  const end = seg(f, L(4) + 4, L(4) + 40, E.inOut);
  const cx = 960 - move * 430, cy = 510;
  const gs = scale * lerp(move, 1, 0.8);

  const sz = 210 * gs;
  const big = { l: 1010, t: 200, w: 800, h: 580 }, small = { l: cx - sz / 2, t: cy - sz / 2, w: sz, h: sz };
  const fi = faceImg(sz);
  const img = { width: lerp(sh, 800, fi.width), left: lerp(sh, 0, fi.left), top: lerp(sh, 0, fi.top) };
  const av = { left: lerp(sh, big.l, small.l), top: lerp(sh, big.t, small.t), width: lerp(sh, big.w, small.w), height: lerp(sh, big.h, small.h), borderRadius: lerp(sh, 34, 100) };

  return (
    <Shell k={9} no="09" title="PDCA 與免費學習資源">
      <SceneAudio k={9} />
      <Sfx src="impact-cine-big.mp3" at={L(4) + 14} vol={0.25} />
      <Sfx src="sparkle-touch.mp3" at={L(4) + 50} vol={0.25} />
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, #F3E6C4 0%, #F3E6C4 ${wipeStop}%, transparent ${wipeStop + 0.2}%)` }} />
      {/* 開場文字 */}
      <div style={{ position: 'absolute', left: 96, top: 250, width: 800, ...rise(f, L(0), 28), opacity: seg(f, L(0), L(0) + 26) * (1 - sh) }}>
        <div style={{ fontSize: 70, fontWeight: 700, lineHeight: 1.3 }}>Plan・Do<br />Check・Act</div>
        <div style={{ fontSize: 34, color: C.sub, marginTop: 24, lineHeight: 1.6 }}>用專案管理的思維<br />管理自己的考照進度</div>
      </div>
      {/* 循環機制組：弧線、標籤、節點 */}
      <div style={{ position: 'absolute', left: cx, top: cy, width: 0, height: 0, transform: `scale(${gs})`, transformOrigin: '0 0', opacity: seg(f, L(1) + 16, L(1) + 30) * (1 - end) }}>
        <svg style={{ position: 'absolute', left: -700, top: -400, width: 1400, height: 800, overflow: 'visible' }} viewBox="-700 -400 1400 800">
          {NODES.map((n, i) => {
            const t0 = n.t + 0.3, t1 = n.t + Math.PI / 2 - 0.3;
            const k = Math.min(1, Math.max(0, arcK * 4 - i));
            const e = pt(t1), tan = Math.atan2(RY * Math.sin(t1), RX * Math.cos(t1)) * 180 / Math.PI;
            return (
              <g key={n.k}>
                <path d={arcPath(t0, t1)} pathLength={1} fill="none" stroke={C.gold} strokeWidth={5} strokeLinecap="round" strokeDasharray="1" strokeDashoffset={1 - k} />
                <path d="M-20 -13 L0 0 L-20 13" fill="none" stroke={C.gold} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={k > 0.97 ? 1 : 0} transform={`translate(${e.x} ${e.y}) rotate(${tan})`} />
              </g>
            );
          })}
        </svg>
        {NODES.map((n, i) => {
          const p = pt(n.t);
          const ls = startOf(n.kw);
          const ns = L(2) + 14 + i * 8;
          const nk = seg(f, ns, ns + 14, E.back);
          return (
            <React.Fragment key={n.k}>
              <div style={{ position: 'absolute', left: p.x - 130, top: p.y - 24, width: 260, textAlign: 'center', fontSize: 40, fontWeight: 700, color: C.ink, opacity: flick(f, ls) * (1 - seg(f, ns, ns + 6)) }}>{n.en}</div>
              <div style={{ position: 'absolute', ...zhPos(n.k, p), fontSize: 30, fontWeight: 700, color: C.sub, lineHeight: 1.3, opacity: flick(f, ls) }}>{n.zh}</div>
              <div style={{ position: 'absolute', left: p.x - 75, top: p.y - 75 + (1 - nk) * 86, width: 150, height: 150, borderRadius: '50%', background: 'rgba(38,54,77,.9)', border: '2px solid rgba(255,255,255,.55)', boxShadow: '0 16px 36px rgba(38,54,77,.28), inset 0 2px 10px rgba(255,255,255,.3)', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 70, fontWeight: 700, opacity: seg(f, ns, ns + 4), transform: `scale(${lerp(nk, 0.82, 1)})` }}>{n.k}</div>
            </React.Fragment>
          );
        })}
        <div style={{ position: 'absolute', left: -560, top: 322, width: 1120, height: 72, borderRadius: 22, background: C.teal, color: '#fff', display: 'grid', placeItems: 'center', whiteSpace: 'nowrap', fontSize: 30, fontWeight: 700, opacity: seg(f, L(2) + 90, L(2) + 120), transform: `translateY(${(1 - seg(f, L(2) + 90, L(2) + 120, E.back)) * 40}px)` }}>
          POST-EXAM VALIDATION　正式題庫 × 知識覆蓋 × 自信校準 × 持續改善
        </div>
      </div>
      {/* 主體：人物（由大卡縮入循環中心） */}
      <div style={{ position: 'absolute', ...av, overflow: 'hidden', background: 'linear-gradient(180deg,#F8EFD3,#EFDFB6)', boxShadow: '0 20px 50px rgba(142,106,42,.3)', border: `${lerp(sh, 3, 6)}px solid ${C.goldSoft}`, zIndex: 3, opacity: 1 - end }}>
        <img src={staticFile('img/cheer.png')} style={{ position: 'absolute', maxWidth: 'none', width: img.width, left: img.left, top: img.top }} />
      </div>
      {/* Prompt Toolkit */}
      <div style={{ position: 'absolute', left: 1100, top: 190, width: 720, ...rise(f, L(3) + 24, 34), opacity: seg(f, L(3) + 24, L(3) + 50) * (1 - end) }}>
        <Card style={{ padding: '30px 38px' }}>
          <div style={{ fontSize: 24, color: C.gold, fontWeight: 700, letterSpacing: 2 }}>FREE ｜ MINI AI LEARNING SERIES</div>
          <div style={{ fontSize: 46, fontWeight: 700, marginTop: 6 }}>AI 精準備考 Prompt Toolkit V1.0</div>
          <div style={{ fontSize: 28, color: C.sub, marginTop: 4 }}>七個指令，建立自己的 AI 協作學習系統</div>
          <div style={{ marginTop: 18, display: 'grid', gap: 8 }}>
            {TOOLKIT.map((t, i) => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, ...rise(f, L(3) + 40 + i * 9, 18, 8) }}>
                <span style={{ width: 40, height: 40, borderRadius: 20, background: C.goldSoft, color: C.goldDeep, fontWeight: 700, display: 'grid', placeItems: 'center', fontSize: 24 }}>{String(i + 1).padStart(2, '0')}</span>{t}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, fontSize: 24, color: C.sub }}>下載連結：見影片說明欄</div>
        </Card>
      </div>
      {/* 結尾品牌 */}
      <Persona src="cheer" from={L(4) + 20} />
      <div style={{ position: 'absolute', inset: 0, display: 'grid', alignItems: 'center', paddingLeft: 120, textAlign: 'left', opacity: end, zIndex: 5, pointerEvents: 'none' }}>
        <div>
          <div style={{ fontSize: 30, color: C.gold, letterSpacing: 6, fontWeight: 700 }}>MINI AI LEARNING SERIES　EP.01</div>
          <div style={{ fontSize: 96, fontWeight: 700, marginTop: 20, transform: `scale(${lerp(end, 0.94, 1)})` }}>Mini AI Learning Loop</div>
          <div style={{ fontSize: 44, marginTop: 20 }}>用營運智慧的思維，管理自己的考照專案</div>
          <div style={{ fontSize: 30, color: C.gold, marginTop: 34, letterSpacing: 4 }}>Warm Intelligence · Graceful Confidence</div>
        </div>
      </div>
    </Shell>
  );
};
