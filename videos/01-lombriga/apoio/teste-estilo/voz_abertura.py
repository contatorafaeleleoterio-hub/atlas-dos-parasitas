"""Grava a fala da abertura e guarda o tempo de cada palavra. Uso: python voz_abertura.py"""
import asyncio,json,os,pathlib,subprocess,sys
sys.path.insert(0,os.path.join(os.environ['TEMP'],'atlas_voice_lib'))
import edge_tts
V=pathlib.Path(__file__).parent/'voz'
txt='Tem um verme que entra pela boca, passa pelo pulmão e vai morar no intestino. O nome dele é lombriga. E hoje você vai conhecer essa inquilina de ponta a ponta.'
async def grava():
    som,pal=b'',[]
    async for c in edge_tts.Communicate(txt,'pt-BR-AntonioNeural',rate='-4%',pitch='-3Hz',boundary='WordBoundary').stream():
        if c['type']=='audio':som+=c['data']
        else:pal.append([round(c['offset']/1e7,3),round(c['duration']/1e7,3),c['text']])
    (V/'abertura.mp3').write_bytes(som);return pal
pal=asyncio.run(grava())
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(V/'abertura.mp3'),'-ar','24000','-ac','1',str(V/'abertura.wav')],check=True)
(V/'marcas-abertura.json').write_text(json.dumps(pal,ensure_ascii=False),'utf8');print(' '.join(f'{p}@{i}+{d}' for i,d,p in pal))
