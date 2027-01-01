// Cartão só do teste: no vídeo final entra aqui o miolo já aprovado. Os 14 quadros de miolo/ saem do vídeo aprovado.
const MIOLO=[...Array(14)].map((_,i)=>{const m=new Image();m.src='miolo/'+i+'.jpg';return m});
function cartao(t){x.fillStyle='#082a33';x.fillRect(0,0,W,H);const w=520,h=292.5,p=w+26;
 [[36,1],[H-36-h,-1]].forEach(([y,d],l)=>{for(let i=0;i<7;i++){const X=-470+i*p+d*(t-.9)*90;x.save();x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=18;x.drawImage(MIOLO[l*7+i],X,y,w,h);x.restore();x.strokeStyle=PAPEL;x.lineWidth=5;x.strokeRect(X,y,w,h)}});
 escrita('Aqui entra o vídeo que você já aprovou',W/2,545,70,PAPEL,{a:1});escrita('3 min 26 s, sem a parte do final antigo',W/2,632,46,OURO,{a:1})}
