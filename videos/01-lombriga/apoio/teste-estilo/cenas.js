// ---------- 1. a régua (0 a 4,5 s)
function regua(t){const X0=285,cm=45,cai=sai(t,-.04,.62),d=-60+(33.6*cm+X0+60)*lim((t-.75)/3.25+.018*Math.sin(t*7)),A=mix(44,17,passa(t,3.2,4.3));
 const z=mix(1.5,1,passa(t,1.5,3.5));cam(mix(lim(d-120,620,960),960,passa(t,1.5,3.5))+5*ruido(t),mix(600,545,passa(t,1.5,3.5))+5*ruido(t+9),z,()=>{
  x.fillStyle='#3f7472';x.fillRect(-200,-200,2400,1500);for(let i=0;i<9;i++)tinta(curva([[-100,60+i*140],[500,48+i*140+18*hash(i)],[1200,70+i*140],[2050,54+i*140]],0,30),3,'rgba(16,50,52,.28)');
  // caderno
  em(1560,190,1,.09,()=>{const f=caixa(-330,-260,640,430,10);chao(f);forma(f,PAPEL);for(let i=0;i<8;i++)tinta(reta([[-300,-190+i*44],[285,-190+i*44]]),2,'rgba(70,130,140,.45)')});
  // lápis rola com a batida
  const rl=sai(t,.58,1.5);em(700+150*rl,900+70*rl,1,-.07+.1*rl,()=>{const c=reta([[-260,-15],[190,-15],[250,0],[190,15],[-260,15]],1);chao(c);forma(c,'#d9694f',{s:[0,-9]});forma(reta([[190,-15],[250,0],[190,15]],1),'#f0d2a0',{s:null});forma(reta([[228,-6],[250,0],[228,6]],1),TINTA,{s:null});forma(caixa(-292,-15,36,30),'#e9a5a0',{s:null});tinta(reta([[-250,-4+6*Math.sin(rl*9)],[185,-4+6*Math.sin(rl*9)]]),2.4)});
  // régua: desce, bate e assenta
  const gy=mix(560,0,cai),gr=mix(-.16,0,sai(t,0,.85))+.012*Math.sin((t-.6)*30)*(t>.55?Math.exp(-(t-.55)*9):0);
  em(960,690+gy,1,gr,()=>{const r=caixa(-735,-62,1470,124,7);chao(r);forma(r,'#e8c268',{s:[0,-16]});
   for(let i=0;i<=30;i++){const a=-675+i*cm,f=i%10==0,q=pula(d-X0-i*cm,0,90);tinta(reta([[a,-60],[a,-60+(f?44:i%5?17:30)]]),f?5:3);
    if(i%5==0)escrita(String(i),a,24,f?36:24,f&&q>0?'#a8321f':TINTA,{a:f?1+.55*q:1})}});
  // borracha empurrada pela cabeça
  const em1=Math.max(0,d-1665);em(1735+em1*.95,545+em1*.12,1,.15+em1*.005,()=>{const b=caixa(-52,-34,110,68,12);chao(b);forma(b,'#f2efe6');forma(caixa(-4,-34,62,68,10),'#4b8fae',{s:null})});
  const sp=[];for(let i=0;i<=150;i++){const u=d-X0-60-i*(33.6*cm/150)+X0+60;sp.push([u,565+A*Math.sin(u*.0125)*(1-.35*Math.exp(-i/9))+3*Math.sin(t*5-i*.12)])}
  verme(sp,31,{t,sombra:[9,13],forca:.35});
  // marca dos 30
  const q=pula(t,3.3);if(q>0){const fx=X0+30*cm;tinta(reta([[fx,620],[fx,620-170*lim(q)]]),5,'#f6d98a');em(fx,392,q,-.04,()=>{const f=caixa(-118,-52,236,96,14);chao(f,[7,9]);forma(f,OURO,{s:null});escrita('30 cm',0,20,60)})}
  // a mão que trouxe a régua
  const sm=passa(t,.62,1.15);if(sm<1)em(560-60*sm,790+gy+560*sm,2.1,-1.25,()=>{cano(reta([[-130,2],[-38,0]]),60,'#c98a5e',{luz:0});cano(reta([[-360,10],[-112,2]]),92,'#d9694f');mao(0,0,0,1.15,'#c98a5e',.25)})})}

