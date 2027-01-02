"""Começa um vídeo novo: copia a base da lombriga para videos/NN-nome/apoio, com a voz padrão já ligada.
Uso, dentro desta pasta: python novo.py 02-oxiuros
Vai só o que o vídeo pronto usa. A narração fica em completo/voz. Não copia fala, marcas, vídeo nem roteiro da lombriga."""
import pathlib,shutil,sys
A=pathlib.Path(__file__).resolve().parent;D=A.parent.parent/sys.argv[1]/'apoio'
if D.exists():sys.exit(f'{D} já existe: não mexi em nada')
BASE={'.':'exporta.py gera.py nomes.py foto.py leve.py capitulos.py','teste-estilo':'traco.js abertura.js cenas.js',
 'completo':'cena.html pecas.js parte1.js parte2.js parte3.js parte4.js montagem.js som.py confere.py',
 'serie':'marcas.js colecao.js inicio.js fim.js som.py','final':'cena.html montagem.js som.py','narracao-propria':'voz.py refaz.py'}
n=0
for p,l in BASE.items():
    d=D/('completo' if p=='narracao-propria' else p);(d if p=='.' else d/'voz').mkdir(parents=True,exist_ok=True)
    for a in l.split():
        shutil.copy(A/p/a,d/a);n+=1
        if p=='final':(d/a).write_text((A/p/a).read_text('utf8').replace('narracao-joao','completo'),'utf8',newline='')
shutil.rmtree(D/'teste-estilo/voz')
print(n,'arquivos em',D,'| agora escreva roteiro-completo.md')
