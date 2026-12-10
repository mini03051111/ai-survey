import React from 'react';
import { Img, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { Arrow, FaceCircle, Intro, NotionShot, Persona, C, Card, E, Key, LS, N, Pill, SceneAudio, Sfx, Shell, lerp, rise, seg, sceneFrames } from './kit';

const num = (f: number, a: number, b: number, to: number) => Math.round(to * seg(f, a, b, E.out));

/* ---------- Scene 1 開場（V9：鉤子 → 成果 → 反差 → 問題 → 觀看價值） ---------- */
export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const L = (i: number) => LS(1, i);
  return (
    <Shell k={1} no="01" title="沒有歷屆考題，怎麼準備？">
      <SceneAudio k={1} />
      <Sfx src="impact-cine-big.mp3" at={L(1) + 8} vol={0.2} />
      <Persona src="think" from={10} to={L(1) - 6} />
      <Persona src="cheer" from={L(1) - 6} to={L(3) - 6} />
      <Persona src="think" from={L(3) - 6} to={L(4) - 6} />
      <Persona src="cheer" from={L(4) - 6} />
      <div style={{ position: 'absolute', left: 96, top: 190, width: 1150 }}>
        <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.25, ...rise(f, 14, 30) }}>你知道營運智慧分析師<br />這張證照嗎？</div>
        <div style={{ display: 'flex', gap: 24, marginTop: 28, ...rise(f, L(1), 26) }}>
          {[{ n: 90, s: '營運智慧概論（科目一）', a: L(1) + 6 }, { n: 92, s: '經營管理數位化概論（科目二）', a: L(1) + 16 }].map((x) => (
            <Card key={x.n} style={{ padding: '14px 28px', width: 420, textAlign: 'center' }}>
              <div style={{ fontSize: 100, fontWeight: 700, color: C.gold, lineHeight: 1 }}>{num(f, x.a, x.a + 40, x.n)}</div>
              <div style={{ fontSize: 24, color: C.sub, marginTop: 6 }}>{x.s}</div>
            </Card>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 24, ...rise(f, L(2), 26) }}>
          <Pill bg={C.goldSoft} style={{ fontSize: 30 }}>科目一　預估 96–98</Pill>
          <Arrow size={60} />
          <Pill bg={C.tealSoft} color={C.teal} style={{ fontSize: 30 }}>正式 90</Pill>
        </div>
        <div style={{ marginTop: 26, padding: '22px 34px', borderRadius: 24, background: C.ink, width: 1000, ...rise(f, L(3), 28) }}>
          <div style={{ fontSize: 50, fontWeight: 700, color: C.goldSoft }}>答對了，真的懂了嗎？</div>
          <div style={{ fontSize: 28, color: '#FFF9EC', marginTop: 8, ...rise(f, L(4), 24, 10) }}>用 AI 規劃備考、練習、驗證理解</div>
        </div>
      </div>
    </Shell>
  );
};

