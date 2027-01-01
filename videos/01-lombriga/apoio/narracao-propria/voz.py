"""Narração do vídeo da lombriga com uma voz copiada no próprio computador: grátis, sem conta e sem internet (Qwen3-TTS 0.6B, licença Apache 2.0).
Uso, dentro desta pasta, com o Python da ferramenta (~/.atlas-voz/venv/Scripts/python):
  python voz.py           mostra quantas falas faltam
  python voz.py --grava   grava o que falta, acha o segundo de cada palavra e junta tudo (para refazer uma fala, apague o .wav e o .json dela)
Depois: python ../completo/som.py põe a trilha, e o desenho é exportado de novo com o marcas.js daqui.
A amostra da voz fica fora do projeto, em ~/.atlas-voz: amostra.wav e amostra.txt (o que foi dito nela). É dado pessoal: não vai para o repositório nem para a internet.
Lê as falas de ../roteiro-completo.md. Gera voz/fala.wav, voz/cenas.json e marcas.js, no mesmo formato de ../completo."""
import difflib,json,os,pathlib,re,sys,time,unicodedata,wave
import numpy as np
A=pathlib.Path(__file__).resolve().parent;V=A/'voz';SR=24000
F=pathlib.Path(os.environ.get('ATLAS_VOZ') or pathlib.Path.home()/'.atlas-voz')
ANTES=.35 # silêncio antes da primeira palavra de cada cena
DEPOIS={'abertura':.75,'c05':1.0,'c10':1.1,'c13':1.0,'c18':.7,'c18b':4.1} # respiro depois da fala; nas outras, 0,6 s
def falas():
    s=(A.parent/'roteiro-completo.md').read_text('utf8');o=[]
    for b in re.split(r'^#+ ',s,flags=re.M):
        m=re.match(r'(Abertura|Cena (\d+))',b)
        if m:
            k='abertura' if m[1]=='Abertura' else f'c{int(m[2]):02}'
            for q,f in enumerate(re.findall(r'^- \*\*Fala.*?:\*\* (.+)$',b,re.M)):o.append((k+'b'*q,f.strip()))
    return o
def limpa(s):return re.sub('[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
def tempos(ouvido,y,txt):
    """Segundo de cada palavra do texto. Palavra que o computador ouviu diferente fica entre as vizinhas, na proporção do tamanho."""
    x=np.interp(np.arange(0,len(y)/SR,1/16000),np.arange(len(y))/SR,y).astype('float32')
    w=[(p.start,p.end,limpa(p.word)) for s in ouvido.transcribe(x,language='pt',word_timestamps=True,condition_on_previous_text=False)[0] for p in s.words]
    certo=re.findall(r'\w+',txt);t=[None]*len(certo)
    for a,b,n in difflib.SequenceMatcher(None,[limpa(p) for p in certo],[p[2] for p in w],autojunk=False).get_matching_blocks():
        for j in range(n):t[a+j]=w[b+j][:2]
    dif=[p for p,q in zip(certo,t) if q is None];i=0
    while i<len(t):
        f=i
        while f<len(t) and t[f] is None:f+=1
        if f>i:
            a=t[i-1][1] if i else 0;b=t[f][0] if f<len(t) else len(y)/SR;n=[len(p) for p in certo[i:f]]
            for j in range(f-i):t[i+j]=(a+(b-a)*sum(n[:j])/sum(n),a+(b-a)*sum(n[:j+1])/sum(n))
        i=f+1
    return [[round(float(a),3),round(float(b-a),3),p] for (a,b),p in zip(t,certo)],dif
def apara(y):
    """Tira o silêncio das pontas e deixa todas as falas no mesmo volume."""
    q=SR//100;e=np.sqrt(np.add.reduceat(y**2,np.arange(0,len(y),q))/q);voz=np.flatnonzero(e>.03*e.max())
    y=y[max(0,voz[0]*q-q):(voz[-1]+1)*q+int(.12*SR)];y=y*.1/np.sqrt(np.mean(y[np.abs(y)>.02*np.abs(y).max()]**2))
    n=min(1200,len(y));y[-n:]*=np.linspace(1,0,n);return y*min(1,.97/np.abs(y).max())
L=falas();assert len(L)==20,len(L)
falta=[(k,t) for k,t in L if not (V/f'{k}.json').exists()]
print(f'{len(L)} falas no roteiro, {len(falta)} por gravar',flush=True)
if '--grava' not in sys.argv:sys.exit()
if falta:
    import torch;from qwen_tts import Qwen3TTSModel;from faster_whisper import WhisperModel
    torch.set_num_threads(2);V.mkdir(exist_ok=True) # o PC tem 2 núcleos
    m=Qwen3TTSModel.from_pretrained(str(F/'modelos/qwen'),device_map='cpu',dtype=torch.float32,attn_implementation='sdpa')
    ouvido=WhisperModel(str(F/'modelos/whisper'),device='cpu',compute_type='int8',cpu_threads=2)
    copia=m.create_voice_clone_prompt(ref_audio=str(F/'amostra.wav'),ref_text=(F/'amostra.txt').read_text('utf8').strip())
    for k,t in falta:
        t=t.replace('SUS','Sus');i=time.time();melhor=None
        for semente in (7,11,23): # a cópia às vezes engole palavra: tenta de novo e fica com a melhor
            torch.manual_seed(semente);a,sr=m.generate_voice_clone(text=t,language='Portuguese',voice_clone_prompt=copia);assert sr==SR
            y=apara(np.asarray(a[0],float));pal,dif=tempos(ouvido,y,t)
            if melhor is None or len(dif)<len(melhor[2]):melhor=y,pal,dif
            if len(dif)<=.05*len(pal):break
        y,pal,dif=melhor
        with wave.open(str(V/f'{k}.wav'),'wb') as w:w.setparams((1,2,SR,0,'NONE','NONE'));w.writeframes((y*32767).astype('<i2').tobytes())
        (V/f'{k}.json').write_text(json.dumps(pal,ensure_ascii=False),'utf8')
        print(f'{k:9}{len(y)/SR:5.1f} s de voz em {time.time()-i:4.0f} s'+(f' | ouvir, pode ter saído diferente: {dif}' if dif else ''),flush=True)
t,partes,cenas,marcas=0,[],[],{}
for k,_ in L:
    pal=json.loads((V/f'{k}.json').read_text('utf8'))
    with wave.open(str(V/f'{k}.wav')) as w:y=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)
    d=round((ANTES+len(y)/SR+DEPOIS.get(k,.6))*24)/24;q=np.zeros(round(d*SR));i=int(ANTES*SR);q[i:i+len(y)]=y
    marcas[k]=[[round(ANTES+a,2),p] for a,_,p in pal];cenas.append([k,round(t,4),round(d,4)]);partes.append(q);t+=d
with wave.open(str(V/'fala.wav'),'wb') as w:w.setparams((1,2,SR,0,'NONE','NONE'));w.writeframes(np.concatenate(partes).astype('<i2').tobytes())
(V/'cenas.json').write_text(json.dumps({'cenas':cenas,'marcas':marcas},ensure_ascii=False),'utf8')
(A/'marcas.js').write_text('// Gerado por voz.py. CENAS: nome, início e duração. MARCAS: segundo de cada palavra, contado do início da cena.\nconst CENAS='+json.dumps(cenas)+';\nconst MARCAS='+json.dumps(marcas,ensure_ascii=False)+';\n','utf8')
print('total',round(t,2),'s | quadro em que o fim padrão começa, para final/montagem.js e final/som.py:',144+round(next(c[1] for c in cenas if c[0]=='c18b')*24))