// ---------- 2. vive dentro da gente (4,5 a 7)
const sala=t=>{x.fillStyle='#e9c98c';x.fillRect(-900,-900,3900,3000);for(let i=0;i<16;i++)tinta(reta([[-700+i*210,-400],[-700+i*210,820]],0,40),3,'rgba(160,104,48,.2)');
 x.fillStyle='#9a5f43';x.fillRect(-900,870,3900,900);tinta(reta([[-700,870],[2700,870]],0,40),6);
 const j=caixa(150,90,420,470,6);forma(j,'#bfe0dc',{s:null,w:0});x.save();caminho(j,1);x.clip();forma(oval(250+((t*26)%520),210,80,26),'#fff8ea',{w:0,s:null});forma(curva([[60,470],[220,400],[360,440],[500,380],[680,460],[680,640],[60,640]],1),'#6f9a7c',{w:3});x.restore();friso(caixa(147,87,426,476,6),27,TINTA);friso(caixa(147,87,426,476,6),18,'#fff5df');forma(caixa(351,98,18,454,2),'#fff5df',{w:3,s:null});
 // cortina e planta balançando
 for(const a of[108,612]){const b=y=>9*Math.sin(t*1.5-y*.006+a)*(y-40)/560,ys=[44,140,240,340,440,540,640],bor=k=>curva(ys.map(y=>[a+k+b(y),y]),0,20),barra=curva([...Array(9)].map((_,i)=>[a-74+b(640)+i*18.5,642+(i%2?13:0)]),0,8);forma([...bor(-74),...barra,...bor(74).reverse()],'#c95f4a',{s:[-16,0]});for(const[k,y]of[[-44,600],[-12,560],[24,610],[50,540]])risco([[a+k,58],[a+k+b(330)+5,330],[a+k+b(y),y]],4,'rgba(96,28,20,.5)')}
 cano(reta([[6,40],[714,40]]),13,'#8a5138');for(const a of[4,716])forma(oval(a,40,15),'#e3a934',{s:null});
 forma(reta([[1560,760],[1720,760],[1695,900],[1585,900]],1),'#c96f4d');for(let i=0;i<7;i++){const g=-2.75+i*.4+.05*Math.sin(t*1.7+i),L=190+60*hash(i+3),a=1640+Math.cos(g)*L,b=760+Math.sin(g)*L;forma(curva([[1640,765],[mix(1640,a,.5)-26*Math.sin(g),mix(765,b,.5)+26*Math.cos(g)],[a,b],[mix(1640,a,.5)+26*Math.sin(g),mix(765,b,.5)-26*Math.cos(g)]],1),i%2?'#4f8a6a':'#6aa27d')}};
function caneca(b,t,vap=1){em(b[0],b[1],1,0,()=>{if(vap)for(const k of[-8,8])risco([0,1,2,3].map(i=>[k+6*Math.sin(t*3+i*1.3+k),-34-i*15]),3,'rgba(255,250,240,.75)');anel(25,-2,12,7+8/E**.7,TINTA);anel(25,-2,12,7,'#4fa6a4');forma([...oval(0,-25,23,5).slice(0,15),...curva([[-23,-25],[-21,10],[-14,24],[0,26],[14,24],[21,10],[23,-25]],0,4)],'#4fa6a4',{s:[-5,-5],w:0});tinta(curva([[-23,-25],[-21,10],[-14,24],[0,26],[14,24],[21,10],[23,-25]],0,4),4,TINTA,0,.9);forma(oval(0,-25,23,5),'#6b3f2a',{w:3.4,s:null})});punho(b[0]-13,b[1]+2,.12,.4,'#c98a5e',{lado:-1})}
function dentro(t){const z=1+3.0*passa(t,6.0,7.05),l=pula(t,5.1,.5),g=passa(t,4.35,4.7)*(1-passa(t,4.95,5.3));
 cam(mix(960,838,lim((z-1)/1.1)),mix(540,672,lim((z-1)/1.1)),z,()=>{sala(t);pessoa({X:830,Y:1196,e:2.3,t,pele:'#c98a5e',camisa:'#e7e0cf',cab:'#3a241c',tipo:'cacho',len:l,olhar:1.3*passa(t,5.15,5.4),inc:.16*passa(t,5.15,5.45)-.12*g,abre:.25*passa(t,5.15,5.4),maoF:[mix(94,44,g),mix(-300,-344,g)],item:b=>caneca(b,t,g<.05)})})}

