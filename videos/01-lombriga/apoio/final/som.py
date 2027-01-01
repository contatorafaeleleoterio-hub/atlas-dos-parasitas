# junta os três sons já prontos, sem mexer em nenhum: início e fim de ../serie e conteúdo de ../completo -> voz/teste.wav
import wave,numpy as np
SR=48000;MEIO,FINAL_,TOTAL=(q*SR//24 for q in(144,5389,5749))  # os mesmos quadros de montagem.js
le=lambda c:np.frombuffer((lambda w:w.readframes(w.getnframes()))(wave.open(c)),np.int16)/32768
serie,meio=le('../serie/voz/teste.wav'),le('../completo/voz/teste.wav')
ponta=round(.1417*SR);corte=FINAL_-ponta;k=int(.06*SR)  # a música do fim entra .1417 s antes do desenho, no tempo certo da música do conteúdo
s=np.zeros(TOTAL);s[:MEIO]=serie[:MEIO];s[MEIO:corte]=meio[:corte-MEIO];s[corte-k:corte]*=np.linspace(1,0,k);s[corte:]=serie[round(20.5*SR)-ponta:]
o=wave.open('voz/teste.wav','wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(SR);o.writeframes((s*32767).clip(-32767,32767).astype(np.int16).tobytes());o.close()
print('%.4f s, pico %.2f, maior salto entre duas amostras na emenda do fim %.3f'%(len(s)/SR,abs(s).max(),abs(np.diff(s[corte-2400:corte+2400])).max()))
