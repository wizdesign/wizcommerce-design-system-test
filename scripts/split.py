import json,sys
raw=open(sys.argv[1]).read(); d=json.loads(raw[raw.index('{'):])
for r in d['result']:
    json.dump(r,open(f"design-data/components/{r['name'].replace(' ','')}.json",'w'),indent=1,ensure_ascii=False); print('saved',r['name'])
