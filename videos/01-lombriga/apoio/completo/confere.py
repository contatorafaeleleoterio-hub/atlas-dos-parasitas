"""Antes de exportar: desenha os quadros sem gravar e acusa os que dão erro ou deixam a tela descoberta.

Rode dentro de completo:  python confere.py 2         (1 a cada 2 quadros, uns 5 min)
                          python confere.py 1 40-50   (todos, só dos 40 aos 50 s)
O vídeo pronto, com início e fim: defina CENA como final/cena.html. Dá para rodar várias faixas ao mesmo tempo.
Cada quadro é pintado sobre magenta e sobre verde: onde o resultado muda, o fundo não cobriu."""
import functools,http.server,threading,pathlib,time,sys,collections,os
from playwright.sync_api import sync_playwright
passo=int(sys.argv[1]);faixas=[tuple(map(float,a.split('-'))) for a in sys.argv[2:]] or [(0,9999)]
A=pathlib.Path(__file__).resolve().parent.parent
class M(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(M,directory=str(A)));threading.Thread(target=s.serve_forever,daemon=True).start()
JS='''ks=>{const m=window.mini_||(window.mini_=Object.assign(document.createElement('canvas'),{width:240,height:135}).getContext('2d',{willReadFrequently:true}));
const tira=(k,cor)=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle=cor;x.fillRect(0,0,W,H);quadro_(k/24);m.drawImage(x.canvas,0,0,240,135);return m.getImageData(0,0,240,135).data};
return ks.map(k=>{try{const a=tira(k,'#ff00ff'),b=tira(k,'#00ff00');let n=0,x0=240,x1=0,y0=135,y1=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>9){n++;const X=i/4%240,Y=Math.floor(i/4/240);x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}return[k,n,x0*8,x1*8+7,y0*8,y1*8+7]}catch(e){return[k,-1,e.message]}}).filter(r=>r[1])}'''
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.on('pageerror',lambda e:print('ERRO',e))
    g.goto(f'http://127.0.0.1:{s.server_port}/{os.environ.get("CENA","completo/cena.html")}');g.evaluate('pronto');t0=time.time();r=[]
    cen=g.evaluate("typeof FINAL_=='undefined'?CENAS:[['inicio',0,6],...CENAS.map(([c,a,d])=>[c,a+6,d]),['fim',FINAL_/24,15]]");fim=round((cen[-1][1]+cen[-1][2])*24);ks=[k for a,c in faixas for k in range(int(a*24),min(int(c*24)+1,fim),passo)]
    for i in range(0,len(ks),100):r+=g.evaluate(JS,ks[i:i+100])
    por=collections.OrderedDict()
    for q in r:
        t=q[0]/24;c=[c for c in cen if c[1]<=t+1e-6][-1];por.setdefault(c[0],[]).append((round(t-c[1],2),)+tuple(q[1:]))
    print('quadros testados',len(ks),'| com erro',sum(q[1]<0 for q in r),'| tela descoberta',sum(q[1]>0 for q in r),f'| {time.time()-t0:.0f}s')
    for c,l in por.items():
        pior=max(l,key=lambda q:abs(q[1]));print(c,len(l),'quadros, de',l[0][0],'a',l[-1][0],'s | pior',pior)
    b.close()
