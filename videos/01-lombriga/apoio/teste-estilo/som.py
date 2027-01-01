# trilha e ruídos do teste, tudo gerado por código; junta com voz/abertura.wav e voz/fala.wav -> voz/teste.wav
import numpy as np,wave
SR=48000;OP=11.25;VO=.15;D=32.7+OP;N=int(SR*D);R=np.random.default_rng(3)
mus=np.zeros(N+SR*3);fx=np.zeros(N+SR*3)
Z=OP  # os tempos abaixo contam a partir da cena da régua
def poe(f,t,s,v):
    i=int((t+Z)*SR)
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
# trilha: 100 batidas por minuto, quatro acordes, mais funda dentro do corpo
AC=[[57,60,64,69],[53,57,60,65],[55,59,62,67],[52,56,59,64]];B=.6
for c in range(-5,14):
    a=AC[c%4];t0=c*4*B
    for k in range(8):
        t=t0+k*B/2
        if t>31.3:break
        if t<-OP:continue
        fundo=10.3<t<22 or t<-4.9
        if not fundo:poe(mus,t,marimba(a[[0,2,1,3,2,1,3,2][k]]+12),.5 if k%4==0 else .3)
        elif k%2==0:poe(mus,t,marimba(a[[0,0,2,0,1,0,3,0][k]]+(12 if k==6 else 0)),.42)
        if k in(0,3,6):poe(mus,t,pizz(a[0]-12),.5)
    if t0<31:poe(mus,t0,manto(a[0]-12 if 9<t0<21 or t0<-5 else a[0],4*B+.5),.16)
for m in(57,64,69,73):poe(mus,31.35,marimba(m,2),.4)
# ruídos
def pop(t,f=520,v=.34):d=.13;q=tt(d);poe(fx,t,np.sin(6.283*(f*q+f*1.5*q*q/d/2))*np.sin(np.pi*q/d)**.5*np.exp(-q*14),v)
def sopro(t,d,lo,hi,v):poe(fx,t,ruido(d,lo,hi)*np.sin(np.pi*tt(d)/d)**2,v)
def baque(t,f=95,v=.6):d=.3;q=tt(d);poe(fx,t,np.sin(6.283*f*q*(1+.5*np.exp(-q*30)))*np.exp(-q*17)+.5*ruido(d,700,3500)*np.exp(-q*70),v)
def bolha(t,f,v):d=.1;q=tt(d);poe(fx,t,np.sin(6.283*(f*q+f*4*q*q))*np.sin(np.pi*q/d),v)
sopro(.25,.35,300,1800,.16);baque(.55);sopro(.62,.9,500,2200,.06)
for cm,f in((0,420),(10,470),(20,530)):
    alvo=(cm*45+285+60)/(33.6*45+345);pop(.75+3.25*alvo,f,.2)
