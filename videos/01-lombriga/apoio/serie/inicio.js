// Início padrão da série, sem fala: porta, parede de vidros, vidro escolhido, parasita vindo para a câmera. Tempo contado do começo do trecho.
const I={fim:TRECHOS[0][2]};for(const[s,n]of DITAS.ini)I[n]=s;
const FUGA=[940,500],VAO=[640,60,600,950],FOLHA=document.createElement('canvas'),KF=1.7;
const naPorta=(u,v,a)=>{const s=1/(1+u*Math.sin(a)/1150);return[FUGA[0]+(VAO[0]+u*Math.cos(a)-FUGA[0])*s,FUGA[1]+(VAO[1]+v-FUGA[1])*s,s]}; // ponto da porta aberta no ângulo a
const LATAO='#d2a748';

function pintaPorta(t,desce){const g=[x,E];FOLHA.width=600*KF;FOLHA.height=950*KF;x=FOLHA.getContext('2d');x.scale(KF,KF);E=KF;
 forma(caixa(2,2,596,946,4),'#a8623c',{w:6,s:[-16,-6],sc:'rgba(70,28,10,.28)'});
 for(const[u,d]of[[38,5],[74,-4],[126,6],[474,-5],[520,4],[566,-6]])risco([[u,14],[u+d,475],[u,936]],3,'rgba(80,34,14,.34)');
 forma(caixa(84,700,432,190,8),'#95542f',{w:4,s:[12,10],sc:'rgba(60,24,8,.35)'});
 x.save();caminho(oval(300,215,126),1);x.clip();x.translate(300,215);x.scale(1.12,1.12);x.translate(-2456,-1034);parede(t,2456,1034,1.2);x.restore();
 x.save();caminho(oval(300,215,126),1);x.clip();const r=x.createRadialGradient(300,215,50,300,215,128);r.addColorStop(0,'rgba(120,240,228,.1)');r.addColorStop(1,'rgba(4,40,48,.62)');x.fillStyle=r;x.fillRect(170,85,260,260);x.fillStyle='rgba(255,255,255,.16)';for(const u of[200,262]){x.beginPath();x.moveTo(u,345);x.lineTo(u+150,85);x.lineTo(u+(u<250?190:168),85);x.lineTo(u+(u<250?40:18),345);x.fill()}x.restore();
 anel(300,215,136,34,TINTA);anel(300,215,136,24,LATAO);anel(300,215,141,5,clara(LATAO,.45));
 forma(caixa(66,392,468,112,10),PETRO,{w:5,s:[-8,-9]});tinta(caixa(78,404,444,88,6),2.4,OURO,true);escrita('Atlas dos Parasitas',300,464,42,OURO);
 forma(caixa(522,520,42,150,12),LATAO,{w:4,s:[-7,-6]});cheia(oval(543,640,6),TINTA);em(543,566,1,-desce,()=>cano(reta([[0,0],[-168,0]]),27,LATAO,{l:4,luz:.5}));[x,E]=g}

function corredor(t){const g=I.porta+.12,c=passa(t,0,g+.6);pintaCorredor(t,{a:1.47*passa(t,I.porta-.02,I.porta+.86),desce:.45*passa(t,-.12,I.trinco)*(1-passa(t,I.porta+.3,I.porta+.5)),
 z:t<g?mix(1.55,1.68,passa(t,-.6,g)):1.68*Math.pow(5.6/1.68,passa(t,g,g+1.13)),cx:mix(1006,FUGA[0],c),cy:mix(492,FUGA[1],c),luz:passa(t,I.porta,I.porta+.7),mao:passa(t,I.porta+.42,I.porta+.95)})}