// ---------- 3. muita gente tem e não sente nada (7 a 10,2)
const gente=[{dx:-690,f:.1,camisa:'#d9694f',pele:'#8f5b3c',cab:'#231813',tipo:'cacho',e:1.34,tem:1},{dx:-235,f:.55,camisa:'#4fa6a4',pele:'#e2ab80',cab:'#7a4a2c',tipo:'coque',e:1.27,tem:1,calca:'#6b4358'},{dx:190,f:.3,camisa:'#e3a934',pele:'#c98a5e',cab:'#3a241c',tipo:'curto',e:.98,hc:1.16,tem:1,calca:'#4b6b47'},{dx:640,f:.8,camisa:'#7d8f5a',pele:'#e8b78f',cab:'#fff',tipo:'velho',e:1.3,tem:0,calca:'#54453f'}];
function rua(t){const v=150,cx=t*v;x.fillStyle='#f0dfb8';x.fillRect(0,0,W,H);forma(oval(1560,210,84),'#f0b74c',{s:null,w:3.5});
 for(let i=0;i<5;i++){const a=((i*520+t*16)%2500)-250;nuvem(a,190+i%2*90,1.05)}
 const cores=['#d99b6a','#8fb0a4','#c9785f','#e6c27a','#7f9fa6','#d8b9a0'];
 for(let i=Math.floor((cx*.45-300)/300);i<(cx*.45+2300)/300;i++){const a=i*300-cx*.45,h=360+hash(i)*270,b=820-h;forma(reta([[a+6,820],[a+6,b],[a+290,b],[a+290,820]],1),cores[((i%6)+6)%6],{s:[-22,-4]});if(hash(i+5)>.4)forma(reta([[a-10,b+4],[a+148,b-86],[a+306,b+4]],1),'#a84f3d',{s:[-16,-4]});
  for(let r=0;r<Math.floor((h-170)/112);r++)for(let c=0;c<3;c++){const f=caixa(a+38+c*82,b+34+r*112,50,66,3);forma(f,hash(i*9+r*3+c)>.68?'#f7dc8c':'#39616a',{w:3,s:[-7,-7]})}forma(caixa(a+112,720,72,104,4),'#5b3b32',{w:3.4})}
 x.fillStyle='#c9b08a';x.fillRect(0,820,W,260);tinta(reta([[0,820],[W,820]],0,40),5);x.fillStyle='#55666a';x.fillRect(0,985,W,95);tinta(reta([[0,985],[W,985]],0,40),5);
 for(let i=Math.floor(cx/190);i<(cx+W)/190+1;i++){const a=i*190-cx;tinta(reta([[a,822],[a-46,983]]),2.6,'rgba(70,44,30,.4)')}
 for(let i=Math.floor(cx/760);i<(cx+W)/760+1;i++){const a=i*760-cx+120;cano(reta([[a,842],[a,640]]),24,'#7a4e38');copa(a,540,t)}
 gente.forEach((g,i)=>{const passo=86,T=passo*2*g.e/v,bal=8*Math.sin(t*1.2+i*2);x.save();caminho(oval(960+g.dx+bal,958,92*g.e,13),1);x.fillStyle='rgba(50,25,15,.22)';x.fill();x.restore();
  pessoa({...g,X:960+g.dx+bal,Y:958,t,fase:t/T+g.f,len:g.tem?pula(t,7.35+i*.28,.5):0,inc:.05*Math.sin(t/T*12.566)+(t>8.5?.07*Math.sin((t-8.5)*6+i):0)})});
 for(let i=Math.floor(cx*1.7/2600);i<(cx*1.7+W)/2600+1;i++){const a=i*2600-cx*1.7+2100;cano(reta([[a,1120],[a,-40]]),34,'#24363b')}}

// ---------- 4. onde ela mora: o corpo desenhado (10,2 a 14,1)
const PULMAO=s=>curva([[s*-34,-140],[s*30,-128],[s*82,-20],[s*92,110],[s*-10,128],[s*-62,70],[s*-58,-50]],1),FIGADO=curva([[-120,-34],[10,-46],[112,-20],[40,36],[-90,58],[-132,20]],1),ESTOMAGO=curva([[-46,-66],[14,-58],[62,-20],[54,40],[-4,74],[-86,58],[-90,30],[-34,18],[-22,-20]],1),ESOFAGO=curva([[0,-60],[2,150],[6,330],[40,420]]),GROSSO=curva([[-176,850],[-186,740],[-178,590],[-90,572],[60,586],[178,572],[190,700],[180,850],[120,930],[20,950],[6,1010]]);
function corpo(t){const z=1+6.5*Math.pow(lim((t-13.45)/.75),2.4),r=1+.008*Math.sin(t*2.2);cam(mix(960,1188,lim((z-1)/1.2)),mix(540,705,lim((z-1)/1.2)),z*(1+.02*(t-10)),()=>{
 x.fillStyle=PETRO;x.fillRect(-900,-900,3800,2900);for(let i=0;i<150;i++){x.fillStyle='rgba(120,220,214,.13)';x.beginPath();x.arc(hash(i)*2200-140,(hash(i+300)*1400-t*12*(1+hash(i)))%1400-60+(hash(i+300)*1400-t*12*(1+hash(i))<0?1400:0),2+3*hash(i+7),0,7);x.fill()}
 em(1180,0,r,0,()=>{const sil=curva([[-62,-90],[-60,62],[-96,104],[-250,140],[-330,214],[-352,420],[-378,700],[-366,930],[-300,1200],[300,1200],[366,930],[378,700],[352,420],[330,214],[250,140],[96,104],[60,62],[62,-90]],1,14);
  forma(sil,'#17535c',{t:'#f4ead4',w:5,s:[-26,-10],sc:'rgba(2,20,26,.35)'});for(const s of[-1,1])tinta(curva([[s*236,330],[s*262,520],[s*250,700],[s*276,930],[s*300,1120]]),4,'rgba(244,234,212,.7)');
  const a=k=>pula(t,10.35+k*.16,.5),m='#4d8188',o={t:'#0a2a31',w:3.6};
  if(a(0)>0){for(const s of[-1,1])em(s*122,290,a(0)*(1+.03*Math.sin(t*2.2)),0,()=>forma(PULMAO(s),'#2f6a73',o))}
  const es=ESOFAGO;if(t>10.55)cano(es.slice(0,Math.max(2,es.length*passa(t,10.5,11.1)|0)),24,m,{t:'#0a2a31',sc:'rgba(2,20,26,.22)'});
  if(a(3)>0)em(-90,468,a(3),0,()=>forma(FIGADO,'#3b7078',o));
  if(a(4)>0)em(86,478,a(4),0,()=>forma(ESTOMAGO,'#6b969a',o));
  const gr=GROSSO;if(t>11)cano(gr.slice(0,Math.max(2,gr.length*passa(t,10.9,11.7)|0)),56,m,{t:'#0a2a31',gomo:58,sc:'rgba(2,20,26,.22)'});
  const k=passa(t,11.95,12.95),sp=serp(8,720,150,122);if(k>0){x.save();x.globalAlpha=.35*k*(1+.3*Math.sin(t*5));const g=x.createRadialGradient(8,720,20,8,720,330);g.addColorStop(0,'#ffb35c');g.addColorStop(1,'rgba(255,179,92,0)');x.fillStyle=g;x.fillRect(-330,390,680,680);x.restore();
   cano(sp.slice(0,Math.max(2,sp.length*k|0)),40,'#dd8a70',{l:4,sc:'rgba(120,30,20,.25)'});if(t>12.9)vermeNoCano(sp,.16+.12*Math.sin(t*1.5),.4*passa(t,12.9,13.3)+.01,17,t)}});
 const l=passa(t,12.1,12.6);if(l>0){const q=curva([[735,655],[830,600],[960,612],[1082,682]]);tinta(q.slice(0,Math.max(2,q.length*l|0)),6,OURO);if(l>.95)for(const d of[[-34,2],[-12,-32]])tinta(reta([[1082+d[0],682+d[1]],[1084,684]]),6,OURO)}
 escrita('Intestino',470,640,92,PAPEL,{a:pula(t,12.15)});escrita('delgado',470,752,92,OURO,{a:pula(t,12.72)})})}

