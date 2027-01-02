# junta os três sons já prontos, sem mexer em nenhum: início e fim de ../serie e conteúdo de ../narracao-propria -> voz/teste.wav
import json,wave,numpy as np
_,a,d=json.load(open('../narracao-propria/voz/cenas.json',encoding='utf8'))['cenas'][-1];Q=round((a+d)*24)  # quadros do conteúdo
SR=48000;MEIO,FINAL_,TOTAL=(q*SR//24 for q in(144,144+Q,144+Q+360))  # os mesmos quadros de montagem.js
le=lambda c:np.frombuffer((lambda w:w.readframes(w.getnframes()))(wave.open(c)),np.int16)/32768
serie,meio=le('../serie/voz/teste.wav'),le('../narracao-propria/voz/teste.wav')
ponta=round(Q/24%2.4*SR);corte=FINAL_-ponta;k=int(.06*SR)  # a música do fim entra um pouco antes do desenho, no começo de um compasso (2,4 s) da música do conteúdo; voz.py acerta a duração para isso
s=np.zeros(TOTAL);s[:MEIO]=serie[:MEIO];s[MEIO:corte]=meio[:corte-MEIO];s[corte-k:corte]*=np.linspace(1,0,k);s[corte:]=serie[round((20.5-.1417)*SR):][:TOTAL-corte]  # a primeira nota do fim nasce .1417 s antes do desenho: começar depois disso dá estalo
o=wave.open('voz/teste.wav','wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(SR);o.writeframes((s*32767).clip(-32767,32767).astype(np.int16).tobytes());o.close()
print('%.4f s, pico %.2f, maior salto entre duas amostras na emenda do fim %.3f'%(len(s)/SR,abs(s).max(),abs(np.diff(s[corte-2400:corte+2400])).max()))