// a: ângulo da porta (0 fechada); desce: alavanca; luz: o que escapa da sala; mao: 0 na alavanca, 1 fora da tela. O fim usa a mesma porta
function pintaCorredor(t,{z,cx,cy,a,desce,luz,mao}){if(z>5.5)return;
 cam(cx,cy,z,()=>{
  pintaPorta(t,desce);const n=a<.005?1:80;for(let i=0;i<n;i++){const u=600*i/n,v=600*(i+1)/n,[X]=naPorta(u,0,a),[Z]=naPorta(v,0,a),[,Y,s]=naPorta((u+v)/2,0,a);x.drawImage(FOLHA,u*KF,0,(v-u)*KF,950*KF,X,Y,Z-X+(n>1?.6:0),950*s)}
  if(n>1){const q=[[0,0],[600,0],[600,950],[0,950]].map(([u,v])=>naPorta(u,v,a));x.fillStyle=`rgba(5,26,32,${.5*a/1.47})`;x.beginPath();q.forEach(([X,Y])=>x.lineTo(X,Y));x.fill()}
  // parede do corredor com o vão recortado
  x.save();x.beginPath();x.rect(-1500,-1500,5000,5000);x.rect(...VAO);x.clip('evenodd');
  x.fillStyle='#ead9b4';x.fillRect(-1500,-1500,5000,5000);x.fillStyle='#6fa39b';x.fillRect(-1500,600,5000,3000);x.fillStyle='#3f6f6a';x.fillRect(-1500,588,5000,14);
  forma(caixa(396,210,180,300,5),'#f6ecd2',{w:4.5,s:[-8,-9]});silhueta(486,484,.5,0,'#c98b6a',{t});
  if(luz>0){x.globalAlpha=luz*.6;halo(FUGA[0],FUGA[1],880,1,'130,236,226');x.globalAlpha=1}x.restore();
  const[X,Y,w,h]=VAO;for(const o of[[[X-38,Y-38],[X+w+38,Y-38],[X+w+38,Y],[X-38,Y]],[[X-38,Y-2],[X,Y-2],[X,Y+h],[X-38,Y+h]],[[X+w,Y-2],[X+w+38,Y-2],[X+w+38,Y+h],[X+w,Y+h]]])forma(reta(o,1),'#7d4429',{w:5,s:[-7,-6]});
  // no início a mão já começa na alavanca: desce, empurra a porta e solta
  const[mx,my,ms]=naPorta(452,566+80*Math.sin(desce)+4,a);em(mx+mao*260,my+mao*640,1.42*ms,1.3-.16*desce,luvaPunho)})}

// --- a parede inteira e o mergulho até o vidro escolhido
const FILAS=26,acende=c=>mix(I.luz,I.acesa,Math.abs(c-FILAS)/FILAS);
function parede848(t){const k=passa(t,I.mergulho,I.mao-.15),q=(1-k)*Math.pow(.364/2.3,k),z=mix(.338,.364,passa(t,I.porta,I.mergulho+.4))*Math.pow(2.3/.364,k)*mix(1,.9,passa(t,I.mao+.1,I.mao+.8)),[vx,vy]=noLugar(LUGAR.lombriga),cx=mix(vx,PW/2,q),cy=mix(vy-70,PH/2,q),esc=passa(t,I.mao-.45,I.mao);
 cam(cx,cy,z,()=>{parede(t,cx,cy,z,{luz:c=>Math.max(lim((t-acende(c))/.14),.3*passa(t,I.porta,I.luz))*mix(1,.14,esc),falta:t>I.mao+.12?(c,l)=>c==LUGAR.lombriga[0]&&l==LUGAR.lombriga[1]:null});if(t<=I.mao+.12)aceso('lombriga',t,esc)})}

