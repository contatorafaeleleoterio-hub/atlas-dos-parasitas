// A coleção: 848 vidros numa parede de 16 prateleiras x 53 colunas. Cada parasita tem sempre o mesmo lugar, em todos os vídeos.
const CEL=100,ALT=186,NC=53,NL=16,PW=NC*CEL,PH=NL*ALT,GIRO=6.2832;
const LUGAR={lombriga:[10,7],oxiuro:[24,3],piolho:[41,13],giardia:[40,4]}; // coluna e prateleira sorteadas uma vez só
const noLugar=([c,l])=>[c*CEL+50,(l+1)*ALT-24]; // onde o vidro encosta na tábua
const lin=(k=1)=>k*mix(1.9,4.2,lim((E-.45)/3.6)); // traço fino de longe, grosso de perto
const LIQ=['#a5ddd5','#b9e0c0','#e6dcae'];
const membro=(p,w,cor,w2=w*.55)=>cano(curva(p),w,cor,{l:lin(.75),w2,sc:null});
const onda=(a,b,f,h=3,n=2.2)=>{const o=[],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,X=-(b[1]-a[1])/d,Y=(b[0]-a[0])/d;for(let i=0;i<=14;i++){const u=i/14,k=h*Math.sin(u*n*3.1416-GIRO*f)*Math.min(1,u*2.2);o.push([mix(a[0],b[0],u)+X*k,mix(a[1],b[1],u)+Y*k])}return o};
const cheia=(o,cor)=>{caminho(o,1);x.fillStyle=cor;x.fill()};
const PEQ={s:[-3,-3.6]};
const fuso=(o,h,cor)=>{o=treme(o,.5);const n=o.length-1,L=lin(.9)/E**.7,m=o.map((_,i)=>h(i/n));fita(o,m.map(v=>v+L),TINTA);fita(o,m,cor);x.save();x.translate(-.45,-.55);fita(o,m.map(v=>Math.max(.05,v*.5)),clara(cor,.5));x.restore()}; // corpo afilado: h(u) = meia largura

