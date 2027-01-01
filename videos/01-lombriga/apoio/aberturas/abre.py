"""Mostra o que é dito nos primeiros 32 s, pela legenda. Uso: python abre.py falas.json ID1 ID2 ..."""
import yt_dlp,json,sys,random
from concurrent.futures import ThreadPoolExecutor as T
ids=sys.argv[2:]
def b(i):
    o=dict(quiet=True,no_warnings=True,skip_download=True,ignore_no_formats_error=True)
    try:
        with yt_dlp.YoutubeDL(o) as y:
            d=y.extract_info(f'https://www.youtube.com/watch?v={i}',download=False)
            l=(d.get('language') or '')[:2];a=d.get('automatic_captions') or {};s=d.get('subtitles') or {}
            op=[(s,k) for k in s if l and k.startswith(l)]+[(a,k) for k in a if k.endswith('-orig')]+[(a,k) for k in a if l and k.startswith(l)]+[(s,k) for k in s if k[:2] in('pt','en','es')]
            if not op:return i,d['title'],l,'SEM LEGENDA'
            f,k=op[0];u=[q['url'] for q in f[k] if q['ext']=='json3'][0]
            j=json.loads(y.urlopen(u).read());o=[]
            for e in j['events']:
                t=''.join(q.get('utf8','') for q in e.get('segs',[])).strip()
                if t and e['tStartMs']<32000:o.append(f"[{e['tStartMs']/1000:.0f}]{t}")
            return i,d['title'],k,' '.join(o)
    except Exception as e:return i,'?','?','ERRO '+str(e)[:150]
with T(4) as p:r=list(p.map(b,ids))
json.dump(r,open(sys.argv[1],'w',encoding='utf8'),ensure_ascii=False)
for q in r:print(f'## {q[0]} | {q[1]} | {q[2]}\n{q[3][:900]}\n')
