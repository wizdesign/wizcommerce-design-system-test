# For every Figma doc snippet, check each prop used on <WizX ...> exists on WizXProps (or is a native/ARIA attr).
import json, glob, re
dts = open('packages/ui/dist/index.d.ts').read()
NATIVE = {'key', 'ref', 'id', 'role', 'tabIndex', 'onClick', 'onChange', 'onBlur', 'onKeyDown', 'disabled', 'value', 'name', 'checked', 'placeholder', 'required', 'type', 'loading', 'className', 'style', 'children', 'src', 'alt', 'readOnly'}
bad = []
ok = 0
snips = 0
checked = set()

for f in sorted(glob.glob('design-data/components/*.json')):
    d = json.load(open(f))
    name = d['name']

    # Figma names are not always the React names ("Graph Lines" -> WizGraphLines).
    names = [name]
    react_name = 'Wiz' + re.sub(r'\s+', '', name)
    if react_name not in names:
        names.append(react_name)

    props = set()
    for candidate in names:
        m = re.search(r'interface %sProps[^{]*\{(.*?)\n\}' % re.escape(candidate), dts, re.S)
        if m:
            props = set(re.findall(r'^\s+(\w+)\??:', m.group(1), re.M))
            checked.add(candidate)
            break

    for s in d['snippets']:
        for candidate in names:
            for tag in re.finditer(r'<%s\b(.*?)/?>' % re.escape(candidate), s, re.S):
                snips += 1
                body = re.sub(r'\{[^{}]*(\{[^{}]*\}[^{}]*)*\}', '{}', tag.group(1))
                # Ignore words inside string/template literals and trailing comments.
                body = re.sub(r'"[^"]*"|\'[^\']*\'|`[^`]*`', '""', body)
                body = re.sub(r'//.*', '', body)
                for a in re.findall(r'(?:^|\s)([a-zA-Z][\w-]*)(?==|\s|$)', body):
                    if a.startswith(('aria-', 'data-')) or a in NATIVE or a in props:
                        ok += 1
                        continue
                    bad.append(f'{candidate}: snippet prop "{a}" not in {candidate}Props')

print(f'{snips} snippet usages, {ok} props matched, {len(checked)} component types found')
print('\n'.join(sorted(set(bad))) or 'all snippet props supported')
