// Junta os trechos: cada desenho recebe o tempo contado do começo do seu trecho
const CENA_={ini:inicio,abertura:PRONTAS.abertura,cartao,fim:fimPadrao};
window.quadro_=T=>{const[n,a]=TRECHOS.filter(r=>T>=r[1]-1e-3).pop(),t=Math.max(0,Math.round((T-a)*24)/24);ferv=Math.floor(t*8+1e-6);sem=0;E=1;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;CENA_[n](t);x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;papel()};