// ---------- 5. solta lá dentro, contra a corrente (14,1 a 22)
const COM=[...Array(17)].map((_,i)=>({o:hash(i*3+1)*2400,y:hash(i*5+2),v:150+hash(i*7)*130,r:20+hash(i*11)*17,c:i%5}));
function comida(c,t){const X=((c.o+c.v*(t-14)+(t>17.1?520*sai(t,17.1,18.4):0))%2500)-240,Y=mix(360,770,c.y)+24*Math.sin(t*1.7+c.o);em(X,Y,1,c.o+t*(.5+c.v*.004),()=>{const r=c.r;
 if(c.c==0)forma(oval(0,0,r),'#8fae54',{s:[-6,-6]});else if(c.c==1){forma(curva([[-r,-r*.5],[r*.6,-r*.9],[r,0],[r*.6,r*.9],[-r,r*.5]],1),'#f0c04a',{s:[-6,-6]})}else if(c.c==2)forma(caixa(-r,-r*.8,2*r,1.6*r,6),'#e58743',{s:[-7,-7]});else if(c.c==3)for(const k of[-1,1])forma(oval(k*r*.5,k*r*.5,r*.75,r*.3,.6),'#f7efdb',{w:3,s:null});else forma(curva([[-r*1.5,0],[0,-r*.9],[r*1.5,0],[0,r*.9]],1),'#5f9171',{s:[-5,-5]})})}
