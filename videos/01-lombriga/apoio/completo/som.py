# trilha e ruídos do vídeo completo, tudo gerado por código; junta com voz/fala.wav -> voz/teste.wav
# instrumentos copiados de ../teste-estilo/som.py. Os tempos saem de voz/cenas.json: ruído preso à palavra
import json,numpy as np,wave
J=json.load(open('voz/cenas.json',encoding='utf8'));INI={c:i for c,i,_ in J['cenas']};DUR={c:d for c,_,d in J['cenas']}
SR=48000;D=sum(DUR.values());N=int(SR*D);R=np.random.default_rng(3)
mus=np.zeros(N+SR*3);fx=np.zeros(N+SR*3)
Z=lambda t:t  # leva o tempo usado na cena para o tempo do vídeo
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
def pop(t,f=520,v=.34):d=.13;q=tt(d);poe(fx,t,np.sin(6.283*(f*q+f*1.5*q*q/d/2))*np.sin(np.pi*q/d)**.5*np.exp(-q*14),v)
def sopro(t,d,lo,hi,v):poe(fx,t,ruido(d,lo,hi)*np.sin(np.pi*tt(d)/d)**2,v)
def baque(t,f=95,v=.6):d=.3;q=tt(d);poe(fx,t,np.sin(6.283*f*q*(1+.5*np.exp(-q*30)))*np.exp(-q*17)+.5*ruido(d,700,3500)*np.exp(-q*70),v)
def bolha(t,f,v):d=.1;q=tt(d);poe(fx,t,np.sin(6.283*(f*q+f*4*q*q))*np.sin(np.pi*q/d),v)
# ruídos que se repetem nas cenas novas
def leito(a,b,lo,hi,v):d=b-a;poe(fx,a,ruido(d,lo,hi)*np.minimum(np.minimum(tt(d)/.4,1),(d-tt(d))/.4),v)
def agua(a,b,v=.13):d=b-a;poe(fx,a,ruido(d,500,2600)*(.7+.3*np.sin(tt(d)*41))*np.minimum(np.minimum(tt(d)/.25,1),(d-tt(d))/.3),v);bolhas(a,b,8*d,500,600,.06)
def bolhas(a,b,n,f=240,df=380,v=.08):
    for _ in range(int(n)):bolha(a+(b-a-.1)*R.random(),f+df*R.random(),v*(.5+.5*R.random()))
def desliza(t,d,f0,f1,v):q=tt(d);poe(fx,t,np.sin(6.283*(f0*q+(f1-f0)*q*q/d/2))*np.sin(np.pi*q/d)**.6,v)
def gole(t,v=.28):desliza(t,.22,260,75,v)
def passos(a,b,v=.1):
    for t in np.arange(a,b,.36):baque(t,140+40*R.random(),v)
def estalo(t,d=.07,lo=900,hi=6000,v=.3):poe(fx,t,ruido(d,lo,hi)*env(d,.002,60),v)
def catraca(a,b,n,v=.1):
    for i in range(n):estalo(a+(b-a)*i/n,.04,1500,5000,v)
def brilha(t,v=.16):
    for i,m in enumerate((81,85,88,93)):poe(fx,t+.07*i,marimba(m,.8),v)
def tosse(t,v=.3):
    for k,w in((0,1),(.19,.7)):poe(fx,t+k,ruido(.16,250,1900)*env(.16,.006,22),v*w)
def cena(c):
    global Z;Z=lambda t,i=INI[c]:i+t
    return lambda p,n=0:[t for t,q in J['marcas'][c] if q==p][n]

