import json,sys,subprocess,base64,re
v,m,out=sys.argv[1:4]
t=open('script.txt').read().strip()
vs={"stability":0.5} if m=='eleven_v3' else {"stability":0.38,"similarity_boost":0.8,"style":0.35,"use_speaker_boost":True}
if len(sys.argv)>4: vs["speed"]=float(sys.argv[4])
b=json.dumps({"text":t,"model_id":m,"voice_settings":vs,**({"language_code":"fr"} if m=='eleven_v3' else {})})
r=subprocess.run(["curl","-sS","-X","POST",f"https://api.elevenlabs.io/v1/text-to-speech/{v}/with-timestamps?output_format=mp3_44100_128","-H","xi-api-key: x","-H","content-type: application/json","-d",b],capture_output=True,text=True).stdout
d=json.loads(r)
if 'audio_base64' not in d: sys.exit(r[:500])
open(out+'.mp3','wb').write(base64.b64decode(d['audio_base64']));json.dump(d['alignment'],open(out+'.json','w'))
print(out,d['alignment']['character_end_times_seconds'][-1])