// Cada bicho cabe em 54 x 88 em volta do zero e se mexe em ciclo: f vai de 0 a 1 e emenda.
const BICHO={
 lombriga(f){const o=[];for(let i=0;i<=150;i++){const u=i/150,g=u*11.4+.12*Math.sin(GIRO*f+u*6);o.push([(25-9.5*u)*Math.cos(g),-2+(35-15*u)*Math.sin(g)+5*u])}verme(o,8.6,{t:0})},
 tenia(f){const o=curva([[3,-42],[10,-35],[-8,-29],[-19,-20],[-2,-15],[18,-11],[19,-1],[0,3],[-19,7],[-18,18],[0,21],[18,26],[14,37],[-10,38]].map(([a,b],i)=>[a+1.5*Math.sin(GIRO*f+i),b]),0,2);
  cano(o,3.4,'#f1e6c9',{l:lin(.8),w2:11.5,gomo:6.4,sc:'rgba(120,80,30,.16)'});forma(oval(3,-42,3.6,4),'#f6edd6',{w:lin(.8),s:null});for(const l of[-1,1])cheia(oval(3+l*1.6,-42.5,.9,1.1),'#a98a62')},
 oxiuro(f){[[-13,-26,.5],[10,-15,-.7],[-10,4,-.25],[13,17,.6],[-7,32,1.2]].forEach(([a,b,g],i)=>{const o=[];for(let k=0;k<=34;k++){const u=k/34;o.push([a+(u-.5)*31*Math.cos(g)-2.6*Math.sin(u*5-GIRO*(f+i*.2))*Math.sin(g),b+(u-.5)*31*Math.sin(g)+2.6*Math.sin(u*5-GIRO*(f+i*.2))*Math.cos(g)])}fuso(o,u=>2.7*Math.min(.45+.55*passa(u,0,.2),1-.93*passa(u,.48,.84)),'#efe6cf')})},
 tricuro(f){const o=[];for(let i=0;i<=80;i++){const u=i/80,g=1.2+u*8.2;o.push([3+(15.5-10*u)*Math.cos(g+.07*Math.sin(GIRO*f)),21+(15.5-10*u)*Math.sin(g+.07*Math.sin(GIRO*f))])}
  const h=curva([[-14,-42],[14,-37],[-15,-28],[16,-20],[-15,-11],[-17,8],[-9,27],o[0]].map(([a,b],i)=>i<7?[a+2*Math.sin(GIRO*f+i*1.3),b]:[a,b]),0,2);
  cano(h,2.1,'#eccdb2',{l:lin(.7),sc:null});cano(o,8.4,'#e8b99b',{l:lin(.9),w2:5,luz:.5})},
 fasciola(f){const k=i=>1.6*Math.sin(GIRO*f+i*1.1),o=curva([[0,-43],[5,-36],[9,-31],[21+k(1),-24],[25+k(2),-6],[19+k(3),16],[8+k(4),34],[0,42],[-8+k(5),34],[-19+k(6),16],[-25+k(7),-6],[-21+k(8),-24],[-9,-31],[-5,-36]],1);
  forma(o,'#cf9067',{w:lin(),...PEQ});for(const l of[-1,1]){risco([[l*3,-22],[l*13,-2],[l*4,32]],lin(.6),'rgba(104,52,34,.6)');for(let i=0;i<5;i++)risco([[l*(11.5-Math.abs(i-1.6)*1.6),-15+i*8.5],[l*16,-14+i*8.5],[l*(20-Math.max(0,i-1)*2.6),-11+i*8.5]],lin(.5),'rgba(104,52,34,.5)')}
  anel(0,-38,2.6,lin(.6),'#7c4430');forma(oval(0,-25,4.4),'#e0ab86',{w:lin(.6),s:null});cheia(oval(0,-25,1.7),'#7c4430')},
 esquisto(f){const P=curva([[14,-38],[-9,-34],[-18,-16],[-4,-2],[13,10],[11,29],[-10,36]].map(([a,b],i)=>[a+1.6*Math.sin(GIRO*f+i*.9),b]),0,2),n=P.length;
  cano(P,13,'#dcc19c',{l:lin(),w2:8.5,sc:'rgba(110,60,30,.2)'});const F=P.map(([a,b],i)=>{const u=i/(n-1),[c,d]=P[Math.max(0,i-1)],[e,g]=P[Math.min(n-1,i+1)],r=Math.hypot(e-c,g-d)||1,k=10*(1-passa(u,.05,.25))-10*passa(u,.76,.96)+.9*Math.sin(u*16-GIRO*f);return[a-(g-d)/r*k,b+(e-c)/r*k]}).slice(Math.round(n*.07),Math.round(n*.97));cano(F,3.6,'#8d4a44',{l:lin(.7),sc:null});
  anel(P[0][0]-1,P[0][1],2.6,lin(.6),'#7d5a3b');for(let i=4;i<n-4;i+=7)for(const l of[-1,1])cheia(oval(P[i][0]+l*4.3,P[i][1]-l*1.5,.6),'rgba(120,84,54,.6)')},
 piolho(f){const M='#d2b994',d=(i,l)=>1.7*Math.sin(GIRO*f+i*2.1+(l>0?3.14:0));
  for(const l of[-1,1])[[-25,-34,19,26],[-19,-17,25,27],[-13,2,23,24]].forEach(([y,py,mx,px],i)=>{const k=d(i,l),A=[l*px,py+k];membro([[l*5,y],[l*(mx-6),(y+py)/2-4+k*.5],[l*mx,py-3+k],A],5.4,M,3.4);risco([A,[l*(px-2.5),py+4.4+k],[l*(px-6.4),py+2.6+k]],lin(.9),'#4d3323')});
  for(const l of[-1,1])membro([[l*4,-37],[l*9,-41+d(0,l)*.5],[l*12.5,-43.5+d(1,l)*.6]],2.4,M,1.7);
  const ab=oval(0,15,16.5,27.5);forma(ab,M,{w:lin(),...PEQ});x.save();caminho(ab,1);x.clip();cheia(oval(.5,12,7+.6*Math.sin(GIRO*f),17),'rgba(140,52,42,.62)');
  for(let i=0;i<7;i++){const y=-6+i*6.9;risco([[-17,y],[0,y+1.7],[17,y]],lin(.5),'rgba(84,52,32,.55)');for(const l of[-1,1]){const e=16.5*Math.sqrt(Math.max(0,1-((y+3-15)/27.5)**2));cheia(oval(l*(e-1.8),y+3.4,2.1,2.3),'#73492f')}}x.restore();
  uniao([{o:oval(0,-19,10.5,10)},{o:oval(0,-34.5,6.3,7.4)}],M,{l:lin(),s:[-2.4,-2.8]});for(const l of[-1,1])cheia(oval(l*5,-35,1.15),'#40291d')},
 carrapato(f){const M='#a9684b';for(const l of[-1,1])[[-17,-33,24],[-11,-17,27],[-4,2,27],[3,20,24]].forEach(([y,py,px],i)=>{const k=1.8*Math.sin(GIRO*f+i*1.7+(l>0?2.6:0));membro([[l*9,y],[l*(px-7),(y+py)/2-4+k*.5],[l*(px-1),py-2+k],[l*px,py+6+k]],4.6,'#7b4430',2)});
  cano([[0,-26],[0,-39]],7,'#7b4430',{l:lin(.8),w2:4,sc:null});for(const l of[-1,1])membro([[l*3.5,-29],[l*5.4,-34],[l*4,-39]],3,'#8f5238',2.2);
  forma(curva([[0,-27],[13,-20],[20,0],[18,22],[0,34],[-18,22],[-20,0],[-13,-20]],1),M,{w:lin(),...PEQ});forma(curva([[0,-27],[12,-20],[11,-6],[0,2],[-11,-6],[-12,-20]],1),'#5f3324',{w:lin(.7),s:null});
  for(let i=-3;i<=3;i++)risco([[i*5,26-Math.abs(i)*1.9],[i*5.2,29-Math.abs(i)*2.1],[i*5.4,32-Math.abs(i)*2.6]],lin(.5),'rgba(70,30,18,.55)')},
 pulga(f){const k=Math.max(0,Math.sin(GIRO*f)),M='#a35a35';x.save();x.translate(0,15-20*k);x.rotate(-.13);
  membro([[4,4],[18,-9-4*k],[9,10+5*k],[22,19+7*k],[26,20+7*k]],6.6,'#87452a',1.8);membro([[-5,8],[3,15],[-4,22+3*k],[4,26+3*k]],4.2,'#87452a',1.5);membro([[-12,6],[-9,15],[-16,20+2*k],[-11,25+2*k]],3.8,'#87452a',1.5);
  forma(curva([[-22,-3],[-15,-13],[0,-20],[15,-18],[23,-5],[19,8],[4,12],[-11,10],[-21,5]],1),M,{w:lin(),...PEQ});for(let i=0;i<6;i++)risco([[-9+i*5.2,-16-(i==2||i==3?2:0)+Math.max(0,i-4)*2],[-6+i*5.2,-3],[-9+i*5.2,9]],lin(.55),'rgba(72,26,12,.55)');
  cheia(oval(-17,-4,1.3),'#33170c');membro([[-20,4],[-23,10],[-22,15]],2.2,'#87452a',1);x.restore()},
 berne(f){const k=1.5*Math.sin(GIRO*f),o=curva([[0,-41-k],[4.5,-34],[6,-22],[11,-9],[19+k,6],[20+k,22],[11,36],[0,39+k],[-11,36],[-20-k,22],[-19-k,6],[-11,-9],[-6,-22],[-4.5,-34]],1);forma(o,'#efdcb4',{w:lin(),...PEQ});
  x.save();caminho(o,1);x.clip();for(let i=0;i<6;i++){const y=-10+i*8.6;risco([[-21,y-2],[0,y+1.6],[21,y-2]],lin(.5),'rgba(120,84,44,.5)');if(i<5)for(let a=-19+i%2*1.3;a<=19;a+=2.6){x.fillStyle='#5a3a22';x.beginPath();x.moveTo(a-.7,y+2);x.lineTo(a+.7,y+2);x.lineTo(a,y+4.4);x.fill()}}x.restore();for(const l of[-1,1])risco([[l*1.2,-37-k],[l*2,-39-k],[l*1.4,-41-k]],lin(.7),'#4a2c18')},
 // os que só aparecem no microscópio ficam na lupa: cabem num círculo de raio 33
 sarna(f){x.save();x.scale(.9,.9);for(const l of[-1,1]){[[-14,-29,16],[-6,-20,27]].forEach(([y,py,px],i)=>{const k=1.5*Math.sin(GIRO*f+i*2+(l>0?3:0));membro([[l*12,y],[l*(px-2),(y+py)/2+k],[l*px,py+k]],6,'#d6b585',3.2);cheia(oval(l*px,py-1+k,1.7),'#8b6238')});[[10,24,20],[16,30,10]].forEach(([y,py,px],i)=>{const k=1.2*Math.sin(GIRO*f+i*2.4+(l>0?3:0));membro([[l*(12-i*5),y],[l*px,(y+py)/2],[l*(px+1),py-5+k]],5,'#d6b585',2.4);risco([[l*(px+1),py-5+k],[l*(px+3),py+k],[l*(px+2+3*Math.sin(GIRO*f)),py+5+k]],lin(.5),'#8b6238')})}
  forma(oval(0,0,21,19.5),'#ecd5a8',{w:lin(),...PEQ});membro([[0,-17],[0,-23]],8,'#d6b585',5.5);for(let i=0;i<5;i++)risco([[-14+Math.abs(i-2)*2.2,-9+i*5.4],[0,-6.4+i*5.4],[14-Math.abs(i-2)*2.2,-9+i*5.4]],lin(.5),'rgba(130,88,42,.5)');x.restore()},
 giardia(f){x.save();x.rotate(.2*Math.sin(GIRO*f));x.scale(.95,.95);for(const l of[-1,1])[[[13,-20],[31,-25]],[[17,-2],[33,11]],[[7,15],[20,30]],[[1.4,26],[6,40]]].forEach(([a,b],i)=>tinta(onda([l*a[0],a[1]],[l*b[0],b[1]],f+i*.21+(l>0?.5:0),2.4),lin(.9),'#5b7a35',0,.35));
  forma(curva([[0,-28],[13,-25],[20,-11],[15,7],[6,21],[0,30],[-6,21],[-15,7],[-20,-11],[-13,-25]],1),'#b2cd82',{w:lin(),...PEQ});forma(oval(0,-11,14.5,12.5),'#cfe2a6',{w:lin(.5),s:null,t:'#6f8f45'});
  for(const l of[-1,1]){forma(oval(l*6.3,-11,4,6),'#84a84f',{w:lin(.5),s:null,t:'#4f6e2b'});cheia(oval(l*6.3,-10.4,1.5,2.2),'#36501c');risco([[l*1.4,-3],[l*1.8,12],[l*.7,27]],lin(.5),'#5b7a35')}x.restore()},
 tripa(f){const g=i=>-2.25+i*.0515,C=[],M=[];for(let i=0;i<=80;i++){const a=g(i),u=i/80;C.push([19*Math.cos(a)*.95+3,19*Math.sin(a)]);M.push([(19+5.4*Math.min(1,u*4,(1-u)*6+.3)*(1+.42*Math.sin(u*24-GIRO*f)))*Math.cos(a)*.95+3,(19+5.4*Math.min(1,u*4,(1-u)*6+.3)*(1+.42*Math.sin(u*24-GIRO*f)))*Math.sin(a)])}
  cheia(M.concat([...C].reverse()),'#d3bce4');const u=M[80],v=C[80];tinta(M.concat(onda(u,[u[0]-17,u[1]+4],f,3.4,2.4).slice(1)),lin(.9),'#5c3a78',0,.4);fuso(C,u=>mix(1.5,5,passa(u,0,.42))*(1-.8*passa(u,.5,1)),'#a884c4');
  forma(oval(...C[36],3.3,4.2),'#63407f',{w:0,s:null});forma(oval(...C[5],2.9),'#3f2358',{w:0,s:null})},
 ameba(f){const o=[];for(let i=0;i<22;i++){const a=i/22*GIRO,r=22.5+4.6*Math.sin(2*a+GIRO*f)+3.4*Math.sin(3*a-GIRO*f+1)+1.3*Math.sin(5*a+GIRO*f);o.push([r*Math.cos(a),r*Math.sin(a)*.95])}forma(curva(o,1,2),'#a9cfc9',{w:lin(),...PEQ});x.globalAlpha=.5;for(let i=0;i<13;i++)cheia(oval(15*Math.cos(i*2.4+.3*Math.sin(GIRO*f))*Math.sqrt(i/13),15*Math.sin(i*2.4)*Math.sqrt(i/13),1.3+hash(i)),'#5f9a94');x.globalAlpha=1;
  const a=2*Math.sin(GIRO*f);forma(oval(4+a,-3,6.6),'#d9eee6',{w:lin(.7),s:null,t:'#2f6a66'});cheia(oval(4+a,-3,1.7),'#1f4b48')},
 toxo(f){[[-11,-13,.3],[11,-9,1.7],[-9,10,-.6],[12,14,2.9],[-1,-1,4.2]].forEach(([a,b,g],i)=>{const k=1.6*Math.sin(GIRO*f+i*1.3);em(a+k,b-k*.7,1,g+.12*Math.sin(GIRO*f+i),()=>{forma(curva([[-12,5],[-7,-4],[1,-7.5],[9,-4],[13,4],[6,1.5],[0,.8],[-6,2]],1,2),'#8cc0d6',{w:lin(.9),s:[-1.6,-1.8]});cheia(oval(2.5,-3,2.8,2.5),'#35627f')})})},
 plasmodio(f){[[-13,-12,13,1],[13,-5,12.5,0],[-6,15,13,1],[17,18,9,0]].forEach(([a,b,r,c],i)=>{const k=1.3*Math.sin(GIRO*f+i*1.9);forma(oval(a+k,b-k,r,r*.95),'#e08a7d',{w:lin(.9),s:[-2.4,-2.6]});cheia(oval(a+k,b-k,r*.45),'rgba(255,214,196,.55)');if(c){anel(a+k+3,b-k-2,4.6,lin(.5)/E**.7*1.9,'#5f3a86');cheia(oval(a+k+6.6,b-k-5.2,1.9),'#3d1f5c')}})}
};
const TIPOS=Object.keys(BICHO),LUPA=new Set(['sarna','giardia','tripa','ameba','toxo','plasmodio']);

