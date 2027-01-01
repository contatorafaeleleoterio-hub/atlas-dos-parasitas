// ---------- 0. apresentação da lombriga (0 a 11,25 s). As falas estão em voz/marcas-abertura.json, começando em 0,15 s
const OP=11.25;
const fundoMar=t=>{const g=x.createRadialGradient(960,540,80,960,540,1150);g.addColorStop(0,'#1a616b');g.addColorStop(.6,'#0f4650');g.addColorStop(1,'#08272e');x.fillStyle=g;x.fillRect(0,0,W,H);for(let i=0;i<70;i++){x.fillStyle='rgba(140,226,220,.16)';x.beginPath();x.arc((hash(i)*2100+t*18*(1+hash(i+4)))%2000-40,(hash(i+300)*1200+t*9)%1160-40,2+4*hash(i+7),0,7);x.fill()}};
// caminho do ovo: boca > estômago > começo do intestino; intestino > pulmão; pulmão > garganta > intestino
const DESCE=curva([[0,-112],[0,60],[6,300],[36,410],[88,478],[60,560],[14,640]]),SOBE=curva([[14,640],[-96,600],[-190,470],[-168,350],[-122,290]]),VOLTA=curva([[-122,290],[-84,170],[-34,92],[6,140],[8,300],[40,410],[96,478],[70,570],[8,650]]);
function trilho(o,k){if(k>0)tinta(o.slice(0,Math.max(2,o.length*k|0)),7,'rgba(240,190,80,.75)',0,.6)}
function dentroDoCorpo(t){const a=passa(t,.55,1.55),b=passa(t,2.05,2.95),c=passa(t,3.3,4.15),m=passa(t,4.8,5.4),z0=mix(mix(mix(6.4,2.25,a),1.24,b),1.36,c),z=z0*Math.pow(8,m*m);
 const v=passa(t,.75,1.66),ox=mix(182,0,v),oy=mix(-240,-112,v)-70*Math.sin(v*3.1416)+5*Math.sin(t*5)*(1-v),cx=mix(mix(mix(150,0,a),0,b),mix(130,8,m),c),cy=mix(mix(mix(-232,-120,a),300,b),mix(600,720,m),c);
 const ab=passa(t,.95,1.45)*(1-passa(t,1.72,1.95)),r1=passa(t,1.72,2.3),r2=passa(t,2.3,2.9),r3=passa(t,3.35,4.1),pu=pula(t,2.86,.5),it=passa(t,3.95,4.35);
 x.fillStyle=PETRO;x.fillRect(0,0,W,H);cam(cx,cy,z,()=>{for(let i=0;i<170;i++){x.fillStyle='rgba(120,220,214,.14)';x.beginPath();x.arc(hash(i)*2000-1000,hash(i+300)*2000-760-t*14*hash(i+5),2+3*hash(i+7),0,7);x.fill()}
  // corpo com cabeça
  const mas=t>1.9&&t<2.2?5*Math.sin(t*26):0;
  forma(curva([[-54,30],[-50,-18],[-88,-50-mas],[-128,-110-mas*.5],[-138,-200],[-120,-290],[-70,-345],[0,-362],[70,-345],[120,-290],[138,-200],[128,-110-mas*.5],[88,-50-mas],[50,-18],[54,30],[62,62],[96,104],[250,140],[330,214],[352,420],[378,700],[366,930],[300,1200],[-300,1200],[-366,930],[-378,700],[-352,420],[-330,214],[-250,140],[-96,104],[-62,62]],1,10),'#17535c',{t:PAPEL,w:5,s:[-22,-12],sc:'rgba(2,20,26,.35)'});
  for(const s of[-1,1]){tinta(curva([[s*236,330],[s*262,520],[s*250,700],[s*276,930],[s*300,1120]]),4,'rgba(244,234,212,.7)');tinta(curva([[s*137,-218],[s*160,-226],[s*161,-178],[s*136,-156]]),4.5,PAPEL);
   // olhos seguem o ovo
   const g=Math.atan2(oy+212,ox-s*46),pis=t>1.78&&t<2.1;if(pis)risco([[s*46-17,-212],[s*46,-204],[s*46+17,-212]],5,PAPEL);else{forma(oval(s*46,-212,17,21),PAPEL,{w:3,s:null});x.fillStyle=TINTA;x.beginPath();x.arc(s*46+8*Math.cos(g),-212+10*Math.sin(g),8.5,0,7);x.fill()}
   risco([[s*46-20,-250-10*ab],[s*46,-260-12*ab],[s*46+20,-250-10*ab]],5.5,PAPEL)}
  uniao([[-132,-262,34],[-118,-318,40],[-72,-362,46],[-10,-380,50],[54,-370,46],[106,-328,42],[132,-270,34],[-70,-318,36],[-14,-326,38],[44,-320,36],[92,-296,28],[-108,-282,28]].map(([a,b,r],i)=>({o:oval(a+2*Math.sin(t*2+i),b,r)})),'#0f3c46',{t:PAPEL,l:5,s:null});
  for(const[a,b]of[[-96,-330],[-36,-356],[28,-346],[84,-322],[-4,-392]])risco([[a-13,b+8],[a,b-5],[a+13,b+8]],4,'rgba(244,234,212,.45)');
  risco([[-4,-190],[10,-162],[-6,-156]],4.5,PAPEL);
  if(ab>.05)forma(oval(0,-110,16+10*ab,3+25*ab),'#3a1a20',{t:PAPEL,w:4.5,s:null});else risco([[-24,-112],[0,-104+mas*.5],[24,-112]],5,PAPEL);
  // órgãos
  const o={t:'#0a2a31',w:3.6},res=1+.03*Math.sin(t*2.6);for(const s of[-1,1])em(s*122,290,res*(s<0?1+.1*pu*Math.exp(-(t-2.86)*3):1),0,()=>forma(PULMAO(s),s<0&&pu>0?mescla('#2f6a73','#e08a76',lim(pu)*(1-.35*it)):'#2f6a73',o));
  cano(ESOFAGO,24,'#4d8188',{t:'#0a2a31',sc:'rgba(2,20,26,.22)'});em(-90,468,1,0,()=>forma(FIGADO,'#3b7078',o));em(86,478,1,0,()=>forma(ESTOMAGO,'#6b969a',o));
  cano(GROSSO,56,'#4d8188',{t:'#0a2a31',gomo:58,sc:'rgba(2,20,26,.22)'});const sp=serp(8,720,150,122);
  if(it>0){x.save();x.globalAlpha=.4*it*(1+.25*Math.sin(t*6));const g=x.createRadialGradient(8,720,20,8,720,330);g.addColorStop(0,'#ffb35c');g.addColorStop(1,'rgba(255,179,92,0)');x.fillStyle=g;x.fillRect(-330,390,680,680);x.restore()}
  cano(sp,40,mescla('#4d8188','#dd8a70',it),{l:4,t:'#0a2a31',sc:'rgba(60,20,20,.25)'});if(t>4.1)vermeNoCano(sp,.12+.1*passa(t,4.1,5.3),.5*sai(t,4.1,4.75)+.02,8+11*sai(t,4.1,4.75),t);
  // o ovo e o rastro
  trilho(DESCE,r1);trilho(SOBE,r2);trilho(VOLTA,r3);
  if(t<1.72)ovo(ox,oy,mix(33,17,v),t);else if(t<4.2){const p=r3>0?ponto(VOLTA,r3):r2>0?ponto(SOBE,r2):ponto(DESCE,r1);ovinho(p[0],p[1],13,t,1-passa(t,4.08,4.2))}
  for(const[s,a,b,t0,t1]of[['boca',268,-92,1.62,2.5],['pulmão',-545,310,2.86,3.75],['intestino',596,745,4.06,9]])escrita(s,a,b,s=='boca'?66:88,s=='intestino'?OURO:PAPEL,{a:pula(t,t0,.4)*(1-passa(t,t1-.2,t1))})})}

