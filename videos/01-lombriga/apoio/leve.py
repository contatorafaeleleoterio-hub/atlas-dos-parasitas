"""Faz uma cópia 720p do vídeo com menos de 30 MiB, que é o limite para mandar pelo chat do app.
Uso: python leve.py ENTRADA.mp4 SAIDA.mp4"""
import pathlib,subprocess,sys,tempfile
e,s=sys.argv[1:3]
seg=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',e],capture_output=True,text=True,check=True).stdout)
taxa=min(2500,int(28*8388.608/seg)-96) # kbit/s da imagem para fechar em 28 MiB com o som a 96
with tempfile.TemporaryDirectory() as t:
    base=['ffmpeg','-v','error','-y','-i',e,'-vf','scale=1280:720:flags=lanczos','-c:v','libx264','-preset','medium','-b:v',f'{taxa}k','-maxrate',f'{taxa*3}k','-bufsize',f'{taxa*6}k','-pix_fmt','yuv420p','-passlogfile',t+'/p']
    subprocess.run(base+['-pass','1','-an','-f','null','-'],check=True)
    subprocess.run(base+['-pass','2','-c:a','aac','-b:a','96k','-movflags','+faststart',s],check=True)
m=pathlib.Path(s).stat().st_size/1048576;print(f'{m:.1f} MiB, {seg:.1f} s');sys.exit(m>=30)
