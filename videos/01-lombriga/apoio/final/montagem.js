// O vídeo pronto, contado em quadros de 1/24 s: início padrão, conteúdo do episódio e fim padrão.
const MEIO=144,FINAL_=MEIO+Math.round((CENAS.at(-1)[1]+CENAS.at(-1)[2])*24),doMeio=window.quadro_; // o fim começa onde acaba a última cena de marcas.js
const trecho_=f=>t=>{ferv=Math.floor(t*8+1e-6);sem=0;E=1;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;f(t);x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;papel()};
const doInicio=trecho_(inicio),doFim=trecho_(fimPadrao);
window.quadro_=T=>{const q=Math.round(T*24);q<MEIO?doInicio(q/24):q<FINAL_?doMeio((q-MEIO)/24):doFim((q-FINAL_)/24)};
