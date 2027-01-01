"""Grava as 3 falas do teste e guarda o tempo de cada palavra. Uso: python voz.py"""
import asyncio,json,os,pathlib,subprocess,sys,wave
import numpy as np
sys.path.insert(0,os.path.join(os.environ['TEMP'],'atlas_voice_lib'))
import edge_tts
V=pathlib.Path(__file__).parent/'voz';SR=24000
falas=[('regua','Ela pode ser mais comprida que uma régua de escola. Vive dentro da gente. E muita gente que tem não sente nada.',.9),
 ('intestino','Quando adulta, ela mora no intestino delgado. Fica solta lá dentro e usa os músculos para não ser levada embora. Pode viver assim por um ou dois anos.',.8),
 ('contagio','A infecção começa quando alguém engole esse ovo. Ele pode estar na mão suja de terra, na água ou na verdura mal lavada.',1.9)]
async def grava(nome,txt):
    som,pal=b'',[]
    async for c in edge_tts.Communicate(txt,'pt-BR-AntonioNeural',rate='-8%',pitch='-3Hz',boundary='WordBoundary').stream():
        if c['type']=='audio':som+=c['data']
        else:pal.append([round(c['offset']/1e7,3),round(c['duration']/1e7,3),c['text']])
    (V/f'{nome}.mp3').write_bytes(som)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(V/f'{nome}.mp3'),'-ar',str(SR),'-ac','1',str(V/f'{nome}.wav')],check=True)
    return pal
t,partes,marcas=.7,[np.zeros(int(.7*SR))],{}
for nome,txt,pausa in falas:
    pal=asyncio.run(grava(nome,txt))
    with wave.open(str(V/f'{nome}.wav')) as w:y=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)
    fim=int((pal[-1][0]+pal[-1][1]+.12)*SR);y=y[:fim]
    marcas[nome]=[[round(t+i,2),p] for i,d,p in pal];partes+=[y,np.zeros(int(pausa*SR))];t+=len(y)/SR+pausa
with wave.open(str(V/'fala.wav'),'wb') as w:w.setparams((1,2,SR,0,'NONE','NONE'));w.writeframes(np.concatenate(partes).astype('<i2').tobytes())
marcas['total']=round(t,2);(V/'marcas.json').write_text(json.dumps(marcas,ensure_ascii=False),'utf8')
for k,v in marcas.items():print(k,v if k=='total' else ' '.join(f'{p}@{i}' for i,p in v))