// Um vidro de laboratório, com a base no zero. dentro = o que desenhar no lugar do bicho parado.
function vidro(n,f,{tampa=1,dentro,liq=0,tremula=0}={}){const L=lin();
 if(LUPA.has(n)){forma(caixa(-27,-11,54,11,5),'#31525c',{w:L,...PEQ});cano([[0,-10],[0,-38]],9,'#31525c',{l:L,sc:null});cheia(oval(0,-79,40),'#e9f4ec');x.save();caminho(oval(0,-79,39.5),1);x.clip();const g=x.createRadialGradient(0,-79,12,0,-79,42);g.addColorStop(0,'rgba(190,232,224,0)');g.addColorStop(1,'rgba(96,178,172,.6)');x.fillStyle=g;x.fillRect(-45,-124,90,90);x.translate(0,-79);(dentro||BICHO[n])(f);x.restore();
  const w=7.5;anel(0,-79,40,w+2*L/E**.7,TINTA);anel(0,-79,40,w,TURQ);risco([[-27,-97],[-18,-107],[-6,-112]],L*1.3,'rgba(255,255,255,.75)');return}
 const C=caixa(-35,-116,70,116,11),K=LIQ[liq];cheia(C,clara(K,.62));x.save();caminho(C,1);x.clip();const y=-104+tremula;x.fillStyle=K;x.beginPath();x.moveTo(-40,y);x.quadraticCurveTo(0,y+3+tremula,40,y);x.lineTo(40,4);x.lineTo(-40,4);x.fill();
 const g=x.createLinearGradient(-35,0,35,0);g.addColorStop(0,'rgba(20,90,100,.05)');g.addColorStop(.62,'rgba(20,90,100,0)');g.addColorStop(1,'rgba(14,70,80,.34)');x.fillStyle=g;x.fillRect(-40,-120,80,124);x.restore();
 x.save();x.translate(0,-54);(dentro||BICHO[n])(f);x.restore();
 cheia(C,'rgba(200,244,238,.13)');fita(reta([[-27,-98],[-27,-40]]),reta([[-27,-98],[-27,-40]]).map((_,i,a)=>.4+2.1*Math.sin((i+.5)/a.length*3.14)),'rgba(255,255,255,.72)');cheia(oval(-27,-29,1.9,3),'rgba(255,255,255,.66)');
 tinta(C,L,TINTA,true);const N=caixa(-29,-126,58,11,4);cheia(N,'rgba(220,246,240,.5)');tinta(N,L*.85,TINTA,true);if(tampa)rolha()}
