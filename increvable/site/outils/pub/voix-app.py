"""Voix de la pub « Zéro pompe » (ElevenLabs, voix Brian ; la clé est ajoutée par le proxy). python3 voix-app.py <dossier> [clés à refaire]. Chaque son est gardé : relancer ne redépense rien."""
import sys, os, json, subprocess, urllib.request
D = sys.argv[1]; L = json.load(open(os.path.join(os.path.dirname(__file__), 'voix-app.json'))); K = list(L); refaire = sys.argv[2:]
for i, k in enumerate(K):
    m = f'{D}/voix-{k}.mp3'
    if not os.path.exists(m) or k in refaire:
        c = {'text': L[k], 'model_id': 'eleven_multilingual_v2', 'previous_text': ' '.join(L[x] for x in K[max(0, i - 2):i]) or 'Écoute bien.', 'next_text': L[K[i + 1]] if i + 1 < len(K) else '', 'seed': 11 + 7 * refaire.count(k), 'voice_settings': {'stability': .35, 'similarity_boost': .8, 'style': .45, 'use_speaker_boost': True, 'speed': 1.08}}
        q = urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/nPczCjzI2devNBz1zQrb?output_format=mp3_44100_128', json.dumps(c).encode(), {'content-type': 'application/json'}); open(m, 'wb').write(urllib.request.urlopen(q, timeout=60).read())
    s = 'silenceremove=start_periods=1:start_threshold=-42dB'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', m, '-af', f'{s},areverse,{s},areverse,highpass=f=75,equalizer=f=130:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1.2:g=3,acompressor=threshold=-22dB:ratio=4:attack=4:release=90:makeup=5dB,loudnorm=I=-14:TP=-1.5:LRA=5,aresample=44100', '-ac', '1', f'{D}/voix-{k}.wav'], check=True)
    print(k, subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{D}/voix-{k}.wav'], capture_output=True, text=True).stdout.strip(), L[k], flush=True)
