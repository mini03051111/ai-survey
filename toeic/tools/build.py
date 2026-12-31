"""把 source-*.json 轉成 App 用的 data.json 與 audio/*.mp3。

題庫裡每題的第一個選項固定是正解,這裡再打散順序。新增題目時加一個
source-N.json 並接續 n 編號即可;已存在且內容沒變的音檔不會重做。
需求:pip install edge-tts、ffmpeg。
"""
import asyncio, glob, hashlib, json, os, random, subprocess, tempfile
import certifi
if os.environ.get("SSL_CERT_FILE"):          # 公司/雲端代理使用自己的 CA
    certifi.where = lambda: os.environ["SSL_CERT_FILE"]
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = os.path.join(ROOT, "audio")
VOICES = [  # (口音, 女聲, 男聲)
    ("美國", "en-US-JennyNeural", "en-US-GuyNeural"),
    ("英國", "en-GB-HollieNeural", "en-GB-OliverNeural"),
    ("澳洲", "en-AU-NatashaNeural", "en-AU-WilliamMultilingualNeural"),
    ("加拿大", "en-CA-ClaraNeural", "en-CA-LiamNeural"),
]
W2 = "en-US-AriaNeural"
RATE = "-7%"  # 接近正式考題語速
sem = asyncio.Semaphore(4)


async def say(text, voice, path):
    async with sem:
        for i in range(4):
            try:
                await edge_tts.Communicate(text, voice, rate=RATE).save(path)
                return
            except Exception:
                if i == 3:
                    raise
                await asyncio.sleep(2 ** i)


async def clip(parts):
    """parts: [(voice, text, 之後的停頓秒數)] -> 檔名(內容雜湊)"""
    name = hashlib.sha1(json.dumps([RATE, parts]).encode()).hexdigest()[:12] + ".mp3"
    out = os.path.join(AUDIO, name)
    if os.path.exists(out):
        return name
    with tempfile.TemporaryDirectory() as t:
        files = [os.path.join(t, f"{i}.mp3") for i in range(len(parts))]
        await asyncio.gather(*(say(x, v, f) for (v, x, _), f in zip(parts, files)))
        cmd, flt = ["ffmpeg", "-v", "error", "-y"], ""
        for i, (f, p) in enumerate(zip(files, parts)):
            cmd += ["-i", f]
            flt += (f"[{i}]aresample=24000,silenceremove=start_periods=1:start_threshold=-50dB,"
                    f"areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,"
                    f"apad=pad_dur={p[2]}[a{i}];")
        flt += "".join(f"[a{i}]" for i in range(len(parts))) + f"concat=n={len(parts)}:v=0:a=1,loudnorm=I=-17[o]"
        subprocess.run(cmd + ["-filter_complex", flt, "-map", "[o]", "-ar", "24000", "-ac", "1",
                              "-b:a", "48k", out], check=True)
    return name


def shuffler(seed):
    """平均分配正解位置,避免某個字母太多。"""
    r, bags = random.Random(seed), {}
    def go(q):
        n = len(q["o"])
        if not bags.get(n):
            bags[n] = r.sample(range(n), n)
        pos, wrong = bags[n].pop(), q["o"][1:]
        r.shuffle(wrong)
        return {**q, "o": wrong[:pos] + [q["o"][0]] + wrong[pos:], "a": pos}
    return go


async def main():
    os.makedirs(AUDIO, exist_ok=True)
    days = []
    for f in sorted(glob.glob(os.path.join(ROOT, "tools", "source-*.json"))):
        days += json.load(open(f, encoding="utf-8"))
    days.sort(key=lambda d: d["n"])
    for d in days:
        go, n = shuffler(d["n"]), d["n"]
        for i, q in enumerate(d["p2"]):
            q = d["p2"][i] = go(q)
            acc, w, m = VOICES[(n + i) % 4]
            _, w2, m2 = VOICES[(n + i + 1) % 4]
            ask, ans = (w, m2) if (n + i) % 2 else (m, w2)
            q["acc"] = acc + "口音提問"
            q["audio"] = [(ask, q["q"], 0.9)] + [
                (ans, f"{'ABC'[k]}. {o}", 0.7) for k, o in enumerate(q["o"])]
        t = d["talk"]
        t["qs"] = [go(q) for q in t["qs"]]
        acc, w, m = VOICES[(n + 2) % 4]
        acc2, _, m2 = VOICES[(n + 3) % 4]
        multi = len({s for s, _ in t["lines"]}) > 1
        cast = {"W": w, "M": m2 if multi else m, "W2": W2}
        t["acc"] = (f"{acc}、{acc2}" if multi else acc) + "口音"
        t["audio"] = [(cast[s], x, 0.45) for s, x in t["lines"]]
        d["p5"] = [go(q) for q in d["p5"]]
        d["read"]["qs"] = [go(q) for q in d["read"]["qs"]]
        d["words"] = [(VOICES[n % 4][1], v[0], 0.1) for v in d["vocab"]]
    async def fill(o, k):
        o[k] = await clip(o[k])
    async def words(d):
        names = await asyncio.gather(*(clip([p]) for p in d.pop("words")))
        d["vocab"] = [v + [a] for v, a in zip(d["vocab"], names)]
    await asyncio.gather(*(fill(q, "audio") for d in days for q in d["p2"]),
                         *(fill(d["talk"], "audio") for d in days), *(words(d) for d in days))
    used = {q["audio"] for d in days for q in d["p2"] + [d["talk"]]} | {v[3] for d in days for v in d["vocab"]}
    for f in set(os.listdir(AUDIO)) - used:
        os.remove(os.path.join(AUDIO, f))
    with open(os.path.join(ROOT, "data.json"), "w", encoding="utf-8") as f:
        f.write("[\n" + ",\n".join(json.dumps(d, ensure_ascii=False) for d in days) + "\n]\n")
    print(len(days), "days,", len(used), "clips")

asyncio.run(main())