# ---------- trilha: 100 batidas por minuto. Cada parte tem acordes e desenho próprios
LAM,FA,SOL,MI,REM,DO=[57,60,64,69],[53,57,60,65],[55,59,62,67],[52,56,59,64],[50,57,62,65],[48,60,64,67]
PARTES=[('abertura',[LAM,FA,SOL,MI],[0,2,1,3,2,1,3,2]),('c06',[REM,LAM,FA,MI],[0,1,2,3,2,3,1,2]),('c11',[LAM,DO,FA,SOL],[0,3,2,3,1,3,2,3]),('c14',[FA,SOL,DO,LAM],[0,1,2,3,1,2,3,2]),('c18b',[LAM,FA,SOL,MI],[0,2,1,3,2,1,3,2])]
d14=cena('c14');ALERTA=(INI['c14']+d14('Dor')-.2,INI['c14']+d14('Não')-.1)
FIM=INI['c18b']+cena('c18b')('quê')+.55;B=.6
# dentro do corpo e no alerta a trilha fica funda
FUNDO=[(0,cena('abertura')('nome'))]+[(INI[c],INI[c]+DUR[c]) for c in('c06','c07')]+[(INI['c10'],INI['c10']+cena('c10')('Do')-.15),ALERTA];Z=lambda t:t
fundo=lambda t:any(a<=t<b for a,b in FUNDO)
for c in range(int(FIM/(4*B))+1):
    t0=c*4*B;_,AC,DES=[p for p in PARTES if INI[p[0]]<=t0+2*B][-1];a=AC[c%4]
    for k in range(8):
        t=t0+k*B/2
        if t>FIM-.1:break
        alerta=ALERTA[0]<=t<ALERTA[1]
        if not fundo(t):
            if c%8<7 or k%2==0:poe(mus,t,marimba(a[DES[k]]+12),.5 if k%4==0 else .3)  # o último compasso de cada 8 respira
        elif k%2==0 and not alerta:poe(mus,t,marimba(a[[0,0,2,0,1,0,3,0][k]]+(12 if k==6 else 0)),.42)
        if k in(0,3,6) and not alerta:poe(mus,t,pizz(a[0]-12),.5)
    if t0<FIM-1:poe(mus,t0,manto(a[0]-12 if fundo(t0+1) else a[0],4*B+.5),.16)
for m in(57,64,69,73):poe(mus,FIM,marimba(m,2.6),.4)
poe(mus,FIM,manto(57,3.6),.2)

# ---------- cenas do teste: os tempos antigos passam pelas mesmas âncoras de montagem.js
def antiga(c,pts):
    global Z;d=cena(c);p=np.array([(x if not isinstance(x,tuple) else d(*x),y) for x,y in pts],float);h=np.diff(p[:,0]);s=np.diff(p[:,1])/h
    m=np.r_[s[0],2*s[:-1]*s[1:]/(s[:-1]+s[1:]),s[-1]];tn=np.linspace(0,DUR[c],4000);i=np.clip(np.searchsorted(p[:,0],tn,'right')-1,0,len(h)-1);u=(tn-p[i,0])/h[i]
    to=p[i,1]*(1+2*u)*(1-u)**2+h[i]*m[i]*u*(1-u)**2+p[i+1,1]*u*u*(3-2*u)+h[i]*m[i+1]*u*u*(u-1)
    Z=lambda t:INI[c]+np.interp(t,to,tn)
