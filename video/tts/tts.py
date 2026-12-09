import sherpa_onnx, os, wave, numpy as np, sys, json
from opencc import OpenCC
cc=OpenCC('tw2sp')
d=os.path.join(os.path.dirname(os.path.abspath(__file__)),"vits-melo-tts-zh_en/")
cfg=sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=d+"model.onnx",lexicon=d+"lexicon.txt",tokens=d+"tokens.txt",dict_dir=d+"dict"),num_threads=4),rule_fsts=",".join(d+f for f in ["date.fst","number.fst","phone.fst"]))
tts=sherpa_onnx.OfflineTts(cfg)
def gen(text,path,speed=0.95):
    a=tts.generate(cc.convert(text),sid=1,speed=speed)
    s=np.array(a.samples); s=np.concatenate([s,np.zeros(int(a.sample_rate*0.25))])
    with wave.open(path,"wb") as w:
        w.setnchannels(1);w.setsampwidth(2);w.setframerate(a.sample_rate);w.writeframes((np.clip(s,-1,1)*32767).astype(np.int16).tobytes())
    return len(s)/a.sample_rate
if __name__=="__main__":
    print(gen(sys.argv[1],sys.argv[2]))
