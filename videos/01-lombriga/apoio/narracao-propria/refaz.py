"""Refaz só as frases tortas de uma narração, com a voz padrão, e emenda nas pausas.
Uso, na pasta do voz.py e com o mesmo Python: refaz.py c12:0 "c12:1=O oxi-úro tem cerca de um centímetro." ...  (NARRACAO vale aqui também)
c12:0 é a primeira frase da cena 12. Depois do = vai a grafia que ajuda a pronúncia; a conferência usa o texto do roteiro.
Tenta até 6 sementes por frase e fica com a primeira em que o computador entende todas as palavras, ou com a melhor nota.
Para usar uma gravação já feita, que fica em voz/frases: c12:1=c12f1-37.wav. Guarda a fala original em voz/antes. Depois rode voz.py --confere."""
import sys,pathlib,shutil
P=pathlib.Path(__file__).resolve().parent/'voz.py'
src=P.read_text('utf8');__file__=str(P);exec(src[:src.index("L=falas()")]);T=dict(falas())
import torch;from qwen_tts import Qwen3TTSModel;from faster_whisper import WhisperModel
frases=lambda k:re.split(r'(?<=[.?!]) ',T[k]);SONS={'ao rosado':'arrosado','inchada':'enxada','doencas':'duensas','lombriga':'lumbriga'}
def le(p):
    w=wave.open(str(p));return np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
def poe(p,y):
    w=wave.open(str(p),'wb');w.setparams((1,2,SR,0,'NONE','NONE'));w.writeframes((y*32767).astype('<i2').tobytes());w.close()
def erros(y,t):return [d for d in tempos(ouvido,y,t)[1] if not any(d==f'{a} -> {b}' or limpa(d)==limpa(a+b) for a,b in SONS.items())]
def pausa(y,a,b): # o trecho mais quieto perto do intervalo entre duas frases
    q=SR//100;n=len(y)//q;e=np.sqrt((y[:n*q].reshape(n,q)**2).mean(1));i=max(0,int(a*100)-25);f=min(n,int(b*100)+25);m=i+int(np.argmin(np.convolve(e[i:f],np.ones(8)/8,'same')));c=d=m
    while c>0 and e[c-1]<.012:c-=1
    while d<n-1 and e[d+1]<.012:d+=1
    return c/100,(d+1)/100
def borda(y,n=240):y=y.copy();y[:n]*=np.linspace(0,1,n);y[-n:]*=np.linspace(1,0,n);return y
rms=lambda y:np.sqrt(np.mean(y[np.abs(y)>.02*np.abs(y).max()]**2))
(V/'antes').mkdir(exist_ok=True);(V/'frases').mkdir(exist_ok=True)
falta=[];melhor={}
for a in sys.argv[1:]:
    q,_,g=a.partition('=');k,n=q.split(':')
    if g.endswith('.wav'):melhor[k,int(n)]=(0,0,le(V/'frases'/g));continue
    falta.append((k,int(n),g or frases(k)[int(n)]))
falta.sort(key=lambda f:len(f[2]))
if falta:
    ouvido=WhisperModel(str(F/'modelos/whisper'),device='cpu',compute_type='int8',cpu_threads=2)
    torch.set_num_threads(2);m=Qwen3TTSModel.from_pretrained(str(F/'modelos/qwen'),device_map='cpu',dtype=torch.float32,attn_implementation='sdpa')
    voz=torch.load(F/'copia/voz-padrao.pt',weights_only=False)
for sem in (11,23,37,41,53,67):
    resta=[f for f in falta if melhor.get(f[:2],(9,))[0]]
    for i in range(0,len(resta),2):
        g=resta[i:i+2];t0=time.time();torch.manual_seed(sem)
        a,_=m.generate_voice_clone(text=[t for *_,t in g],language=['Portuguese']*len(g),voice_clone_prompt=voz*len(g),max_new_tokens=200)
        for (k,n,t),y in zip(g,a):
            y=apara(np.asarray(y,float));poe(V/'frases'/f'{k}f{n}-{sem}.wav',y);d=erros(y,frases(k)[n])
            if len(d)<melhor.get((k,n),(9,))[0]:melhor[k,n]=(len(d),sem,y)
            print(k,n,'semente',sem,f'{len(y)/SR:.1f} s',d or 'ok',flush=True)
        print(f'  {time.time()-t0:.0f} s',flush=True)
for k in sorted({k for k,_ in melhor}):
    y=le(V/f'{k}.wav');pal=json.loads((V/f'{k}.json').read_text('utf8'));fr=frases(k);c=[];i=0
    if not (V/'antes'/f'{k}.wav').exists():shutil.copy(V/f'{k}.wav',V/'antes')
    for s in fr[:-1]:i+=len(re.findall(r'\w+',s));c.append(pausa(y,pal[i-1][0]+pal[i-1][1],pal[i][0]))
    lim=[0]+[v for p in c for v in p]+[len(y)/SR];o=[]
    for n in range(len(fr)):
        a,b=lim[2*n],lim[2*n+1];p=y[max(0,int((a-.03)*SR)):int((b+.05)*SR)]
        if (k,n) in melhor:p=melhor[k,n][2]*rms(p)/rms(melhor[k,n][2]);p=p[:len(p)-int(.07*SR)*(n<len(c))] # já vem com 0,12 s de silêncio no fim
        o.append(borda(p))
        if n<len(c):o.append(np.zeros(max(0,int((c[n][1]-c[n][0]-.08)*SR))))
    z=np.concatenate(o);z*=min(1,.97/np.abs(z).max());poe(V/f'{k}.wav',z);(V/f'{k}.json').unlink()
    print(k,'emendada nas pausas',c,f'{len(y)/SR:.1f} -> {len(z)/SR:.1f} s',flush=True)
