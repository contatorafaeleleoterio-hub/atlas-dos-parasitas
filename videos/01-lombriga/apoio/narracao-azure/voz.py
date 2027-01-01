"""Regrava a narração do vídeo da lombriga no Azure pago (plano S0), com a mesma voz do vídeo aprovado. Só o plano pago dá direito de uso comercial.
Uso, dentro desta pasta:
  python voz.py           mostra quantas falas faltam e o custo; não usa a chave e não cobra
  python voz.py --grava   grava o que falta, junta tudo e compara com o aprovado (para refazer uma fala, apague o .wav e o .json dela)
Depois: python ../completo/som.py põe a trilha. A chave fica cifrada em ~/.atlas-azure, fora do projeto: ver docs/guia-video-animado.md.
Lê as falas de ../roteiro-completo.md. Gera voz/fala.wav, voz/cenas.json e marcas.js, no mesmo formato de ../completo."""
import json,os,pathlib,re,subprocess,sys,wave
import numpy as np
sys.path.insert(0,os.path.join(os.environ['TEMP'],'atlas_voice_lib'))
import azure.cognitiveservices.speech as sdk
A=pathlib.Path(__file__).resolve().parent;V=A/'voz';SR=24000;VOZ='en-US-AndrewMultilingualNeural';REGIAO='eastus'
PRECO=85.1632/1e6 # reais por caractere em 01/01/2027, antes de impostos
ANTES=.25 # silêncio antes da fala em cada cena; igual a ../completo/voz.py
DEPOIS={'abertura':.75,'c05':1.0,'c10':1.1,'c13':1.0,'c18':.7,'c18b':4.1} # respiro depois da fala; nas outras, 0,6 s
def falas():
    s=(A.parent/'roteiro-completo.md').read_text('utf8');o=[]
    for b in re.split(r'^#+ ',s,flags=re.M):
        m=re.match(r'(Abertura|Cena (\d+))',b)
        if m:
            k='abertura' if m[1]=='Abertura' else f'c{int(m[2]):02}'
            for q,f in enumerate(re.findall(r'^- \*\*Fala.*?:\*\* (.+)$',b,re.M)):o.append((k+'b'*q,f.strip()))
    return o
def chave():
    q=pathlib.Path.home()/'.atlas-azure'
    if not q.exists():sys.exit('Falta guardar a chave do Azure: ver docs/guia-video-animado.md. Nada foi gravado nem cobrado.')
    ps="[Net.NetworkCredential]::new('',(Get-Content -LiteralPath $env:ARQ|ConvertTo-SecureString)).Password"
    return subprocess.check_output(['powershell','-NoProfile','-Command',ps],env={**os.environ,'ARQ':str(q)},text=True).strip()
def grava(k,txt,cfg):
    dito=txt.replace('SUS','Sus');pal=[]
    s=sdk.SpeechSynthesizer(speech_config=cfg,audio_config=None)
    s.synthesis_word_boundary.connect(lambda e:pal.append([round(e.audio_offset/1e7,3),round(e.duration.total_seconds(),3),e.text]) if e.boundary_type==sdk.SpeechSynthesisBoundaryType.Word else None)
    r=s.speak_text_async(dito).get()
    if r.reason!=sdk.ResultReason.SynthesizingAudioCompleted:sys.exit(f'Não gravou {k}: {r.cancellation_details.error_details}')
    a,b=(re.findall(r'\w+',z) for z in (dito,' '.join(p[2] for p in pal)))
    assert a==b,(k,a,b)
    with wave.open(str(V/f'{k}.wav'),'wb') as w:w.setparams((1,2,SR,0,'NONE','NONE'));w.writeframes(r.audio_data)
    (V/f'{k}.json').write_text(json.dumps(pal,ensure_ascii=False),'utf8')
L=falas();assert len(L)==20,len(L)
falta=[(k,t) for k,t in L if not (V/f'{k}.json').exists()];n=sum(len(t) for _,t in falta)
print(f'{len(L)} falas no roteiro, {len(falta)} por gravar: {n} caracteres, cerca de R$ {n*PRECO:.2f} antes de impostos')
if '--grava' not in sys.argv:sys.exit()
if falta:
    cfg=sdk.SpeechConfig(subscription=chave(),region=REGIAO);cfg.speech_synthesis_voice_name=VOZ
    cfg.set_speech_synthesis_output_format(sdk.SpeechSynthesisOutputFormat.Raw24Khz16BitMonoPcm);V.mkdir(exist_ok=True)
    for k,x in falta:grava(k,x,cfg)
t,partes,cenas,marcas=0,[],[],{}
for k,_ in L:
    pal=json.loads((V/f'{k}.json').read_text('utf8'))
    with wave.open(str(V/f'{k}.wav')) as w:y=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)
    y=y[:int((pal[-1][0]+pal[-1][1]+.15)*SR)];n=min(1200,len(y));y[-n:]*=np.linspace(1,0,n)
    d=round((ANTES+len(y)/SR+DEPOIS.get(k,.6))*24)/24;q=np.zeros(round(d*SR));i=int(ANTES*SR);q[i:i+len(y)]=y
    marcas[k]=[[round(ANTES+a,2),p] for a,_,p in pal];cenas.append([k,round(t,4),round(d,4)]);partes.append(q);t+=d
with wave.open(str(V/'fala.wav'),'wb') as w:w.setparams((1,2,SR,0,'NONE','NONE'));w.writeframes(np.concatenate(partes).astype('<i2').tobytes())
(V/'cenas.json').write_text(json.dumps({'cenas':cenas,'marcas':marcas},ensure_ascii=False),'utf8')
(A/'marcas.js').write_text('// Gerado por voz.py. CENAS: nome, início e duração. MARCAS: segundo de cada palavra, contado do início da cena.\nconst CENAS='+json.dumps(cenas)+';\nconst MARCAS='+json.dumps(marcas,ensure_ascii=False)+';\n','utf8')
# compara com o aprovado: se nada saiu do lugar, basta trocar o som; se saiu, o desenho precisa ser exportado de novo com este marcas.js
J=json.loads((A.parent/'completo/voz/cenas.json').read_text('utf8'));igual=True
for (k,_,d),(_,_,d0) in zip(cenas,J['cenas']):
    x,y=marcas[k],J['marcas'][k];dif=max(abs(a[0]-b[0]) for a,b in zip(x,y));mesmas=[p for _,p in x]==[p for _,p in y]
    igual&=mesmas and d==d0 and dif<=.041
    print(f'{k:9}duração {d:6.2f} (antes {d0:6.2f}), palavra mais fora do lugar {dif*1000:4.0f} ms'+('' if mesmas else ', PALAVRAS SEPARADAS DE OUTRO JEITO'))
print('total',round(t,2),'| mesmo tempo do aprovado: é só trocar o som' if igual else '| o tempo mudou: exportar o desenho de novo com este marcas.js')
