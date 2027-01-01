// Traço à mão: tudo é desenhado ponto a ponto, com tinta irregular que "ferve" 8 vezes por segundo.
const W=1920,H=1080,TINTA='#2a1f1b',PAPEL='#f4ead4',OURO='#e3a934',TURQ='#4fc4be',PETRO='#0d3d47',TERRA='#c76a52';
const tela=document.getElementById('c').getContext('2d');let x=tela,E=1,sem=0,ferv=0;
const lim=(p,a=0,b=1)=>Math.max(a,Math.min(b,p)),mix=(a,b,k)=>a+(b-a)*k;
const passa=(t,a,b)=>{const p=lim((t-a)/(b-a));return p*p*(3-2*p)},sai=(t,a,b)=>1-Math.pow(1-lim((t-a)/(b-a)),3);
const pula=(t,a,d=.45)=>{const p=lim((t-a)/d);return p<=0?0:1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2)}; // passa do ponto e assenta
const hash=n=>{const s=Math.sin(n*127.1+3.7)*43758.5453;return s-Math.floor(s)};
const ruido=u=>{const i=Math.floor(u),f=u-i,g=f*f*(3-2*f);return(hash(i)*(1-g)+hash(i+1)*g)*2-1};
const clara=(c,k)=>'#'+[1,3,5].map(i=>Math.round(mix(parseInt(c.slice(i,i+2),16),255,k)).toString(16).padStart(2,'0')).join('');

const mescla=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),k)).toString(16).padStart(2,'0')).join('');

// --- curvas
const fino=p=>p/Math.min(E,4);
function curva(p,fech,passo=5){passo=fino(passo);const n=p.length,o=[],g=i=>fech?p[(i+n)%n]:p[lim(i,0,n-1)];
 for(let i=0;i<(fech?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),k=Math.max(2,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/passo));
  for(let j=0;j<k;j++){const t=j/k,f=q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t);o.push([f(0),f(1)])}}
 if(!fech)o.push(p[n-1]);return o}
function arco([a,m,b]){const c=[2*m[0]-(a[0]+b[0])/2,2*m[1]-(a[1]+b[1])/2],k=Math.max(8,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/fino(4))),o=[];for(let i=0;i<=k;i++){const t=i/k,q=1-t;o.push([q*q*a[0]+2*q*t*c[0]+t*t*b[0],q*q*a[1]+2*q*t*c[1]+t*t*b[1]])}return o}
function reta(p,fech,passo=10){passo=fino(passo);const n=p.length,o=[];for(let i=0;i<(fech?n:n-1);i++){const b=p[i],c=p[(i+1)%n],k=Math.max(1,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/passo));for(let j=0;j<k;j++)o.push([mix(b[0],c[0],j/k),mix(b[1],c[1],j/k)])}if(!fech)o.push(p[n-1]);return o}
const oval=(cx,cy,rx,ry=rx,g=0)=>{const n=Math.max(28,Math.round((rx+ry)*Math.min(E,4)/2.5)),o=[];for(let i=0;i<n;i++){const a=i/n*6.2832,X=rx*Math.cos(a),Y=ry*Math.sin(a);o.push([cx+X*Math.cos(g)-Y*Math.sin(g),cy+X*Math.sin(g)+Y*Math.cos(g)])}return o};
const caixa=(a,b,w,h,r=8)=>{const o=[];[[a+w-r,b+r,-1.571],[a+w-r,b+h-r,0],[a+r,b+h-r,1.571],[a+r,b+r,3.142]].forEach(([X,Y,g])=>{for(let i=0;i<7;i++)o.push([X+r*Math.cos(g+i*.2618),Y+r*Math.sin(g+i*.2618)])});return reta(o,true)};
const mancha=(cx,cy,r,s)=>{const o=[];for(let i=0;i<7;i++){const a=i*.8976+hash(s)*6,k=r*(.72+.5*hash(s*7+i));o.push([cx+k*1.1*Math.cos(a),cy+k*.9*Math.sin(a)])}return curva(o,1)};

