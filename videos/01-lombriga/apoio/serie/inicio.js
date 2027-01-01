// Início padrão da série: porta, parede dos 848 vidros, vidro escolhido, parasita saindo. Tempo contado do começo do trecho.
const quando=(n,p,k=0)=>DITAS[n].filter(d=>d[1]==p)[k][0]; // segundo em que a palavra é dita
const I={porta:quando('ini','porta'),conta:quando('ini','oitocentos'),oito:quando('ini','oito'),paras:quando('ini','parasitas'),todos:quando('ini','Todos'),gente:quando('ini','gente'),um:quando('ini','um'),sair:quando('ini','sair'),fim:TRECHOS[0][2]};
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

function corredor(t){const a=1.47*passa(t,I.porta-.02,I.porta+.86),desce=.45*passa(t,I.porta-.34,I.porta-.08)*(1-passa(t,I.porta+.3,I.porta+.5)),z=t<1.3?mix(1.55,1.68,passa(t,-.6,1.3)):1.68*Math.pow(5.6/1.68,passa(t,1.3,2.5)),c=passa(t,0,1.9);if(z>5.5)return;
 cam(mix(1006,FUGA[0],c),mix(492,FUGA[1],c),z,()=>{
  pintaPorta(t,desce);const n=a<.005?1:80;for(let i=0;i<n;i++){const u=600*i/n,v=600*(i+1)/n,[X]=naPorta(u,0,a),[Z]=naPorta(v,0,a),[,Y,s]=naPorta((u+v)/2,0,a);x.drawImage(FOLHA,u*KF,0,(v-u)*KF,950*KF,X,Y,Z-X+(n>1?.6:0),950*s)}
  if(n>1){const q=[[0,0],[600,0],[600,950],[0,950]].map(([u,v])=>naPorta(u,v,a));x.fillStyle=`rgba(5,26,32,${.5*a/1.47})`;x.beginPath();q.forEach(([X,Y])=>x.lineTo(X,Y));x.fill()}
  // parede do corredor com o vão recortado
  x.save();x.beginPath();x.rect(-1500,-1500,5000,5000);x.rect(...VAO);x.clip('evenodd');
  x.fillStyle='#ead9b4';x.fillRect(-1500,-1500,5000,5000);x.fillStyle='#6fa39b';x.fillRect(-1500,600,5000,3000);x.fillStyle='#3f6f6a';x.fillRect(-1500,588,5000,14);
  forma(caixa(1316,236,262,104,9),PETRO,{w:4.5,s:[-7,-8]});escrita('Sala 848',1447,304,46,PAPEL);
  forma(caixa(396,210,180,300,5),'#f6ecd2',{w:4.5,s:[-8,-9]});silhueta(486,484,.5,0,'#c98b6a',{t});
  const k=passa(t,I.porta,I.porta+.7);if(k>0){x.globalAlpha=k*.6;halo(FUGA[0],FUGA[1],880,1,'130,236,226');x.globalAlpha=1}x.restore();
  const[X,Y,w,h]=VAO;for(const o of[[[X-38,Y-38],[X+w+38,Y-38],[X+w+38,Y],[X-38,Y]],[[X-38,Y-2],[X,Y-2],[X,Y+h],[X-38,Y+h]],[[X+w,Y-2],[X+w+38,Y-2],[X+w+38,Y+h],[X+w,Y+h]]])forma(reta(o,1),'#7d4429',{w:5,s:[-7,-6]});
  // a mão desce a alavanca, empurra a porta e solta
  const[mx,my,ms]=naPorta(452,566+80*Math.sin(desce)+4,a),e=1-sai(t,-.25,.42),s=passa(t,I.porta+.42,I.porta+.95);em(mx+e*190+s*260,my+e*200+s*640,1.42*ms,1.3-.16*desce,luvaPunho)})}