const fase=t=>2.3*t+3.1*Math.max(0,t-15.8)-1.6*Math.max(0,t-18.6);
function lumen(t){const ap=passa(t,15.75,16.4);cam(960+8*ruido(t*.8),540+8*ruido(t*.8+5),1.03+.05*passa(t,15.7,17.5)-.05*passa(t,18.5,19.3),()=>{
 const g=x.createRadialGradient(960,560,80,960,560,1100);g.addColorStop(0,'#1d6d76');g.addColorStop(.6,'#0f4650');g.addColorStop(1,'#08272e');x.fillStyle=g;x.fillRect(-100,-100,2120,1280);
 const par=(a,s,k)=>s<0?150-k+36*Math.sin(a*.0046-t*1.9):930+k-36*Math.sin(a*.0046-t*1.9+.7);
 const vilo=(a,s,k,L,w,cor)=>{const b=par(a,s,k),v=26+17*Math.sin(t*2.4-a*.011)+(t>17.1?34*Math.exp(-Math.pow((t-17.6)*2.1,2)):0);cano(curva([[a,b+s*24],[a+v*.3,b-s*(L-w)*.5],[a+v,b-s*(L-w)]],0,14),w*2,cor,{l:3.2,luz:.3,sc:'rgba(70,10,20,.24)'})};
 for(const s of[-1,1])for(let i=-1;i<33;i++)vilo(i*64+28,s,-26,118+26*hash(i+9),22,'#8a3f45');
 for(let i=0;i<20;i++){const v=260+hash(i)*260,a=((hash(i+60)*2400+v*(t-14)+(t>17.1?700*sai(t,17.1,18.4):0))%2500)-280,b=330+hash(i+80)*460,L=70+hash(i)*130;tinta(curva([[a,b],[a+L*.5,b+9*Math.sin(t*3+i)],[a+L,b]]),3.4,'rgba(150,232,226,.38)')}
 COM.forEach((c,i)=>i%2&&comida(c,t));
 // solta: desce com a corrente; depois contrai os músculos, leva um tranco e retoma o lugar
 const hx=300+250*passa(t,14,15.9)-260*passa(t,16.05,17.2)+190*passa(t,17.25,17.65)-250*passa(t,17.75,19)+14*Math.sin(t*1.3),A=mix(52,118,ap)*(1-.3*passa(t,18.7,19.5)),sp=[];
 for(let i=0;i<=140;i++){const u=i/140;sp.push([hx+u*1180,560+30*Math.sin(t*.9)+A*(.45+.55*Math.min(1,u*4))*Math.sin(u*9.2-fase(t))])}
 verme(sp,86,{t,forca:ap,sombra:[16,26]});
 COM.forEach((c,i)=>i%2||comida(c,t));
 for(const s of[-1,1]){const o=[];for(let a=-120;a<=2040;a+=40)o.push([a,par(a,s,0)]);for(let i=-1;i<31;i++)vilo(i*70,s,0,92+30*hash(i+40),25,'#dd8272');forma([...o,[2040,s<0?-120:1200],[-120,s<0?-120:1200]],'#c4604f',{s:null});tinta(o.map(p=>[p[0],p[1]+s*34]),4,'rgba(80,20,20,.35)')}
 // folhinha: 24 meses passando
 const q=pula(t,18.95,.55);if(q>0){const m=Math.min(23,Math.max(0,Math.floor((t-19.3)/.082))),vi=((t-19.3)/.082)%1,nomes=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
  em(1500,mix(-330,392,q),1.12,.03*Math.sin(t*3),()=>{for(const s of[-90,90])tinta(reta([[s,-150],[s*.7,-700]],0,30),4);const f=caixa(-165,-160,330,330,12);chao(f,[14,18],.3);forma(f,PAPEL);escrita(nomes[m%12],0,70,104);if(t>19.3&&m<23){x.save();x.translate(0,-76);x.scale(1,1-2*vi);forma(caixa(-160,0,320,236,6),vi<.5?PAPEL:'#dfd2b4',{s:null});if(vi<.5)escrita(nomes[(m+11)%12],0,146,104);x.restore()}
   forma(caixa(-165,-160,330,84,12),'#c95f4a',{s:null});for(const s of[-90,90])forma(oval(s,-150,13),PAPEL,{s:null});escrita(m<12?'1º ano':'2º ano',0,-100,44,PAPEL)});
  const r=pula(t,20.25);if(r>0)em(1500,668,r,-.03,()=>{const f=caixa(-205,-52,410,100,14);chao(f,[7,9]);forma(f,OURO,{s:null});escrita('1 a 2 anos',0,22,60)})}})}

// ---------- 6. alguém engole o ovo (22 a 26,2)
function pao(b,t,mord){em(b[0],b[1],1,-.14,()=>{const L=mord?[[[-4,-42],[11,-30],[-3,-17]],[[-3,-17],[10,-4],[-8,8]],[[-8,8],[4,21],[-18,34]]].flatMap(arco):reta([[-46,-42],[-52,-28],[-44,-12],[-42,10],[-42,34]],0,4),f=[...L,...curva([[mord?-18:-42,34],[0,38],[42,34],[42,10],[44,-12],[52,-28],[40,-46],[16,-46],[mord?6:0,-44],...(mord?[[-4,-42]]:[[-20,-47],[-46,-42]])],0,4)];
  const q=forma(f,'#c98540',{s:null,tr:.3});x.save();caminho(q,1);x.clip();x.lineWidth=mord?0:15;x.translate(mord?-5:0,0);forma(curva(mord?[[-22,-46],[38,-38],[43,-27],[35,-12],[34,26],[0,30],[-34,26]]:[[-37,-36],[0,-38],[37,-36],[43,-27],[35,-12],[34,26],[0,30],[-34,26],[-35,-12],[-43,-27]],1),'#f3d9a2',{w:0,s:null,tr:.3});for(let i=0;i<9;i++){x.fillStyle='rgba(190,130,70,.4)';x.beginPath();x.ellipse(-24+54*hash(i+2),-26+46*hash(i+12),2.4,1.6,hash(i)*3,0,7);x.fill()}x.restore();tinta(q,4,TINTA,1)});punho(b[0]+6,b[1]+36,1.35,.38,'#e2ab80')}
