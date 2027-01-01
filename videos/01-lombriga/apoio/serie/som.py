# trilha e ruídos do início e do fim padrão, tudo gerado por código; junta com voz/fala.wav -> voz/teste.wav
# instrumentos copiados de ../completo/som.py. A abertura aprovada entra pronta, sem nenhuma mudança.
import json,numpy as np,wave
J=json.load(open('voz/falas.json',encoding='utf8'));INI={c:i for c,i,_ in J['cenas']};DUR={c:d for c,_,d in J['cenas']}
SR=48000;D=sum(DUR.values());N=round(SR*D);R=np.random.default_rng(3)
mus=np.zeros(N+SR*4);fx=np.zeros(N+SR*4)
Z=lambda t:t  # leva o tempo contado no trecho para o tempo do vídeo
def poe(f,t,s,v):
    i=int(Z(t)*SR)
    if i<0:s=s[-i:];i=0
    n=min(len(s),len(f)-i);f[i:i+n]+=s[:n]*v
tt=lambda d:np.arange(int(d*SR))/SR
def filtro(s,lo,hi):F=np.fft.rfft(s);q=np.fft.rfftfreq(len(s),1/SR);F*=1/(1+(q/hi)**4)*(1-1/(1+(q/max(lo,1))**4));s=np.fft.irfft(F,len(s));return s/(abs(s).max()+1e-9)
ruido=lambda d,lo,hi:filtro(R.standard_normal(int(d*SR)),lo,hi)
env=lambda d,a,q:np.minimum(tt(d)/a,1)*np.exp(-tt(d)*q)
nota=lambda m:440*2**((m-69)/12)
def marimba(m,d=1.1):t=tt(d);f=nota(m);return env(d,.003,6)*np.sin(6.283*f*t)+.35*env(d,.002,16)*np.sin(6.283*f*3.93*t)
def pizz(m,d=.7):t=tt(d);f=nota(m);return sum(np.sin(6.283*f*k*t)*np.exp(-t*(7+3*k))/k for k in range(1,6))*np.minimum(t/.003,1)
def manto(m,d):t=tt(d);f=nota(m);return np.sin(np.pi*t/d)**.7*(np.sin(6.283*f*t+.6*np.sin(6.283*.3*t))+.4*np.sin(6.283*f*2.003*t))
def vidro(m,d=.9):t=tt(d);f=nota(m);return sum(a*np.sin(6.283*f*k*t)*np.exp(-t*q) for k,a,q in((1,1,9),(2.76,.55,14),(5.4,.3,24)))*np.minimum(t/.001,1)
def pop(t,f=520,v=.34):d=.13;q=tt(d);poe(fx,t,np.sin(6.283*(f*q+f*1.5*q*q/d/2))*np.sin(np.pi*q/d)**.5*np.exp(-q*14),v)
def sopro(t,d,lo,hi,v):poe(fx,t,ruido(d,lo,hi)*np.sin(np.pi*tt(d)/d)**2,v)
def baque(t,f=95,v=.6):d=.3;q=tt(d);poe(fx,t,np.sin(6.283*f*q*(1+.5*np.exp(-q*30)))*np.exp(-q*17)+.5*ruido(d,700,3500)*np.exp(-q*70),v)
def bolha(t,f,v):d=.1;q=tt(d);poe(fx,t,np.sin(6.283*(f*q+f*4*q*q))*np.sin(np.pi*q/d),v)
def leito(a,b,lo,hi,v):d=b-a;poe(fx,a,ruido(d,lo,hi)*np.minimum(np.minimum(tt(d)/.4,1),(d-tt(d))/.4),v)
def bolhas(a,b,n,f=240,df=380,v=.08):
    for _ in range(int(n)):bolha(a+(b-a-.1)*R.random(),f+df*R.random(),v*(.5+.5*R.random()))