// --- tinta. O risco inteiro é pintado de uma vez só: não emenda, não faz bolinha, afina nas pontas.
const medidas=(o,fech)=>{const L=[0];for(let i=1;i<o.length;i++)L.push(L[i-1]+Math.hypot(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]));const u=o[o.length-1];L.tot=L[o.length-1]+(fech?Math.hypot(o[0][0]-u[0],o[0][1]-u[1]):0);return L};
const area=o=>{let s=0;for(let i=0,n=o.length;i<n;i++){const a=o[i],b=o[(i+1)%n];s+=a[0]*b[1]-b[0]*a[1]}return s};
const volta=(s,d,T,fech)=>{const k=fech?passa(d/T,.65,1):0;return k?mix(ruido(s+d),ruido(s+d-T),k):ruido(s+d)}; // ruído que fecha em si mesmo
function treme(o,a=1.1,fech){a/=E;const s=++sem*17.3+ferv*5.1,M=medidas(o,fech),q=E/80,T=M.tot;return o.map(([X,Y],i)=>{const k=fech?a:a*lim(Math.min(M[i],T-M[i])*E/26);return[X+k*volta(s,M[i]*q,T*q,fech),Y+k*volta(s+50,M[i]*q,T*q,fech)]})}
function caminho(o,fecha){x.beginPath();o.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));if(fecha)x.closePath()}
function fitaEm(P,o,h,fech){const n=o.length,m=fech?n:n-1,bola=(p,r)=>{P.moveTo(p[0]+r,p[1]);P.arc(p[0],p[1],r,0,6.2832,true)};let ux,uy;bola(o[0],h[0]);
 for(let i=0;i<m;i++){const a=o[i],j=(i+1)%n,b=o[j],d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<1e-4)continue;const vx=(b[0]-a[0])/d,vy=(b[1]-a[1])/d,r=h[i],q=h[j];
  P.moveTo(a[0]-vy*r,a[1]+vx*r);P.lineTo(b[0]-vy*q,b[1]+vx*q);P.lineTo(b[0]+vy*q,b[1]-vx*q);P.lineTo(a[0]+vy*r,a[1]-vx*r);P.closePath();
  if(i&&ux*vx+uy*vy<1-.08/Math.max(1,(r*E)**2))bola(a,r);ux=vx;uy=vy}
 if(!fech)bola(o[n-1],h[n-1])}
function fita(o,h,cor){const P=new Path2D;fitaEm(P,o,h);x.fillStyle=cor;x.fill(P)}
function tinta(o,w=4,cor=TINTA,fech,ponta=.28){w/=E**.7;const n=o.length,M=medidas(o,fech),T=M.tot,q=E/110,s=++sem*9.7+ferv*3.3,g=fech?Math.sign(area(o)):0,r=Math.min(T*.42,w*6);if(T<1e-3)return;
 const h=o.map((p,i)=>{let v=w*(.95+.17*volta(s,M[i]*q,T*q,fech));if(fech){const a=o[(i+n-1)%n],b=o[(i+1)%n],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;v*=1+.2*g*((b[1]-a[1])*.5-(b[0]-a[0])*.86)/d} // contorno pesa embaixo e à direita
   else v*=ponta+(1-ponta)*Math.sqrt(lim(Math.min(M[i],T-M[i])/r));return Math.max(.55/E,v)/2});
 const P=new Path2D;fitaEm(P,o,h,fech);x.fillStyle=cor;x.fill(P)}
const risco=(p,w,cor)=>tinta(treme(p.length==3?arco(p):curva(p),.9),w,cor);
function anel(cx,cy,r,w,cor){x.beginPath();oval(cx,cy,r).forEach(([a,b],i)=>{const k=1+.6/E/r*ruido(ferv*3+8*Math.sin(i/7));x.lineTo(cx+(a-cx)*k,cy+(b-cy)*k)});x.closePath();x.lineWidth=w;x.strokeStyle=cor;x.stroke()}
// linha de largura certinha: caixilho, moldura
function friso(o,w,cor){caminho(o,1);x.lineJoin='round';x.lineWidth=w;x.strokeStyle=cor;x.stroke()}
function forma(o,cor,{w=4,s=[-9,-11],sc='rgba(60,20,15,.17)',tr=1.1,t=TINTA}={}){o=treme(o,tr,1);caminho(o,1);x.fillStyle=cor;x.fill();
 if(s){x.save();x.clip();x.beginPath();x.rect(-9999,-9999,19998,19998);o.forEach((p,i)=>i?x.lineTo(p[0]+s[0]/E**.5,p[1]+s[1]/E**.5):x.moveTo(p[0]+s[0]/E**.5,p[1]+s[1]/E**.5));x.closePath();x.fillStyle=sc;x.fill('evenodd');x.restore()}
 if(w)tinta(o,w,t,true);return o}