function engole(t){const sobe=passa(t,22.35,23.75),m=t>24.2,desce=passa(t,24.45,24.95),h=[mix(mix(150,62,sobe),122,desce),mix(mix(-196,-343,sobe),-262,desce)],ab=passa(t,23.35,23.8)*(1-passa(t,24.05,24.22)),mas=t>24.22&&t<25.1;
 const X=640,Y=1560,e=2.75;cam(mix(960,930,sobe)+4*ruido(t),540+4*ruido(t+4),1.02+.05*passa(t,22.4,24.2),()=>{sala(t);
  forma(reta([[-100,985],[2100,985],[2100,1300],[-100,1300]],1),'#8a5138');
  pessoa({X,Y,e,t,pele:'#e2ab80',camisa:'#e3a934',cab:'#7a4a2c',tipo:'curto',hc:1.12,abre:ab,boca:mas?'mastiga':t>24.35?'':'sorri',inc:.05*ab,olhar:.6*(1-sobe),maoF:[h[0]+6,h[1]+42],item:()=>{pao(h,t,m);if(t<24.15)ovinho(h[0]-20,h[1]-16,5.5,t)}});
  // o ovo desce pela garganta
  const d=passa(t,24.5,25.9),g=curva([[X+104,Y-351*e],[X+52,Y-341*e],[X+14,Y-312*e],[X+7,Y-272*e],[X+12,Y-228*e]]),rx=passa(t,24.35,24.6);
  if(rx>0){x.save();x.globalAlpha=rx;cano(g,27,'#14505a',{l:6,luz:0,t:TURQ});forma(curva([[X-20,Y-250*e],[X+40,Y-246*e],[X+66,Y-214*e],[X+30,Y-186*e],[X-52,Y-190*e],[X-78,Y-206*e],[X-34,Y-218*e]],1),'#14505a',{t:TURQ,w:6,s:null});cano(g.slice(-9),24,'#14505a',{l:0,luz:0});x.restore();const p=ponto(g,d);ovinho(p[0],p[1]+(d>.99?6*Math.sin(t*4):0),15,t)}
  // lupa: o ovo aumentado
  const l=pula(t,22.75,.55);if(l>0){const p=t<24.3?[X+(h[0]-20)*e,Y+(h[1]-16)*e]:ponto(g,d),cx=1450,cy=400,R=262*l;
   tinta(curva([[p[0]+16,p[1]],[mix(p[0],cx,.5),mix(p[1],cy,.5)+26],[cx-R*.93,cy+R*.36]]),6,PETRO);chao(oval(cx,cy,R+10),[14,18]);x.save();caminho(oval(cx,cy,R),1);x.fillStyle='#14505a';x.fill();x.clip();for(let i=0;i<26;i++){x.fillStyle='rgba(140,226,220,.2)';x.beginPath();x.arc(cx-260+((hash(i)*520+t*22)%520),cy-260+hash(i+20)*520,3+6*hash(i+5),0,7);x.fill()}ovo(cx+6*Math.sin(t*1.3),cy+6*Math.cos(t*1.1),158*l,t);x.restore();anel(cx,cy,R,24,TINTA);anel(cx,cy,R,14,OURO);brilho(cx,cy,R*.88);
   const r=pula(t,24.95);if(r>0)em(cx,cy+322,r,-.03,()=>{const f=caixa(-250,-52,500,98,14);chao(f,[7,9]);forma(f,PAPEL,{s:null});escrita('ovo, muito aumentado',0,16,40)})}})}

// ---------- 7. os três caminhos (26,2 a 32,7)
function terra(t){x.fillStyle='#bfe0dc';x.fillRect(-1000,-600,2000,1200);for(let i=-3;i<4;i++)nuvem(i*300+((t*14)%300),-400+i%2*40,.9);
 for(let i=-6;i<7;i++)forma(reta([[i*150-50,220],[i*150-50,-190],[i*150,-235],[i*150+50,-190],[i*150+50,220]],1),'#f0e2c4',{w:3.5});for(const b of[-118,70])cano(reta([[-980,b],[980,b]],0,40),15,'#e2d1aa',{l:3.5});
 const pu=t<27.55?.22*Math.abs(Math.sin((t-26.4)*5.2))*passa(t,26.5,26.8):.22+.78*sai(t,27.55,27.95),cy=150-262*pu,sw=(t>27.6?.14*Math.sin((t-27.6)*6)*(.3+.7*Math.exp(-(t-27.6)*.8)):0);
 em(0,cy-190,1,sw,()=>{em(0,190,1,0,()=>{for(const g of[-.95,-.5,-.12,.3,.72])forma(curva([[0,0],[Math.sin(g)*96-20,-92],[Math.sin(g)*215,-210],[Math.sin(g)*96+20,-92]],1),'#4f8a5c');forma(curva([[-44,0],[0,-14],[44,0],[36,80],[14,180],[0,238],[-14,180],[-38,80]],1),'#e07b3c',{s:[-12,-4]});for(const[a,b]of[[-20,50],[10,90],[-12,130]])risco([[a,b],[a+20,b+4]],3);for(let i=0;i<8;i++){const b=14+150*hash(i+4);torrao((-30+60*hash(i))*(1-b/300),b,6+6*hash(i+8),i)}});
  cano(reta([[44,-60],[12,60]]),60,'#c98a5e',{luz:0});cano(reta([[150,-480],[48,-76]]),94,'#4fa6a4');mao(0,96,1.72,1.35,'#c98a5e',.85,1);ovinho(-18,112,11,t);ovinho(24,64,9,t+.4,passa(t,27.3,27.6))});
 const o=[];for(let a=-1000;a<=1000;a+=50)o.push([a,170+16*Math.sin(a*.013)+(Math.abs(a)<110?-26*Math.cos(a/70)*(1-pu*.5):0)]);forma([...o,[1000,640],[-1000,640]],'#7a4c31',{s:[0,-26]});
 for(let i=0;i<16;i++){x.fillStyle=i%2?'rgba(60,32,18,.16)':'rgba(190,130,84,.16)';caminho(mancha(-960+128*i,290+220*hash(i+50),60+50*hash(i+9),i),1);x.fill()}for(let i=0;i<20;i++)torrao(-950+98*i+40*hash(i),235+300*hash(i+50),9+13*hash(i+9),i+20);for(let i=0;i<70;i++){x.fillStyle='rgba(50,26,14,.5)';x.beginPath();x.arc(-960+1920*hash(i+200),215+360*hash(i+300),2+2.5*hash(i+9),0,7);x.fill()}
 for(const a of[-760,-480,-250,250,480,760])for(const g of[-.5,0,.5])forma(curva([[a,176],[a+g*50-12,110],[a+g*130+8*Math.sin(t*2+a),44],[a+g*50+12,110]],1),'#5f9a62',{w:3.4});
 for(let i=0;i<22;i++){const t0=27.55+.9*hash(i),k=t-t0;if(k>0&&k<1.1)torrao(-60+120*hash(i+5)+k*(hash(i+7)-.5)*260,cy+60-90*k+620*k*k,5+8*hash(i+2),i)}}