// --- a parede inteira, a contagem e a corrida até o vidro escolhido
const FILAS=26,acende=c=>mix(I.porta+.3,I.oito-.1,Math.abs(c-FILAS)/FILAS);
function parede848(t){const k=passa(t,I.todos-.25,I.todos+1),z=mix(.338,.364,passa(t,1.1,2.6))*Math.pow(2.3/.364,k)*mix(1,.9,passa(t,I.um+.1,I.um+.8)),[vx,vy]=noLugar(LUGAR.lombriga),cx=mix(PW/2,vx,passa(t,I.todos-.2,I.gente+.28)),cy=mix(PH/2,vy-70,passa(t,I.todos-.25,I.todos+.75)),esc=passa(t,I.gente+.35,I.um);
 cam(cx,cy,z,()=>{parede(t,cx,cy,z,{luz:c=>lim((t-acende(c))/.14)*mix(1,.14,esc),falta:t>I.um+.12?(c,l)=>c==LUGAR.lombriga[0]&&l==LUGAR.lombriga[1]:null});if(t<=I.um+.12)aceso('lombriga',t,esc)});
 const n=16*Math.max(0,...[...Array(FILAS+1)].map((_,i)=>t>acende(FILAS+i)?1+2*i:0)),some=passa(t,I.todos-.3,I.todos+.12),q=pula(t,I.conta-.08,.35);
 if(q>0&&some<1){const e=q*(1+.13*Math.sin(3.1416*lim((t-I.oito)/.3)))*(1+1.6*some);x.save();x.globalAlpha=1-some;halo(960,545,760,.96,'3,20,26');x.globalAlpha=1-some;for(let i=0;i<8;i++)escrita(String(n),960+9*Math.cos(i*.785),640+9*Math.sin(i*.785),350,TINTA,{a:e});escrita(String(n),960,640,350,OURO,{a:e});const p=pula(t,I.paras-.04,.32);for(let i=0;i<8;i++)escrita('parasitas',960+5*Math.cos(i*.785),806+5*Math.sin(i*.785),108,TINTA,{a:p*(1+1.6*some)});escrita('parasitas',960,806,108,PAPEL,{a:p*(1+1.6*some)});x.restore()}
 const g=(t-I.gente)/.66;if(Math.abs(g)<1)[['#c76a52',0],['#dda23a',1],['#4f9c97',2],['#c98b6a',3]].forEach(([cor,i])=>silhueta(960+Math.sign(g)*1950*Math.pow(Math.abs(g),1.8)+(i-1.5)*440,1150,1.85,i%SILH.length,cor,{t,ovo:pula(t,I.gente-.1+i*.07,.3)}))}

// --- o vidro na mão. Medidas do vidro; zero no meio da base
function ficha(q,f,nome,sub){if(q<=0)return;const L=lin();risco([[28,-121],[42,-127],[56,-112]],L*.9,'#8a6a44');em(48,-120,q,.05+.03*Math.sin(GIRO*f),()=>{forma(reta([[8,0],[92,0],[92,48],[-2,48],[-2,10]],1),PAPEL,{w:L,s:[-3,-3.6]});anel(7.5,9.5,2.4,L*1.1,TINTA);
 if(nome){x.textAlign='center';x.fillStyle=TINTA;x.font='700 14.4px "Segoe Print"';x.fillText(nome,51,20);x.font='italic 400 7.6px Georgia';x.fillText(sub,46,31);x.font='700 7.6px "Segoe Print"';x.fillStyle='#a8452f';x.fillText('1 de 848',46,43)}
 else{x.textAlign='center';x.fillStyle=TINTA;x.font='700 30px "Segoe Print"';x.fillText('?',46,30);x.font='700 8.6px "Segoe Print"';x.fillStyle='#a8452f';x.fillText('1 de 848',46,43)}})}