function rolha(){const L=lin();forma(caixa(-33,-143,66,20,6),'#31525c',{w:L,...PEQ});risco([[-24,-137],[0,-138],[22,-137]],L*.9,'rgba(190,232,226,.5)')}
// plaquinha pendurada na beira da prateleira
function placa(s='?',cor=PAPEL){forma(caixa(-15,3,30,19,3.5),cor,{w:lin(.75),s:[-2,-2.4],tr:.5});x.font='700 15px "Segoe Print"';x.textAlign='center';x.fillStyle=TINTA;x.fillText(s,0,18)}

// figurinhas prontas dos vidros: cada bicho em 8 fases, em 3 tamanhos
const FIG={};
function figura(n,f,q,S){const k=n+f+'_'+q+'_'+S;if(FIG[k])return FIG[k];const c=document.createElement('canvas');c.width=Math.ceil(92*S);c.height=Math.ceil(178*S);const g=[x,E,ferv,sem];x=c.getContext('2d');E=S;ferv=f;sem=TIPOS.indexOf(n)*40;x.scale(S,S);x.translate(46,150);if(n!='vazio')vidro(n,f/8,{liq:q});placa();[x,E,ferv,sem]=g;return FIG[k]=c}
const GRADE=[];for(let l=0;l<NL;l++)for(let c=0;c<NC;c++){let k=Math.floor(hash(c*3.31+l*71.7)*16);const a=GRADE[l*NC+c-1],b=GRADE[(l-1)*NC+c];while(c&&TIPOS[k%16]==a||l&&TIPOS[k%16]==b)k++;GRADE.push(TIPOS[k%16])}
for(const n in LUGAR)GRADE[LUGAR[n][1]*NC+LUGAR[n][0]]=n;
const qDe=(c,l)=>Object.values(LUGAR).some(p=>p[0]==c&&p[1]==l)?0:Math.floor(hash(c*1.7+l*13.3)*3); // cor do líquido; os escolhidos ficam no turquesa
const faseDe=(c,l,t)=>(Math.floor(t*8)+Math.floor(hash(c*9.1+l*5.3)*8))%8;

