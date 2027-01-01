"""Grava a abertura e as 18 cenas com a voz do EP01 e guarda o segundo de cada palavra, contado do início da cena.
Uso, dentro desta pasta: python voz.py   (fala já gravada é pulada; para refazer uma, apague o .mp3 e o .json dela)
Lê as falas de ../roteiro-completo.md. Gera voz/fala.wav, voz/cenas.json e marcas.js."""
import asyncio,json,os,pathlib,re,subprocess,sys,wave
import numpy as np
sys.path.insert(0,os.path.join(os.environ['TEMP'],'atlas_voice_lib'))
import edge_tts
A=pathlib.Path(__file__).resolve().parent;V=A/'voz';SR=24000;VOZ='en-US-AndrewMultilingualNeural'
ANTES=.25 # silêncio antes da fala em cada cena
DEPOIS={'abertura':.75,'c05':1.0,'c10':1.1,'c13':1.0,'c18':.7,'c18b':2.6} # respiro depois da fala; nas outras, 0,6 s
def falas():
    s=(A.parent/'roteiro-completo.md').read_text('utf8');o=[]
    for b in re.split(r'^#+ ',s,flags=re.M):
        m=re.match(r'(Abertura|Cena (\d+))',b)
        if m:
            k='abertura' if m[1]=='Abertura' else f'c{int(m[2]):02}'
            for q,f in enumerate(re.findall(r'^- \*\*Fala.*?:\*\* (.+)$',b,re.M)):o.append((k+'b'*q,f.strip()))
    return o
async def grava(k,txt):
    if (V/f'{k}.mp3').exists() and (V/f'{k}.json').exists():return
    dito=txt.replace('SUS','Sus')
    for n in range(4):
        try:
            som,pal=b'',[]
            async for c in edge_tts.Communicate(dito,VOZ,boundary='WordBoundary').stream():
                if c['type']=='audio':som+=c['data']
                else:pal.append([round(c['offset']/1e7,3),round(c['duration']/1e7,3),c['text']])
            a,b=(re.findall(r'\w+',z) for z in (dito,' '.join(p[2] for p in pal)))
            assert a==b,(k,a,b)
            (V/f'{k}.mp3').write_bytes(som);(V/f'{k}.json').write_text(json.dumps(pal,ensure_ascii=False),'utf8');return
        except (edge_tts.exceptions.EdgeTTSException,OSError) as e:print(k,type(e).__name__);await asyncio.sleep(4*(n+1))
    sys.exit(f'Não gravou {k}. Rode de novo.')
async def todas(l):
    for k,t in l:await grava(k,t)
L=falas();assert len(L)==20,len(L);asyncio.run(todas(L))
t,partes,cenas,marcas=0,[],[],{}
for k,_ in L:
    pal=json.loads((V/f'{k}.json').read_text('utf8'))
    y=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(V/f'{k}.mp3'),'-ar',str(SR),'-ac','1','-f','s16le','pipe:1']),'<i2').astype(float)
    y=y[:int((pal[-1][0]+pal[-1][1]+.15)*SR)];n=min(1200,len(y));y[-n:]*=np.linspace(1,0,n)
    d=round((ANTES+len(y)/SR+DEPOIS.get(k,.6))*24)/24;q=np.zeros(round(d*SR));i=int(ANTES*SR);q[i:i+len(y)]=y
    marcas[k]=[[round(ANTES+a,2),p] for a,_,p in pal];cenas.append([k,round(t,4),round(d,4)]);partes.append(q);t+=d
with wave.open(str(V/'fala.wav'),'wb') as w:w.setparams((1,2,SR,0,'NONE','NONE'));w.writeframes(np.concatenate(partes).astype('<i2').tobytes())
(V/'cenas.json').write_text(json.dumps({'cenas':cenas,'marcas':marcas},ensure_ascii=False),'utf8')
(A/'marcas.js').write_text('// Gerado por voz.py. CENAS: nome, início e duração. MARCAS: segundo de cada palavra, contado do início da cena.\nconst CENAS='+json.dumps(cenas)+';\nconst MARCAS='+json.dumps(marcas,ensure_ascii=False)+';\n','utf8')
for k,a,d in cenas:print(f'{k:9}{a:8.2f}{d:7.2f}',' '.join(f'{p}@{i}' for i,p in marcas[k]))
print('total',round(t,2))