// pontos de um caminho entre duas distâncias medidas sobre ele
const fatia=(o,a,b,n)=>{const m=[0];for(let i=1;i<o.length;i++)m.push(m[i-1]+Math.hypot(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]));return[...Array(n+1)].map((_,i)=>{const s=Math.max(0,Math.min(m[m.length-1]-.01,a+(b-a)*i/n));let l=0,h=m.length-1;while(h-l>1){const c=(l+h)>>1;m[c]<=s?l=c:h=c}const u=(s-m[l])/(m[h]-m[l]||1);return[mix(o[l][0],o[h][0],u),mix(o[l][1],o[h][1],u),s]})};
// A lombriga andou d para fora do vidro: enrolada em 0, toda do lado de fora perto de 350.
// volta=1: o mesmo caminho ao contrário, com a cabeça entrando primeiro.
function lombrigaAnda(f,d,t,volta){const o=[];for(let i=150;i>=0;i--){const u=i/150,g=u*11.4+.12*Math.sin(GIRO*f+u*6);o.push([(25-9.5*u)*Math.cos(g),-2+(35-15*u)*Math.sin(g)+5*u])}
 let c=0;for(let i=1;i<o.length;i++)c+=Math.hypot(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]);
 const sp=fatia([...o,...curva([o[150],[24,-28],[12,-51],[1,-68],[1,-94],[-18,-130],[-58,-150],[-100,-132],[-132,-98],[-172,-92],[-216,-122],[-270,-168]]).slice(1)],volta?d:c+d,volta?c+d:d,170);
 verme(sp.map(([X,Y,s])=>{const A=5*lim((s-c-85)/70);return[X+A*.5*Math.cos(s*.05-t*9),Y+A*Math.sin(s*.05-t*9)]}),8.6,{t:0})}

function vidroNaMao(t){const k=passa(t,I.um+.12,I.um+.66),m=[900,965-126*4.6],v=passa(t,I.sair+.05,I.sair+.85),w=passa(t,I.fim-.62,I.fim),z=mix(1,1.05,v)*Math.pow(2.9,w*w),f=k<=0?faseDe(...LUGAR.lombriga,t)/8:(t%2)/2;
 if(t<I.um-.45)return;const some=t<I.um+.13;
 x.save();x.globalAlpha=k*.55;halo(900,620,820,1,'110,214,206');x.restore();
 cam(mix(mix(960,842,v),m[0],w),mix(mix(540,318,v),m[1],w),z,()=>em(mix(960,900,k),mix(701,965,k),mix(2.3,4.6,k),.07*Math.sin(3.1416*k),()=>{
  const r=passa(t,I.sair-.06,I.sair+.5),e=1-sai(t,I.um-.45,I.um-.02),h=1-sai(t,I.um+.24,I.um+.66),d=375*Math.pow(lim((t-I.sair-.05)/1.62),1.35),pinca=()=>em(200*e+190*r,-133-170*e-150*r,1,.55*r+.05*Math.sin(t*26)*(r>0&&r<.25),()=>{if(r>0){x.translate(0,133);rolha();x.translate(0,-133)}luvaPinca()});
  if(some){pinca();return} // ainda na prateleira: só a mão chegando
  if(h<1){x.save();x.translate(-190*h,150*h);luvaAtras();x.restore()}
  vidro('lombriga',f,{tampa:r<=0,tremula:1.6*Math.sin(t*7)*Math.exp(-3*Math.max(0,t-I.sair-.5))*lim((t-I.um)/.3),dentro:()=>lombrigaAnda(f,d,t)});
  ficha(pula(t,I.um+.42,.35),f);if(h<1){x.save();x.translate(-190*h,150*h);luvaFrente();x.restore()}pinca()}))}

function inicio(t){const g=()=>{if(t>1)parede848(t);else{x.fillStyle='#04141b';x.fillRect(0,0,W,H)}if(t<2.6)corredor(t);vidroNaMao(t)},a=I.fim-.45;if(t<a)g();else{const q=(t-a)/(I.fim-a),w=passa(t,I.fim-.62,I.fim),v=1.05*Math.pow(2.9,w*w);iris(q,[960+(900-mix(842,900,w))*v,540+(385.4-mix(318,385.4,w))*v],g,()=>dentroDoCorpo(t-I.fim))}}