antiga('abertura',[(0,0),(('boca',),1.645),(('pulmão',),2.88),(('intestino',),4.08),(('nome',),5.75),(('lombriga',),6.465),(('conhecer',),8.98),(('ponta',),10.29),(('ponta',1),10.71),(DUR['abertura'],11.9)])
leito(0,5.2,60,420,.16)
sopro(.5,1.1,300,1900,.2);pop(1.66,430,.34);gole(1.84,.3);sopro(2.05,.9,200,1500,.18);pop(2.86,560,.34);sopro(3.3,.85,200,1500,.18);pop(4.06,660,.36);baque(4.08,80,.35)
bolhas(3.9,5.2,12,v=.1);sopro(4.85,.95,180,1900,.42);bolhas(5.7,11,20)
for i in range(8):pop(6.42+.075*i,400+55*i,.26)
baque(6.45,85,.5);pop(7.2,760,.24);sopro(8.1,.6,400,2600,.22);sopro(8.6,.75,160,1300,.26);sopro(9.75,.6,200,1700,.24);pop(10.27,520,.34);desliza(10.36,.38,380,850,.12);pop(10.72,780,.36)
antiga('c01',[(0,.1),(('régua',),2.84),(('Vive',),4.76),(('gente',),5.75),(('gente',1),7.78),(DUR['c01'],10.3)])
sopro(.25,.35,300,1800,.16);baque(.55);sopro(.62,.9,500,2200,.06)
for cm,f in((0,420),(10,470),(20,530)):pop(.75+3.25*(cm*45+345)/(33.6*45+345),f,.2)
pop(3.3,620,.4);sopro(4.05,.4,900,3200,.1);sopro(4.5,.4,2200,6000,.09);pop(5.1,360,.42);sopro(6.05,1,200,1500,.2)
for i in range(3):pop(7.35+.28*i,470+70*i,.28)
for i in range(16):baque(7.15+i*.19+.03*R.random(),150+40*R.random(),.09)
antiga('c06',[(0,10.35),(('intestino',),12.18),(('delgado',),12.76),(('solta',),14.65),(('músculos',),16.08),(('levada',),17.28),(('viver',),19.36),(('anos',),20.82),(DUR['c06'],22)])
for i in range(5):pop(10.4+.16*i,300+30*i,.13)
for i in range(12):pop(11.97+.08*i,330+22*i,.11)
pop(12.15,430,.25);pop(12.72,560,.3);sopro(13.4,1,120,900,.42);leito(14,21.5,60,420,.2);bolhas(14.1,21.8,34,v=.1);sopro(15.9,.5,90,500,.3);sopro(17,1.3,150,1300,.42);baque(18.99,120,.35);catraca(19.3,21.1,23,.19);pop(20.25,600,.36)
antiga('c09',[(0,22.1),(('engole',),24.23),(('ovo',),24.99),(('Ele',),26.27),(('mão',),27.22),(('água',),28.84),(('verdura',),29.43),(('lavada',),30.13),(DUR['c09'],31.5)])
pop(22.75,520,.32)
for k in(0,.045,.1,.15):estalo(24.2+k,v=.42)
for k in(.42,.62,.82):estalo(24.05+k,.06,600,2600,.16)
gole(25.02,.3);pop(24.95,560,.28)
for k in(0,.6):sopro(26.45+k,.35,250,1100,.15)
pop(27.53,300,.4);baque(27.56,110,.35);sopro(27.6,.9,900,4200,.17);pop(27.35,560,.2);sopro(28.15,.5,300,1800,.16);pop(28.62,470,.25);agua(28.6,30.5);pop(28.97,600,.26);pop(29.52,660,.3)
for i in range(7):poe(fx,29.95+.19*i,ruido(.16,1800,7500)*np.sin(np.pi*tt(.16)/.16),.085)

