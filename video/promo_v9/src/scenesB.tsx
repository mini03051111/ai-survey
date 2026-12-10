import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { Arrow, Intro, NotionShot, Persona, C, Card, E, FONT, Key, LS, LE, N, Pill, SceneAudio, Sfx, Shell, clamp01, lerp, rand, rise, seg, sceneFrames, clauses } from './kit';

const num = (f: number, a: number, b: number, to: number) => Math.round(to * seg(f, a, b, E.out));

/* ---------- Scene 6 考前 30 分鐘 ---------- */
export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const conv = seg(f, LS(6, 2) + 30, LS(6, 2) + 150, E.inOut);
  const COLS = 24, TOT = 233;
  // 233 顆點（左上網格）收斂成 40 格（右側）
  const A = (i: number) => ({ x: 130 + (i % COLS) * 44, y: 250 + Math.floor(i / COLS) * 44 });
  const B = (i: number) => { const j = i % 40; return { x: 640 + (j % 8) * 150, y: 336 + Math.floor(j / 8) * 96 }; };
  return (
    <Shell k={6} no="06" title="考前 30 分鐘，做減法" sub="考前複習助理">
      <SceneAudio k={6} />
      <Intro sub="第三個學習角色" title="考前複習助理　做減法" until={LS(6, 1)} />
      <NotionShot src="notion_sprint" from={10} to={LS(6, 1)} right={110} top={300} w={600} rot={-2} />
      <div style={{ position: 'absolute', left: 96, top: 190, display: 'flex', gap: 24, alignItems: 'center', ...rise(f, LS(6, 1), 26) }}>
        <Pill bg={C.ink} color="#FFF9EC" style={{ fontSize: 30 }}>{num(f, LS(6, 1), LS(6, 1) + 36, 37)} 頁完整複習資料</Pill>
        <Pill bg={C.goldSoft} style={{ fontSize: 30 }}>{num(f, LS(6, 1) + 8, LS(6, 1) + 50, 233)} 個知識點</Pill>
      </div>
      {Array.from({ length: TOT }).map((_, i) => {
        const a = A(i), b = B(i);
        const d = rand(i + 7) * 0.35;
        const k = E.inOut(clamp01((conv - d * 0.6) / (1 - d * 0.6)));
        const appear = seg(f, LS(6, 1) + 12 + (i % 60) * 0.7, LS(6, 1) + 30 + (i % 60) * 0.7);
        const x = lerp(k, a.x, b.x) + (k > 0 && k < 1 ? Math.sin(k * Math.PI) * (rand(i) - 0.5) * 120 : 0);
        const y = lerp(k, a.y, b.y);
        const merged = k >= 1;
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: 28, height: 28, borderRadius: 8, background: C.gold, opacity: appear * (merged ? 0 : 0.85), transform: `scale(${lerp(k, 1, 0.7)})` }} />;
      })}
      {Array.from({ length: 40 }).map((_, j) => {
        const p = B(j);
        const k = seg(f, LS(6, 2) + 110 + j * 1.6, LS(6, 2) + 140 + j * 1.6, E.back);
        return (
          <div key={j} style={{ position: 'absolute', left: p.x - 8, top: p.y - 12, width: 128, height: 66, borderRadius: 16, background: C.card, border: `2px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontSize: 28, color: C.goldDeep, fontWeight: 700, opacity: k, transform: `scale(${lerp(k, 0.5, 1)})`, boxShadow: '0 6px 16px rgba(142,106,42,.14)' }}>{j + 1}</div>
        );
      })}
      <div style={{ position: 'absolute', left: 720, top: 240, fontSize: 36, fontWeight: 700, color: C.ink, opacity: seg(f, LS(6, 2) + 120, LS(6, 2) + 150) }}>40 句快速複習　＝　考前 30 分鐘的記憶提示</div>
      <div style={{ position: 'absolute', left: 120, top: 430, width: 460, textAlign: 'center', opacity: seg(f, LS(6, 2) + 120, LS(6, 2) + 150) }}>
        <div style={{ fontSize: 150, fontWeight: 700, color: C.goldSoft, lineHeight: 1 }}>233</div>
        <div style={{ fontSize: 34, color: C.sub }}>知識點　收斂為　<b style={{ color: C.goldDeep }}>40 句</b></div>
      </div>
      <div style={{ position: 'absolute', left: 130, top: 810, width: 700, fontSize: 30, color: C.sub, opacity: seg(f, LS(6, 2) + 60, LS(6, 2) + 90) * (1 - seg(f, LS(6, 2) + 120, LS(6, 2) + 150)) }}>已經太多了…… 該收斂了</div>
      <Key text="考前要收斂，而不是擴張新考點" at={LS(6, 3) + 10} />
    </Shell>
  );
};

/* ---------- Scene 7 BI 與 OI ---------- */
export const Scene7: React.FC = () => {
  const f = useCurrentFrame();
  const col = (x: number, at: number, tag: string, en: string, zh: string, goal: string, items: string[], c: string, accent: string) => {
    const k = seg(f, at, at + 30, E.back);
    return (
      <Card style={{ position: 'absolute', left: x, top: 210, width: 720, height: 470, padding: 38, background: c, opacity: seg(f, at, at + 14), transform: `translateY(${(1 - k) * 60}px)` }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
          <div style={{ fontSize: 96, fontWeight: 700, color: accent, lineHeight: 1 }}>{tag}</div>
          <div><div style={{ fontSize: 26, color: C.sub }}>{en}</div><div style={{ fontSize: 40, fontWeight: 700 }}>{zh}</div></div>
        </div>
        <Pill bg={accent} color="#fff" style={{ marginTop: 22, fontSize: 30 }}>{goal}</Pill>
        <div style={{ marginTop: 24, display: 'grid', gap: 14 }}>
          {items.map((it, i) => (
            <div key={it} style={{ fontSize: 34, display: 'flex', gap: 14, alignItems: 'center', ...rise(f, at + 36 + i * 22, 22, 10) }}>
              <span style={{ width: 14, height: 14, borderRadius: 7, background: accent, display: 'inline-block' }} />{it}
            </div>
          ))}
        </div>
      </Card>
    );
  };
  const br = seg(f, LS(7, 3) + 10, LS(7, 3) + 60, E.inOut);
  return (
    <Shell k={7} no="07" title="BI 與 OI：看目的，不只看工具" sub="知識分享">
      <SceneAudio k={7} />
      <Intro sub="值得特別掌握的考試觀念" title="BI　與　OI" until={LS(7, 1)} />
      <NotionShot src="notion_bi" from={10} to={LS(7, 1)} right={110} top={300} w={600} rot={2} />
      {col(96, LS(7, 1), 'BI', 'Business Intelligence', '商業智慧', '分析與決策', ['每月維修成本', '產品報修率', '年度保固費用'], C.blue, C.ink)}
      {col(1104, LS(7, 3), 'OI', 'Operational Intelligence', '營運智慧', '監控與行動', ['持續監控維修工單', '異常即時警示', '協助啟動處理流程'], C.tealSoft, C.teal)}
      <div style={{ position: 'absolute', left: 836, top: 380, width: 260, textAlign: 'center', opacity: br }}>
        <div style={{ fontSize: 26, color: C.gold, fontWeight: 700 }}>分析洞察</div>
        <Arrow size={110} style={{ transform: `translateX(${(1 - br) * -30}px)` }} />
        <div style={{ fontSize: 26, color: C.gold, fontWeight: 700 }}>營運行動</div>
      </div>
      <Key text="不只看見數據，更要讓數據帶動行動" at={LS(7, 4) + 20} style={{ bottom: 232 }} />
      <div style={{ position: 'absolute', left: 96, right: 96, bottom: 168, fontSize: 21, color: C.sub, textAlign: 'center', ...rise(f, LS(7, 2), 24, 6) }}>售後服務情境為教學示例，不涉及公司內部數據，也不宣稱公司已導入上述即時功能。</div>
    </Shell>
  );
};

/* ---------- Scene 8 考後驗證 ---------- */
const Bars: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const rows = [
    { t: '233 項考前知識點', d: [76, 18, 4, 2], sum: '94%' },
    { t: '考前 40 句快速複習', d: [16, 34, 50, 0], sum: '50%' },
    { t: 'AI 自編 100 題模考', d: [30, 27, 43, 0], sum: '57%' },
  ];
  const col = [C.teal, C.gold, '#A5ABB6', C.rose];
  return (
    <div style={{ display: 'grid', gap: 34 }}>
      {rows.map((r, ri) => {
        const rk = seg(f, at + ri * 22, at + ri * 22 + 60, E.out);
        return (
          <div key={r.t}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 32, fontWeight: 700 }}><span>{r.t}</span><span style={{ color: C.teal, opacity: rk }}>{r.sum} 含部分涵蓋</span></div>
            <div style={{ display: 'flex', height: 54, borderRadius: 27, overflow: 'hidden', marginTop: 10, background: '#E9E2D2' }}>
              {r.d.map((v, i) => <div key={i} style={{ width: `${v * rk}%`, background: col[i], color: '#fff', fontSize: 24, display: 'grid', placeItems: 'center' }}>{v * rk >= 8 ? v : ''}</div>)}
            </div>
          </div>
        );
      })}
      <div style={{ display: 'flex', gap: 28, fontSize: 24, color: C.sub }}>
        {['直接涵蓋', '部分涵蓋', '未找到', '疑義題'].map((t, i) => <span key={t}><span style={{ display: 'inline-block', width: 16, height: 16, borderRadius: 8, background: col[i], marginRight: 8 }} />{t}</span>)}
      </div>
      <div style={{ fontSize: 22, color: C.sub }}>以正式 100 題為分母；人工知識對應判定，並非 AI 猜題命中率。</div>
    </div>
  );
};
export const Scene8: React.FC = () => {
  const f = useCurrentFrame();
  const L = (i: number) => LS(8, i);
  const A = 1 - seg(f, L(2) - 10, L(2) + 14);
  const B = seg(f, L(2) + 4, L(2) + 30) * (1 - seg(f, L(6) - 6, L(6) + 20));
  const Cc = seg(f, L(6) + 4, L(6) + 40);
  const quad = [
    ['高信心 ＋ 答對', '穩定掌握', C.tealSoft, C.teal], ['高信心 ＋ 答錯', '潛在盲點', C.roseSoft, C.rose],
    ['低信心 ＋ 答對', '尚待驗證', C.sand, C.goldDeep], ['低信心 ＋ 答錯', '知識缺口', C.lav, C.ink],
  ];
  return (
    <Shell k={8} no="08" title="考後驗證：當初的策略有效嗎？">
      <SceneAudio k={8} />
      <div style={{ position: 'absolute', left: 120, top: 250, width: 1100, opacity: A * seg(f, L(0), L(0) + 24) }}>
        {[{ t: '考後自我預估（科目一）', v: '96–98', w: 0.98, c: C.goldSoft, tc: C.goldDeep, at: L(0) + 20 }, { t: '正式成績（科目一）', v: '90', w: 0.9, c: C.teal, tc: '#fff', at: L(0) + 60 }].map((x) => (
          <div key={x.t} style={{ marginBottom: 48 }}>
            <div style={{ fontSize: 34, fontWeight: 700, marginBottom: 12, ...rise(f, x.at, 22, 8) }}>{x.t}</div>
            <div style={{ height: 96, width: `${x.w * 100 * seg(f, x.at, x.at + 40, E.out)}%`, background: x.c, borderRadius: 24, color: x.tc, fontSize: 64, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 34px' }}>{x.v}</div>
          </div>
        ))}
        <div style={{ fontSize: 40, color: C.rose, fontWeight: 700, ...rise(f, L(1), 26) }}>我以為懂了，真的懂了嗎？</div>
      </div>
      <Persona src="think" from={10} to={L(2) + 14} />
      <div style={{ position: 'absolute', left: 150, top: 200, width: 1620, opacity: B, transform: `translateY(${(1 - B) * 20}px)` }}>
        <div style={{ fontSize: 30, color: C.gold, fontWeight: 700, marginBottom: 16, opacity: seg(f, L(3), L(3) + 20) }}>100 題裡，有多少題能在考前材料中找到對應？</div>
        <Bars f={f} at={L(4)} />
        <div style={{ marginTop: 22, padding: '14px 30px', borderRadius: 20, background: C.ink, color: C.goldSoft, fontSize: 36, fontWeight: 700, display: 'inline-block', ...rise(f, L(5), 24) }}>涵蓋程度 ≠ 分數預測</div>
      </div>
      <div style={{ position: 'absolute', left: 300, top: 200, width: 1320, opacity: Cc, transform: `translateY(${(1 - Cc) * 24}px)` }}>
        <div style={{ fontSize: 40, fontWeight: 700, textAlign: 'center' }}>下一次：記錄信心程度，優先複盤「高信心答錯」</div>
        <div style={{ fontSize: 24, color: C.sub, textAlign: 'center', marginTop: 6 }}>下次可用的檢查方法，非實測結果</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, marginTop: 28 }}>
          {quad.map(([a, b2, bg, c], i) => (
            <Card key={a} style={{ background: bg as string, padding: '30px 36px', height: 170, border: i === 1 ? `4px solid ${C.rose}` : undefined, opacity: seg(f, L(6) + 20 + i * 14, L(6) + 44 + i * 14) }}>
              <div style={{ fontSize: 34, fontWeight: 700, color: c as string }}>{a}</div>
              <div style={{ fontSize: 52, fontWeight: 700, marginTop: 10 }}>{b2}</div>
            </Card>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 26, fontSize: 38, fontWeight: 700, color: C.goldDeep, ...rise(f, L(7), 26) }}>考照不是學習的終點，而是改善的起點</div>
      </div>
    </Shell>
  );
};