function copo(t){x.fillStyle='#e3b06f';x.fillRect(-400,-500,800,1100);for(let i=-3;i<4;i++)for(let j=-4;j<2;j++)forma(caixa(i*118-54,j*118-20,110,110,5),(i+j)%2?'#9ccac4':'#f4ead4',{w:2,s:null});forma(reta([[-400,215],[400,215],[400,620],[-400,620]],1),'#a8623f',{s:[0,-22]});
 const n=passa(t,28.75,30.3),topo=mix(196,-70,n),on=5*Math.sin(t*7)*(1-n*.5),in_=passa(t,28.55,28.85)*(1-passa(t,30.2,30.6));
 em(45,0,1,0,()=>{x.save();caminho(reta([[-104,-118],[116,-118],[92,206],[-80,206]],1),1);x.clip();forma(curva([[-130,topo+on],[-50,topo-on],[40,topo+on],[140,topo-on],[140,240],[-130,240]],1),'#5fb3bd',{s:null,w:3});for(let i=0;i<10;i++){const a=6+hash(i)*-8+78*Math.sin(t*1.5+i*2.1),b=topo+30+(200-topo)*((hash(i+4)+.1*Math.sin(t*2+i))%.9);if(b<196)i<4?ovinho(a,b,8.5,t+i*.3,n>.2?1:0):(x.strokeStyle='rgba(255,255,255,.7)',x.lineWidth=2.4,x.beginPath(),x.arc(a,b,5,0,7),x.stroke())}x.restore();
 if(in_>.05)cano(curva([[-27,-280],[1,-226],[8,-60],[8,topo]]),20*in_,'#8fd0d4',{t:'#2f7b86',l:3.5});
 tinta(reta([[-78,-84],[-64,120]]),15*E**.7,'rgba(255,255,255,.34)',0,.5);tinta(reta([[-62,146],[-60,172]]),12*E**.7,'rgba(255,255,255,.34)',0,.5);tinta(reta([[-104,-118],[-80,206],[92,206],[116,-118]]),8);tinta(oval(6,-118,110,15),5,TINTA,1)});
 em(-135,-290+40*(1-in_),1,.95*in_-.1,()=>{cano(curva([[-60,-58],[-118,-62],[-140,-4],[-116,52],[-66,58]]),17,'#c96f4d');const f=forma(curva([[-62,-98],[0,-92],[62,-98],[112,-112],[82,-58],[78,-16],[92,40],[78,92],[40,114],[-40,114],[-78,92],[-92,40],[-78,-16],[-70,-60]],1),'#c96f4d',{s:[-14,-10]});x.save();caminho(f,1);x.clip();fita(arco([[-110,34],[0,58],[110,34]]),Array(99).fill(13),PAPEL);x.restore();tinta(f,4,TINTA,1)})}
function folha(t){x.fillStyle='#d9e2c0';x.fillRect(-400,-500,800,1100);for(let i=-5;i<6;i++)tinta(reta([[i*80,-480],[i*80,230]],0,40),3,'rgba(90,120,70,.25)');forma(reta([[-400,225],[400,225],[400,620],[-400,620]],1),'#8a5138',{s:[0,-22]});
 const d=passa(t,29.25,29.95),sac=Math.sin(t*16)*.10*passa(t,29.9,30.05)*(1-passa(t,31.5,31.9)),cy=mix(-620,-130,d);
 for(const[a,b,g]of[[-150,110,-.7],[-60,70,-.2],[50,66,.25],[140,108,.75]])em(a,b,1,g+.02*Math.sin(t*2+a),()=>{forma(curva([[0,90],[-66,30],[-50,-50],[0,-84],[54,-46],[64,34]],1),a%4?'#86b25d':'#6f9f52');risco([[0,-66],[3,0],[0,80]],5,'#c9dd9c');for(const k of[-1,1])for(const b of[-30,6])risco([[2,b+20],[k*20,b+6],[k*38,b-12]],3.4,'#c9dd9c')});
 forma(oval(112,96,44),'#d9523c');
 em(0,cy-190,1,sac,()=>{em(0,190,1,0,()=>{const f=[];for(let i=0;i<60;i++){const a=i/60*6.2832,r=1+.09*Math.sin(a*9+1)+.03*Math.sin(t*3+a*4);f.push([142*r*Math.cos(a)*(1-.18*Math.sin(a)),30+176*r*Math.sin(a)])}forma(f,'#93c063',{s:[-20,-16]});risco([[0,-150],[6,-20],[0,180]],9,'#d8e8ac');for(const[b,s]of[[-70,62],[-10,92],[60,88],[120,52]])for(const k of[-1,1])risco([[2,b+30],[k*s*.6,b+4],[k*s,b-18]],5,'#d8e8ac');
   for(let i=0;i<20;i++)torrao(-86+172*hash(i+1),-70+210*hash(i+31),5+9*hash(i+12),i);ovinho(-52,-24,12,t);ovinho(46,34,11,t+.3);ovinho(-24,104,10,t+.6)});
  cano(reta([[-22,-120],[-6,0]]),58,'#8f5b3c',{luz:0});cano(reta([[-86,-480],[-25,-140]]),90,'#c95f4a');mao(0,40,1.55,1.3,'#8f5b3c',.8)});
 forma(curva([[-262,120],[0,160],[262,120],[214,270],[110,330],[-110,330],[-214,270]],1),'#4fa6a4',{s:[-26,-14]});for(let i=-3;i<4;i++)forma(oval(i*62,226-i*i*2.6,13),PAPEL,{w:3,s:null});
 for(let i=0;i<16;i++){const k=t-30-1.3*hash(i);if(k>0&&k<1)torrao(-100+200*hash(i+6),cy+150+560*k*k,4+6*hash(i+3),i)}}