# ---------- cenas novas
d=cena('c02')  # multidão: cada ponto que acende é um estalinho, cada vez mais junto
pop(d('centro'),430,.3);sopro(.7,2.2,150,1200,.2);pop(d('dos'),500,.28);pop(d('calcula'),560,.32);sopro(3.2,3,200,1700,.16);pop(d('pessoas'),640,.36)
for i in range(44):pop(1+5.6*(i/44)**.6,380+9*i+60*R.random(),.1)
brilha(d('infectadas')+.5,.1)
d=cena('c03')  # luz correndo pelo corpo no escuro
leito(0,DUR['c03'],60,300,.12);sopro(.1,3.4,300,1600,.16);pop(d('cilindro'),440,.32);sopro(d('que'),1,500,2400,.12);pop(d('pontas')-.1,560,.34);desliza(d('inteiro')-.4,.7,220,520,.1);pop(d('sem'),620,.32);sopro(d('cor'),1.4,200,1500,.12)
d=cena('c04')  # três lábios
leito(0,DUR['c04'],60,380,.14);sopro(d('boca')-.25,.9,150,1100,.3);bolhas(0,DUR['c04'],14)
for i in range(3):pop(d('três')+.3*i,430+110*i,.36)
sopro(3.65,.4,400,2400,.14);pop(d('dos'),520,.3);pop(d('reconhecer')+.1,680,.34)
d=cena('c05')  # fita métrica: catraca enquanto cada um cresce
sopro(0,.5,400,2400,.12);pop(d('fêmea'),560,.32);catraca(d('vinte')+.1,d('cinco')+.35,18,.17);baque(d('cinco')+.38,130,.3);sopro(d('cauda')-.1,.5,600,2600,.12);pop(d('macho'),420,.34);catraca(d('quinze')+.25,d('trinta',1)+.25,15,.17);baque(d('trinta',1)+.28,150,.3);desliza(d('cauda',1),1.5,520,260,.08);pop(d('curva')+.3,700,.3)
d=cena('c07')  # ovos saindo e sendo levados
leito(0,DUR['c07'],60,420,.2);bolhas(0,DUR['c07'],34,v=.1)
for i in range(34):pop(d('liberar')+2.9*(i/34)**.7,420+12*i,.13)
pop(d('cerca')-.1,500,.3);baque(d('mil')+.1,90,.3);pop(d('Só')-.05,560,.3);pop(d('podem')-.1,640,.28);sopro(d('E')-.15,1.9,140,1300,.42);sopro(d('vira'),1.1,120,800,.2)
d=cena('c08')  # da privada sem esgoto para a terra
leito(0,2.1,300,1400,.05);sopro(-.05,.6,200,1600,.22)
for i in range(6):pop(d('saem')+.13*i,520-35*i,.16)
sopro(1.95,.4,300,1800,.18);baque(d('precisam')+.25,85,.42);leito(2.2,DUR['c08'],60,300,.1)
for i in range(4):estalo(d('amadurecer')+.07*i,.07,500,2200,.14)
for i,p in enumerate(('terra','quente','sombra')):pop(d(p),460+70*i,.32)
bolhas(d('úmida')-.2,d('úmida')+.7,8,500,500,.12);sopro(d('quente')-.1,.8,200,900,.12)
for i in range(4):desliza(d('ambiente')+.1+.95*i,.16,300+60*i,420+80*i,.14)
desliza(d('larva'),.6,300,620,.12);bolhas(d('forma'),DUR['c08'],14,300,300,.07);catraca(d('dezoito')-.4,d('semanas'),18,.13);pop(d('dias'),680,.34)
d=cena('c10')  # viagem da larva
sopro(-.05,.6,200,1600,.22);leito(0,d('Do')-.1,60,420,.18);bolhas(0,d('Do'),30,v=.09)
for k in(0,.06,.13,.22):estalo(d('sai')+k,v=.34)
desliza(d('sai')+.2,.5,320,560,.1);baque(d('Entra')+.25,120,.35);sopro(d('sangue')-.1,1.1,140,1200,.34);pop(d('pulmões')-.05,500,.34)
for i in range(7):baque(d('chega')+.55*i,62,.2)
desliza(d('sobe'),.8,300,760,.12);pop(d('garganta')-.05,640,.32);gole(d('engolida')+.05,.34);sopro(d('de'),1,160,1200,.2);pop(d('intestino',1)-.1,460,.34);desliza(d('vira'),.8,180,420,.16);baque(d('adulta')+.35,85,.34)
sopro(d('Do')-.25,.4,300,1800,.16);pop(d('ovo'),460,.32);sopro(d('ovo'),1.5,300,1700,.1);pop(d('ovos'),560,.32);sopro(d('passam')-.2,1.6,300,1700,.1);pop(d('dois')-.05,640,.34);brilha(d('meses')+.3,.12)
d=cena('c11')  # sinais: silêncio, dor e tosse
sopro(-.05,.6,200,1600,.22);passos(.05,1.45);pop(d('vezes')-.1,480,.32);pop(d('sinal'),560,.24);sopro(d('Quando')-.25,.35,400,2400,.12)
for k in range(5):baque(4.6+.374+.748*k,66,.2 if 4.97+.748*k<d('dor')-.2 else .4)
pop(d('dor')-.1,330,.34);sopro(d('E')-.25,.35,400,2400,.12);pop(d('tosse')+.05,520,.24)
for t in(d('tosse')-.02,d('fase')+.1,d('larva')+.05,d('pulmões')+.15):tosse(t)
leito(d('fase'),DUR['c11'],90,500,.12)
d=cena('c12')  # três vermes na mesma fita
catraca(0,1.35,20,.14);baque(1.4,150,.24);pop(d('um')+.05,420,.3);sopro(d('compare')+.2,.5,300,1800,.12)
sopro(d('O')-.22,.3,400,2400,.1);pop(d('oxiúro')-.1,900,.26);pop(d('cerca'),760,.24);sopro(d('A')-.2,1,180,1300,.24);pop(d('achatada')-.05,460,.3)
for i in range(3):estalo(d('solta')+.28*i,.07,700,4000,.26);pop(d('solta')+.06+.28*i,520+50*i,.18)
sopro(d('A',1)-.2,1,160,1400,.28);catraca(d('comprida')-.1,d('roliça')-.1,14,.14);sopro(d('roliça')-.3,.6,300,1900,.18);pop(d('roliça')-.05,620,.34)
d=cena('c13')  # posto, balcão e microscópio
passos(.05,2.9);pop(d('serviço')+.05,520,.3);sopro(d('confirma'),.6,500,2600,.12);poe(fx,d('confirma')+.45,marimba(88,1),.14)
sopro(d('Leve')-.25,.35,400,2400,.12);baque(d('Leve')+.3,130,.3);pop(d('verme')+.05,480,.26);sopro(d('ser'),.9,700,2600,.16);baque(d('identificado')+.4,110,.3)
sopro(d('O')-.25,.35,400,2400,.12);baque(d('exame')+.4,120,.3);pop(d('exame'),520,.28);sopro(d('procura')-.05,.6,200,1900,.28);catraca(d('no'),d('microscópio')+.45,9,.14);pop(d('microscópio')+.4,700,.36);brilha(d('microscópio')+.5,.13)
d=cena('c14')  # comprimido, consulta e alerta
estalo(.3,.08,1200,6000,.4);pop(.36,620,.24);baque(1.15,160,.26);sopro(d('consulta')-.33,.35,400,2400,.12);sopro(d('está')-.1,.6,1200,5200,.12);pop(d('no')+.05,600,.32)
leito(d('Dor')-.2,d('são'),45,170,.18);sopro(d('Dor')-.3,.6,90,700,.3)
for k in range(8):
    for z,v in((0,.36),(.17,.22)):
        t=d('Dor')+.1+.714*k+z
        if t<d('são')-.1:baque(t,58,v)
