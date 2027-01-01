// Fim padrão da série: o parasita volta para o vidro, a parede inteira, a votação e a assinatura.
const F={nome:quando('fim','lombriga'),faltam:quando('fim','Faltam'),conta:quando('fim','oitocentos'),sete:quando('fim','sete'),qual:quando('fim','Qual'),op:['oxiúro','piolho','giárdia'].map(p=>quando('fim',p)),deixa:quando('fim','Deixa'),ate:quando('fim','Até'),fim:TRECHOS[3][2]};
const OPCOES=[['oxiuro','Oxiúro'],['piolho','Piolho'],['giardia','Giárdia']],GUARDA=F.faltam-.24; // segundo em que o vidro encosta na prateleira
const prende=(c,meia,P)=>P<=2*meia?P/2:Math.max(meia,Math.min(P-meia,c)); // a câmera nunca passa da beira da parede
const contorno=(s,X,Y,tam,cor,a,g=tam*.026)=>{for(let i=0;i<8;i++)escrita(s,X+g*Math.cos(i*.785),Y+g*Math.sin(i*.785),tam,TINTA,{a});escrita(s,X,Y,tam,cor,{a})};
const conhecido=()=>{placa('',OURO);risco([[-8,12],[-2.5,17.5],[8.5,7]],3.4,TINTA)}; // plaquinha de quem já apareceu

const camFim=t=>{const[vx,vy]=noLugar(LUGAR.lombriga),a=passa(t,GUARDA+.06,F.sete-.1),b=passa(t,F.qual-.2,F.qual+.65),c=passa(t,F.op[0]-.75,F.op[0]-.1),d=passa(t,F.qual,F.op[0]-.4);
 const z=mix(2.07,2.3,passa(t,GUARDA-.5,GUARDA))*Math.pow(.364/2.3,a)*Math.pow(2.9,b)*Math.pow(1/2.9,c)*mix(1,1.07,passa(t,F.op[0],F.fim+6));
 return[prende(mix(mix(mix(vx,PW/2,a),mix(1500,3950,d),b),PW/2,c),W/2/z,PW),prende(mix(mix(mix(vy-70,PH/2,a),mix(1250,1750,d)+260*Math.sin(d*5),b),PH/2,c),H/2/z,PH),z]};
const naTela=([X,Y],[cx,cy,z])=>[W/2+(X-cx)*z,H/2+(Y-cy)*z,z];

function paredeFim(t){const c=camFim(t),apaga=passa(t,F.qual-.35,F.qual),foco=lim((t-F.qual+.05)/.12)*(1-passa(t,F.op[0]-.7,F.op[0]-.2)),luzes=mix(.14,.72,passa(t,GUARDA+.1,F.sete-.3))*(1-apaga),base=Math.max(luzes,.17*apaga),adeus=i=>.17-.13*lim((t-mix(F.ate+1.2,F.ate+.1,Math.abs(i-26)/26))/.2);
 cam(...c,()=>{parede(t,...c,{luz:foco>0?null:i=>t>F.ate?adeus(i):base,falta:(a,l)=>t<GUARDA&&a==LUGAR.lombriga[0]&&l==LUGAR.lombriga[1]||OPCOES.some(([n],i)=>t>F.op[i]&&a==LUGAR[n][0]&&l==LUGAR[n][1])})});
 if(foco>0){const X=960+430*Math.sin((t-F.qual)*1.75-.9),Y=470+150*Math.sin((t-F.qual)*3.2),r=x.createRadialGradient(X,Y,250,X,Y,420);r.addColorStop(0,'rgba(255,226,150,.1)');r.addColorStop(.35,`rgba(4,20,27,${.12*foco})`);r.addColorStop(1,`rgba(4,20,27,${mix(.8,.93,foco)})`);x.fillStyle=r;x.fillRect(0,0,W,H)}
 cam(...c,()=>{const[X,Y]=noLugar(LUGAR.lombriga);if(t>=GUARDA){aceso('lombriga',t,1-.55*passa(t,F.ate,F.ate+1));em(X,Y,1,0,conhecido)}OPCOES.forEach(([n],i)=>{if(t<=F.op[i])aceso(n,t,lim((t-F.op[i]+.22)/.1))})})}

