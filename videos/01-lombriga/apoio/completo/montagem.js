// ---------- montagem do vídeo completo. CENAS e MARCAS vêm de marcas.js (voz.py)
// segundo em que a palavra é dita, contado do início da cena. n = qual das repetições
const diz=(c,p,n=0)=>{const l=MARCAS[c].filter(m=>m[1]===p);if(!l[n])throw Error(`${c}: falta a palavra ${p} ${n}`);return l[n][0]};
const DUR=Object.fromEntries(CENAS.map(c=>[c[0],c[2]]));
// cenas do teste: o tempo novo vira o tempo antigo, passando pelas âncoras sem tranco
const ANCORA={
 abertura:[[0,0],[diz('abertura','boca'),1.645],[diz('abertura','pulmão'),2.88],[diz('abertura','intestino'),4.08],[diz('abertura','nome'),5.75],[diz('abertura','lombriga'),6.465],[diz('abertura','conhecer'),8.98],[diz('abertura','ponta'),10.29],[diz('abertura','ponta',1),10.71],[DUR.abertura,11.9]],
 c01:[[0,.1],[diz('c01','régua'),2.84],[diz('c01','Vive'),4.76],[diz('c01','gente'),5.75],[diz('c01','gente',1),7.78],[DUR.c01,10.3]],
 c06:[[0,10.35],[diz('c06','intestino'),12.18],[diz('c06','delgado'),12.76],[diz('c06','solta'),14.65],[diz('c06','músculos'),16.08],[diz('c06','levada'),17.28],[diz('c06','viver'),19.36],[diz('c06','anos'),20.82],[DUR.c06,22]],
 c09:[[0,22.1],[diz('c09','engole'),24.23],[diz('c09','ovo'),24.99],[diz('c09','Ele'),26.27],[diz('c09','mão'),27.22],[diz('c09','água'),28.84],[diz('c09','verdura'),29.43],[diz('c09','lavada'),30.13],[DUR.c09,31.5]]};
function antigo(c,t){const p=ANCORA[c],n=p.length-1,d=p.slice(1).map((q,i)=>(q[1]-p[i][1])/(q[0]-p[i][0])),m=p.map((_,i)=>i&&i<n?2*d[i-1]*d[i]/(d[i-1]+d[i]):d[i?n-1:0]);
 if(t>=p[n][0])return p[n][1]+(t-p[n][0])*m[n];let i=0;while(t>=p[i+1][0])i++;const h=p[i+1][0]-p[i][0],u=(t-p[i][0])/h;
 return p[i][1]*(1+2*u)*(1-u)**2+h*m[i]*u*(1-u)**2+p[i+1][1]*u*u*(3-2*u)+h*m[i+1]*u*u*(u-1)}
// passagem em círculo entre dois desenhos. p vai de 0 a 1
function iris(p,centro,sai_,entra){if(p>=1){x.save();entra();x.restore();return}x.save();sai_();x.restore();const r=1250*p*p+10;x.save();caminho(oval(...centro,r),1);x.clip();entra();x.restore();anel(...centro,r,16,OURO)}
const velha=(c,ini)=>t=>{t=antigo(c,t);let i=SECO.length-1;while(SECO[i][0]>t)i--;const[a,f]=SECO[i],ir=a>ini&&IRIS[a];iris(ir?lim((t-a)/ir[0]):1,ir&&ir[1],()=>SECO[i-1][1](t),()=>f(t))};
const rascunho=c=>t=>{x.fillStyle=PAPEL;x.fillRect(0,0,W,H);escrita(c+'  '+t.toFixed(1),960,540,120)};
const PRONTAS={abertura:t=>abertura(antigo('abertura',t)),c01:velha('c01',0),c06:velha('c06',10.35),c09:velha('c09',22.05)};
const desenha=c=>PRONTAS[c]||window['cena_'+c]||rascunho(c);
// entrada em círculo: só ao entrar ou sair do corpo. Nas outras, corte seco
const ENTRA={c06:[1150,654],c08:[960,540],c10:[960,540],c11:[960,540]};
window.quadro_=t=>{ferv=Math.floor(t*8);sem=0;E=1;x.setTransform(1,0,0,1,0,0);let i=CENAS.length-1;while(i&&CENAS[i][1]>t+1e-6)i--;const[c,a]=CENAS[i],k=t-a;
 iris(ENTRA[c]?lim(k/.5):1,ENTRA[c],()=>desenha(CENAS[i-1][0])(t-CENAS[i-1][1]),()=>desenha(c)(k));papel()};
