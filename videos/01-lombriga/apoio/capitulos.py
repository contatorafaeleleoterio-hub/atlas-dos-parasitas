"""Escreve os capítulos na folha do YouTube, com o tempo tirado da voz. O conteúdo começa aos 6 s, depois do início padrão.
Uso, dentro desta pasta: python capitulos.py PASTA_DA_VOZ "c01=Maior que uma régua" "c03=Como ela é" ... [--grava]
PASTA_DA_VOZ é a que tem marcas.js: completo (na lombriga, narracao-joao). Sem --grava, só mostra.
O primeiro capítulo é sempre 00:00 Abertura. O YouTube pede pelo menos 3, com 10 s ou mais cada."""
import json,pathlib,re,sys
A=pathlib.Path(__file__).resolve().parent;P,*N=[a for a in sys.argv[1:] if a!='--grava'];N=[a.split('=',1) for a in N]
L=json.loads(re.search(r'CENAS=(\[\[.*?\]\]);',(A/P/'marcas.js').read_text('utf8'))[1]);C={c:i for c,i,_ in L}
p=[0]+[int(C[c]+6) for c,_ in N];fim=int(L[-1][1]+L[-1][2]+21)
assert len(p)>2 and min(b-a for a,b in zip(p,p[1:]+[fim]))>=10,f'capítulo com menos de 10 s ou menos de 3 capítulos: {p}'
t='\n'.join(f'{s//60:02d}:{s%60:02d} {n}' for s,n in zip(p,['Abertura']+[n for _,n in N]));print(t)
if '--grava' in sys.argv:
    f=A/'publicacao-youtube.md';s=f.read_text('utf8');z,n=re.subn(r'(CAPÍTULOS\n).*?(\n\n)',lambda g:g[1]+t+g[2],s,count=1,flags=re.S);assert n,'a folha não tem o bloco CAPÍTULOS'
    f.write_text(z,'utf8',newline='')