for p in('Dor','vômitos','intestino'):pop(d(p),300,.3);baque(d(p),100,.16)
sopro(d('são')-.25,.4,200,1600,.2)
for k in range(3):desliza(d('motivo')+.1+.698*k,.28,660,660,.07);desliza(d('motivo')+.45+.698*k,.28,520,520,.07)
pop(d('urgência'),480,.34);sopro(d('Não')-.25,.35,400,2400,.12)
for k,m in((0,50),(.2,45)):poe(fx,d('vermífugo')+.15+k,pizz(m),.3)
pop(d('em'),420,.3)
d=cena('c15')  # remédio, caminho cortado e mãos
gole(d('remédio')+.8,.3);pop(d('hoje'),480,.22);sopro(d('engula')-.3,.5,250,1300,.14);gole(d('ovo')+.4,.26);sopro(d('O',1)-.25,.35,400,2400,.12)
for k in(-.14,.02):estalo(d('cortar')+.18+k,.09,2600,9000,.36)
desliza(d('cortar')+.3,.5,420,160,.12);baque(d('cortar')+.9,140,.3);sopro(d('Lave')-.3,.35,400,2400,.12)
enx=d('antes')-.55;fim=enx+1.35;agua(d('água')-.25,fim+.65,.15);bolhas(d('sabão'),enx,40,600,800,.07)
for t in np.arange(d('sabão')+.2,enx,.242):poe(fx,t,ruido(.2,900,4200)*np.sin(np.pi*tt(.2)/.2),.07)
sopro(enx,1.3,300,2600,.18);pop(d('usar')+.15,520,.3);pop(d('na'),560,.3);pop(d('antes')+.05,600,.3);brilha(fim+.55,.17)
d=cena('c16')  # filtro, jarra, folhas e panela
agua(0,d('beber'),.1);desliza(.1,d('beber')-.2,260,620,.05);pop(d('água')+.2,560,.28);gole(d('beber')+.15,.26);sopro(d('lavar')-.3,.35,400,2400,.1);agua(d('lavar')-.2,d('Lave')-.1,.14)
for i,t in enumerate((d('Lave')-.12,d('uma')+.14)):baque(t+.25,170,.18);agua(t+.1,t+1.45,.13);pop(t+1.3,600+90*i,.28)
sopro(d('possível')+.1,.35,400,2400,.1)
for t in np.arange(d('possível')+.4,d('cozinhe')-.1,.2):poe(fx,t,ruido(.17,1800,6500)*np.sin(np.pi*tt(.17)/.17),.1)
pop(d('descasque')-.05,560,.3);baque(d('cozinhe')-.05,170,.24);bolhas(d('cozinhe'),DUR['c16'],20,260,300,.13);brilha(d('cozinhe')+.55,.1)
d=cena('c17')  # cano encaixa e a horta fica limpa
leito(0,DUR['c17'],300,1400,.05)
for i in range(12):pop(.4+.19*i,480-14*i,.12)
e=d('esgoto')-.05;sopro(d('Banheiro')-.25,.95,250,1500,.26);baque(e,85,.6);poe(fx,e,pizz(40),.25);bolhas(e+.15,DUR['c17']-.2,26,260,320,.1);leito(e+.1,DUR['c17'],120,700,.12);pop(d('tratado')-.1,560,.32);pop(d('a',1)-.05,640,.26);brilha(d('cheguem'),.15)
d=cena('c18')  # encolhe até o ovo e sai com água
catraca(.1,d('passa'),16,.13);pop(d('passa'),620,.34);desliza(d('No')-.1,d('é')-d('No')+.15,760,240,.15);pop(d('ovo')-.15,420,.36);sopro(d('ninguém')-.1,1.1,160,1500,.3);pop(d('ali')-.1,560,.34);agua(d('cortar')-.1,DUR['c18']-.05,.15);brilha(d('caminho')+.3,.15)
d=cena('c18b')  # chamada do episódio 1
passos(.05,1.2);pop(d('episódio')-.1,460,.34);pop(d('mulher')-.1,540,.3);pop(d('lombriga')-.15,380,.32)
for i in range(3):baque(d('três')-.02+.2*i,150+12*i,.34);pop(d('não')-.05+.16*i,520+60*i,.24);baque(d('nenhum')+.06*i,105,.26)
pop(d('ovo')-.15,640,.3);sopro(d('Veja')-.25,.35,400,2400,.12);leito(d('Veja')-.1,FIM-INI['c18b']+.2,60,420,.16);desliza(d('Veja')-.05,.6,240,620,.16);pop(d('quê')-.05,700,.36)
f=FIM-INI['c18b'];sopro(f-.1,.7,180,1900,.34);sopro(f+.1,1.2,140,1100,.18);bolhas(f+.3,DUR['c18b']-.7,16,v=.07)