pop(3.3,620,.4);sopro(4.05,.4,900,3200,.1)
sopro(4.5,.4,2200,6000,.09);pop(5.1,360,.42);sopro(6.05,1,200,1500,.2)
for i in range(3):pop(7.35+.28*i,470+70*i,.28)
for i in range(17):baque(7.15+i*.19+.03*R.random(),150+40*R.random(),.09)
sopro(10.3,.6,200,1600,.2)
for i in range(5):pop(10.4+.16*i,300+30*i,.13)
for i in range(12):pop(11.97+.08*i,330+22*i,.11)
pop(12.15,430,.25);pop(12.72,560,.3);sopro(13.4,1,120,900,.42)
d=8;poe(fx,14,ruido(d,60,420)*np.minimum(np.minimum(tt(d)/.5,1),(d-tt(d))/.5),.2)
for _ in range(34):bolha(14.1+7.7*R.random(),240+380*R.random(),.05+.06*R.random())
sopro(15.9,.5,90,500,.3);sopro(17,1.3,150,1300,.42);baque(18.99,120,.35)
for i in range(23):poe(fx,19.3+.082*i,ruido(.06,1500,7000)*env(.06,.004,55),.19)
pop(20.25,600,.36);sopro(21.95,.6,200,1600,.2);pop(22.75,520,.32)
for k in(0,.045,.1,.15):poe(fx,24.2+k,ruido(.07,900,6000)*env(.07,.002,60),.42)
for k in(.42,.62,.82):poe(fx,24.05+k,ruido(.06,600,2600)*env(.06,.004,60),.16)
q=tt(.22);poe(fx,25.02,np.sin(6.283*(260*q-420*q*q))*np.sin(np.pi*q/.22),.3);pop(24.95,560,.28)
for k in(0,.6):sopro(26.45+k,.35,250,1100,.15)
pop(27.53,300,.5);baque(27.56,110,.35);sopro(27.6,.9,900,4200,.17);pop(27.35,560,.2);sopro(28.15,.5,300,1800,.16)
pop(28.62,470,.25);sopro(29.15,.45,300,1800,.15)
d=2.1;ag=ruido(d,500,2600)*(.7+.3*np.sin(tt(d)*41))*np.minimum(np.minimum(tt(d)/.25,1),(d-tt(d))/.35);poe(fx,28.6,ag,.13)
for _ in range(16):bolha(28.8+1.7*R.random(),500+600*R.random(),.06)
pop(28.97,600,.26);pop(29.52,660,.3)
for i in range(9):poe(fx,29.95+.19*i,ruido(.16,1800,7500)*np.sin(np.pi*tt(.16)/.16),.085)
# ruídos da abertura, contados do começo do vídeo
Z=0
d=5.2;poe(fx,0,ruido(d,60,420)*np.minimum(np.minimum(tt(d)/.3,1),(d-tt(d))/.5),.16)
sopro(.5,1.1,300,1900,.2);pop(1.66,430,.34);q=tt(.22);poe(fx,1.84,np.sin(6.283*(260*q-420*q*q))*np.sin(np.pi*q/.22),.3)
sopro(2.05,.9,200,1500,.18);pop(2.86,560,.34);sopro(3.3,.85,200,1500,.18);pop(4.06,660,.36);baque(4.08,80,.35)
for _ in range(12):bolha(3.9+1.3*R.random(),240+380*R.random(),.09)
sopro(4.85,.95,180,1900,.42)
for _ in range(20):bolha(5.7+5.3*R.random(),240+380*R.random(),.05+.05*R.random())
for i in range(8):pop(6.42+.075*i,400+55*i,.26)
baque(6.45,85,.5);pop(7.2,760,.24);sopro(8.1,.6,400,2600,.22);sopro(8.6,.75,160,1300,.26);sopro(9.75,.6,200,1700,.24)
q=tt(.38);pop(10.27,520,.34);poe(fx,10.36,np.sin(6.283*(380*q+620*q*q))*np.sin(np.pi*q/.38)**.6,.12);pop(10.72,780,.36)
def fala(arq,t):
    w=wave.open(arq);v=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;v=np.interp(np.arange(N)/SR-t,np.arange(len(v))/w.getframerate(),v,left=0,right=0)
    return v/np.sqrt(np.mean(v[abs(v)>.02]**2))  # mesmo volume nas duas gravações
v=fala('voz/abertura.wav',VO)+fala('voz/fala.wav',OP)
v/=abs(v).max();e=np.convolve(np.abs(v)[::48],np.ones(180)/180,'same');e=np.interp(np.arange(N),np.arange(len(e))*48,np.minimum(e/.06,1))
fim=np.minimum(1,(N-np.arange(N))/(SR*.35));m=mus[:N]/abs(mus).max()*(.30-.15*e);s=(.80*v+m+fx[:N]*(.62-.2*e))*fim
s=np.tanh(s*1.05)*.93/np.tanh(1.05)
o=wave.open('voz/teste.wav','wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(SR);o.writeframes((s*32767).clip(-32767,32767).astype(np.int16).tobytes());o.close()
print('pico',abs(s).max(),'dur',N/SR)
