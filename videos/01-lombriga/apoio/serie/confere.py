"""Antes de exportar: desenha todos os quadros do teste, sem gravar, em partes ao mesmo tempo (1 a 2 min).
Rode de qualquer lugar: python confere.py
Acusa: erro de desenho, tela descoberta (pinta sobre magenta e sobre verde: onde muda, o fundo não cobriu),
pisca (um quadro destoa dos dois vizinhos), saltos, e qualquer quadro da abertura diferente do vídeo aprovado."""
import functools,http.server,json,os,pathlib,subprocess,sys,threading,time
from playwright.sync_api import sync_playwright
A=pathlib.Path(__file__).resolve().parent.parent
TR=json.loads((A/'serie/marcas.js').read_text(encoding='utf8').split('TRECHOS=')[1].split(';')[0].split('\n')[0]);f=lambda t:round(t*24)
AB=next((f(a),f(a+d)) for n,a,d in TR if n=='abertura');FIM=f(TR[-1][1]+TR[-1][2])
N=max(3,min(6,(os.cpu_count() or 4)-2))  # partes ao mesmo tempo, deixando 2 núcleos livres
if len(sys.argv)<2:
    t0=time.time();ps=[subprocess.Popen([sys.executable,__file__,str(i)]) for i in range(N)];r=[p.wait() for p in ps];print('conferência completa em %.0f s'%(time.time()-t0));sys.exit(max(r))
parte=int(sys.argv[1]);fatia=lambda l:l[len(l)*parte//N:len(l)*(parte+1)//N]
class M(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(M,directory=str(A)));s.handle_error=lambda *a:None;threading.Thread(target=s.serve_forever,daemon=True).start()
JS='''ks=>{const m=window.mini_||(window.mini_=Object.assign(document.createElement('canvas'),{width:240,height:135}).getContext('2d',{willReadFrequently:true}));
const tira=(k,cor)=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle=cor;x.fillRect(0,0,W,H);quadro_(k/24);m.drawImage(x.canvas,0,0,240,135);return m.getImageData(0,0,240,135).data};
const dif=(a,b)=>{let s=0;for(let i=0;i<a.length;i+=4)s+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);return s/97200};
return ks.map(k=>{try{const a=tira(k,'#ff00ff'),b=tira(k,'#00ff00'),P=window.ant_||[];let n=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>9)n++;const r=[k,n,P[0]&&P[0][0]==k-1?dif(a,P[0][1]):0,P[1]&&P[1][0]==k-2?dif(a,P[1][1]):0];window.ant_=[[k,a],P[0]];return r}catch(e){return[k,-1,0,0,e.message]}})}'''
SOMA='''k=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);quadro_(k/24);const d=new Uint32Array(x.getImageData(0,0,W,H).data.buffer);let h=7;for(let i=0;i<d.length;i++)h=Math.imul(h^d[i],16777619);return h}'''
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.on('pageerror',lambda e:print('ERRO',e));g.goto(f'http://127.0.0.1:{s.server_port}/serie/cena.html');g.evaluate('pronto')
    ks=fatia([k for k in range(FIM) if not AB[0]<=k<AB[1]]);r=[]
    for i in range(0,len(ks),40):r+=g.evaluate(JS,ks[i:i+40])
    pisca=[round(q[0]/24,2) for a,q in zip(r,r[1:]) if min(a[2],q[2])>3 and q[3]<.4*min(a[2],q[2])]
    o=b.new_page();o.goto(f'http://127.0.0.1:{s.server_port}/completo/cena.html');o.evaluate('pronto');ab=fatia(list(range(*AB)));mud=[round(k/24,2) for k in ab if g.evaluate(SOMA,k)!=o.evaluate(SOMA,k-AB[0])]
    print(f'parte {parte+1}: {len(ks)} quadros | com erro',[(round(q[0]/24,2),q[4]) for q in r if q[1]<0][:3],'| tela descoberta',[(round(q[0]/24,2),q[1]) for q in r if q[1]>0][:6],'| pisca',pisca[:8],'| saltos',[(round(q[0]/24,2),round(q[2])) for q in r if q[2]>14][:12],f'| abertura: {len(ab)} quadros, diferentes do aprovado',len(mud),mud[:5],flush=True)
    b.close()
