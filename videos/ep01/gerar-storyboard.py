from pathlib import Path
import re,json
src=next(Path('.').glob('*V2.md')).read_text(encoding='utf-8-sig')
takes=re.findall(r'### (T\d+) · (.*?) · (\d+) s .*?\n\n> (.*?)\n.*?\*\*Prompt (.)\*\* — (.*?)\n\n\*\*Tela\*\* — (.*?)\.\n',src,re.S)
assert len(takes)==22
d=Path('diagramas');d.mkdir(exist_ok=True)
a='#5de2d6';g='#ffc670';w='#fff4dd';b='#0a2833'
def t(x,y,s,size=34,c=w):
 return f'<text x="{x}" y="{y}" font-size="{size}" fill="{c}">{s}</text>'
def line(coords,c=a,width=6):
 return f'<path d="{coords}" stroke="{c}" stroke-width="{width}" fill="none" stroke-linecap="round"/>'
def box(x,y,h,l,c):
 return f'<rect x="{x}" y="{y}" width="{l}" height="{h}" rx="14" fill="{c}" fill-opacity=".1" stroke="{c}" stroke-width="3"/>'
def dot(x,y,r,c,fill):
 return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{c}" stroke-width="3"/>'
def card(x,y,title,v,c):
 return box(x-180,y,180,360,c)+t(x,y+55,title,32)+t(x,y+143,v,65,c)
def bug(x,y):
 return f'<g transform="translate({x} {y})">'+line('M-75 -10L-115 -30M-75 10L-115 30M-10 0L-60 -48L-99 -12M-10 0L-60 48L-99 12M5 0L0 -44M5 0L0 44M25 0L55 -38M25 0L55 38M50 0Q94 -38 132 -36M50 0Q98 14 132 3',w,5)+f'<ellipse cx="-20" rx="60" ry="24" fill="{w}"/>'+dot(47,0,20,g,g)+'</g>'
def draw(i,title,body):
 s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" font-family="Segoe UI,Arial" font-weight="600" text-anchor="middle"><rect width="960" height="540" fill="{b}"/>'+t(480,75,title,46)+body+t(480,512,'ESQUEMA SEM ESCALA',21,a)+'</svg>'
 (d/f'T{i:02}.svg').write_text(s,encoding='utf8')
draw(5,'Dois modos de vida',line('M480 130V430',w,2)+line('M92 278 Q164 109 391 226 Q288 361 92 278Z',g,4)+bug(230,235)+box(530,140,206,380,a)+line('M560 196 C850 110 977 302 738 243 S535 350 864 307',g,7)+t(240,414,'Nemobius sylvestris',31)+t(720,414,'Paragordius tricuspidatus',30))
pool=box(590,127,308,310,a)+t(745,295,'Água',42,a)+bug(182,275)
draw(6,'Piscina · 71 grilos',pool+line('M186 179H590M186 164V194M590 164V194',g)+t(383,157,'2 m',32,g)+dot(287,392,29,w,b)+line('M287 371V392L304 400',w,4)+t(438,404,'até 15 min'))
draw(7,'Quem entrou na piscina?',card(265,173,'Sem verme','4/30',a)+card(695,173,'Com verme','?/41',g))
draw(8,'Dos 41 com verme',card(265,173,'Entraram','20/41',a)+card(695,173,'Ficaram fora','21/41',g))
draw(9,'Onde surgiu a diferença?',pool+t(334,170,'Caminho')+line('M99 380H535',w)+line('M590 140V420',g,11)+t(588,465,'Borda',32,g))
Y=line('M480 438V302L255 188M480 302L705 188',w,25)+box(151,111,86,208,a)+box(601,111,86,208,g)+t(255,165,'Água',35,a)+t(705,165,'Seco',35,g)
draw(10,'Novo teste · 34 grilos',Y)
draw(11,'Qual caminho?',Y+t(227,402,'Com verme · 16',32,g)+t(724,402,'Sem verme · 18',32,a))
draw(12,'Escolha do ramo', line('M663 224V184L560 118M663 184L766 118',w,15)+dot(560,118,16,a,a)+dot(766,118,16,g,g)+t(245,292,'Grupo',27)+t(560,292,'Água',32,a)+t(766,292,'Seco',32,g)+line('M105 308H855',w,2)+''.join(t(245,y,label)+t(560,y,n,45,a)+t(766,y,m,45,g) for y,label,n,m in [(365,'Com verme',8,8),(444,'Sem verme',12,6)]))
for i in [13,14,15]:
 body=''
 for y,n,label,c in [(208,12,'Sem verme',a),(363,8,'Com verme',g)]:
  hidden=i==14 and n==8
  v=str(n) if i==13 else ('?/8' if hidden else '1/12' if n==12 else '8/8')
  body+=t(173,y+10,label,32)+t(810,y+15,v,49,c)
  for k in range(n):
   filled=i>13 and not hidden and (n==8 or k==0)
   body+=dot(345+53*(k%(n//2)),y-25+50*(k//(n//2)),17,c,c if filled else b)
  if hidden:body+=box(315,309,108,221,g)
 draw(i,'Ramo com água · 20 grilos' if i==13 else 'Quantos entraram na água?',body+t(480,465,'Só o ramo com água' if i!=13 else 'Chegar ao ramo ≠ entrar na água',28))
draw(17,'Laboratório · luz refletida',dot(270,350,116,w,'#061319')+bug(270,190)+t(270,363,'Esfera',32)+line('M515 300H858',w,10)+line('M849 133L674 291L415 188',g,7)+line('M450 183L415 188L436 217',g)+t(716,137,'Lâmpada',28)+t(687,356,'Folha de alumínio',30)+t(685,405,'horizontal',26,a))
draw(18,'Com verme · tendência do grupo',bug(208,261)+line('M372 259H685M647 223L685 259L647 295',g,12)+box(738,181,160,115,g)+t(793,398,'Luz refletida',30,g)+t(428,435,'Direção média',30))
draw(19,'Após a saída do verme',card(265,145,'Avaliação','20 h',a)+card(695,145,'Avaliação','35 h',g)+t(480,420,'Sem atração detectada',39))
Path('dados.js').write_text('const takes='+json.dumps(takes,ensure_ascii=False,indent=1),encoding='utf8')