// A parede, chamada dentro de cam(cx,cy,z). luz(c) de 0 a 1 por coluna; falta(c,l) = lugar vazio.
function parede(t,cx,cy,z,{luz,falta}={}){const X0=cx-W/2/z,X1=cx+W/2/z,Y0=cy-H/2/z,Y1=cy+H/2/z,S=z<.5?.5:z<1.15?1.2:2.6,c0=Math.max(0,Math.floor(X0/CEL)),c1=Math.min(NC-1,Math.floor(X1/CEL)),l0=Math.max(0,Math.floor(Y0/ALT)),l1=Math.min(NL-1,Math.floor(Y1/ALT));
 x.fillStyle='#0c3b46';x.fillRect(X0-90,Y0-90,X1-X0+180,Y1-Y0+180);const a=Math.max(0,X0-90),w=Math.min(PW,X1+90)-a;
 for(let l=l0;l<=l1;l++){const y=(l+1)*ALT-24,g=x.createLinearGradient(0,y-168,0,y);g.addColorStop(0,'rgba(126,222,214,.50)');g.addColorStop(.55,'rgba(70,170,172,.24)');g.addColorStop(1,'rgba(20,80,92,.1)');x.fillStyle=g;x.fillRect(a,y-170,w,170)}
 x.fillStyle='#553524';for(let c=0;c<=NC;c+=NC==c?1:9)if(c>=c0-1&&c<=c1+2)x.fillRect(c*CEL-6,Y0-90,12,Y1-Y0+180);
 for(let l=l0;l<=l1;l++){const y=(l+1)*ALT-24;x.fillStyle='#7a4f35';x.fillRect(a,y,w,16);x.fillStyle='#a06d49';x.fillRect(a,y,w,4);x.fillStyle='rgba(12,20,22,.5)';x.fillRect(a,y+16,w,7)}
 for(let l=l0;l<=l1;l++)for(let c=c0;c<=c1;c++){const[X,Y]=noLugar([c,l]);x.drawImage(figura(falta&&falta(c,l)?'vazio':GRADE[l*NC+c],falta&&falta(c,l)?0:faseDe(c,l,t),qDe(c,l),S),X-46,Y-150,92,178)}
 if(luz)for(let c=c0,d;c<=c1;c=d){const k=luz(c);d=c+1;while(d<=c1&&luz(d)==k)d++;if(k<1){x.fillStyle=`rgba(4,20,27,${(1-k)*.93})`;const e=c==c0?X0-90:c*CEL;x.fillRect(e,Y0-90,(d>c1?X1+90:d*CEL)-e,Y1-Y0+180)}}}
