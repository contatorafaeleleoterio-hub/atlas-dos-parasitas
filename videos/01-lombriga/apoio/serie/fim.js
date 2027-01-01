// Fim padrão da série, sem fala e sem número: o parasita volta para o vidro, o vidro volta para a estante, a pergunta, a saída e a porta que fecha no nome. Tempo contado do começo do trecho.
const F={fim:TRECHOS[3][2]};for(const[s,n]of DITAS.fim)F[n]=s;
const prende=(c,meia,P)=>P<=2*meia?P/2:Math.max(meia,Math.min(P-meia,c)); // a câmera nunca passa da beira da parede
const contorno=(s,X,Y,tam,cor,a,g=tam*.026)=>{for(let i=0;i<8;i++)escrita(s,X+g*Math.cos(i*.785),Y+g*Math.sin(i*.785),tam,TINTA,{a});escrita(s,X,Y,tam,cor,{a})};
const conhecido=()=>{placa('',OURO);risco([[-8,12],[-2.5,17.5],[8.5,7]],3.4,TINTA)}; // plaquinha de quem já apareceu

// --- a estante: o vidro encosta, a câmera se afasta, a parede acende e uma onda de luz passa pelos vidros a cada compasso
function paredeFim(t){if(t>F.bate){x.fillStyle=TINTA;x.fillRect(0,0,W,H);return}const[vx,vy]=noLugar(LUGAR.lombriga),a=passa(t,F.guarda+.06,F.guarda+1.5),b=lim((t-F.guarda-.5)/(F.sai-F.guarda-.1)),c=passa(t,F.sai,F.bate),
 z=mix(2.07,2.3,passa(t,F.guarda-.5,F.guarda))*Math.pow(.44/2.3,a)*mix(1,.364/.44,b)*mix(1,.338/.364,c),cx=prende(mix(vx,PW/2,a),W/2/z,PW),cy=prende(mix(vy-70,PH/2,a),H/2/z,PH),
 luz=mix(.14,.7,passa(t,F.guarda+.15,F.guarda+1.5))+.3*passa(t,F.sai-.3,F.sai+.3),onda=mix(-9,62,((t-F.guarda)%2.4)/2.4);
 cam(cx,cy,z,()=>{parede(t,cx,cy,z,{luz:i=>Math.min(1,luz+.3*a*Math.exp(-(((i-onda)/4.5)**2))),falta:t<F.guarda?(i,l)=>i==LUGAR.lombriga[0]&&l==LUGAR.lombriga[1]:null});
  if(t>=F.guarda){aceso('lombriga',t);em(vx,vy,1,0,conhecido)}})}

// --- o vidro na mão: a lombriga entra, a rolha tampa, a etiqueta ganha o nome e o vidro volta para o lugar dele
function devolve(t){if(t>F.guarda+.5)return;const k=1-passa(t,F.guarda-.5,F.guarda),v=1-passa(t,.35,1.5),w=passa(t,F.nome-.15,F.nome+.3)*k,f=(t%2)/2,r=1-passa(t,F.tampa-.5,F.tampa),h=passa(t,F.guarda-.5,F.guarda-.2),e=passa(t,F.guarda+.03,F.guarda+.34),d=348*(1-sai(t,-.12,1.45));
 x.save();x.globalAlpha=k*.55;halo(900,620,820,1,'110,214,206');x.restore();
 cam(mix(mix(960,842,v),1060,w),mix(mix(540,318,v),610,w),mix(mix(1,1.05,v),1.2,w),()=>em(mix(960,900,k),mix(701,965,k),mix(2.3,4.6,k),.07*Math.sin(3.1416*k),()=>{
  const pinca=()=>{if(r<1)em(200*e+190*r,-133-170*e-150*r,1,.55*r,()=>{if(t<F.guarda){x.translate(0,133);rolha();x.translate(0,-133)}luvaPinca()})};
  if(t>=F.guarda){pinca();return}
  if(h<1){x.save();x.translate(-190*h,150*h);luvaAtras();x.restore()}
  vidro('lombriga',f,{tampa:0,tremula:1.8*Math.sin(t*9)*(1-passa(t,1.1,2.5)),dentro:()=>lombrigaAnda(f,d,t)});
  t<F.nome-.06?ficha(1-passa(t,F.nome-.2,F.nome-.06),f):ficha(pula(t,F.nome-.06,.32)*(1-passa(t,F.guarda-.2,F.guarda)),f,'Lombriga','Ascaris lumbricoides');
  if(h<1){x.save();x.translate(-190*h,150*h);luvaFrente();x.restore()}pinca()}))}

function pergunta(t){const some=1-passa(t,F.sai-.35,F.sai);if(t<F.pergunta-.3||some<=0)return;const e=i=>pula(t,F.pergunta+.3*i,.36);
 x.save();x.globalAlpha=some*passa(t,F.pergunta-.3,F.pergunta+.2);x.translate(960,350);x.scale(1.9,1);halo(0,0,470,.95,'3,20,26');x.globalAlpha=some;x.setTransform(1,0,0,1,0,0);
 if(e(0)>0)contorno('Qual parasita você quer',960,250,112,PAPEL,e(0));if(e(1)>0)contorno('conhecer melhor?',960,424,152,OURO,e(1));const c=pula(t,F.comenta,.36);if(c>0)contorno('Deixe nos comentários',960,545,62,PAPEL,c);x.restore()}

// --- a saída: o começo ao contrário. A câmera recua pelo vão, a mão puxa a porta, e as letras da placa acendem com as cinco notas da série
function saida(t){if(t<F.sai)return;const s=F.sai,b=F.bate,u=lim((t-s-.6)/(b-s-.6)),q=Math.max(0,t-b),treme=7*Math.exp(-9*q)*Math.sin(55*q)*(t>b),
 z=t<b?5.6*Math.pow(1.5/5.6,passa(t,s,b)):mix(1.5,1.8,q/(F.fim-b)),cx=FUGA[0],cy=mix(FUGA[1],448,passa(t,b-.4,b+2.6))+treme;
 pintaCorredor(t,{z,cx,cy,a:1.47*(1-Math.pow(u,2.2)),desce:.45*passa(t,s+.5,s+.7)*(1-passa(t,b,b+.3)),luz:1-passa(t,s+.7,b),mao:1-passa(t,s+.2,s+.62)+passa(t,b+.35,b+1)});
 const n=(t-b-.6)/.3;if(n<0)return;const p=n>=5?5:Math.floor(n)+sai(n%1,0,.6),brilho=passa(t,b+.6,b+2.4);
 cam(cx,cy,z,()=>{x.save();x.beginPath();x.rect(0,0,2000,1200);x.rect(704,450,472,116);x.clip('evenodd');x.globalAlpha=.55*brilho;halo(940,508,380,1);x.restore();em(VAO[0],VAO[1],1,0,()=>{x.beginPath();x.rect(60,392,p*96,112);x.clip();escrita('Atlas dos Parasitas',300,464,42,'#fff0b8')})});
 const l=passa(t,b+1,b+1.6);if(l>0){x.save();x.globalAlpha=l;x.fillStyle='rgba(24,13,8,.62)';x.fillRect(0,1010,W,70);escrita('Animação e voz criadas com inteligência artificial',960,1056,31,PAPEL);x.restore()}}

function fimPadrao(t){paredeFim(t);devolve(t);pergunta(t);saida(t)}