// o nome: a lombriga chega, atravessa o O e sublinha a palavra
const NOME='LOMBRIGA',LETRA=268,BASE=560;let LX=null;
function letras(){x.save();x.font=`700 ${LETRA}px "Segoe Print"`;const w=[...NOME].map(c=>x.measureText(c).width+6),T=w.reduce((a,b)=>a+b);let a=960-T/2;LX=w.map(v=>{a+=v;return a-v/2});x.restore()}
const ROTA=()=>curva([[LX[1]-330,-1900],[LX[1]-250,-900],[LX[1]-150,-120],[LX[1]-60,230],[LX[1]-4,440],[LX[1]+30,600],[LX[1]+160,716],[LX[1]+400,690],[LX[1]+640,740],[LX[1]+900,690],[LX[1]+1120,730],[LX[1]+1270,700]],0,6);
function titulo(t){if(!LX)letras();fundoMar(t);for(const s of[-1,1])for(let i=-1;i<22;i++){const a=i*92+30*hash(i+9),b=s<0?-20:1100,h=105+95*hash(i+40+s),v=24*Math.sin(t*2.1-i*.5);cano(curva([[a,b],[a+v*.3,b-s*h*.5],[a+v,b-s*h]],0,14),50,i%2?'#0c3a44':'#0f434e',{l:0,sc:null})}
 for(let i=0;i<16;i++){const v=150+hash(i)*190,a=((hash(i+60)*2400+v*t)%2500)-280,b=210+hash(i+80)*700,l=70+hash(i)*130;tinta(curva([[a,b],[a+l*.5,b+9*Math.sin(t*3+i)],[a+l,b]]),3.4,'rgba(150,232,226,.22)')}const R=ROTA(),f=passa(t,8.55,9.3)*(1-passa(t,9.75,10.35)),k=passa(t,9.3,10.25),N=130,L=1900;
 const hi=R.length-1-(R.length*.5)*(1-sai(t,5.3,7.0))-8*Math.sin(t*1.6),sp=[];
 for(let i=0;i<=N;i++){const p=ponto(R,(hi-i*L/6/N)/(R.length-1)),q=ponto(R,(hi-i*L/6/N+2)/(R.length-1)),d=Math.hypot(q[0]-p[0],q[1]-p[1])||1,no=lim(Math.abs(p[1]-470)/190),b=(7+9*(1-passa(t,6.6,7.3)))*no*Math.sin(i*.17-t*6);
  const X=p[0]-(q[1]-p[1])/d*b,Y=p[1]+(q[0]-p[0])/d*b;sp.push([mix(X,1690-i*1460/N,k),mix(Y,590+46*Math.sin(i*.085-t*4.2)*(.5+.5*Math.min(1,i/20)),k)])}
 const hx=sp[0][0],hy=sp[0][1];cam(mix(960,hx-150,f),mix(540,hy,f),1+2.7*f+.03*passa(t,6.4,8.4)*(1-f),()=>{
  const sol=i=>{const q=pula(t,6.42+i*.075,.4),s=lim((t-8.1-i*.035)/.55);return[q,s]},bicho=()=>{const g=sem;sem=900;verme(sp,50,{t,forca:.55,sombra:[9,13]});sem=g};
  if(k<1)[...NOME].forEach((c,i)=>{if(i!=1)letra(c,i,...sol(i),t)});if(t<8.9)letra('O',1,...sol(1),t);bicho();
  // o O passa por cima na metade de baixo: a lombriga atravessa a letra
  if(t>6.4&&t<8.75){x.save();const m=x.getTransform();x.setTransform(1,0,0,1,0,0);x.beginPath();x.rect(0,Math.round(m.f+m.d*(BASE-92)),W,H);x.clip();x.setTransform(m);letra('O',1,...sol(1),t);x.restore()}
  escrita('Ascaris lumbricoides',960,905,74,OURO,{a:pula(t,7.2)*(1-passa(t,8.1,8.4))});
  // de ponta a ponta
  const A=230,B=1690,y=430,c=passa(t,10.36,10.74),risca=X=>tinta(reta([[X,y-44],[X,y+44]]),8,OURO,0,.7);
  const e1=pula(t,10.27,.3),e2=pula(t,10.7,.3);if(e1>0){x.save();x.translate(0,y);x.scale(1,e1);x.translate(0,-y);risca(A);x.restore()}if(c>0)tinta(reta([[A,y],[mix(A,B,c),y]]),7,OURO,0,.8);if(e2>0){x.save();x.translate(0,y);x.scale(1,e2);x.translate(0,-y);risca(B);x.restore()}})}
function letra(c,i,q,s,t){if(q<=0||s>=1)return;em(LX[i],BASE-90+6*Math.sin(t*2.4+i*.8)-60*Math.sin(s*3.14)+1100*s*s,q,.03*Math.sin(i*2.3)+.02*Math.sin(t*2+i)+s*(hash(i)-.5)*2,()=>{x.font=`700 ${LETRA}px "Segoe Print"`;x.textAlign='center';x.lineJoin='round';x.strokeStyle=x.fillStyle=TINTA;x.lineWidth=20;x.strokeText(c,9,101);x.strokeText(c,0,90);x.fillStyle='#d9694f';x.fillText(c,7,98);x.fillStyle=PAPEL;x.fillText(c,0,90)})}
function abertura(t){const p=lim((t-5.28)/.5);if(p<=0)return dentroDoCorpo(t);if(p>=1)return titulo(t);
 x.save();dentroDoCorpo(t);x.restore();const r=1250*p*p+10,o=oval(960,540,r);x.save();caminho(o,1);x.clip();titulo(t);x.restore();anel(960,540,r,16,OURO)}