// tubo: sombra só embaixo e à direita. w2 = largura no fim, gomo = comprimento de cada gomo, luz = brilho molhado
function cano(o,w,cor,{l=4,luz=0,t=TINTA,w2=w,gomo=0,sc='rgba(60,20,15,.19)'}={}){if(o.length<2)return;o=treme(o,.9);const L=l/E**.7,n=o.length,M=medidas(o),d=Math.min(w,w2)*.065;
 const pinta=(ex,c,k=1)=>{if(w2===w&&!gomo){caminho(o);x.lineCap=x.lineJoin='round';x.strokeStyle=c;x.lineWidth=w*k+ex;x.stroke()}else fita(o,o.map((_,i)=>(mix(w,w2,i/(n-1))*k*(gomo?.84+.2*Math.sqrt(Math.abs(Math.sin(M[i]/gomo*3.1416))):1)+ex)/2),c)};
 if(l)pinta(2*L,t);pinta(0,cor);if(sc){pinta(0,sc);x.save();x.translate(-d,-d);pinta(0,cor,.84);x.restore()}
 if(luz){const c=Math.max(1,Math.round(M.tot/(w*4.5)));for(let k=0;k<c;k++){const q=o.slice(Math.round((k+.16)/c*n),Math.round((k+.7)/c*n)).map(p=>[p[0]-w*.17,p[1]-w*.17]),m=q.length;if(m>3)fita(q,q.map((_,i)=>.01+w*.05*Math.sqrt(Math.sin((i+.5)/m*3.1416))),`rgba(255,246,226,${luz})`)}}}
// várias peças com um contorno só por fora
function uniao(partes,cor,{t=TINTA,l=4,s=[-7,-8],sc='rgba(60,20,15,.17)'}={}){const U=new Path2D;
 for(const p of partes){if(p.l){const[a,b]=[].concat(p.l,p.l),o=treme(p.o,.6);fitaEm(U,o,o.map((_,i)=>mix(a,b,i/(o.length-1))/2))}else{let o=treme(p.o,.6,1);if(area(o)>0)o=o.reverse();o.forEach((q,i)=>i?U.lineTo(q[0],q[1]):U.moveTo(q[0],q[1]));U.closePath()}}
 if(l){x.lineJoin='round';x.lineWidth=2*l/E**.7;x.strokeStyle=t;x.stroke(U)}x.fillStyle=cor;x.fill(U);
 if(s){x.save();x.clip(U);x.fillStyle=sc;x.fill(U);x.translate(s[0]/E**.5,s[1]/E**.5);x.fillStyle=cor;x.fill(U);x.restore()}return U}
function escrita(s,X,Y,tam,cor=TINTA,{a=1,g=0,al='center',f='"Segoe Print"',peso=700}={}){if(a<=0)return;x.save();x.translate(X,Y);x.rotate(g+.006*ruido(ferv*.7+X));x.scale(a,a);x.font=`${peso} ${tam}px ${f}`;x.textAlign=al;x.fillStyle=cor;x.fillText(s,0,0);x.restore()}
function cam(cx,cy,z,f){const v=E;x.save();x.translate(W/2,H/2);x.scale(z,z);x.translate(-cx,-cy);E=v*z;f();E=v;x.restore()}
function em(X,Y,e,g,f){const v=E;if(Math.abs(e)<.01)return;x.save();x.translate(X,Y);x.rotate(g);x.scale(e,Math.abs(e));E=v*Math.abs(e);f();E=v;x.restore()}
const chao=(o,d=[14,16],a=.2)=>{x.save();x.translate(...d);caminho(o,1);x.fillStyle=`rgba(20,8,4,${a})`;x.fill();x.restore()};
const ponto=(o,u)=>{const k=lim(u)*(o.length-1),i=Math.min(o.length-2,Math.floor(k));return[mix(o[i][0],o[i+1][0],k-i),mix(o[i][1],o[i+1][1],k-i)]};
const junta=(a,b,l1,l2,lado)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=lim(Math.hypot(dx,dy),Math.abs(l1-l2)+.5,l1+l2-.5),g=Math.atan2(dy,dx)+lado*Math.acos(lim((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));return[a[0]+l1*Math.cos(g),a[1]+l1*Math.sin(g)]};

