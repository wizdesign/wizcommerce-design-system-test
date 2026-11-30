# For every Figma doc snippet, check each prop used on <WizX ...> exists on WizXProps (or is a native/ARIA attr).
import json,glob,re
dts=open('packages/ui/dist/index.d.ts').read()
NATIVE={'key','ref','id','role','tabIndex','onClick','onChange','onBlur','onKeyDown','disabled','value','name','checked','placeholder','required','type','loading','className','style','children','src','alt','readOnly'}
bad=[];ok=0;snips=0
for f in sorted(glob.glob('design-data/components/*.json')):
    d=json.load(open(f)); name=d['name']
    m=re.search(r'interface %sProps[^{]*\{(.*?)\n\}'%re.escape(name), dts, re.S)
    props=set(re.findall(r'^\s+(\w+)\??:', m.group(1), re.M)) if m else set()
    for s in d['snippets']:
        for tag in re.finditer(r'<%s\b(.*?)/?>'%re.escape(name), s, re.S):
            snips+=1
            body=re.sub(r'\{[^{}]*(\{[^{}]*\}[^{}]*)*\}','{}',tag.group(1))
            for a in re.findall(r'(?:^|\s)([a-zA-Z][\w-]*)(?==|\s|$)', body):
                if a.startswith(('aria-','data-')) or a in NATIVE or a in props: ok+=1; continue
                bad.append(f'{name}: snippet prop "{a}" not in {name}Props')
print(f'{snips} snippet usages, {ok} props matched'); print('\n'.join(sorted(set(bad))) or 'all snippet props supported')