def desliza(t,d,f0,f1,v):q=tt(d);poe(fx,t,np.sin(6.283*(f0*q+(f1-f0)*q*q/d/2))*np.sin(np.pi*q/d)**.6,v)
def estalo(t,d=.07,lo=900,hi=6000,v=.3):poe(fx,t,ruido(d,lo,hi)*env(d,.002,60),v)
def tinido(t,m=93,v=.2):poe(fx,t,vidro(m),v);estalo(t,.05,2500,9000,v*.8)
def brilha(t,v=.16):
    for i,m in enumerate((81,85,88,93)):poe(fx,t+.07*i,marimba(m,.8),v)
def range_(t,d,v):  # dobradiça: um ronco fino que treme
    q=tt(d);f=210+90*np.sin(np.pi*q/d)+14*np.sin(6.283*9*q);poe(fx,t,np.sign(np.sin(6.283*np.cumsum(f)/SR))*(.5+.5*np.sin(6.283*23*q))*np.sin(np.pi*q/d)**1.2,v*.3);poe(fx,t,ruido(d,500,2200)*(.5+.5*np.sin(6.283*23*q))*np.sin(np.pi*q/d),v*.6)
MARCA=(69,72,76,74,81)  # a assinatura da série: cinco notas; no fim ela volta de trás para frente
def marca(t,notas,passo,v):
    for i,m in enumerate(notas):poe(mus,t+passo*i,marimba(m,1.6),v);poe(mus,t+passo*i,marimba(m+12,1),v*.3)
def cena(c):
    global Z;Z=lambda t,i=INI[c]:i+t
    return lambda p,n=0:[t for t,q in J['marcas'][c] if q==p][n]
LAM,FA,SOL,MI=[57,60,64,69],[53,57,60,65],[55,59,62,67],[52,56,59,64];B=.6;DES=[0,2,1,3,2,1,3,2]
def compasso(t,a,jeito,ate=99):  # jeito: 2 cheio, 1 fundo, 0 só o manto
    poe(mus,t,manto(a[0]-12 if jeito<2 else a[0],4*B+.5),.16 if jeito else .22)
    for k in range(8):
        q=t+k*B/2
        if q>=ate:break
        if jeito==2:poe(mus,q,marimba(a[DES[k]]+12),.5 if k%4==0 else .3)
        elif jeito==1 and k%2==0:poe(mus,q,marimba(a[[0,0,2,0,1,0,3,0][k]]+(12 if k==6 else 0)),.42)
        if jeito and k in(0,3,6):poe(mus,q,pizz(a[0]-12),.5)