// --- o vidro na mão. Medidas do vidro; zero no meio da base
function ficha(q,f,nome,sub){if(q<=0)return;const L=lin();risco([[28,-121],[42,-127],[56,-112]],L*.9,'#8a6a44');em(48,-120,q,.05+.03*Math.sin(GIRO*f),()=>{forma(reta([[8,0],[92,0],[92,48],[-2,48],[-2,10]],1),PAPEL,{w:L,s:[-3,-3.6]});anel(7.5,9.5,2.4,L*1.1,TINTA);
 if(nome){x.textAlign='center';x.fillStyle=TINTA;x.font='700 14.4px "Segoe Print"';x.fillText(nome,51,25);x.font='italic 400 7.6px Georgia';x.fillText(sub,46,38)}
 else{x.textAlign='center';x.fillStyle=TINTA;x.font='700 40px "Segoe Print"';x.fillText('?',46,38)}})}
// pontos de um caminho entre duas distâncias medidas sobre ele
const fatia=(o,a,b,n)=>{const m=[0];for(let i=1;i<o.length;i++)m.push(m[i-1]+Math.hypot(...o[i].map((v,k)=>v-o[i-1][k])));return[...Array(n+1)].map((_,i)=>{const s=Math.max(0,Math.min(m[m.length-1]-.01,a+(b-a)*i/n));let l=0,h=m.length-1;while(h-l>1){const c=(l+h)>>1;m[c]<=s?l=c:h=c}const u=(s-m[l])/(m[h]-m[l]||1);return[...o[l].map((v,k)=>mix(v,o[h][k],u)),s]})};
// A lombriga enrolada no vidro e o comprimento dela.
const novelo=f=>{const o=[];for(let i=150;i>=0;i--){const u=i/150,g=u*11.4+.12*Math.sin(GIRO*f+u*6);o.push([(25-9.5*u)*Math.cos(g),-2+(35-15*u)*Math.sin(g)+5*u])}
 let c=0;for(let i=1;i<o.length;i++)c+=Math.hypot(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]);return[o,c]};
// Volta para o vidro com a cabeça na frente. d: quanto falta entrar; enrolada em 0, toda do lado de fora perto de 350.
function lombrigaAnda(f,d,t){const[o,c]=novelo(f),sp=fatia([...o,...curva([o[150],[24,-28],[12,-51],[1,-68],[1,-94],[-18,-130],[-58,-150],[-100,-132],[-132,-98],[-172,-92],[-216,-122],[-270,-168]]).slice(1)],d,c+d,170);
 verme(sp.map(([X,Y,s])=>{const A=5*lim((s-c-85)/70);return[X+A*.5*Math.cos(s*.05-t*9),Y+A*Math.sin(s*.05-t*9)]}),8.6,{t:0})}
// Sai do vidro e vem na direção da câmera, com a boca de frente. p vai de 0 a 1. Terceira medida do caminho: a cada 26 ela fica 2,7 vezes maior.
const VEM=[[24,-28,0],[12,-51,0],[1,-68,0],[0,-92,4],[-11,-119,12],[-21,-142,24],[-18,-158,38],[-6,-163,51],[5,-160,62]];
function lombrigaVem(f,p,t){const[o,c]=novelo(f),k=[[...o[150],0],...VEM],S=u=>{u=lim(u);return u*u*(3-2*u)},
  fora=VEM.flatMap((b,i)=>{const a=k[i],z=k[Math.max(0,i-1)],e=k[Math.min(k.length-1,i+2)];return[...Array(12)].map((_,j)=>{const u=(j+1)/12;return a.map((v,n)=>v+.5*u*(b[n]-z[n]+u*(2*z[n]-5*v+4*b[n]-e[n]+u*(3*v-z[n]-3*b[n]+e[n]))))})}),
  d=p*fora.reduce((m,q,i)=>m+Math.hypot(...q.map((v,n)=>v-(fora[i-1]||k[0])[n])),0),sp=fatia([...o.map(q=>[...q,0]),...fora],c+d,d,200);
 verme(sp,8.6,{t:0});const P=sp.filter(q=>q[1]<-50),n=P.length-1;if(n<4)return; // daqui para baixo, só o pedaço que passou da boca do vidro (a borda de baixo dela fica em -61)
 const l=P.map((q,i)=>8.6*Math.exp(q[2]/26)*(.42+.58*S(i/30))),nor=P.map((_,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],m=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(a[1]-b[1])/m,(b[0]-a[0])/m]}),a=P[0][2];
 x.save();x.beginPath();x.rect(-900,-900,1800,839);x.clip();
 uniao([...Array(Math.ceil(n/5))].map((_,j)=>({o:P.slice(5*j,5*j+6),l:[l[5*j],l[Math.min(n,5*j+5)]]})),'#efc3a8',{l:1.05*Math.exp(a/60),s:[-.86*Math.exp(a/40),-1.72*Math.exp(a/40)],sc:'rgba(176,74,62,.32)'});
 fita(P.map((q,i)=>[q[0]-nor[i][0]*l[i]*.24,q[1]-nor[i][1]*l[i]*.24]),l.map((v,i)=>v*.055*Math.sin(3.14*i/n)),'rgba(255,250,238,.72)');x.restore();
 const q=passa(a,2,22),g=Math.atan2(P[0][1]-P[4][1],P[0][0]-P[4][0]);if(q>.35)em(P[0][0],P[0][1],l[0]/200,g,()=>{x.scale(q,1);x.rotate(-g);labios(0,0,100,passa(a,26,58),0,t,0)})}
