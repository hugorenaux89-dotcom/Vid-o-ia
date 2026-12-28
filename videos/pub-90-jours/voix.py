# Voix off ElevenLabs, une phrase par scène : (début, fin max, texte). Usage : voix.py <dossier>
import json,base64,subprocess,sys
V=[(.25,3.9,"Tu lâches la muscu au bout de deux semaines ?"),
(4.1,7.1,"Quatre-vingt-dix Jours te dit quoi faire, chaque jour."),
(7.25,9.95,"Donne ton objectif, et ton plan se crée tout seul."),
(10.15,12.95,"Tu ouvres l'appli : ta séance est prête."),
(13.1,16.95,"Une démo pour chaque exercice, et un chrono pour ton repos."),
(17.15,20.9,"Lance une séance guidée. Tu suis, c'est tout."),
(21.1,25.95,"Suis tes calories, scanne ton assiette en photo, ajoute un repas en un geste."),
(26.1,29.9,"Regarde ton poids évoluer, et débloque tes badges."),
(30.15,33.6,"Quatre-vingt-dix Jours. Ton jour un, c'est aujourd'hui.")]
def tts(i,v):
    b={"text":V[i][2],"model_id":"eleven_multilingual_v2","voice_settings":{"stability":.45,"similarity_boost":.8,"style":.25,"speed":1.05}}
    if i:b["previous_text"]=V[i-1][2]
    if i<len(V)-1:b["next_text"]=V[i+1][2]
    r=json.loads(subprocess.run(["curl","-sS","-m","60","-H","Content-Type: application/json","-d",json.dumps(b),f"https://api.elevenlabs.io/v1/text-to-speech/{v}/with-timestamps?output_format=mp3_44100_128"],capture_output=True,text=True).stdout)
    if "audio_base64" not in r:print(v,str(r)[:250]);return False
    open(f"{sys.argv[1]}/{i}.mp3","wb").write(base64.b64decode(r["audio_base64"]));return True
if __name__=="__main__":
    v=next((v for v in("jGpnMdbhtKgQbVrYezOx","TX3LPaxmHKxFdv7VOQHJ") if tts(0,v)),None)
    print("voix",v)
    if not v or not all(tts(i,v) for i in range(1,len(V))):sys.exit(1)
