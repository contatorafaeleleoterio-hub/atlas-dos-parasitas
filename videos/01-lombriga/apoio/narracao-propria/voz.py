"""Narração do vídeo com uma voz copiada no próprio computador: grátis, sem conta e sem internet (Qwen3-TTS 0.6B, licença Apache 2.0).
Uso, dentro desta pasta, com o Python da ferramenta (~/.atlas-voz/venv/Scripts/python):
  python voz.py           mostra quantas falas faltam
  python voz.py --grava [semente]   grava o que falta com a voz mapeada (para refazer uma fala, apague o .wav e o .json dela e use outra semente)
  python voz.py --confere   acha o segundo de cada palavra, mostra o que saiu diferente do texto e, com tudo pronto, junta as falas
  python refaz.py c12:0       refaz só a frase torta (cena e número da frase, contando do zero)
No vídeo novo fica em completo. Na lombriga, a voz aprovada está em outra pasta: defina NARRACAO com o caminho completo de narracao-joao.
Depois: completo/som.py, rodado na pasta que tem a voz, põe a trilha.
A voz padrão dos vídeos fica fora do projeto, em ~/.atlas-voz/copia/voz-padrao.pt (feita por mapeia.py, da mesma pasta). Não vai para o repositório nem para a internet.
Lê as falas de ../roteiro-completo.md. Gera voz/fala.wav, voz/cenas.json e marcas.js."""
import difflib,json,os,pathlib,re,sys,time,unicodedata,wave
import numpy as np
A=pathlib.Path(os.environ.get('NARRACAO') or pathlib.Path(__file__).parent).resolve();V=A/'voz';SR=24000
F=pathlib.Path(os.environ.get('ATLAS_VOZ') or pathlib.Path.home()/'.atlas-voz')
LOTE=2 # falas geradas juntas: 4 ocupam quase toda a memória do PC (12 GB)
ANTES=.35 # silêncio antes da primeira palavra de cada cena
DEPOIS={'abertura':.75,'c05':1.0,'c10':1.1,'c13':1.0,'c18':.7} # respiro depois da fala; nas outras, 0,6 s
def falas():
    s=(A.parent/'roteiro-completo.md').read_text('utf8');o=[]
    for b in re.split(r'^#+ ',s,flags=re.M):
        m=re.match(r'(Abertura|Cena (\d+))',b)
        if m:
            k='abertura' if m[1]=='Abertura' else f'c{int(m[2]):02}'
            o.append((k,re.search(r'^- \*\*Fala.*?:\*\* (.+)$',b,re.M)[1].strip().replace('SUS','Sus'))) # a segunda fala da cena 18 citava o episódio um e não entra
    return o