# ---------- início sem fala: dez tempos de .6 s até a abertura. A música nasce com a porta, para quando a mão pega o vidro e volta crescendo até a boca
d=cena('ini');F=DUR['ini'];p,l,a,m,h,k=map(d,('porta','luz','acesa','mergulho','mao','tampa'))
leito(-.4,p+.6,60,380,.14);estalo(.02,.06,700,3200,.2);baque(.02,120,.22)
for i in range(5):estalo(.14+.13*i,.03,1800,6500,.07+.02*i)
p0=d('trinco');estalo(p0-.02,.05,1500,6000,.42);baque(p0,210,.34);tinido(p0+.01,81,.06);range_(p,.8,.26);sopro(p+.05,1.5,120,1100,.22)
poe(mus,0,manto(45,4.4),.24);poe(mus,p,manto(57,3.4),.14);marca(1.2,MARCA,.3,.62)
for i in range(27):q=l+(a-l)*i/26;estalo(q,.045,1400,6500,.1);pop(q,250+19*i,.055);baque(q,70,.05)  # os mesmos tempos de acende() em inicio.js
baque(a+.02,80,.34);brilha(a+.04,.08)
for i in range(8):tinido(a+.05+.13*i+.03*R.random(),90+int(9*R.random()),.05)
for i,(t,n) in enumerate(((2.4,57),(2.7,69),(3,72),(3.15,69),(3.3,76),(3.45,72),(3.6,79),(3.75,80))):poe(mus,t,marimba(n,.9),.34+.03*i)
for t in(1.2,1.8,2.4,3,3.6):poe(mus,t,pizz(45),.5)
sopro(m-.05,1.1,200,2400,.34);desliza(m,.95,150,440,.06)
i,n=int(h*SR),int(.1*SR);mus[i:i+n]*=np.linspace(1,0,n);mus[i+n:]=0  # a mão pegou: silêncio na música
q=tt(1.5);poe(fx,h-.01,np.minimum(q/.004,1)*(np.sin(6.283*(54*q+1.4*(1-np.exp(-q*12))))*np.exp(-q*4)+.6*np.sin(6.283*109*q)*np.exp(-q*5)),.42)
tinido(h,86,.26);estalo(h,.06,900,5000,.26);leito(h,F+.3,70,420,.1);sopro(h+.1,.6,200,1500,.24);bolhas(h+.15,k,5,v=.06);pop(h+.34,470,.28);baque(4.2,58,.34)
estalo(k-.02,.09,700,4500,.5);desliza(k,.16,240,620,.34);tinido(k+.08,88,.12);sopro(k+.05,.5,300,1800,.14)
desliza(k+.15,.7,150,330,.1);bolhas(k+.1,k+.85,10,v=.08)
for i in range(6):estalo(k+.25+.12*i,.08,400,1800,.1)
poe(mus,k,manto(52,3),.3);poe(mus,4.8,manto(53,2.4),.16);poe(mus,4.8,pizz(40),.5);poe(mus,5.4,pizz(40),.6);poe(mus,5.7,pizz(41),.6)
sopro(5.02,.66,180,1600,.42);desliza(5.06,.52,120,430,.14);desliza(5.36,.3,260,110,.18);bolhas(5.3,5.8,9,f=160,df=240,v=.12)
sopro(F-.5,.6,160,2000,.6);desliza(5.7,.12,130,390,.34);desliza(5.85,.1,120,330,.26)  # engole a tela

# ---------- cartão do teste
cena('cartao');sopro(-.05,.5,300,1900,.14);poe(mus,.05,manto(57,1.9),.2);poe(mus,.1,pizz(45),.5);poe(mus,1,pizz(52),.4)

# ---------- fim: seis compassos até o nome do canal, e a assinatura ao contrário
d=cena('fim');T=d('Até')+1.2;C0=T-24*B
compasso(C0-4*B,MI,0)
for i,(a,j) in enumerate(((LAM,1),(FA,2),(SOL,1),(LAM,2),(FA,2),(MI,2))):compasso(C0+i*4*B,a,j)
marca(T,MARCA[::-1],.3,.62);poe(mus,T,manto(57,4.6),.24);poe(mus,T,pizz(45),.6)
for i,m in enumerate((57,64,69,72)):poe(mus,T+2.1+.3*i,marimba(m,1.6),.24)
n,f,o,s7,q=d('lombriga'),d('Faltam'),d('oitocentos'),d('sete'),d('Qual');G=f-.24
leito(-.05,1.35,70,480,.16);desliza(.02,1.05,380,150,.12);bolhas(0,1.3,12,v=.1);pop(1.16,300,.22)
for i in range(4):estalo(.1+.2*i,.1,400,1800,.1)
sopro(.95,.5,300,1900,.1);baque(1.42,130,.28);estalo(1.42,.07,700,4500,.24);tinido(1.44,88,.08)
sopro(n-.24,.25,500,2600,.14);baque(n-.02,170,.34);estalo(n-.02,.06,900,5000,.3)
sopro(G-.5,.55,200,1500,.28);baque(G,150,.34);tinido(G,91,.24);brilha(G+.08,.1)
sopro(G+.1,1.7,140,1500,.18);pop(f,430,.22);pop(o-.05,520,.2)
for i in range(9):tinido(G+.5+.13*i,92+int(7*R.random()),.035)
baque(s7+.1,95,.22);pop(s7+.1,760,.15);estalo(s7+.09,.07,900,5000,.14)
desliza(q-.36,.42,300,70,.2);baque(q-.04,210,.24);estalo(q-.04,.05,1500,6000,.38);leito(q,d('oxiúro')-.3,60,360,.16);pop(q+.02,470,.24)
for i in range(4):sopro(q+.25+.75*i,.7,250,1400,.13)
for i in range(11):pop(q+.3+.26*i+.1*R.random(),300+260*R.random(),.08)
sopro(d('oxiúro')-.75,.8,160,1500,.26)
for i,w in enumerate(('oxiúro','piolho','giárdia')):
    a=d(w);tinido(a-.2,93+i,.16);sopro(a-.02,.55,240,1900,.15);poe(fx,a+.36,marimba((69,72,76)[i],1),.16);pop(a+.36,520+120*i,.18);baque(a+.48,140,.1)
