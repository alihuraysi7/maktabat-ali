import json
d=json.load(open('/home/claude/qf/data.json'))
for it in d['items']:
    for f in ['q','c']+[]:
        assert '<' not in it.get(f,'') and '&' not in it.get(f,''),it
    for o in it['o']: assert '<' not in o and '&' not in o
s=open('/home/claude/qf/template.html').read().replace('__DATA__',json.dumps(d,ensure_ascii=False))
import os;os.makedirs('/home/claude/maktabat-ali/quant-final',exist_ok=True)
open('/home/claude/maktabat-ali/quant-final/index.html','w').write(s)