// --- coisas que se repetem
const torrao=(X,Y,r,s=1)=>forma(mancha(X,Y,r,s),s%2?'#5d3a26':'#6b452d',{w:2,s:[-3,-3],tr:.5});
function nuvem(X,Y,e=1,cor='#fff9ea',l=3){em(X,Y,e,0,()=>uniao([{o:oval(-66,8,40,27)},{o:oval(-20,-14,48,40)},{o:oval(40,-4,42,32)},{o:oval(84,14,32,20)},{o:caixa(-104,4,218,31,15)}],cor,{l,s:[-4,-7],sc:'rgba(120,150,150,.22)'}))}
function copa(X,Y,t){uniao([[-52,82,70,60],[46,66,76,66],[0,0,84,74],[-2,70,60,56]].map(([a,b,r,s])=>({o:oval(X+a+4*Math.sin(t*1.6+a),Y+b,r,s)})),'#5f9171',{s:[-15,-13]});
 for(const[a,b]of[[-34,-26],[14,-38],[-66,66],[34,44],[-12,24],[66,60]]){const k=4*Math.sin(t*1.6+a);risco([[X+a-13+k,Y+b+5],[X+a+k,Y+b-5],[X+a+13+k,Y+b+5]],3.2,'rgba(30,62,46,.55)')}}

