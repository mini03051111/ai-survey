"""旁白合成：微軟 zh-TW 神經語音（台灣腔）。需透過環境 proxy（HTTPS_PROXY）連線。"""
import asyncio, os, subprocess, tempfile, wave
import edge_tts

VOICE = os.environ.get("TTS_VOICE", "zh-TW-HsiaoChenNeural")
RATE = os.environ.get("TTS_RATE", "-4%")
PROXY = os.environ.get("HTTPS_PROXY") or None

def gen(text, path, speed=None):
    """合成一句旁白存成 wav（24kHz mono，句尾補 0.25 秒靜音），回傳秒數。"""
    mp3 = tempfile.mktemp(suffix=".mp3")
    for attempt in range(4):
        try:
            asyncio.run(edge_tts.Communicate(text, VOICE, rate=RATE, proxy=PROXY).save(mp3))
            if os.path.getsize(mp3) > 1000: break
        except Exception as e:
            if attempt == 3: raise
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", mp3, "-ar", "24000", "-ac", "1",
                    "-af", "apad=pad_dur=0.25", path], check=True)
    os.remove(mp3)
    with wave.open(path) as w:
        return w.getnframes() / w.getframerate()

if __name__ == "__main__":
    import sys
    print(gen(sys.argv[1], sys.argv[2]))
