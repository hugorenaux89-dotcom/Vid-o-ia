# montage.py <dossier de travail> <sortie.mp4> : cale la voix, mixe, encode
import sys,subprocess as sp
from voix import V
W,O=sys.argv[1:3];n=len(V)
dur=lambda f:float(sp.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f],capture_output=True,text=True).stdout)
F=["-i",f"{W}/m.wav"];fc=[]
for i,(a,b,t) in enumerate(V):
    s=f"{W}/v/{i}s.wav"
    sp.run(["ffmpeg","-v","error","-y","-i",f"{W}/v/{i}.wav","-af","silenceremove=stop_periods=-1:stop_duration=0.2:stop_threshold=-40dB",s],check=True)
    d=dur(s);k=max(1,d/(b-a));print(i,"%.2fs tempo %.2f fin %.2f"%(d,k,a+d/k))
    F+=["-i",s];fc.append(f"[{i+1}]atempo={k:.4f},loudnorm=I=-16:TP=-2,aresample=44100,aformat=channel_layouts=stereo,adelay={int(a*1000)}:all=1[v{i}]")
fc.append("".join(f"[v{i}]" for i in range(n))+f"amix={n}:normalize=0,apad,atrim=0:34,asplit[v][k]")
fc.append("[0]volume=.42[m];[m][k]sidechaincompress=threshold=.03:ratio=5:attack=15:release=300[d];[d][v]amix=2:normalize=0,loudnorm=I=-14:TP=-1.5,aresample=48000[a]")
sp.run(["ffmpeg","-v","error","-y"]+F+["-framerate","30","-i",f"{W}/frames/%05d.jpg","-filter_complex",";".join(fc),"-map",f"{n+1}:v","-map","[a]","-vf","scale=out_color_matrix=bt709:out_range=tv,format=yuv420p","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-c:v","libx264","-crf","18","-preset","fast","-c:a","aac","-b:a","192k","-t","34","-movflags","+faststart",O],check=True)