x0=d('Deixa');sopro(x0-.1,.7,200,1600,.22);pop(x0+.44,560,.3)
for i in range(3):pop(x0+.55+.22*i,520+120*i,.24)
a=d('Até')
for i in range(20):estalo(a+.1+1.1*i/20,.045,1400,6000,.13);pop(a+.1+1.1*i/20,620-20*i,.07)
baque(T,80,.45);sopro(T,2.4,120,900,.14)
for r in range(2):
    for i in range(3):pop(a+1+.25*i+2.4*r,520+120*i,.13)

# ---------- voz na frente; a trilha abaixa quando alguém fala. Mesma mistura do vídeo aprovado
Z=lambda t:t
def le(c):w=wave.open(c);return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768,w.getframerate()
v,q=le('voz/fala.wav');v=np.interp(np.arange(N)/SR,np.arange(len(v))/q,v,left=0,right=0)
v/=abs(v).max();e=np.convolve(np.abs(v)[::48],np.ones(180)/180,'same');e=np.interp(np.arange(N),np.arange(len(e))*48,np.minimum(e/.06,1))
fim=np.minimum(1,(N-np.arange(N))/(SR*1.2));voz=.80*v*fim;resto=(mus[:N]/abs(mus).max()*(.30-.15*e)+fx[:N]*(.62-.2*e))*fim
resto[:round(INI['abertura']*SR)]*=1.55  # sem voz por cima, a trilha e os ruídos do início sobem
# a abertura pronta: troca inteira nos 12,75 s dela e passa em 0,1 s para o cartão
i,n=round(INI['abertura']*SR),round(DUR['abertura']*SR);k=int(.1*SR);ab=le('../completo/voz/teste.wav')[0][:n+k].copy();ab[n:]*=np.linspace(1,0,k)
s=np.tanh((voz+resto)*1.05)*.93/np.tanh(1.05);dentro=np.ones(N);dentro[i:i+n]=0;dentro[i-2880:i]=np.linspace(1,0,2880);dentro[i+n:i+n+k]=np.linspace(0,1,k);s=s*dentro;s[i:i+n+k]+=ab
o=wave.open('voz/teste.wav','wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(SR);o.writeframes((s*32767).clip(-32767,32767).astype(np.int16).tobytes());o.close()
# conferência: quanto a voz fica acima do resto e o volume geral de cada trecho
db=lambda q:20*np.log10(np.sqrt(np.mean(q*q))+1e-9);print('pico %.2f  duração %.3f s'%(abs(s).max(),N/SR))
for c in INI:
    i,j=int(INI[c]*SR),int((INI[c]+DUR[c])*SR);m=e[i:j]>.5;print(c,'volume %.1f dB'%db(s[i:j]),'| trecho mais quieto %.0f dB'%min(db(s[k:k+SR//2]) for k in range(i,j-SR//2+1,SR//4)),'| voz acima do resto %.1f dB'%(db(voz[i:j][m])-db(resto[i:j][m])) if m.any() else '')
    if m.any():  # os pontos em que o resto mais disputa com a voz
        P=sorted((db(voz[a:a+SR//2][e[a:a+SR//2]>.5])-db(resto[a:a+SR//2][e[a:a+SR//2]>.5]),round(a/SR-INI[c],2)) for a in range(i,j-SR//2+1,SR//4) if (e[a:a+SR//2]>.5).mean()>.5);print('   mais apertado:',' '.join('%.0f dB em %.2f |'%x for x in P[:9]))
