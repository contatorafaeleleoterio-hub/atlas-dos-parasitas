// ---------- Parte 4: cenas 14 a 18
// ----- cena 15: as mãos
function c15remedio(t){const d=(p,n)=>diz('c15',p,n),a1=d('remédio'),a2=d('engula'),a3=d('ovo'),s1=passa(t,.05,a1+.25),d1=passa(t,a1+.75,a1+1.35),s2=passa(t,a2-.35,a3-.25),d2=passa(t,a3+.35,a3+.85),s=t<a2-.5?s1*(1-d1):s2*(1-d2);
 const h=[mix(140,66,s),mix(-214,-340,s)],ab=Math.max(passa(t,a1,a1+.25)*(1-passa(t,a1+.5,a1+.7)),passa(t,a2+.15,a2+.5)*(1-passa(t,a3+.02,a3+.2))),foi=t>a1+.5,ovoF=t>a3;
 cam(930+4*ruido(t),540+4*ruido(t+4),1.02+.05*passa(t,a2,a3+.6),()=>{sala(t);madeira(985);
  pessoa({X:600,Y:1560,e:2.75,t,pele:'#c98a5e',camisa:'#4fa6a4',cab:'#3a241c',tipo:'coque',hc:1.1,abre:ab,boca:(t>a1+.6&&t<a1+1.3)||(t>a3+.15&&t<a3+.9)?'mastiga':'sorri',olhar:.5*(1-s),maoF:h,item:(b)=>{const X=b[0]-4,Y=b[1]-30;if(!foi)comprimido(X,Y,9,-.3);else if(t>a2-.5&&!ovoF){torrao(X+5,Y+7,7,2);ovinho(X-1,Y-2,7,t)}punho(b[0]+6,b[1],1.1,.4,'#c98a5e',{suja:t>a1+1.4?1:0})}});
  calendario(1440,440+10*Math.sin(t*1.6),1.22*pula(t,-.2,.5),['hoje',()=>{comprimido(0,0,84,-.2);const q=pula(t,a1+.55);if(q>0)em(70,66,q,0,()=>{forma(oval(0,0,40),TURQ,{s:null});tinta(reta([[-18,0],[-5,15],[20,-14]]),9,PAPEL)})}],['amanhã',()=>ovo(0,0,82,t)],lim((t-d('outro')+.1)/.5))})}
function c15corta(t){const c=diz('c15','cortar')+.18,k=Math.max(0,t-c),cai=lim(k/.7);papelao(t);
 forma(curva([[-60,1120],[-20,900],[150,810],[330,790],[500,850],[640,960],[700,1120]],1),'#7a4c31',{s:[0,-20]});for(let i=0;i<14;i++)torrao(60+44*i,900+150*hash(i)+(i<3||i>11?60:0),9+12*hash(i+9),i);
 pessoa({X:1560,Y:1330,e:-2.05,t,pele:'#c98a5e',camisa:'#4fa6a4',cab:'#3a241c',tipo:'coque',hc:1.1,abre:k?0:.55,olhar:0});
 const O=curva([[330,800],[420,610],[620,470]]),M=curva([[860,410],[1030,360],[1230,400],[1462,508]]),meio=Math.round(M.length*.42),balanco=.12*Math.sin(k*9)*Math.exp(-k*2);
 const traco=(o,q=1)=>{for(let i=0;i<o.length-3;i+=9)tinta(o.slice(i,i+6),9*q,'#c58a1c',0,.8)};traco(O);
 const gira=(o,p,g,f)=>{x.save();x.translate(...p);x.rotate(g);x.translate(-p[0],-p[1]);f(o);x.restore()};
 if(!k)traco(M);else{gira(M.slice(0,meio),M[0],1.15*sai(cai,0,1)+balanco,traco);gira(M.slice(meio),M[M.length-1],-1.0*sai(cai,0,1)-balanco,traco)}
 maoGrande(690,470,-.16+.02*Math.sin(t*3),1.5,'#c98a5e','#4fa6a4',{suja:1,fecha:.15});
 for(let i=0;i<5;i++){const u=((t-5)*.42+i*.2)%1;ovinho(...ponto(O,u),15,t+i)}
 for(let i=0;i<4;i++){const u0=(Math.min(t,c)-5)*.38+i*.25,p=ponto(M,u0%1),q=u0%1>.84?0:1;ovinho(p[0]+60*(hash(i)-.5)*k,p[1]-190*k+1500*k*k,15,t+i*.3,q)}
 const vem=sai(t,c-.75,c-.2),vai=passa(t,c+.35,c+1);tesoura(M[meio][0]+6,mix(-260,170,vem)-500*vai,1.5708,1.25,mix(.42,.03,lim((t-c+.12)/.14)));if(k&&k<.35)for(let i=0;i<6;i++){const g=i*1.047+.3,r=60+220*k;tinta(reta([[M[meio][0]+r*Math.cos(g),M[meio][1]+r*Math.sin(g)],[M[meio][0]+(r+46)*Math.cos(g),M[meio][1]+(r+46)*Math.sin(g)]]),8,'#a8321f')}}