function devolve(t){if(t>GUARDA+.5)return;const k=1-passa(t,GUARDA-.5,GUARDA),v=1-passa(t,.35,1.35),w=passa(t,F.nome-.15,F.nome+.25)*k,f=(t%2)/2,r=1-passa(t,.95,1.42),h=passa(t,GUARDA-.5,GUARDA-.2),e=passa(t,GUARDA+.03,GUARDA+.34),d=348*(1-sai(t,-.12,1.25));
 x.save();x.globalAlpha=k*.55;halo(900,620,820,1,'110,214,206');x.restore();
 cam(mix(mix(960,842,v),1060,w),mix(mix(540,318,v),610,w),mix(mix(1,1.05,v),1.2,w),()=>em(mix(960,900,k),mix(701,965,k),mix(2.3,4.6,k),.07*Math.sin(3.1416*k),()=>{
  const pinca=()=>{if(r<1)em(200*e+190*r,-133-170*e-150*r,1,.55*r,()=>{if(t<GUARDA){x.translate(0,133);rolha();x.translate(0,-133)}luvaPinca()})};
  if(t>=GUARDA){pinca();return}
  if(h<1){x.save();x.translate(-190*h,150*h);luvaAtras();x.restore()}
  vidro('lombriga',f,{tampa:0,tremula:1.8*Math.sin(t*9)*(1-passa(t,.9,2.2)),dentro:()=>lombrigaAnda(f,d,t,1)});
  t<F.nome-.06?ficha(1-passa(t,F.nome-.2,F.nome-.06),f):ficha(pula(t,F.nome-.06,.32)*(1-passa(t,GUARDA-.2,GUARDA)),f,'Lombriga','Ascaris lumbricoides');
  if(h<1){x.save();x.translate(-190*h,150*h);luvaFrente();x.restore()}pinca()}))}

function contagem(t){const some=passa(t,F.qual-.4,F.qual-.08),q=pula(t,F.conta-.06,.34);if(t<F.faltam||some>=1)return;const s=1-some,b=Math.sin(3.1416*lim((t-F.sete)/.3));
 x.save();x.globalAlpha=s*lim((t-F.faltam)/.3);halo(960,545,760,.94,'3,20,26');x.globalAlpha=s;contorno('Faltam',960,370,120,PAPEL,pula(t,F.faltam,.32));if(q>0)contorno(t<F.sete?'848':'847',960,690,350,OURO,q*(1+.16*b));x.restore()}

function votacao(t){const p=pula(t,F.qual-.02,.34)*(1-passa(t,F.op[0]-.75,F.op[0]-.45));if(p>0){x.fillStyle=`rgba(3,20,26,${.62*lim(p)})`;x.fillRect(0,838,W,166);escrita('Qual você quer ver?',960,962,112,PAPEL,{a:p})}
 const m=passa(t,F.deixa-.1,F.deixa+.55),c=camFim(t);if(m>0){const g=x.createLinearGradient(0,0,1150,0);g.addColorStop(0,`rgba(3,20,26,${.78*m})`);g.addColorStop(.8,`rgba(3,20,26,${.66*m})`);g.addColorStop(1,'rgba(3,20,26,0)');x.fillStyle=g;x.fillRect(0,0,1150,H)}
 OPCOES.forEach(([n,nome],i)=>{const a=F.op[i],k=passa(t,a,a+.5);if(t<=a)return;const[X0,Y0]=naTela(noLugar(LUGAR[n]),c),X=mix(mix(X0,400+560*i,k),196+284*i,m),Y=mix(mix(Y0,838,k)-150*Math.sin(3.1416*k),806,m),e=mix(mix(c[2],4,k),2.35,m),f=(t%2)/2,bate=Math.sin(3.1416*lim((t-F.deixa-.45-i*.22)/.3))+Math.sin(3.1416*lim(((t-F.ate-.9-i*.25)%2.4)/.3))*(t>F.ate+.9+i*.25),q=pula(t,a+.34,.32);
  halo(X,Y-70*e,mix(150,112,m)*e*.62,.5);em(X,Y+7*Math.sin(t*2.1+i*1.7)*k,e,.022*Math.sin(t*1.7+i*2),()=>vidro(n,f,{}));
  if(q>0){const R=mix(66,46,m)*q*(1+.24*bate),y=mix(176,392,m)+5*Math.sin(t*2.6+i);forma(oval(X,y,R),OURO,{w:6,s:[-R*.14,-R*.16]});escrita(String(i+1),X,y+R*.44,R*1.28,TINTA);etiqueta(nome,X,mix(938,892,m),q,mix(66,44,m),PAPEL,.02*(i-1))}})
 const u=pula(t,F.deixa+.42,.34)*(1-passa(t,F.ate+.95,F.ate+1.25));if(u>0)escrita('Comente 1, 2 ou 3',480,262,84,PAPEL,{a:u})}

function assina(t){const a=F.ate+1.2;if(t<a)return;const q=pula(t,a,.4),X=mix(-560,1260,(t-a)/(F.fim-a+.8));x.save();x.beginPath();x.rect(0,0,1010,H);x.clip();verme([...Array(91)].map((_,i)=>[X-i*5.6,296+17*Math.sin(i*.085+t*3.4)]),25,{t:0});x.restore();
 contorno('Atlas dos Parasitas',480,212,80,OURO,q,3);escrita('Animação e voz criadas com inteligência artificial',480,1024,31,'#cfe3da',{a:lim((t-a-.25)/.25),g:0})}

function fimPadrao(t){paredeFim(t);devolve(t);contagem(t);votacao(t);assina(t)}
