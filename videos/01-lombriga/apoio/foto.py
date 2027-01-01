"""Fotografa as cenas sem exportar e junta tudo numa folha.
Uso, dentro desta pasta: python foto.py PASTA_DA_CENA SAIDA.jpg COLUNAS cena:t1,t2,... [cena:...]
O tempo é em segundos contados do início da cena; p6 tira 6 fotos espalhadas pela cena.
Ex.: python foto.py completo folha.jpg 3 c04:0.5,2.1 c15:p6
A pasta precisa ter cena.html e voz/cenas.json (rode antes o voz.py dela)."""
import base64,functools,http.server,io,json,sys,threading,pathlib
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
A=pathlib.Path(__file__).resolve().parent;P,S,K,*Q=sys.argv[1:]
class M(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(M,directory=str(A)));s.handle_error=lambda*a:None;threading.Thread(target=s.serve_forever,daemon=True).start()
C={c[0]:c for c in json.loads((A/P/'voz/cenas.json').read_text('utf8'))['cenas']};L=[]
for a in Q:
    c,ts=a.split(':')
    if ts[0]=='p':n=int(ts[1:]);ts=[(i+.5)/n*C[c][2] for i in range(n)]
    else:ts=[float(z) for z in ts.split(',')]
    L+=[(c,t) for t in ts]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':960,'height':540});g.on('pageerror',lambda e:print('ERRO',e));g.goto(f'http://127.0.0.1:{s.server_port}/{P}/cena.html');g.evaluate('pronto')
    k=int(K);w=1920//k if k<4 else 480;h=w*9//16;F=Image.new('RGB',(w*k,h*-(-len(L)//k)))
    for i,(c,t) in enumerate(L):
        m=Image.open(io.BytesIO(base64.b64decode(g.evaluate('t=>quadro(t)',C[c][1]+t)))).resize((w,h));d=ImageDraw.Draw(m);d.rectangle((0,0,92,14),fill='black');d.text((3,2),f'{c} {t:.2f}',fill='white');F.paste(m,(i%k*w,i//k*h))
    F.save(S,quality=88);b.close()
