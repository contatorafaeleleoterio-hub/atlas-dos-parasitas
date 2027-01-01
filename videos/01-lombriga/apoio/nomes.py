"""Avisa nome repetido entre os arquivos .js de uma cena. Na página tudo é global: um nome repetido derruba o desenho inteiro.
Uso: python nomes.py teste-estilo/traco.js completo/pecas.js completo/parte1.js ...   (os mesmos arquivos citados no cena.html)"""
import re,sys,collections
def nomes(p):
    s=open(p,encoding='utf-8').read();o=[];i=d=0;n=len(s)
    while i<n:
        c=s[i]
        if s[i:i+2]=='//':i=s.find('\n',i);i=n if i<0 else i;continue
        if s[i:i+2]=='/*':i=s.find('*/',i)+2;continue
        if c in '"\'`':
            j=i+1
            while s[j]!=c:j+=2 if s[j]=='\\' else 1
            i=j+1;continue
        if c in '([{':d+=1;o.append(' ') if d==1 else None
        elif c in ')]}':d-=1;o.append(c if d==0 and c=='}' else ' ') if d==0 else None
        elif d==0:o.append(c)
        i+=1
    t=''.join(o);r=set(re.findall(r'\bfunction\s+(\w+)',t))
    for m in re.finditer(r'\b(?:const|let|var)\s+([^;]*?)(?=;|\b(?:const|let|var|function)\b|$)',t):
        for q in m[1].split(','):
            k=re.match(r'\s*(\w+)\s*(=|$)',q)
            if k:r.add(k[1])
    return r
d=collections.defaultdict(list)
for p in sys.argv[1:]:
    for k in nomes(p):d[k].append(p.split('/')[-1])
print({k:v for k,v in d.items() if len(v)>1} or 'nenhum nome repetido')