// A câmera sobe com o parasita e chega em ALVO, o ponto da cabeça dele de onde a tela abre.
const ALVO=[923,-19],camVidro=t=>{const v=passa(t,I.tampa,I.tampa+.7),w=passa(t,I.fim-.85,I.fim-.22);return[mix(960,ALVO[0],v),mix(mix(540,200,v),ALVO[1],w),mix(1,1.2,v)*Math.pow(5,w)]};
function vidroNaMao(t){const k=passa(t,I.mao+.12,I.mao+.6),f=k<=0?faseDe(...LUGAR.lombriga,t)/8:(t%2)/2;
 if(t<I.mao-.45)return;const some=t<=I.mao+.12;
 x.save();x.globalAlpha=k*.55;halo(900,620,820,1,'110,214,206');x.restore();
 cam(...camVidro(t),()=>em(mix(960,900,k),mix(701,965,k),mix(2.3,4.6,k),.07*Math.sin(3.1416*k),()=>{
  const r=passa(t,I.tampa-.06,I.tampa+.5),e=1-sai(t,I.mao-.45,I.mao-.02),h=1-sai(t,I.mao+.24,I.mao+.66),pinca=()=>em(200*e+190*r,-133-170*e-150*r,1,.55*r+.05*Math.sin(t*26)*(r>0&&r<.25),()=>{if(r>0){x.translate(0,133);rolha();x.translate(0,-133)}luvaPinca()});
  if(some){pinca();return} // ainda na prateleira: só a mão chegando
  if(h<1){x.save();x.translate(-190*h,150*h);luvaAtras();x.restore()}
  vidro('lombriga',f,{tampa:r<=0,tremula:1.6*Math.sin(t*7)*Math.exp(-3*Math.max(0,t-I.tampa-.5))*lim((t-I.mao)/.3),dentro:()=>lombrigaVem(f,lim((t-I.tampa-.03)/1.07),t)});
  ficha(pula(t,I.mao+.34,.35),f);if(h<1){x.save();x.translate(-190*h,150*h);luvaFrente();x.restore()}pinca()}))}

function inicio(t){const g=()=>{if(t>I.porta-.1)parede848(t);else{x.fillStyle='#04141b';x.fillRect(0,0,W,H)}if(t<I.porta+1.3)corredor(t);vidroNaMao(t)},a=I.fim-.45;if(t<a)g();else{const[cx,cy,z]=camVidro(t);iris((t-a)/(I.fim-a),[960+(ALVO[0]-cx)*z,540+(ALVO[1]-cy)*z],g,()=>dentroDoCorpo(t-I.fim))}}