function c15lava(t){const d=(p,n)=>diz('c15',p,n),ini=d('Lave'),agua=d('água'),sab=d('sabão'),enx=d('antes')-.55,fim=enx+1.35,junto=passa(t,sab-.2,sab+.35)*(1-passa(t,fim-.1,fim+.6)),esf=junto*Math.sin(t*13),suja=1-passa(t,enx+.1,fim-.2),abre=passa(t,agua-.25,agua+.1)*(1-passa(t,fim+.3,fim+.65)),esp=passa(t,sab+.15,enx-.2),vai=lim((t-enx)/1.3),cor=mescla('#8fd0d4','#a07c58',.75*passa(t,enx,enx+.4)*(1-passa(t,fim-.5,fim)));
 azulejos();const B=oval(660,650,620,450);chao(B,[18,24],.25);forma(B,'#fbf3e0',{s:[-14,-20]});forma(oval(660,668,540,375),'#e3ebe2',{s:[22,26],sc:'rgba(60,120,120,.18)'});forma(oval(660,890,52,30),'#7d8c8a',{s:null});for(let i=-1;i<2;i++)forma(oval(660+i*24,890,7,10),'#2f4044',{w:0,s:null});
 // água: cai da torneira, bate nas mãos e escorre para o ralo
 if(abre>.02){const o=curva([[660,420],[660+14*Math.sin(t*4),620],[660-10*Math.sin(t*5),780],[660,892]]);fita(o,o.map((_,i)=>abre*(52+40*Math.sin(3.14*i/o.length)+5*Math.sin(i*.4-t*16))),cor);for(let i=0;i<5;i++)tinta(o.slice(...[0,.22].map(q=>Math.floor(((t*1.4+i*.2)%1*.78+q)*o.length))).map(p=>[p[0]-40+i*20,p[1]]),4,'rgba(255,255,255,.55)')}
 const pL=[mix(430,600,junto)-10*esf,mix(560,590,junto)+12*esf],pR=[mix(890,742,junto)+30*esf,mix(560,535,junto)-34*esf],sobe=(1-sai(t,ini-.25,ini+.25))*620,bal=.03*Math.sin(t*2.2)*(1-junto);
 const mE=()=>maoGrande(pL[0],pL[1]+sobe,3.1416-mix(1.36,.98,junto)+bal,3.3,'#c98a5e','#4fa6a4',{lado:-1,suja}),mD=()=>maoGrande(pR[0],pR[1]+sobe,-3.1416+mix(1.36,.86,junto)-bal,3.3,'#c98a5e','#4fa6a4',{suja,fecha:.3*junto});
 mE();if(t>sab-.35&&t<sab+1){const q=passa(t,sab-.35,sab+.1);em(mix(1250,690,q),mix(-80,470,q)+10*esf,1.25,mix(.9,-.5,q),()=>{const b=caixa(-88,-50,176,100,40);forma(b,'#e9a5a0',{s:[-8,-12]});forma(caixa(-58,-26,116,52,20),'#f3c4bd',{s:null,w:2.6})})}mD();
 if(suja>.5&&!esp)[[pL[0]+26,pL[1]-110],[pL[0]-44,pL[1]+34],[pR[0]-30,pR[1]-120],[pR[0]+40,pR[1]+20]].forEach((p,i)=>ovinho(p[0],p[1]+sobe,15,t+i*.3));
 if(esp>0)espuma(672,520,265,215,esp,vai,t+esf*.1,30);
 if(abre>.02){const y1=mix(430,392,junto),o=reta([[660,196],[660,y1]],0,12);cano(o.map((p,i)=>[p[0]+2.5*Math.sin(i*.7-t*22),p[1]]),64*abre,'#8fd0d4',{t:'#2f7b86',l:3.6});for(const k of[-14,8])tinta(reta([[660+k,215+((t*700+k*9)%90)],[660+k,275+((t*700+k*9)%90)]]),6,'rgba(255,255,255,.7)');
  for(let i=0;i<14;i++){const q=(t*2.3+hash(i))%1,g=-1.57+(hash(i+5)-.5)*2.6,v=230+160*hash(i+8);const X=660+Math.cos(g)*v*q,Y=y1+Math.sin(g)*v*q*.8+360*q*q;forma(oval(X,Y,8*(1-q*.5),11*(1-q*.5)),'#8fd0d4',{t:'#2f7b86',w:2.6,s:null})}}
 // a terra e os ovos vão embora pelo ralo
 if(t>enx)for(let i=0;i<22;i++){const q=(t-enx-.1-.9*hash(i))/.8;if(q>0&&q<1){const X=mix(480+360*hash(i+4),660,q*q),Y=mix(470+160*hash(i+14),888,q);i%4?torrao(X,Y,(7+8*hash(i+2))*(1-.5*q),i):ovinho(X,Y,13*(1-.4*q),t)}}
 // torneira
 cano(curva([[660,-60],[660,60],[660,150]]),104,'#c9d3d0',{l:5,luz:.5});forma(caixa(594,120,132,78,18),'#dfe6e2',{s:[-8,-12]});
 for(let i=0;i<9;i++){const q=(t*.35+hash(i))%1,a=esp*(1-vai);if(a>.3)bolhinha(330+680*hash(i+20)+20*Math.sin(t*2+i),520-430*q,14+18*hash(i+30),a*(1-q))}
 const f=passa(t,fim+.3,fim+.7);if(f>0)[[300,330,46],[545,250,34],[800,300,40],[1040,420,48],[250,610,30],[1085,690,34]].forEach(([a,b,r],i)=>estrela(a,b,r*f*(.72+.28*Math.sin(t*6+i*1.9))));
 const ic=[()=>{forma(caixa(-42,-44,26,54,5),PAPEL,{s:null,w:3.4});forma(curva([[-20,-2],[40,-4],[36,18],[14,30],[12,44],[-24,44],[-24,20]],1,4),PAPEL,{s:[-4,-4],w:3.4});cano(reta([[-16,-4],[40,-4]]),9,'#d9694f',{l:3})},
  ()=>{forma(curva([[-46,30],[-26,6],[0,0],[26,6],[46,30],[0,38]],1,4),'#7a4c31',{s:null,w:3.4});for(const k of[-1,1])forma(curva([[0,4],[k*10,-22],[k*34,-36],[k*26,-10]],1,4),'#5f9a62',{s:null,w:3});for(let i=0;i<4;i++)torrao(-22+15*i,22,4,i)},
  ()=>{for(const k of[-12,10])risco([[k,-26],[k+6*Math.sin(t*4+k),-38],[k,-50]],3.6,PAPEL);forma(curva([[-36,-14],[36,-14],[32,30],[-32,30]],1,4),'#d9694f',{s:[-5,-5],w:3.4});cano(reta([[-50,-4],[-38,-4]]),9,TINTA,{l:0});cano(reta([[38,-4],[50,-4]]),9,TINTA,{l:0});cano(reta([[-38,-16],[38,-16]]),9,PAPEL,{l:3})}];
 carta(1560,250,pula(t,d('banheiro')-.1),['Depois do','banheiro'],ic[0]);carta(1560,520,pula(t,d('terra')-.1),['Depois de','mexer na terra'],ic[1]);carta(1560,790,pula(t,d('antes')),['Antes de cozinhar','ou comer'],ic[2])}
window.cena_c15=t=>cortes(t,[[0,c15remedio],[diz('c15','O',1)-.12,c15corta],[diz('c15','Lave')-.2,c15lava]]);
