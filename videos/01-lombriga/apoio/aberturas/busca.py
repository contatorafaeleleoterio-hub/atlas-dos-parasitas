"""Lista os vídeos mais vistos do assunto. Troque as buscas em Q pelo parasita novo. Uso: python busca.py lista.json"""
import yt_dlp,json,sys
from concurrent.futures import ThreadPoolExecutor as T
Q=['lombriga','ascaris lumbricoides','lombriga animação','vermes no corpo humano','parasitas que vivem dentro de você','parasita intestinal o que acontece no seu corpo','verme intestino documentário','o que acontece se você tiver vermes',
'ascaris lumbricoides animation','parasitic worms inside human body','roundworm infection animation','parasite inside you explained','tapeworm animation','most terrifying parasites','what happens when you have a parasite','lombriz intestinal animación','parásitos intestinales que pasa en tu cuerpo']
def b(q):
    o=dict(quiet=True,no_warnings=True,extract_flat=True,skip_download=True)
    try:
        with yt_dlp.YoutubeDL(o) as y:return q,y.extract_info(f'ytsearch25:{q}',download=False)['entries']
    except Exception as e:return q,[]
v={}
with T(5) as p:
    for q,es in p.map(b,Q):
        print(q,len(es),file=sys.stderr)
        for e in es:
            if e.get('view_count'):v[e['id']]=(e['view_count'],e.get('duration'),e.get('channel'),e.get('title'),q)
r=sorted(v.items(),key=lambda k:-k[1][0])
json.dump(r,open(sys.argv[1],'w',encoding='utf8'),ensure_ascii=False)
for i,(a,b_,c,d,q) in r[:75]:print(f'{i} {a/1e6:.2f}M {int(b_ or 0)}s | {c} | {d}')
