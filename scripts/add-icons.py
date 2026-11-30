# add-icons.py icons.json -> packages/ui/src/icons/<name>.svg + <Pascal>Icon.tsx, updates index.ts
import json,sys,re,os
D='packages/ui/src/icons'
icons=json.load(open(sys.argv[1]))
idx=open(f'{D}/index.ts').read()
for name,spec in icons.items():
    w=spec['w']; body=spec['svg']
    comp=''.join(p.capitalize() for p in name.split('-'))+'Icon'
    open(f'{D}/{name}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{w}" viewBox="0 0 {w} {w}" fill="none">{body}</svg>\n')
    b=body
    for a in ['stroke-width','stroke-linecap','stroke-linejoin','fill-rule','clip-rule']:
        b=b.replace(a+'=', re.sub(r'-([a-z])',lambda m:m.group(1).upper(),a)+'=')
    open(f'{D}/{comp}.tsx','w').write(f'import {{ createIcon }} from "./Icon";\n\n/** Figma icon "{name}" ({w}×{w}). */\nexport const {comp} = createIcon("{comp}", {w}, (\n  <>{b}</>\n));\n')
    line=f'export {{ {comp} }} from "./{comp}";'
    if line not in idx: idx=line+'\n'+idx
    print(comp)
open(f'{D}/index.ts','w').write(idx)
