"""Vídeo mudo para o Rafael ler em voz alta: em cima a frase da vez, embaixo o filme aprovado, com contagem nas pausas.
Uso, dentro desta pasta:
  python guia-leitura.py           mostra os tempos e reescreve a parte de leitura do texto-para-gravar.md
  python guia-leitura.py --video   também monta o lombriga-para-ler.mp4 (fica só no PC)
O filme corre 10% mais devagar, frase corrida ganha mais tempo, e a imagem congela entre um take e outro. A voz dele é encaixada nas cenas depois, take por take."""
import json,pathlib,re,subprocess,sys,tempfile
A=pathlib.Path(__file__).resolve().parent;F=A.parent;Q=24
LENTO=1.1     # quanto o filme é esticado: a voz do vídeo lê a 175 palavras por minuto, rápido para quem não é locutor
RITMO=5.0     # sílabas por segundo, no máximo, para dar tempo de ler
PAUSA=3.0     # silêncio entre um take e outro, em segundos
INICIO=6.0    # começo sem fala do vídeo final
SOBRA=7.0     # quanto do fim sem fala aparece
FILME=F/'final/lombriga-final.mp4'
DICA={'oxiúro':'“oxiúro” se fala “oksiúro”','SUS':'“SUS” se fala “sus”'}

# Takes: nome e frases; cada frase com o segundo de cada palavra no filme
C={c[0]:c[1] for c in json.loads((F/'completo/voz/cenas.json').read_text('utf8'))['cenas']};T=[]
for b in re.split(r'^#+ ',(F/'roteiro-completo.md').read_text('utf8'),flags=re.M):
    m=re.match(r'Abertura|Cena (\d+) • ([^\n]+)',b)
    if not m:continue
    k=f'c{int(m[1]):02}' if m[1] else 'abertura';fala=re.search(r'^- \*\*Fala.*?:\*\* (.+)$',b,re.M)[1].strip();p=[]
    for s,d,w in json.loads((F/f'completo/voz/{k}.json').read_text('utf8')):
        n=len(re.findall(r'\w+',w));p+=[(INICIO+C[k]+.25+s+d*i/n,INICIO+C[k]+.25+s+d*(i+1)/n) for i in range(n)]
    fr=[]
    for f in re.split(r'(?<=[.?!])\s+',fala):n=len(re.findall(r'\w+',f));fr.append((f,p[:n]));p=p[n:]
    assert not p,k;T.append((m[2] or 'Abertura',fr))
assert len(T)==19

# Pedaços do filme, um por frase, esticados até dar tempo de ler. No fim de cada take a imagem congela
P=[(j,f,p) for j,(_,fr) in enumerate(T) for f,p in fr];fecha=[x+1==len(P) or P[x+1][0]!=P[x][0] for x in range(len(P))]
B=[0]+[round((p[-1][1]+(.25 if fecha[x] else .1))*Q) for x,(_,_,p) in enumerate(P)]+[round((INICIO+C['c18b']+SOBRA)*Q)]
K=[max(LENTO,len(re.findall('[aeiouáéíóúâêôãõà]+',f.lower()))/RITMO/(p[-1][1]-p[0][0])) for _,f,p in P]+[LENTO];G=[0]
for x in range(len(K)):
    n=(B[x+1]-B[x])*K[x]
    if x+1<len(P) and fecha[x]:n+=max(0,PAUSA*Q-(B[x+1]-P[x][2][-1][1]*Q)*K[x]-(P[x+1][2][0][0]*Q-B[x+1])*K[x+1])
    G.append(round(G[-1]+n))
guia=lambda x,t:(G[x]+(t*Q-B[x])*K[x])/Q
L=[(j,f,[(guia(x,a),guia(x,b)) for a,b in p]) for x,(j,f,p) in enumerate(P)] # todas as frases, no tempo do guia
mmss=lambda t:f'{int(t//60)}:{int(t%60):02}'

print('take  começa  fala   palavras/min  pausa depois')
for j,(nome,fr) in enumerate(T):
    x=[l for l in L if l[0]==j];a,b=x[0][2][0][0],x[-1][2][-1][1];prox=next((l[2][0][0] for l in L if l[0]==j+1),None)
    print(f'{j+1:3}  {mmss(a):>6} {b-a:5.1f} s {sum(len(l[2]) for l in x)/sum(l[2][-1][1]-l[2][0][0] for l in x)*60:8.0f}'+(f'{prox-b:14.1f} s' if prox else '')+f'   {nome}')
print('total',mmss(G[-1]/Q))

# Texto por take
md=A/'texto-para-gravar.md';s=md.read_text('utf8');i,f=s.index('**Leia daqui até o fim**'),s.index('**Como passar para o computador**');t='**Leia daqui até o fim**\n\n'
for j,(nome,fr) in enumerate(T):
    t+=f'**TAKE {j+1}** · {nome} · {mmss(next(l[2][0][0] for l in L if l[0]==j))}\n\n'+'  \n'.join(x for x,_ in fr)+'\n\n'+(f'⏸ *pausa de {PAUSA:.0f} segundos*\n\n' if j<18 else '')
md.write_text(s[:i]+t+s[f:],'utf8',newline='\n')
if '--video' not in sys.argv:sys.exit()

