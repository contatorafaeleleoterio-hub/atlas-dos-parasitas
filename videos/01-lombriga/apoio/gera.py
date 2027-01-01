"""Exporta o vídeo inteiro em 3 partes ao mesmo tempo, junta com o som e confere.
Uso, dentro desta pasta: python gera.py PASTA_DA_CENA SEGUNDOS SAIDA.mp4
Ex.: python gera.py teste-estilo 43.95 teste-estilo/teste-estilo.mp4
A pasta da cena precisa ter cena.html e voz/teste.wav (rode antes o som.py dentro dela)."""
import os,pathlib,re,subprocess,sys,tempfile
A=pathlib.Path(__file__).resolve().parent;pasta,seg,saida=sys.argv[1],float(sys.argv[2]),pathlib.Path(sys.argv[3]).resolve()
T=pathlib.Path(tempfile.mkdtemp(prefix='atlas_gera_'));n=round(seg*24);cortes=[n*i//3 for i in range(4)]
procs=[]
for i in range(3):
    erro=open(T/f'e{i}.log','w')  # ConnectionResetError aqui é só o navegador fechando o áudio
    procs.append(subprocess.Popen([sys.executable,'exporta.py','trecho',str(cortes[i]/24),str(cortes[i+1]/24),str(T/f'e{i}.mp4')],cwd=A,stderr=erro,env={**os.environ,'CENA':f'{pasta}/cena.html'}))
if any([p.wait() for p in procs]):sys.exit(f'A exportação falhou. Veja os registros em {T}')
(T/'lista.txt').write_text(''.join(f"file 'e{i}.mp4'\n" for i in range(3)))
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',str(T/'lista.txt'),'-i',str(A/pasta/'voz/teste.wav'),'-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-15:TP=-1.5:LRA=8','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart',str(saida)],check=True)
# conferência: quantidade de quadros, imagem parada, tela preta, volume e uma folha com 36 quadros
r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',str(saida),'-vf','scale=960:-1,freezedetect=n=0.0003:d=0.3,blackdetect=d=0.1','-af','ebur128','-f','null','-'],capture_output=True,text=True,encoding='utf8',errors='ignore').stderr
q=subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',str(saida)],capture_output=True,text=True).stdout.strip()
folha=saida.with_name(saida.stem+'-folha.jpg')
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(saida),'-vf',f"select='not(mod(n,{max(1,-(-n//36))}))',scale=320:-1,tile=6x6",'-frames:v','1','-fps_mode','vfr',str(folha)],check=True)
print('quadros',q,'de',n,'| paradas',re.findall(r'freeze_start: ([\d.]+)',r),'| preto',re.findall(r'black_start:([\d.]+)',r),'| volume',re.findall(r'I:\s+(-[\d.]+) LUFS',r)[-1:],'|',folha)
