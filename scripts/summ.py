# summ.py Name [maxlen]: props, default tree, and single-axis diffs from the default variant
import json,sys
d=json.load(open(f'design-data/components/{sys.argv[1]}.json')); L=int(sys.argv[2]) if len(sys.argv)>2 else 700
print('##',d['name'],d['count'],'variants; default:',d['defaultVariant'])
print('props:',json.dumps({k:(v['def'],v.get('opts')) for k,v in d['props'].items()}))
def strip(o):
    o={k:v for k,v in o.items()}
    if 'c' in o: o['c']=[strip(c) for c in o['c']]
    return o
print('default:',json.dumps(d['default'],separators=(',',':'))[:L*3])
P=lambda n: dict(p.split('=',1) for p in n.split(', ')) if '=' in n else {}
dp=P(d['defaultVariant'])
for n,diff in d['variantDiffs'].items():
    p=P(n); ch=[k for k in p if p[k]!=dp.get(k)]
    if len(ch)==1: print(' *',ch[0],'=',p[ch[0]],json.dumps({k:v for k,v in diff.items() if not k.endswith('.w')},separators=(',',':'),ensure_ascii=False)[:L])
for s in d['snippets']: print('snippet:',s[:1500])