function moldura(f,t,a,b,w,h,cx,cy,z,txt,tt){const o=caixa(a,b,w,h,10);chao(o,[14,18]);x.save();caminho(o,1);x.clip();x.translate(a+w/2-cx*z,b+h/2-cy*z);x.scale(z,z);f(t);x.restore();friso(o,25,TINTA);friso(o,16,'#fff7e6');
 const q=pula(t,tt);if(q>0)em(a+w/2,Math.min(b+h-4,980),q,-.02,()=>{const L=txt.length*13.5+46,f=caixa(-L,-50,2*L,100,14);chao(f,[7,9]);forma(f,OURO,{s:null});escrita(txt,0,18,50)})}
function caminhos(t){x.fillStyle='#e9d6ad';x.fillRect(0,0,W,H);for(let i=0;i<14;i++)tinta(curva([[-40,i*90],[600,i*90+26*Math.sin(i+t*.6)],[1300,i*90-20],[1960,i*90+10]],0,40),3,'rgba(170,120,60,.17)');
 const k=passa(t,28.2,28.7),k2=pula(t,28.6,.55),k3=pula(t,29.2,.55);
 moldura(copo,t,682,mix(1150,95,k2),556,850,0,-10,1.16,'na água',28.95);moldura(folha,t,1290,mix(-960,95,k3),556,850,0,0,1.16,'na verdura',29.5);
 moldura(terra,t,mix(-30,74,k),mix(-30,95,k),mix(1980,556,k),mix(1140,850,k),0,0,mix(1.3,1.16,k),'na mão',27.35)}

// ---------- montagem: cortes e passagens em círculo
const SECO=[[0,regua],[4.45,dentro],[7.05,rua],[10.35,corpo],[14.12,lumen],[22.05,engole],[26.15,caminhos]];
const IRIS={10.35:[.5,[1150,654]],14.12:[.28,[960,540]],22.05:[.5,[960,540]],7.05:[.3,[760,620]]};
const grao=(()=>{const k=document.createElement('canvas');k.width=W;k.height=H;const g=k.getContext('2d'),d=g.createImageData(W,H);let s=9;for(let i=0;i<d.data.length;i+=4){s=(s*16807)%2147483647;const v=226+(s%30);d.data[i]=v;d.data[i+1]=v-2;d.data[i+2]=v-6;d.data[i+3]=255}g.putImageData(d,0,0);const q=g.createRadialGradient(960,520,620,960,540,1180);q.addColorStop(0,'rgba(60,30,10,0)');q.addColorStop(1,'rgba(60,30,10,.20)');g.fillStyle=q;g.fillRect(0,0,W,H);return k})();
const papel=()=>{x.save();x.globalCompositeOperation='multiply';x.drawImage(grao,0,0);x.restore()};
window.quadro_=t=>{ferv=Math.floor(t*8);sem=0;E=1;if(t<OP){x.setTransform(1,0,0,1,0,0);x.save();abertura(t);x.restore();papel();return}t-=OP;let i=SECO.length-1;while(SECO[i][0]>t)i--;const[a,f]=SECO[i],ir=IRIS[a],p=ir?lim((t-a)/ir[0]):1;
 x.setTransform(1,0,0,1,0,0);if(p<1){x.save();SECO[i-1][1](t);x.restore();const r=1250*p*p+10,o=oval(...ir[1],r);x.save();caminho(o,1);x.clip();f(t);x.restore();anel(...ir[1],r,16,OURO)}else{x.save();f(t);x.restore()}
 papel();const fim=passa(t,32.25,32.7);if(fim>0){x.fillStyle=`rgba(244,234,212,${fim})`;x.fillRect(0,0,W,H)}};
window.quadro=t=>{quadro_(t);return document.getElementById('c').toDataURL('image/jpeg',.93).split(',')[1]};