# ---------- voz na frente; a trilha abaixa quando alguém fala
w=wave.open('voz/fala.wav');v=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;v=np.interp(np.arange(N)/SR,np.arange(len(v))/w.getframerate(),v,left=0,right=0)
v/=abs(v).max();e=np.convolve(np.abs(v)[::48],np.ones(180)/180,'same');e=np.interp(np.arange(N),np.arange(len(e))*48,np.minimum(e/.06,1))
fim=np.minimum(1,(N-np.arange(N))/(SR*.5));voz=.80*v*fim;resto=(mus[:N]/abs(mus).max()*(.30-.15*e)+fx[:N]*(.62-.2*e))*fim;s=np.tanh((voz+resto)*1.05)*.93/np.tanh(1.05)
o=wave.open('voz/teste.wav','wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(SR);o.writeframes((s*32767).clip(-32767,32767).astype(np.int16).tobytes());o.close()
# conferência: quanto a voz fica acima da trilha com ruídos, cena por cena, só onde há fala
db=lambda q:20*np.log10(np.sqrt(np.mean(q*q))+1e-9);print('pico %.2f  duração %.3f s'%(abs(s).max(),N/SR))
for c in INI:i,j=int(INI[c]*SR),int((INI[c]+DUR[c])*SR);m=e[i:j]>.5;print(c,'voz acima do resto: %.1f dB'%(db(voz[i:j][m])-db(resto[i:j][m])),'| trecho mais quieto: %.0f dB'%min(db(s[k:k+SR//2]) for k in range(i,j-SR//2,SR//4)))
