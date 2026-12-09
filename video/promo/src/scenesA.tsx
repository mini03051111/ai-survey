import React from 'react';
import { Img, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { Arrow, Intro, C, Card, E, Key, LS, N, Pill, SceneAudio, Sfx, Shell, lerp, rise, seg, sceneFrames } from './kit';

const num = (f: number, a: number, b: number, to: number) => Math.round(to * seg(f, a, b, E.out));

/* ---------- Scene 1 開場 ---------- */
export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = lerp(f / sceneFrames(1), 1.03, 1.13);
  const l1 = LS(1, 1), l2 = LS(1, 2), l3 = LS(1, 3);
  return (
    <Shell k={1} no="01" title="沒有歷屆考題，怎麼準備？">
      <SceneAudio k={1} />
      <Sfx src="swoosh-slow.mp3" at={0} vol={0.3} />
      <Sfx src="impact-cine-big.mp3" at={l2 + 30} vol={0.35} />
      <div style={{ position: 'absolute', right: 96, top: 190, width: 880, height: 640, borderRadius: 34, overflow: 'hidden', boxShadow: '0 24px 60px rgba(142,106,42,.28)', border: `3px solid ${C.goldSoft}`, ...rise(f, 6, 34, 20) }}>
        <Img src={staticFile('img/presenter.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '30% 40%', transform: `scale(${zoom})`, transformOrigin: '35% 40%' }} />
      </div>
      <div style={{ position: 'absolute', left: 96, top: 200, width: 800 }}>
        <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.25, ...rise(f, 14, 30) }}>如何有系統地<br />準備一張證照？</div>
        <div style={{ marginTop: 26, ...rise(f, l1, 26) }}>
          <Pill bg={C.blue} color={C.ink} style={{ fontSize: 28 }}>2026.10.31　iPAS 營運智慧分析師 ＋ 資安工程師</Pill>
        </div>
        <div style={{ display: 'flex', gap: 28, marginTop: 34, ...rise(f, l2, 26) }}>
          {[{ n: 90, s: '營運智慧概論', a: l2 + 6 }, { n: 92, s: '經營管理數位化概論', a: l2 + 16 }].map((x) => (
            <Card key={x.n} style={{ padding: '18px 34px', width: 330, textAlign: 'center' }}>
              <div style={{ fontSize: 112, fontWeight: 700, color: C.gold, lineHeight: 1 }}>{num(f, x.a, x.a + 40, x.n)}</div>
              <div style={{ fontSize: 26, color: C.sub, marginTop: 6 }}>{x.s}</div>
            </Card>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 14, marginTop: 34, ...rise(f, l3, 26) }}>
          {['有規劃', '有驗證', '持續改善'].map((t, i) => (
            <div key={t} style={{ ...rise(f, l3 + 20 + i * 14, 22, 14) }}><Pill bg={C.tealSoft} color={C.teal}>{t}</Pill></div>
          ))}
        </div>
      </div>
    </Shell>
  );
};

/* ---------- Scene 2 背景 ---------- */
export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const s = 260 / 340;
  const tags = [['大學', '運輸管理'], ['研究所', '企業管理'], ['工作', '專案・訂單・客服管理'], ['現在', '保固成本分析']];
  return (
    <Shell k={2} no="02" title="我的背景與考照成果">
      <SceneAudio k={2} />
      <Sfx src="swoosh-slow.mp3" at={0} vol={0.3} />
      <div style={{ position: 'absolute', left: 96, top: 200, width: 640 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28, ...rise(f, LS(2, 0), 26) }}>
          <div style={{ width: 260, height: 260, borderRadius: '50%', overflow: 'hidden', border: `5px solid ${C.goldSoft}`, position: 'relative', flex: 'none', boxShadow: '0 14px 34px rgba(142,106,42,.25)' }}>
            <Img src={staticFile('img/cover.png')} style={{ position: 'absolute', width: 919 * s, height: 555 * s, left: -560 * s, top: -20 * s }} />
          </div>
          <div><div style={{ fontSize: 72, fontWeight: 700 }}>Mini</div><div style={{ fontSize: 28, color: C.sub, marginTop: 6 }}>用 AI 管理自己的學習專案</div></div>
        </div>
        <div style={{ marginTop: 36, display: 'grid', gap: 16 }}>
          {tags.map(([a, b], i) => (
            <div key={a} style={{ display: 'flex', alignItems: 'center', gap: 20, ...rise(f, LS(2, 1) + i * 22, 24, 18) }}>
              <div style={{ width: 120, fontSize: 26, color: C.gold, fontWeight: 700 }}>{a}</div>
              <Pill bg={i === 3 ? C.goldSoft : C.card} color={C.ink} style={{ border: `1.5px solid ${C.line}`, fontSize: 30 }}>{b}</Pill>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', right: 96, top: 216, width: 1000, ...rise(f, LS(2, 0) + 18, 34, 24) }}>
        <Card style={{ padding: 14, overflow: 'hidden' }}>
          <Img src={staticFile('img/grades.png')} style={{ width: '100%', display: 'block', borderRadius: 14 }} />
        </Card>
        <div style={{ marginTop: 18, fontSize: 26, color: C.sub, textAlign: 'right', ...rise(f, LS(2, 0) + 40, 20, 8) }}>官方成績查詢頁面截圖</div>
        <div style={{ marginTop: 34, textAlign: 'center', ...rise(f, LS(2, 3), 28) }}>
          <Card style={{ padding: '22px 30px', background: C.goldSoft, borderColor: C.gold }}>
            <div style={{ fontSize: 38, fontWeight: 700, color: C.goldDeep }}>每個人的起點不同</div>
            <div style={{ fontSize: 38, fontWeight: 700, marginTop: 8, ...rise(f, LS(2, 4), 24, 10) }}>學習方法可以被複製</div>
          </Card>
        </div>
      </div>
    </Shell>
  );
};

/* ---------- Scene 3 資源 ---------- */
export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const cards = [
    { at: LS(3, 1), t: '官方學習指引', c: C.blue, items: ['評鑑範圍', '章節權重', '官方範例題目'], n: '1' },
    { at: LS(3, 2), t: '官方指定參考書', c: C.sand, items: ['拍下章節後習題', '建立題庫', '反覆複習'], n: '2' },
    { at: LS(3, 3), t: '共學夥伴資源', c: C.tealSoft, items: ['音檔複習', '重點筆記', '（示意畫面）'], n: '3' },
  ];
  return (
    <Shell k={3} no="03" title="善用資源與共學精神">
      <SceneAudio k={3} />
      <Sfx src="swoosh-slow.mp3" at={0} vol={0.3} />
      <div style={{ position: 'absolute', left: 96, right: 96, top: 200, display: 'flex', gap: 36 }}>
        {cards.map((c) => {
          const k = seg(f, c.at, c.at + 30, E.back);
          return (
            <Card key={c.n} style={{ flex: 1, height: 520, padding: 40, background: c.c, opacity: seg(f, c.at, c.at + 14), transform: `translateY(${(1 - k) * 70}px) scale(${lerp(k, 0.94, 1)})` }}>
              <div style={{ width: 74, height: 74, borderRadius: '50%', background: C.ink, color: '#fff', fontSize: 40, display: 'grid', placeItems: 'center', fontWeight: 700 }}>{c.n}</div>
              <div style={{ fontSize: 48, fontWeight: 700, marginTop: 26 }}>{c.t}</div>
              <div style={{ marginTop: 28, display: 'grid', gap: 18 }}>
                {c.items.map((it, i) => (
                  <div key={it} style={{ fontSize: 34, color: C.ink, display: 'flex', gap: 14, alignItems: 'center', ...rise(f, c.at + 24 + i * 12, 20, 10) }}>
                    <span style={{ width: 14, height: 14, borderRadius: 7, background: C.gold, display: 'inline-block' }} />{it}
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 96, right: 96, top: 748, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, ...rise(f, LS(3, 4), 28) }}>
        <Pill bg={C.tealSoft} color={C.teal}>共學資源</Pill><span style={{ fontSize: 40, color: C.gold }}>＋</span>
        <Pill bg={C.goldSoft}>AI 補足知識缺口</Pill><span style={{ fontSize: 40, color: C.gold }}>＝</span>
        <Pill bg={C.ink} color="#FFF9EC">不必重複造輪子</Pill>
      </div>
    </Shell>
  );
};

/* ---------- Scene 4 讀書計畫 ---------- */
export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const steps = ['建立知識架構', '練習題目', '模擬測驗', '考前收斂'];
  const prog = seg(f, LS(4, 3) - 20, LS(4, 3) + 100, E.inOut);
  const pt = '請依照考試日期、官方考綱、我的背景與可用時間，倒推複習進度，設定各階段完成標準，並根據實際測驗結果動態調整。';
  const typed = pt.slice(0, Math.floor(pt.length * seg(f, LS(4, 2) + 10, LS(4, 2) + 220, (t) => t)));
  const re = seg(f, LS(4, 4) + 40, LS(4, 4) + 110, E.inOut);
  const X0 = 190, X1 = 1730, Y = 330;
  return (
    <Shell k={4} no="04" title="讓 AI 成為學習專案管理者" sub="讀書計畫管理者">
      <SceneAudio k={4} />
      <Sfx src="swoosh-slow.mp3" at={0} vol={0.3} />
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 700 }}>
        <div style={{ position: 'absolute', left: X0, top: Y - 3, width: (X1 - X0), height: 6, background: C.line, borderRadius: 3, opacity: seg(f, LS(4, 1), LS(4, 1) + 20) }} />
        <div style={{ position: 'absolute', left: X0, top: Y - 3, width: (X1 - X0) * prog, height: 6, background: C.gold, borderRadius: 3 }} />
        <div style={{ position: 'absolute', left: X0 - 40, top: Y - 150, width: 420, textAlign: 'left', whiteSpace: 'nowrap', ...rise(f, LS(4, 1), 24) }}><Pill bg={C.ink} color="#FFF9EC" style={{ fontSize: 28 }}>9 月　開始規劃</Pill></div>
        {steps.map((s, i) => {
          const x = X0 + 150 + i * 420;
          const at = LS(4, 3) + i * 26;
          const k = seg(f, at, at + 26, E.back);
          // 倒數三天：把已熟悉的縮短、未熟悉的提前
          const dy = i === 1 ? -re * 0 : 0;
          return (
            <div key={s} style={{ position: 'absolute', left: x - 110, top: Y - 56 + dy, width: 220, textAlign: 'center', opacity: k, transform: `scale(${lerp(k, 0.7, 1)})` }}>
              <div style={{ width: 112, height: 112, margin: '0 auto', borderRadius: '50%', background: i === 3 ? C.ink : C.card, border: `3px solid ${C.gold}`, color: i === 3 ? '#fff' : C.gold, fontSize: 46, fontWeight: 700, display: 'grid', placeItems: 'center', boxShadow: '0 10px 26px rgba(142,106,42,.2)' }}>{i + 1}</div>
              <div style={{ fontSize: 32, fontWeight: 700, marginTop: 16 }}>{s}</div>
            </div>
          );
        })}
        <div style={{ position: 'absolute', left: 1300, top: Y + 150, width: 500, ...rise(f, LS(4, 4) + 20, 30) }}>
          <Card style={{ padding: '20px 26px', background: C.roseSoft, borderColor: C.rose }}>
            <div style={{ fontSize: 34, fontWeight: 700, color: C.rose }}>10 / 27　倒數三天</div>
            <div style={{ fontSize: 28, marginTop: 8 }}>依作答結果重排：<b>已理解的縮短、不熟的提前</b></div>
          </Card>
        </div>
      </div>
      <Card style={{ position: 'absolute', left: 96, top: 610, width: 1040, height: 250, padding: '24px 34px', ...rise(f, LS(4, 2), 30) }}>
        <div style={{ fontSize: 26, color: C.gold, fontWeight: 700, letterSpacing: 2 }}>PROMPT ｜ AI Study Planner</div>
        <div style={{ fontSize: 33, lineHeight: 1.5, marginTop: 12 }}>{typed}<span style={{ opacity: Math.floor(f / 12) % 2 }}>▍</span></div>
      </Card>
      <div style={{ position: 'absolute', left: 1180, top: 640, width: 640, ...rise(f, LS(4, 5), 28) }}>
        <Card style={{ padding: '24px 30px', background: C.goldSoft, borderColor: C.gold, textAlign: 'center' }}>
          <div style={{ fontSize: 40, fontWeight: 700, color: C.goldDeep }}>讀書計畫是一份動態決策文件</div>
          <div style={{ fontSize: 28, color: C.sub, marginTop: 8 }}>用專案管理的思維，管理考照進度</div>
        </Card>
      </div>
    </Shell>
  );
};

/* ---------- Scene 5 錯題分析與變形盲測 ---------- */
export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const L = (i: number) => LS(5, i);
  const Step: React.FC<{ at: number; x: number; no: string; t: string; c: string; children: React.ReactNode }> = ({ at, x, no, t, c, children }) => {
    const k = seg(f, at, at + 30, E.back);
    return (
      <Card style={{ position: 'absolute', left: x, top: 330, width: 540, height: 470, padding: 34, background: c, opacity: seg(f, at, at + 14), transform: `translateY(${(1 - k) * 60}px)` }}>
        <div style={{ fontSize: 24, color: C.gold, fontWeight: 700, letterSpacing: 2 }}>STEP {no}</div>
        <div style={{ fontSize: 42, fontWeight: 700, marginTop: 4 }}>{t}</div>
        {children}
      </Card>
    );
  };
  const arrow = (x: number, at: number) => (
    <div style={{ position: 'absolute', left: x, top: 520, opacity: seg(f, at, at + 16), transform: `translateX(${(1 - seg(f, at, at + 20)) * -20}px)` }}><Arrow size={70} /></div>
  );
  return (
    <Shell k={5} no="05" title="答對，不代表真正理解" sub="錯題分析與變形盲測">
      <SceneAudio k={5} />
      <Intro sub="第二個學習角色" title="AI Learning Coach　錯題分析" until={L(1)} />
      <Sfx src="swoosh-slow.mp3" at={0} vol={0.3} />
      <div style={{ position: 'absolute', left: 96, top: 196, display: 'flex', gap: 22, alignItems: 'center', ...rise(f, L(1), 26) }}>
        <Pill bg={C.ink} color="#FFF9EC" style={{ fontSize: 28 }}>10 / 27　模擬測驗 100 題</Pill>
        <Pill bg={C.tealSoft} color={C.teal} style={{ fontSize: 28 }}>科目一　答對 {num(f, L(1) + 10, L(1) + 40, 45)} 題</Pill>
        <Pill bg={C.tealSoft} color={C.teal} style={{ fontSize: 28 }}>科目二　答對 {num(f, L(1) + 20, L(1) + 50, 43)} 題</Pill>
      </div>
      <Step at={L(3)} x={96} no="1" t="原始錯題" c={C.roseSoft}>
        <div style={{ fontSize: 34, marginTop: 24 }}>題目：攝氏溫度屬於哪種尺度？</div>
        <div style={{ fontSize: 34, marginTop: 16, color: C.rose, fontWeight: 700 }}>我選：比例尺度 ✗</div>
        <div style={{ fontSize: 34, marginTop: 16, color: C.teal, fontWeight: 700, ...rise(f, L(3) + 50, 20, 8) }}>解析：區間尺度 ✓</div>
      </Step>
      {arrow(644, L(4) - 6)}
      <Step at={L(4)} x={690} no="2" t="變形測驗" c={C.sand}>
        <div style={{ fontSize: 30, marginTop: 20, color: C.sub }}>保留核心概念，換情境</div>
        {['保固剩餘天數', '滿意度星級', '開爾文絕對溫度'].map((s, i) => (
          <div key={s} style={{ marginTop: 16, padding: '12px 22px', borderRadius: 14, background: C.card, fontSize: 34, border: `1.5px solid ${C.line}`, ...rise(f, L(4) + 22 + i * 18, 20, 10) }}>{s} <span style={{ color: C.gold }}>？</span></div>
        ))}
      </Step>
      {arrow(1238, L(6) - 6)}
      <Step at={L(6)} x={1284} no="3" t="無選項盲測" c={C.tealSoft}>
        <div style={{ fontSize: 32, marginTop: 24 }}>拿掉所有選項</div>
        <div style={{ fontSize: 32, marginTop: 10 }}>自己說出<b>答案與理由</b></div>
        <div style={{ marginTop: 28, height: 130, border: `3px dashed ${C.teal}`, borderRadius: 18, display: 'grid', placeItems: 'center', fontSize: 30, color: C.teal }}>判斷原則：＿＿＿＿＿＿</div>
      </Step>
      <div style={{ position: 'absolute', left: 96, top: 830, display: 'flex', gap: 22, alignItems: 'center', ...rise(f, L(7), 28) }}>
        <Pill bg={C.goldSoft} style={{ fontSize: 30 }}>資料尺度驗收　2 / 3</Pill>
        <span style={{ fontSize: 30, color: C.sub }}>尚未結案，保留在複習清單</span>
      </div>
      <Key text="從記住答案，到理解觀念，再到跨情境應用" at={L(7) + 20} style={{ bottom: 176, left: 700, textAlign: 'right', fontSize: 34 }} />
    </Shell>
  );
};