// --- lombriga: espinha da cabeça para a cauda. Cilíndrica, afina nas pontas, sem anéis, 3 lábios na boca.
function verme(sp,w,{forca=0,t=0,sombra,lab=1}={}){const n=sp.length,T=u=>{u=lim(u);return u*u*(3-2*u)};
 const meia=i=>{const u=i/(n-1);return w/2*Math.min(.42+.58*T(u/.15),.13+.87*T((1-u)/.22))*(1+.07*forca*Math.sin(u*26-t*9))};
 const nor=sp.map((_,i)=>{const a=sp[Math.max(0,i-1)],b=sp[Math.min(n-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/d,(b[0]-a[0])/d]});
 const livre=(q,i)=>{for(let j=Math.max(0,i-40);j<=Math.min(n-1,i+40);j++)if(Math.hypot(q[0]-sp[j][0],q[1]-sp[j][1])<meia(j)*.96)return false;return true}; // sem isto o lado de dentro das curvas fechadas vira uma ponta
 const lado=k=>sp.map((p,i)=>[p[0]+nor[i][0]*meia(i)*k,p[1]+nor[i][1]*meia(i)*k]).filter(livre),tampa=(i,k)=>[1,2,3,4,5].map(j=>{const a=j/6*3.1416,r=meia(i),[c,s]=nor[i];return[sp[i][0]+k*c*r*Math.cos(a)+k*s*r*Math.sin(a),sp[i][1]+k*s*r*Math.cos(a)-k*c*r*Math.sin(a)]});
 const corpo=[...lado(1),...tampa(n-1,1),...lado(-1).reverse(),...tampa(0,-1)];if(sombra)chao(corpo,sombra);
 const g=Math.atan2(sp[0][1]-sp[2][1],sp[0][0]-sp[2][0]),r=meia(0),lw=Math.min(4.4,1.5+w*.07);
 if(lab&&w>12)for(const k of[-1,1,0])forma(oval(sp[0][0]+Math.cos(g+k*1.05)*r*(k?.72:.9),sp[0][1]+Math.sin(g+k*1.05)*r*(k?.72:.9),r*.62,r*.5,g+k*.5),'#f3c6ae',{w:Math.min(3,1+w*.024),s:null,tr:.2});
 forma(corpo,'#efc3a8',{w:lw,s:[-w*.10,-w*.2],sc:'rgba(176,74,62,.32)',tr:.6});
 if(forca>0){x.save();caminho(corpo,1);x.clip();for(let k=0;k<7;k++){const u=((k/7+t*.35)%1),p=ponto(sp,u),G=x.createRadialGradient(p[0],p[1],w*.1,p[0],p[1],w*.95),a=.42*forca*Math.sin(u*3.14);G.addColorStop(0,`rgba(200,84,66,${a})`);G.addColorStop(.5,`rgba(200,84,66,${a*.55})`);G.addColorStop(1,'rgba(200,84,66,0)');x.fillStyle=G;x.fillRect(p[0]-w,p[1]-w,2*w,2*w)}x.restore()}
 const cima=nor[n>>1][1]>0?-1:1,luz=sp.map((p,i)=>[p[0]+nor[i][0]*meia(i)*.45*cima,p[1]+nor[i][1]*meia(i)*.45*cima]);
 tinta(sp.slice(Math.round(.06*n),Math.round(.94*n)),Math.max(1,w*.035),'rgba(150,70,58,.38)');
 for(const[a,b]of[[.05,.44],[.47,.52],[.56,.82]])tinta(luz.slice(Math.round(a*n),Math.round(b*n)),w*.12,'rgba(255,250,238,.72)',0,.05)}
const SERP=[[-.62,-.5],[.45,-.52],[.72,-.31],[.45,-.12],[-.45,-.12],[-.72,.09],[-.45,.28],[.45,.27],[.72,.46],[.42,.64],[-.5,.62]];
const serp=(cx,cy,rx,ry=rx)=>curva(SERP.map(p=>[cx+p[0]*rx,cy+p[1]*ry]));
function vermeNoCano(o,u0,tam,w,t){if(tam<.03)return;const pt=[],N=15;for(let i=0;i<=N;i++){const u=u0+tam*(1-i/N),p=ponto(o,u),q=ponto(o,u+.012),d=Math.hypot(q[0]-p[0],q[1]-p[1])||1,k=w*.42*Math.sin(i*1.25+t*4);pt.push([p[0]-(q[1]-p[1])/d*k,p[1]+(q[0]-p[0])/d*k])}verme(curva(pt,0,4),w,{t})}
function brilho(cx,cy,r){const o=[],f=[];for(const[a,b,v]of[[3.45,4.25,o],[4.4,4.55,f]])for(let i=0;i<=16;i++){const g=mix(a,b,i/16);v.push([cx+r*Math.cos(g),cy+r*Math.sin(g)])}for(const v of[o,f])tinta(v,r*.05*E**.7,'rgba(255,255,255,.5)')}
function lente(cx,cy,r,t){if(r<3)return;x.save();caminho(oval(cx,cy,r),1);x.fillStyle=PETRO;x.fill();x.clip();const g=x.createRadialGradient(cx,cy,r*.1,cx,cy,r);g.addColorStop(0,'rgba(60,160,160,.45)');g.addColorStop(1,'rgba(4,24,30,.4)');x.fillStyle=g;x.fillRect(cx-r,cy-r,2*r,2*r);
 const o=serp(cx,cy,r*.96);cano(o,r*.27,'#d98672',{l:3,sc:null});cano(o,r*.16,'#8e3f41',{l:0,sc:null});vermeNoCano(o,.2+.16*Math.sin(t*1.1),.42,r*.12,t);x.restore();
 anel(cx,cy,r,7.5/E**.45,TINTA);anel(cx,cy,r,4/E**.45,TURQ);brilho(cx,cy,r*.84)}
function ovo(cx,cy,r,t){const o=[];for(let i=0;i<340;i++){const a=i/340*6.2832,k=.975+.085*Math.pow(Math.abs(Math.sin(a*9.5+.25*Math.sin(a*3))),.7)+.02*Math.sin(a*5+1);o.push([cx+r*1.16*k*Math.cos(a),cy+r*.95*k*Math.sin(a)])}
 forma(o,'#a8703a',{w:4.2,s:[-r*.08,-r*.1],tr:.6});for(let i=0;i<26;i++){const a=hash(i)*6.28,k=.9+.08*hash(i+50);x.fillStyle='rgba(80,44,18,.35)';x.beginPath();x.arc(cx+r*1.14*k*Math.cos(a),cy+r*.93*k*Math.sin(a),r*(.012+.014*hash(i+9)),0,7);x.fill()}
 forma(oval(cx,cy,r*.94,r*.75),'#f0d9a0',{w:3.2,s:[-r*.06,-r*.07]});forma(oval(cx,cy,r*.83,r*.65),'#dcb869',{w:2,s:null});
 const sp=[];for(let i=0;i<=70;i++){const u=i/70,a=u*8.4+.35*Math.sin(t*3+u*5)+t*.5,R=r*(.52-.36*u);sp.push([cx+R*1.15*Math.cos(a),cy+R*.88*Math.sin(a)])}verme(sp,r*.15,{t,lab:0})}
function ovinho(cx,cy,r,t,a=1){if(a<=0)return;const p=(t*1.1+cx*.01)%1;x.save();x.globalAlpha*=a*(1-p);anel(cx,cy,r*(1+2.2*p),3/E**.7,OURO);x.restore();forma(oval(cx,cy,r*a*1.12,r*a*.95),OURO,{w:2.8,s:[-2.5,-3],tr:.3})}

// --- mãos
function sujeira(U,a,s=3){x.save();x.clip(U);for(let i=0;i<8;i++){caminho(mancha(-34+hash(s+i)*86,-36+hash(s+i+40)*74,8+hash(s+i+9)*10,s+i),1);x.fillStyle=`rgba(84,48,26,${.3*a})`;x.fill()}for(let i=0;i<15;i++){x.fillStyle=`rgba(66,38,22,${.75*a})`;x.beginPath();x.arc(-34+hash(i+70)*86,-36+hash(i+90)*74,1.2+hash(i+9)*2,0,7);x.fill()}x.restore()}
const unha=(X,Y,a,b,p)=>forma(oval(X,Y,a,b),clara(p,.42),{w:1.5,s:null,tr:.2});
// aberta, vista de cima
function mao(X,Y,g,e,pele,fecha=0){em(X,Y,e,g,()=>{const D=[[24,-27,58],[32,-9,70],[32,10,66],[24,28,52]].map(([a,b,c])=>[[a-14,b],[a+c*.5*(1-.35*fecha),b*(1-.1*fecha)],[a+c*(1-.62*fecha),b+9*fecha]]);
  uniao([{o:curva([[-40,-28],[0,-37],[34,-33],[40,0],[34,34],[0,38],[-40,28]],1)},...D.map(o=>({o:curva(o),l:[20,17]})),{o:curva([[-12,-26],[16,-50],[44-16*fecha,-56+14*fecha]]),l:[23,17]}],pele);
  for(const b of[-18,0,19])risco([[30,b],[52-8*fecha,b*.98]],3);for(const o of D)unha(o[2][0]+2,o[2][1],5,4.6,pele)})}
// solta, ao lado do corpo
function maoSolta(X,Y,g,e,pele){em(X,Y,e,g,()=>{uniao([{o:curva([[-30,-19],[0,-27],[30,-24],[40,0],[30,24],[0,25],[-30,18]],1)},...[[-15,62],[1,68],[16,60]].map(([b,c])=>({o:curva([[18,b],[c-20,b+2],[c,b+11]]),l:[20,16]})),{o:curva([[-6,-20],[20,-36],[40,-30]]),l:[20,15]}],pele);for(const b of[-5,11])risco([[34,b],[48,b+2],[58,b+8]],3)})}
// fechada em volta de algo em pé (x=0). Costas da mão à direita; lado=-1 espelha
function punho(X,Y,g,e,pele,{lado=1,suja=0}={}){em(X,Y,e*lado,g,()=>{const D=[[-29,-25,20],[-10,-30,21],[9,-29,20],[27,-23,18]];
  const U=uniao([{o:curva([[6,-38],[32,-36],[50,-16],[51,14],[36,35],[6,36]],1)},...D.map(([b,c,l])=>({o:curva([[24,b*.95],[0,b-1],[c,b+1]]),l})),{o:curva([[36,-28],[16,-45],[-10,-44]]),l:[23,18]}],pele);if(suja)sujeira(U,suja);
  risco([[22,-37],[6,-37],[-16,-37]],3);for(const[b,c]of[[-19.5,-24],[-.5,-26],[18.5,-23]])risco([[20,b],[0,b+1.5],[c,b]],3);for(const[b,c]of D)unha(c+1,b+1,4.2,5,pele)})}

// --- pessoa em 3/4, virada para a direita. Origem no chão, entre os pés. Altura perto de 470.
function pessoa(p){const{X,Y,e=1,t=0,fase=null,pele='#d99a6c',camisa='#d9694f',calca='#31525c',cab='#3a241c',tipo='curto',hc=1,boca='sorri',abre=0,len=0,maoF,maoT,item,dentro,olhar=0,inc=0,passo=86}=p;em(X,Y,e,0,()=>{
 const anda=fase!==null,bal=anda?5*Math.cos(fase*12.566):2*Math.sin(t*2.4+X),q=[0,-182+bal],om=[2,-312+bal*1.1];
 const pe=f=>{f=((f%1)+1)%1;return f<.5?[passo*(.5-f*2),0,0]:[passo*((f-.5)*2-.5),-34*Math.sin((f-.5)*6.283),.5*Math.sin((f-.5)*6.283)*(f<.75?1:-1)]};
 const perna=(f,cor)=>{const b=anda?pe(f):[f?26:-24,0,0],a=[q[0]+(f&&!anda?15:anda?0:-15),q[1]],tor=[b[0]-5,b[1]-20],j=junta(a,tor,82,82,-1);
  em(b[0],b[1],1,b[2],()=>{forma(curva([[-22,-22],[-4,-30],[12,-27],[24,-17],[42,-11],[47,-2],[44,3],[10,3],[-22,3],[-25,-8]],1),'#4a342c',{s:[-4,-5]});tinta(reta([[-21,-2],[44,-2]]),3,'rgba(255,238,210,.55)')});
  cano(curva([a,j,tor]),39,cor,{w2:31});};
 const geo=(alvo,f,tras)=>{const a=[om[0]+(tras?28:-28),om[1]+16],b=alvo||(anda?[a[0]+62*Math.sin(f*6.283)+14,a[1]+108-16*Math.abs(Math.sin(f*6.283))]:[a[0]+(tras?20:-16),a[1]+126]),j=junta(a,b,66,64,alvo?(tras?-1:1):1);return{a,b,j,g:Math.atan2(b[1]-j[1],b[0]-j[0])}};
 // manga: nasce do ombro sem linha de emenda e termina numa barra
 const manga=({a,j},so)=>{const d=Math.hypot(j[0]-a[0],j[1]-a[1])||1,u=[(j[0]-a[0])/d,(j[1]-a[1])/d],P=(k,v)=>[a[0]+u[0]*k-u[1]*v,a[1]+u[1]*k+u[0]*v],C=d*.88;
  if(so){const L=4/E**.7;fita([P(0,0),P(C*.5,0)],[17+L,18+L],TINTA);return}
  const c=[];for(let i=0;i<=8;i++){const g=1.5708+i/8*3.1416;c.push(P(17*Math.cos(g),17*Math.sin(g)))}const k=-u[1]*.5+u[0]*.86>0?-1:1;
  forma(reta([...c,P(C,-19.5),P(C+3.5,0),P(C,19.5)],1),camisa,{w:0,s:[-u[1]*8*k,u[0]*8*k],tr:.4});tinta(treme(reta([P(5,17),P(C,19.5),P(C+3.5,0),P(C,-19.5),P(12,-17.5)]),.6),4);tinta(reta([P(C-7,15),P(C-4,0),P(C-7,-15)]),2.2,'rgba(42,31,27,.4)')};
 const ante=g=>cano(curva([g.a,g.j,g.b]),27,pele,{w2:20}),tr=geo(maoT,fase||0,1),fr=geo(maoF,(fase||0)+.5,0);
 ante(tr);maoSolta(tr.b[0],tr.b[1],tr.g,.4,pele);manga(tr,1);manga(tr);
 const escura='#24414a';perna(anda?fase+.5:0,calca==='#31525c'?escura:calca);perna(anda?fase:1,calca);
 const pe_=[[om[0]+1,om[1]-34],[om[0]+1,om[1]+6]];cano(pe_,33,pele);fita(pe_,[16,16],'rgba(60,20,15,.2)');manga(fr,1);
 forma(curva([[-40,om[1]-1],[-17,om[1]-13],[22,om[1]-13],[43,om[1]-1],[51,-264+bal],[49,-205+bal],[49,-168+bal],[44,-160+bal],[0,-157+bal],[-44,-160+bal],[-50,-168+bal],[-50,-210+bal],[-51,-268+bal]],1),camisa);
 tinta(arco([[-42,-170+bal],[0,-167+bal],[43,-170+bal]]),2.2,'rgba(42,31,27,.4)');risco([[-19,om[1]-11],[3,om[1]+5],[25,om[1]-11]],3.6);risco([[47,-226+bal],[38,-216+bal],[35,-203+bal]],2.6,'rgba(42,31,27,.5)');
 // cabeça
 em(om[0]+6,om[1]-78,hc,inc+.02*Math.sin(t*1.9+X),()=>{const c=cab,fio=clara(c,.3),fios=l=>l.forEach(r=>risco(r,3,fio));
  if(tipo==='longo')forma(curva([[-62,-30],[-30,-72],[20,-72],[54,-40],[40,30],[30,80],[-20,92],[-66,84],[-72,20]],1),c);
  if(tipo==='cacho'){const o=[{o:oval(-6,-20,60,56)}];for(let i=0;i<12;i++){const a=2.1+i*.42,r=23+4*hash(i+3);o.push({o:oval(-4+62*Math.cos(a),-16+60*Math.sin(a),r)})}uniao(o,c)}
  if(tipo==='coque'){forma(oval(-40,-68,27,25),c);fios([[[-56,-70],[-44,-82],[-28,-76]],[[-52,-60],[-40,-70],[-26,-64]]])}
  const bo=abre*9,ch=boca==='mastiga'?4*Math.sin(t*15):0;
  const F=forma(curva([[-50,-20],[-34,-56],[6,-64],[42,-48],[55,-8],[51,26+bo*.3],[31,53+bo+ch],[-2,60+bo*.6+ch*.6],[-36,44],[-51,14]],1),pele,{s:[-8,-8]});
  x.save();caminho(F,1);x.clip();x.fillStyle='rgba(214,84,66,.26)';for(const[a,r]of[[3,11],[47,9]]){x.beginPath();x.ellipse(a,20+ch*.4,r,7,0,0,7);x.fill()}x.restore();
  if(tipo==='curto'){forma(curva([[-55,8],[-63,-28],[-44,-66],[-8,-82],[32,-77],[57,-50],[56,-25],[45,-41],[34,-29],[21,-45],[7,-33],[-7,-45],[-20,-31],[-32,-35],[-38,-10],[-45,12]],1),c);fios([[[-46,-36],[-32,-58],[-12,-68]],[[-22,-46],[-8,-60],[10,-66]],[[14,-54],[26,-62],[40,-58]]])}
  if(tipo==='longo')forma(curva([[-58,10],[-62,-34],[-30,-74],[20,-76],[54,-48],[56,-18],[30,-46],[-8,-44],[-34,-14],[-40,30]],1),c);
  if(tipo==='coque'){forma(curva([[-53,6],[-61,-32],[-34,-67],[12,-77],[48,-58],[56,-26],[40,-43],[14,-53],[-16,-47],[-36,-24],[-43,6]],1),c);fios([[[-50,-22],[-34,-50],[-4,-62]],[[-28,-42],[-2,-60],[30,-56]]])}
  if(tipo==='cacho'){uniao([[-40,-44,20],[-18,-60,24],[10,-62,24],[34,-52,20],[48,-36,15]].map(([a,b,r])=>({o:oval(a,b,r)})),c,{l:3});fios([[[-48,-52],[-38,-62],[-28,-52]],[[-20,-66],[-8,-78],[2,-66]],[[10,-58],[20,-68],[30,-58]],[[-66,-28],[-62,-42],[-50,-40]],[[-70,4],[-68,-10],[-56,-10]],[[-36,-78],[-26,-88],[-14,-82]],[[28,-74],[40,-78],[46,-66]]])}
  if(tipo==='velho'){const b='#efe9dc';uniao([[-50,-24,13,15],[-58,-6,13,15],[-54,12,11,13]].map(([a,d,r,s])=>({o:oval(a,d,r,s)})),b);fios([])}
  forma(oval(-40,5,12,15),pele,{s:[-3,-4],w:3.6});risco([[-35,-2],[-45,5],[-37,12]],2.8);
  if(tipo==='velho'){for(const a of[13,43]){x.fillStyle='rgba(255,255,255,.28)';caminho(oval(a,-1,14,14),1);x.fill();anel(a,-1,14,3/E**.7,TINTA)}risco([[-1,-3],[-14,-3],[-30,0]],3)}
  const pis=(t*.37+X*.013)%1<.035,ol=olhar*4,so=tipo==='velho'?'#cfc8ba':TINTA;
  for(const a of[12,40]){if(pis||boca==='mastiga')risco([[a-7,-1],[a+1,4],[a+9,-1]],4);else{x.fillStyle=TINTA;x.beginPath();x.ellipse(a+2,-1+ol,5.6,8,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(a+4,-4+ol,2.1,0,7);x.fill()}
   risco([[a-8,-20-3*abre],[a+1,-25-3*abre],[a+10,-20-3*abre]],4.4,so)}
  risco([[31,5],[38,14],[29,18]],3.6);
  if(tipo==='velho'){risco([[19,38],[28,43],[38,37]],4);forma(curva([[7,33],[13,24],[22,20],[29,23],[36,20],[43,24],[49,32],[39,33],[29,30],[18,34]],1),'#efe9dc',{w:3,s:[-2,-3],tr:.4})}
  else if(abre>.05){const B=forma(oval(28,35+bo*.5,15+3*abre,2+15*abre),'#5d1f22',{s:null,w:3.6});x.save();caminho(B,1);x.clip();x.fillStyle='#d9695f';x.beginPath();x.ellipse(28,43+bo*1.1,12*abre,7*abre,0,0,7);x.fill();x.restore()}
  else if(boca==='mastiga')risco([[16,35+ch],[27,31+ch],[38,35+ch]],4.4);else if(boca){risco([[10,31],[25,41],[41,30]],4.4);risco([[39,27],[43,29],[44,33]],3)}});
 if(dentro)dentro();ante(fr);if(item){manga(fr);item(fr.b,fr.g)}else{maoSolta(fr.b[0],fr.b[1],fr.g,.4,pele);manga(fr)}if(len)lente(2,-226+bal,46*len,t)})}
