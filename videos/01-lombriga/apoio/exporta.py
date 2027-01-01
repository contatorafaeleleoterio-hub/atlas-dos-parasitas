"""Exporta a cena. Uso: python exporta.py trecho INICIO FIM SAIDA.mp4 | python exporta.py fotos PASTA t1 t2 ..."""
import base64,functools,http.server,os,pathlib,subprocess,sys,threading,time
from playwright.sync_api import sync_playwright
A=pathlib.Path(__file__).resolve().parent;FPS=24
class Mudo(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Mudo,directory=str(A)))
threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':960,'height':540});pg.on('pageerror',lambda e:print('ERRO',e))
    pg.goto(f'http://127.0.0.1:{srv.server_port}/{os.environ.get("CENA","cena.html")}');pg.evaluate('pronto')
    quadro=lambda t:base64.b64decode(pg.evaluate('t=>quadro(t)',t))
    t0=time.time()
    if sys.argv[1]=='fotos':
        for t in sys.argv[3:]:(pathlib.Path(sys.argv[2])/f'q{float(t):05.1f}.jpg').write_bytes(quadro(float(t)))
        n=len(sys.argv)-3
    else:
        i,f=round(float(sys.argv[2])*FPS),round(float(sys.argv[3])*FPS);n=f-i
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','23','-maxrate','14M','-bufsize','28M','-threads','2','-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',sys.argv[4]],stdin=subprocess.PIPE,creationflags=subprocess.BELOW_NORMAL_PRIORITY_CLASS)
        for k in range(i,f):ff.stdin.write(quadro(k/FPS))
        ff.stdin.close();ff.wait()
    print(f'{n} quadros, {(time.time()-t0)/n*1000:.0f} ms cada');b.close()
