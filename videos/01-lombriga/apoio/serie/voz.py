"""Grava a fala do fim padrão com a voz do canal e guarda o segundo de cada palavra. O início não tem fala: os tempos dele estão em ACONTECE.
Uso, dentro desta pasta: python voz.py   (fala já gravada é pulada; para refazer uma, apague o .mp3 e o .json dela)
Lê as falas de docs/roteiro-abertura-e-fim.md. Gera voz/fala.wav, voz/falas.json e marcas.js."""
import asyncio,json,os,pathlib,re,subprocess,sys,wave
import numpy as np
sys.path.insert(0,os.path.join(os.environ['TEMP'],'atlas_voice_lib'))
import edge_tts
A=pathlib.Path(__file__).resolve().parent;V=A/'voz';SR=24000;VOZ='en-US-AndrewMultilingualNeural'
PARTES={'fim':('F',.35,5.0)} # letra dos blocos no roteiro, silêncio antes e depois
INICIO,ACONTECE=6.0,[[.82,'trinco'],[.95,'porta'],[1.25,'luz'],[2.3,'acesa'],[2.8,'mergulho'],[3.85,'mao'],[4.5,'tampa']] # início sem fala: o desenho e o som leem estes segundos
ABERTURA,CARTAO=12.75,1.75 # a abertura aprovada entra inteira; o cartão só existe no teste
def texto(letra):
    s=(A.parents[3]/'docs/roteiro-abertura-e-fim.md').read_text('utf8')
    return ' '.join(f for b in re.split(r'^### ',s,flags=re.M)[1:] if re.match(letra+r'\d',b) for f in re.findall(r'^- \*\*Fala:\*\* (.+)$',b,re.M) if not f.startswith('nenhuma'))
async def grava(k,txt):
    if (V/f'{k}.mp3').exists() and (V/f'{k}.json').exists():return
    for n in range(4):
        try:
            som,pal=b'',[]
            async for c in edge_tts.Communicate(txt,VOZ,boundary='WordBoundary').stream():
                if c['type']=='audio':som+=c['data']
                else:pal.append([round(c['offset']/1e7,3),round(c['duration']/1e7,3),c['text']])
            a,b=(re.findall(r'\w+',z) for z in (txt,' '.join(p[2] for p in pal)));assert a==b,(k,a,b)
            (V/f'{k}.mp3').write_bytes(som);(V/f'{k}.json').write_text(json.dumps(pal,ensure_ascii=False),'utf8');return
        except (edge_tts.exceptions.EdgeTTSException,OSError) as e:print(k,type(e).__name__);await asyncio.sleep(4*(n+1))
    sys.exit(f'Não gravou {k}. Rode de novo.')
async def todas():
    for k,(l,_,_) in PARTES.items():await grava(k,texto(l))
asyncio.run(todas());t,cenas,marcas,sons=0,[],{'ini':ACONTECE},[]
for c,d in(('ini',INICIO),('abertura',ABERTURA),('cartao',CARTAO)):cenas.append([c,round(t,4),d]);sons.append(np.zeros(round(d*SR)));t+=d
for k,(_,antes,depois) in PARTES.items():
    pal=json.loads((V/f'{k}.json').read_text('utf8'))
    y=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(V/f'{k}.mp3'),'-ar',str(SR),'-ac','1','-f','s16le','pipe:1']),'<i2').astype(float)
    y=y[:int((pal[-1][0]+pal[-1][1]+.15)*SR)];n=1200;y[-n:]*=np.linspace(1,0,n)
    d=round((antes+len(y)/SR+depois)*24)/24;q=np.zeros(round(d*SR));i=int(antes*SR);q[i:i+len(y)]=y
    marcas[k]=[[round(antes+a,2),p] for a,_,p in pal];cenas.append([k,round(t,4),round(d,4)]);sons.append(q);t+=d
with wave.open(str(V/'fala.wav'),'wb') as w:w.setparams((1,2,SR,0,'NONE','NONE'));w.writeframes(np.concatenate(sons).astype('<i2').tobytes())
(V/'falas.json').write_text(json.dumps({'cenas':cenas,'marcas':marcas},ensure_ascii=False),'utf8')
(A/'marcas.js').write_text('// Gerado por voz.py. TRECHOS: nome, início e duração. DITAS: segundo de cada palavra, contado do início do trecho.\nconst TRECHOS='+json.dumps(cenas)+';\nconst DITAS='+json.dumps(marcas,ensure_ascii=False)+';\n','utf8')
for k,a,d in cenas:print(f'{k:9}{a:8.2f}{d:7.2f}',' '.join(f'{p}@{i}' for i,p in marcas.get(k,[])))
print('total',round(t,4))