# Legenda: a palavra fica amarela na hora de falar
E=[];ev=lambda a,b,st,tx:E.append((a,b,st,tx))
def canta(f,p,t0):
    o,ate,i='',round(t0*100),0
    for w in f.split():
        n=len(re.findall(r'\w+',w));a,b=round(p[i][0]*100),round(p[i+n-1][1]*100);i+=n
        o+=f'{{\\k{max(0,a-ate)}}}{{\\kf{b-max(a,ate)}}}{w} ';ate=b
    return o.strip()
for x,(j,f,p) in enumerate(L):
    ja=L[x-1][2][-1][1]+.1 if x else 0;vai=p[0][0]-.12;fim=p[-1][1]+.1;espera=vai-ja>1
    if espera:
        ev(ja,vai,'Espera',f);ev(ja,vai,'Pausa','PAUSA' if x else 'JÁ ESTÁ GRAVANDO? FIQUE EM SILÊNCIO')
        r=int(p[0][0]-ja)
        for c in range(r,0,-1):ev(max(ja,p[0][0]-c),min(vai,p[0][0]-c+1),'Conta',str(c))
        ev(vai,fim,'Frase',canta(f,p,vai))
    else:ev(ja,fim,'Frase',canta(f,p,ja))
    ev(vai if espera else ja,fim,'Fale','FALE');ev(ja,fim,'Take',f'TAKE {j+1} de 19  ·  {T[j][0]}')
    if x+1<len(L):ev(ja,fim,'Depois',('Depois: ' if L[x+1][0]==j else 'Depois da pausa: ')+L[x+1][1])
    for w,d in DICA.items():
        if w in f:ev(ja,fim,'Dica2',d)
ev(L[-1][2][-1][1]+.3,G[-1]/Q,'Espera','Acabou! Fique 3 segundos em silêncio\\Ne pare a gravação no celular.')
ev(0,G[-1]/Q,'Dica','Errou?\\NPause o vídeo,\\Nrespire e repita\\Na frase inteira.')
estilo=lambda n,fonte,tam,cor,cor2,al,l,r,v:f'Style: {n},{fonte},{tam},&H00{cor},&H00{cor2},&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,{al},{l},{r},{v},1'
SB,UI='Segoe UI Semibold','Segoe UI'
CAB='[Script Info]\nScriptType: v4.00+\nPlayResX: 1366\nPlayResY: 768\nWrapStyle: 0\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n'+'\n'.join([
    estilo('Frase',SB,68,'4DC9FF','FFFFFF',8,50,50,48),estilo('Espera',SB,68,'C4BDAE','C4BDAE',8,50,50,48),
    estilo('Depois',UI,31,'9C937F','9C937F',8,50,50,262),estilo('Take',SB,27,'D9C98A','D9C98A',7,40,40,10),
    estilo('Fale',SB,27,'A8E76E','A8E76E',9,40,40,10),estilo('Pausa',SB,27,'459FFF','459FFF',9,40,40,10),
    estilo('Conta',SB,230,'459FFF','459FFF',1,90,40,110),estilo('Dica',UI,27,'9C937F','9C937F',3,24,24,130),estilo('Dica2',UI,27,'4DC9FF','4DC9FF',8,40,40,10)
])+'\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n'
hora=lambda t:f'{int(t//3600)}:{int(t%3600//60):02}:{t%60:05.2f}'
with tempfile.TemporaryDirectory() as D:
    D=pathlib.Path(D);R=[]
    for k in range(4): # quatro partes ao mesmo tempo
        i,f=len(K)*k//4,len(K)*(k+1)//4;o,z=G[i]/Q,G[f]/Q;e=''
        (D/f'{k}.ass').write_text(CAB+''.join(f'Dialogue: 0,{hora(max(0,a-o))},{hora(min(b,z)-o)},{st},,0,0,0,,{tx}\n' for a,b,st,tx in E if a<z and b>o),'utf8')
        for x in reversed(range(i,f)): # a hora de cada quadro no guia; onde a hora pula, a imagem fica parada
            h=f'{(G[x]-G[i])/Q:.4f}+(T-{(B[x]-B[i])/Q:.4f})*{K[x]:.4f}';e=f'if(lt(T,{(B[x+1]-B[i]-.5)/Q:.4f}),{h},{e})' if e else h
        R.append(subprocess.Popen(['ffmpeg','-v','error','-y','-threads','1','-ss',f'{B[i]/Q:.5f}','-t',f'{(B[f]-B[i])/Q:.5f}','-i',str(FILME),
            '-vf',f"scale=772:434,setpts='({e})/TB',fps={Q},tpad=stop_mode=clone:stop_duration=9,trim=end_frame={G[f]-G[i]},pad=1366:768:297:334:color=0x0E1A20,ass={k}.ass",
            '-an','-c:v','libx264','-preset','veryfast','-crf','23','-pix_fmt','yuv420p','-threads','1',f'{k}.mp4'],cwd=D))
    assert not any([r.wait() for r in R])
    (D/'l.txt').write_text(''.join(f"file '{k}.mp4'\n" for k in range(4)))
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-i','l.txt','-c','copy','-movflags','+faststart',str(A/'lombriga-para-ler.mp4')],cwd=D,check=True)