/* ---------- Scene 2 背景 ---------- */
export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const tags = [['大學', '運輸管理'], ['研究所', '企業管理'], ['工作', '專案・訂單・客服管理'], ['現在', '保固成本分析']];
  return (
    <Shell k={2} no="02" title="我的背景與考照成果">
      <SceneAudio k={2} />
      <div style={{ position: 'absolute', left: 96, top: 200, width: 640 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28, ...rise(f, LS(2, 0), 26) }}>
          <FaceCircle size={260} />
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
      <NotionShot src="notion_ml" from={10} right={110} top={250} w={500} rot={4} />
      <NotionShot src="notion_bi" from={26} right={170} top={330} w={500} rot={-3} />
      <div style={{ position: 'absolute', right: 96, top: 815, whiteSpace: 'nowrap', textAlign: 'right', fontSize: 26, color: C.sub, ...rise(f, 50, 24, 8) }}>我的 Notion 知識庫：官方指引摘要＋章節筆記</div>
      <div style={{ position: 'absolute', left: 96, right: 620, top: 200, display: 'flex', gap: 28 }}>
        {cards.map((c) => {
          const k = seg(f, c.at, c.at + 30, E.back);
          return (
            <Card key={c.n} style={{ flex: 1, height: 520, padding: 30, background: c.c, opacity: seg(f, c.at, c.at + 14), transform: `translateY(${(1 - k) * 70}px) scale(${lerp(k, 0.94, 1)})` }}>
              <div style={{ width: 74, height: 74, borderRadius: '50%', background: C.ink, color: '#fff', fontSize: 40, display: 'grid', placeItems: 'center', fontWeight: 700 }}>{c.n}</div>
              <div style={{ fontSize: 40, fontWeight: 700, marginTop: 26 }}>{c.t}</div>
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
      <div style={{ position: 'absolute', left: 96, right: 620, top: 748, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center', gap: 22, ...rise(f, LS(3, 4), 28) }}>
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

/* ---------- Scene 5 理解驗證（V9：示意重現 AI 變形題與無選項盲測） ---------- */
const Bubble: React.FC<{ who: 'me' | 'ai'; text: string; at: number; f: number }> = ({ who, text, at, f }) => {
  const k = seg(f, at, at + 22);
  const shown = text.slice(0, Math.ceil(text.length * seg(f, at + 6, at + 6 + Math.min(120, text.length * 2.2), (t) => t)));
  return (
    <div style={{ display: 'flex', justifyContent: who === 'me' ? 'flex-end' : 'flex-start', opacity: k, transform: `translateY(${(1 - k) * 18}px)` }}>
      <div style={{ maxWidth: 840, padding: '16px 26px', borderRadius: 22, fontSize: 31, lineHeight: 1.45, background: who === 'me' ? C.ink : C.sand, color: who === 'me' ? '#FFF9EC' : C.ink, border: who === 'me' ? 'none' : `1.5px solid ${C.line}` }}>
        <div style={{ fontSize: 20, opacity: 0.7, marginBottom: 4 }}>{who === 'me' ? 'Mini' : 'AI'}</div>{shown}
      </div>
    </div>
  );
};
export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const L = (i: number) => LS(5, i);
  const chatIn = seg(f, L(4) - 10, L(4) + 14);
  const chatOut = 1 - seg(f, L(7) - 6, L(7) + 14);
  const steps = [['原題', L(3)], ['AI 變形題', L(4)], ['無選項', L(6)], ['自己解釋', L(8)]] as const;
  const cur = steps.reduce((acc, s, i) => (f >= s[1] ? i : acc), -1);
  return (
    <Shell k={5} no="05" title="答對，不代表真正理解" sub="錯題分析與變形盲測">
      <SceneAudio k={5} />
      <Intro sub="第二個學習角色" title="AI Learning Coach　錯題分析" until={L(1)} />
      <Persona src="think" from={10} to={L(1)} flip />
      {/* 模考背景 */}
      <div style={{ position: 'absolute', left: 96, top: 196, display: 'flex', gap: 22, alignItems: 'center', ...rise(f, L(1), 26), opacity: seg(f, L(1), L(1) + 26) * (1 - seg(f, L(3) - 6, L(3) + 10)) }}>
        <Pill bg={C.ink} color="#FFF9EC" style={{ fontSize: 28 }}>10 / 27　模擬測驗 100 題</Pill>
        <Pill bg={C.tealSoft} color={C.teal} style={{ fontSize: 28 }}>科目一　答對 {num(f, L(1) + 10, L(1) + 40, 45)} 題</Pill>
        <Pill bg={C.tealSoft} color={C.teal} style={{ fontSize: 28 }}>科目二　答對 {num(f, L(1) + 20, L(1) + 50, 43)} 題</Pill>
      </div>
      <div style={{ position: 'absolute', left: 96, top: 300, fontSize: 54, fontWeight: 700, color: C.goldDeep, opacity: seg(f, L(2), L(2) + 26) * (1 - seg(f, L(3) - 6, L(3) + 12)) }}>熟到能選出答案，一換情境就卡住</div>
      {/* 單題：攝氏溫度（教學示範題） */}
      <Card style={{ position: 'absolute', left: 96, top: 290, width: 1100, height: 470, padding: '30px 40px', background: C.roseSoft, opacity: seg(f, L(3), L(3) + 24) * (1 - seg(f, L(4) - 4, L(4) + 14)) }}>
        <div style={{ fontSize: 24, color: C.gold, fontWeight: 700, letterSpacing: 2 }}>教學示範題</div>
        <div style={{ fontSize: 46, fontWeight: 700, marginTop: 6 }}>攝氏溫度屬於哪一種衡量尺度？</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 24 }}>
          {[['名目尺度', ''], ['順序尺度', ''], ['區間尺度', 'ok'], ['比例尺度', 'bad']].map(([t, m], i) => (
            <div key={t} style={{ padding: '14px 22px', borderRadius: 16, fontSize: 34, background: m === 'ok' ? C.tealSoft : m === 'bad' ? '#F6D3D6' : C.card, border: `2px solid ${m === 'ok' ? C.teal : m === 'bad' ? C.rose : C.line}`, opacity: m === 'ok' ? seg(f, L(3) + 80, L(3) + 100) * 0 + 1 : 1 }}>
              {t}{m === 'bad' ? <b style={{ color: C.rose }}>　我當時選這個 ✗</b> : null}{m === 'ok' ? <b style={{ color: C.teal, opacity: seg(f, L(3) + 90, L(3) + 110) }}>　正解 ✓</b> : null}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 30, marginTop: 20, color: C.ink, ...rise(f, L(3) + 100, 24, 8) }}>0°C 不是「沒有溫度」，沒有真正零點，所以是區間尺度。</div>
      </Card>
      {/* AI 對話：示意重現 */}
      <div style={{ position: 'absolute', left: 96, top: 190, width: 1130, opacity: chatIn * chatOut }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 14 }}>
          <Pill bg={C.card} color={C.ink} style={{ fontSize: 24, border: `1.5px solid ${C.line}` }}>ChatGPT</Pill>
          <Pill bg={C.roseSoft} color={C.rose} style={{ fontSize: 24 }}>示意重現（教學示範題，非原始紀錄）</Pill>
        </div>
        <div style={{ display: 'grid', gap: 14 }}>
          <Bubble who="me" f={f} at={L(4)} text="請把衡量尺度考點換成另一個情境，一次一題。等我說完答案與理由再回饋。" />
          <Bubble who="ai" f={f} at={L(4) + 70} text="情境：保固服務。『保固剩餘天數為 0』屬於哪一種衡量尺度？請先說出答案和理由。" />
          <Bubble who="me" f={f} at={L(5)} text="比率尺度，因為 0 天代表沒有剩餘天數，是真正的零點。" />
          <Bubble who="ai" f={f} at={L(5) + 90} text="判斷正確。下一題：先不給選項，請說明這個尺度怎麼判斷『真正零點』。" />
        </div>
      </div>
      {/* 右側步驟追蹤 */}
      <div style={{ position: 'absolute', right: 96, top: 236, width: 430, display: 'grid', gap: 18, opacity: seg(f, L(3), L(3) + 24) }}>
        {steps.map(([t], i) => (
          <div key={t} style={{ padding: '20px 28px', borderRadius: 22, fontSize: 38, fontWeight: 700, background: i === cur ? C.ink : C.card, color: i === cur ? '#FFF9EC' : C.sub, border: `2px solid ${i === cur ? C.ink : C.line}`, transform: `scale(${i === cur ? 1.03 : 1})` }}>{i + 1}　{t}</div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 96, right: 96, top: 790, textAlign: 'center', fontSize: 44, fontWeight: 700, color: C.goldDeep, ...rise(f, L(7), 28) }}>
        <span style={{ borderBottom: `5px solid ${C.goldSoft}` }}>理由說不清楚的地方，就是下一個要補的觀念</span>
      </div>
    </Shell>
  );
};