// um vidro aceso por cima do escuro
function aceso(n,t,k=1,S=2.6,q=0){if(k<=0)return;const[c,l]=LUGAR[n],[X,Y]=noLugar([c,l]);x.save();x.globalAlpha=k;halo(X,Y-70,130,.75);x.drawImage(figura(n,faseDe(c,l,t),q,S),X-46,Y-150,92,178);x.restore()}
function halo(X,Y,r,a=.6,cor='255,214,120'){const g=x.createRadialGradient(X,Y,r*.15,X,Y,r);g.addColorStop(0,`rgba(${cor},${a})`);g.addColorStop(1,`rgba(${cor},0)`);x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r)}

// --- mãos de luva. Medidas do vidro: 1 = 1 ponto do vidro
const LUVA='#43b3ad',JAL='#f4f1e6',SL={s:[-4,-5],sc:'rgba(12,78,82,.3)'},DOBRA='rgba(14,74,78,.55)';
const braco=(p,w)=>{cano(curva(p),w,JAL,{l:lin(1.1),sc:'rgba(70,90,110,.2)'});const a=p[p.length-2],b=p[p.length-1],d=Math.hypot(b[0]-a[0],b[1]-a[1]),q=[(b[0]-a[0])/d,(b[1]-a[1])/d];cano([[b[0]-q[0]*w*.16,b[1]-q[1]*w*.16],b],w*1.07,clara(JAL,.5),{l:lin(1.1),sc:'rgba(70,90,110,.2)'})};
// punho em volta de uma barra; o braço sai para a direita
function luvaPunho(){const L=lin(1.1);braco([[430,10],[260,4],[128,0]],96);uniao([{o:curva([[130,0],[46,0]]),l:[78,74]},{o:curva([[6,-38],[32,-36],[50,-16],[51,14],[36,35],[6,36]],1)},...[[-29,-25,20],[-10,-30,21],[9,-29,20],[27,-23,18]].map(([b,c,l])=>({o:curva([[24,b*.95],[0,b-1],[c,b+1]]),l}))],LUVA,{l:L,...SL});for(const[y,a]of[[-19.5,20],[-.5,22],[18,20]])risco([[a,y*.96],[0,y-.6],[-22,y]],L*.75,DOBRA)}
// segura o vidro por baixo, à esquerda: uma parte atrás do vidro, outra na frente
function luvaAtras(){const L=lin(1.1);braco([[-250,190],[-150,104],[-86,44]],66);uniao([{o:curva([[-92,50],[-56,12],[-24,-16]]),l:[50,58]},{o:oval(-10,-26,42,34)},...[-60,-43,-26,-10].map(y=>({o:[[-6,y],[43,y]],l:15}))],LUVA,{l:L,...SL})}
function luvaFrente(){const L=lin(1.1);for(const[y,c]of[[-60,23],[-43,19],[-26,20],[-10,25]])uniao([{o:curva([[42,y],[33,y+.4],[c,y+1.2]]),l:[15.5,13.5]}],LUVA,{l:L,...SL});uniao([{o:curva([[-62,14],[-52,-10],[-38,-30],[-15,-43]]),l:[30,17]}],LUVA,{l:L,...SL});risco([[-44,-16],[-38,-15],[-34,-11]],L*.7,DOBRA)}
// pinça vinda do alto à direita; o zero é o meio da tampa
function luvaPinca(){const L=lin(1.1);braco([[270,-230],[176,-144],[106,-82]],64);uniao([{o:curva([[112,-88],[66,-48]]),l:[50,56]},{o:oval(54,-42,31,27)},{o:curva([[64,-22],[52,-4],[35,3]]),l:[22,15]},{o:curva([[42,-60],[6,-52],[-24,-32],[-35,-3]]),l:[21,14]},{o:curva([[38,-44],[14,-34],[2,-14]]),l:[20,14]}],LUVA,{l:L,...SL});risco([[30,-52],[12,-44],[-6,-32]],L*.75,DOBRA);risco([[66,-40],[72,-30],[68,-20]],L*.7,DOBRA)}
