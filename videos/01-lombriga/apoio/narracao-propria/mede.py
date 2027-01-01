"""Mede barulho, estouro, corte de agudos e eco de uma gravação de voz.
Uso: %USERPROFILE%\\.atlas-voz\\venv\\Scripts\\python.exe mede.py gravacao.wav
Eco é o p50. Referência: voz do vídeo aprovado 0,09 s; primeiro teste do Rafael 0,23 s; alvo até 0,15 s."""
import sys,pathlib,subprocess,numpy as np
from scipy import signal
SR=48000
def le(p):
    b=subprocess.run(['ffmpeg','-v','error','-i',str(p),'-ar',str(SR),'-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(b,'<f4').astype(float)
def env(y,a,b):
    z=signal.sosfiltfilt(signal.butter(4,[a,b],'bandpass',fs=SR,output='sos'),y);q=SR//100;h=q//2
    c=np.concatenate([[0],np.cumsum(z*z)]);i=np.arange(0,len(y)-q,h);return 10*np.log10((c[i+q]-c[i])/q+1e-12)
def eco(y):
    """Tempo que o som leva para cair 60 dB, tirado das quedas livres (fim de sílaba). Devolve os percentis 10, 25 e 50."""
    r=[]
    for a,b in ((400,800),(800,1600),(1600,3200)):
        e=env(y,a,b);piso=np.percentile(e,3);i=0
        while i<len(e)-1:
            j=i
            while j<len(e)-1 and e[j+1]<e[j]+.15 and e[j+1]>piso+5:j+=1
            if j-i>=10 and e[i]-e[j]>=12:
                k=i+(j-i)//5;t=np.arange(k,j+1)*.005;p=np.polyfit(t,e[k:j+1],1)[0]
                if p<0:r.append(-60/p)
            i=max(j,i+1)
    return np.percentile(r,[10,25,50]),len(r)
if __name__=='__main__':
    for p in sys.argv[1:]:
        y=le(p);e=env(y,80,12000);piso,voz=np.percentile(e,3),np.percentile(e,90)
        f,P=signal.welch(y,SR,nperseg=8192);d=lambda a,b:10*np.log10(P[(f>=a)&(f<b)].mean()+1e-15)
        (a,b,c),n=eco(y)
        print(f'{pathlib.Path(p).name:34}{len(y)/SR:6.1f} s | voz {voz:6.1f} piso {piso:6.1f} = {voz-piso:4.1f} dB | pico {np.abs(y).max():.2f}, estouradas {int((np.abs(y)>=.99).sum())} | eco p10/p25/p50 {a:.2f}/{b:.2f}/{c:.2f} s em {n} quedas')
        print('   faixa (dB sobre 300-3000): '+'  '.join(f'{u}-{v}: {d(u,v)-d(300,3000):+.0f}' for u,v in ((20,80),(80,300),(3000,6000),(6000,9000),(9000,12000),(12000,16000),(16000,20000))))
