# usage: rel.py Name Axis  -> for each variant, diff vs same variant with Axis=default (dedup across others)
import json,sys
d=json.load(open(f'design-data/components/{sys.argv[1]}.json'))
axis=sys.argv[2]; filt=sys.argv[3:] 
defv=d['props'][axis]['def']
def parse(n): return dict(p.split('=',1) for p in n.split(', '))
def name(p): return ', '.join(f'{k}={v}' for k,v in p.items())
base_flat={}
def flat(o,pre,out):
    for k,v in o.items():
        if k=='c':
            for c in v: flat(c,pre+'/'+c['n'],out)
        elif k!='n': out[pre+'.'+k]='|'.join(map(str,v)) if isinstance(v,list) else v
    return out
bf=flat(d['default'],'',{})
def full(n):
    if n==d['defaultVariant']: return dict(bf)
    f=dict(bf); 
    for k,v in d['variantDiffs'][n].items():
        if v=='∅': f.pop(k,None)
        else: f[k]=v
    return f
names=[d['defaultVariant']]+list(d['variantDiffs'])
seen={}
for n in names:
    p=parse(n)
    if p[axis]==defv: continue
    if any(f not in n for f in filt): continue
    q=dict(p); q[axis]=defv; 
    if name(q) not in names: continue
    a=full(name(q)); b=full(n)
    diff={k:b.get(k,'∅') for k in set(a)|set(b) if a.get(k)!=b.get(k) and not k.endswith('.w')}
    key=p[axis]+' '+json.dumps(diff,sort_keys=True,ensure_ascii=False)
    others={k:v for k,v in p.items() if k!=axis}
    seen.setdefault(key,[]).append(','.join(others.values()))
for k,v in seen.items(): print(k[:900],'\n    <-',v[:6],len(v))