def limpa(s):return re.sub('[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
def tempos(ouvido,y,txt):
    """Segundo de cada palavra do texto. Palavra que o computador ouviu diferente fica entre as vizinhas, na proporção do tamanho."""
    x=np.interp(np.arange(0,len(y)/SR,1/16000),np.arange(len(y))/SR,y).astype('float32')
    w=[(p.start,p.end,limpa(p.word)) for s in ouvido.transcribe(x,language='pt',word_timestamps=True,suppress_tokens=[-1]+[i for p,i in ouvido.hf_tokenizer.get_vocab().items() if re.search(r'\d',p) and '<|' not in p],condition_on_previous_text=False)[0] for p in s.words]
    certo=re.findall(r'\w+',txt);t=[None]*len(certo)
    iguais=difflib.SequenceMatcher(None,[limpa(p) for p in certo],[p[2] for p in w],autojunk=False)
    for a,b,n in iguais.get_matching_blocks():
        for j in range(n):t[a+j]=w[b+j][:2]
    dif=[' '.join(certo[a:b])+' -> '+' '.join(p[2] for p in w[c:d]) for o,a,b,c,d in iguais.get_opcodes() if o!='equal'];i=0 # no texto -> o que o computador ouviu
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
L=falas();V.mkdir(exist_ok=True)
grava=lambda k,y:(lambda w:(w.setparams((1,2,SR,0,'NONE','NONE')),w.writeframes((y*32767).astype('<i2').tobytes()),w.close()))(wave.open(str(V/f'{k}.wav'),'wb'))
le=lambda k:(lambda w:np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float))(wave.open(str(V/f'{k}.wav')))
falta=sorted([(k,t) for k,t in L if not (V/f'{k}.wav').exists()],key=lambda f:len(f[1]))
print(f'{len(L)} falas no roteiro, {len(falta)} por gravar',flush=True)
if '--grava' in sys.argv and falta:
    import torch;from qwen_tts import Qwen3TTSModel
    torch.set_num_threads(2) # o PC tem 2 núcleos
    m=Qwen3TTSModel.from_pretrained(str(F/'modelos/qwen'),device_map='cpu',dtype=torch.float32,attn_implementation='sdpa')
    voz=torch.load(F/'copia/voz-padrao.pt',weights_only=False)
    for n in range(0,len(falta),LOTE):
        g=falta[n:n+LOTE];i=time.time();torch.manual_seed(int((sys.argv[sys.argv.index('--grava')+1:]+[7])[0]))
        a,sr=m.generate_voice_clone(text=[t for _,t in g],language=['Portuguese']*len(g),voice_clone_prompt=voz*len(g),max_new_tokens=450);assert sr==SR
        for (k,_),y in zip(g,a):grava(k,apara(np.asarray(y,float)))
        d=sum(len(y) for y in a)/SR;print(' '.join(k for k,_ in g),f'| {d:.0f} s de voz em {time.time()-i:.0f} s',flush=True)
if '--confere' not in sys.argv:sys.exit()
novas=[(k,t) for k,t in L if (V/f'{k}.wav').exists() and not (V/f'{k}.json').exists()]
if novas:
    from faster_whisper import WhisperModel
    ouvido=WhisperModel(str(F/'modelos/whisper'),device='cpu',compute_type='int8',cpu_threads=2)
    for k,t in novas:
        y=le(k)/32768;pal,dif=tempos(ouvido,y,t);(V/f'{k}.json').write_text(json.dumps(pal,ensure_ascii=False),'utf8')
        print(f'{k:9}{len(y)/SR:5.1f} s, {len(pal)} palavras'+(f' | saiu diferente: {dif}' if dif else ''),flush=True)
if any(not (V/f'{k}.json').exists() for k,_ in L):sys.exit('ainda há fala por gravar')
dura=[round((ANTES+len(le(k))/SR+DEPOIS.get(k,.6))*24) for k,_ in L];q=sum(dura) # em quadros
falta=next(n for n in range(60) if .1<(q+n)/24%2.4<=.1+1/24) # o conteúdo acaba logo depois de um compasso da trilha (2,4 s): o resto vai dividido nas pausas
t,partes,cenas,marcas=0,[],[],{}
for n,(k,_) in enumerate(L):
    pal=json.loads((V/f'{k}.json').read_text('utf8'))
    y=le(k)
    d=(dura[n]+falta*(n+1)//len(L)-falta*n//len(L))/24;q=np.zeros(round(d*SR));i=int(ANTES*SR);q[i:i+len(y)]=y
    marcas[k]=[[round(ANTES+a,2),p] for a,_,p in pal];cenas.append([k,round(t,4),round(d,4)]);partes.append(q);t+=d
with wave.open(str(V/'fala.wav'),'wb') as w:w.setparams((1,2,SR,0,'NONE','NONE'));w.writeframes(np.concatenate(partes).astype('<i2').tobytes())
(V/'cenas.json').write_text(json.dumps({'cenas':cenas,'marcas':marcas},ensure_ascii=False),'utf8')
(A/'marcas.js').write_text('// Gerado por voz.py. CENAS: nome, início e duração. MARCAS: segundo de cada palavra, contado do início da cena.\nconst CENAS='+json.dumps(cenas)+';\nconst MARCAS='+json.dumps(marcas,ensure_ascii=False)+';\n','utf8')
print('total',round(t,2),'s | quadro em que o fim padrão começa, para final/montagem.js e final/som.py:',144+round(t*24))
