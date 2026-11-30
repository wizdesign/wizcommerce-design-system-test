import json,sys,re
src=sys.argv[1]; raw=open(src).read()
try: d=json.loads(raw)
except Exception:
    raw=raw[raw.index('{'):]; d=json.loads(raw)
if isinstance(d,list): d=json.loads(d[0]['text'])
r=d.get('result',d)
out=f"design-data/components/{r['name']}.json"
json.dump(r,open(out,'w'),indent=1,ensure_ascii=False); print(out, len(json.dumps(r)))
