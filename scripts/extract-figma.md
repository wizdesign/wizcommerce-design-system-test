# Re-running the Figma extraction

All extraction is **read-only** and runs through the figma-console MCP (Desktop Bridge plugin) with
`fileKey: "mYoU1DbajxHWwC58oSpPsS"`. Output lands in `design-data/components/<Name>.json` + `<Name>.png`.

## 1. Component data → JSON

Call `figma_execute` with `timeout: 280000` and the code below. Set `SET_IDS` (see the table in BRIEF.md §2).
The result is large, so the MCP saves it to a `tool-results/*.txt` file; split it with
`python3 scripts/split.py <that file>` (it handles both `{result:[…]}` and the padded `{result:{result:[…]}}` form).
The trailing `pad` makes sure the result always goes to a file instead of the chat.

```js
const SET_IDS = ['440:99', '736:13']; // component-set node ids
const vcache = {};
async function vname(id){ if(!id) return null; if(!(id in vcache)){ const v = await figma.variables.getVariableByIdAsync(id); vcache[id]= v? v.name : id;} return vcache[id]; }
async function bv(n,key){ const b=n.boundVariables&&n.boundVariables[key]; if(!b) return null; if(Array.isArray(b)) return Promise.all(b.map(x=>vname(x.id))); return vname(b.id); }
const hex=c=>'#'+[c.r,c.g,c.b].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('');
async function paints(arr){ if(!arr||arr===figma.mixed) return undefined; const out=[]; for(const p of arr){ if(p.visible===false) continue; if(p.type==='SOLID'){ const v = p.boundVariables&&p.boundVariables.color? await vname(p.boundVariables.color.id):null; out.push(v? (v+(p.opacity<1?'@'+Math.round(p.opacity*100)+'%':'')) : hex(p.color)+(p.opacity<1?'@'+Math.round(p.opacity*100):'')); } else if(p.type.startsWith('GRADIENT')){ const st=[]; for(const s of p.gradientStops){ const v=s.boundVariables&&s.boundVariables.color?await vname(s.boundVariables.color.id):hex(s.color)+'@'+Math.round(s.color.a*100); st.push(v+' '+Math.round(s.position*100)+'%'); } out.push(p.type+'('+st.join(',')+')'); } else out.push(p.type);} return out.length?out:undefined; }
async function ser(n, depth, showHidden){
  const o = {t:n.type, n:n.name};
  if(n.visible===false){ o.hidden=true; if(!showHidden) return o; }
  o.w=Math.round(n.width); o.h=Math.round(n.height);
  if('layoutMode' in n && n.layoutMode!=='NONE'){ o.al=[n.layoutMode[0], n.paddingTop,n.paddingRight,n.paddingBottom,n.paddingLeft, n.itemSpacing, n.primaryAxisAlignItems, n.counterAxisAlignItems, n.primaryAxisSizingMode, n.counterAxisSizingMode].join(' ');
    const pb=[]; for(const k of ['paddingTop','paddingRight','paddingBottom','paddingLeft','itemSpacing']){ const v=await bv(n,k); if(v) pb.push(k+'='+v);} if(pb.length) o.alv=pb.join(','); }
  if('layoutSizingHorizontal' in n) o.sz=n.layoutSizingHorizontal[0]+n.layoutSizingVertical[0];
  if('cornerRadius' in n && n.cornerRadius!==0){ o.r = n.cornerRadius===figma.mixed? [n.topLeftRadius,n.topRightRadius,n.bottomRightRadius,n.bottomLeftRadius].join(' '):n.cornerRadius; const rv=await bv(n,'topLeftRadius'); if(rv) o.rv=rv; }
  const f=await paints(n.fills); if(f) o.fill=f;
  const s=await paints(n.strokes); if(s){ o.stroke=s; o.sw=n.strokeWeight===figma.mixed?[n.strokeTopWeight,n.strokeRightWeight,n.strokeBottomWeight,n.strokeLeftWeight].join(' '):n.strokeWeight; if(n.strokeAlign!=='INSIDE') o.sa=n.strokeAlign; if(n.dashPattern&&n.dashPattern.length) o.dash=n.dashPattern.join(','); }
  if(n.effects&&n.effects.length){ o.fx = n.effectStyleId? (await figma.getStyleByIdAsync(n.effectStyleId))?.name : n.effects.filter(e=>e.visible).map(e=>e.type+' '+(e.offset?e.offset.x+','+e.offset.y:'')+' '+e.radius+' '+(e.spread||0)+' '+(e.color?hex(e.color)+'@'+Math.round(e.color.a*100):'')).join('; '); }
  if(n.opacity!==undefined && n.opacity<1) o.op=n.opacity;
  if(n.type==='TEXT'){ o.txt=n.characters.slice(0,60); o.ts = n.textStyleId && n.textStyleId!==figma.mixed ? (await figma.getStyleByIdAsync(n.textStyleId))?.name : (n.fontName!==figma.mixed? n.fontName.family+' '+n.fontName.style+' '+String(n.fontSize):'mixed'); if(n.textAlignHorizontal!=='LEFT') o.ta=n.textAlignHorizontal; delete o.w; }
  if(n.type==='INSTANCE'){ const m = await n.getMainComponentAsync(); if(m){ o.main = (m.parent&&m.parent.type==='COMPONENT_SET'? m.parent.name+'/'+m.name : m.name); } }
  if(['VECTOR','BOOLEAN_OPERATION','ELLIPSE','RECTANGLE','LINE','STAR','POLYGON'].includes(n.type)){ if(n.type==='ELLIPSE' && n.arcData && (n.arcData.innerRadius>0 || n.arcData.endingAngle-n.arcData.startingAngle<6.28)) o.arc=[n.arcData.startingAngle,n.arcData.endingAngle,n.arcData.innerRadius].map(x=>+x.toFixed(3)).join(' '); }
  else if('children' in n && depth<6 && !(n.type==='INSTANCE' && o.main && /icon|Icon|ph:|lucide|mdi/.test(o.main))) o.c = await Promise.all(n.children.map(c=>ser(c,depth+1,showHidden)));
  return o;
}
function flat(o, pre, out){ for(const [k,v] of Object.entries(o)){ if(k==='c'){ v.forEach(c=>flat(c, pre+'/'+c.n, out)); } else if(k!=='n') out[pre+'.'+k]=Array.isArray(v)?v.join('|'):v; } return out; }
const results=[];
for(const SET_ID of SET_IDS){
  const set = await figma.getNodeByIdAsync(SET_ID);
  let pg=set; while(pg.type!=='PAGE') pg=pg.parent; await pg.loadAsync();
  const defs={}; for(const [k,v] of Object.entries(set.componentPropertyDefinitions)) defs[k]={type:v.type, def:v.defaultValue, opts:v.variantOptions};
  const isSet = set.type==='COMPONENT_SET';
  const dv = isSet ? (set.defaultVariant || set.children[0]) : set;
  const base = await ser(dv,0,false); const bf = flat(base,'',{});
  const variants={};
  if(isSet) for(const ch of set.children){ if(ch===dv) continue; const f=flat(await ser(ch,0,false),'',{}); const diff={}; for(const k of new Set([...Object.keys(bf),...Object.keys(f)])) if(bf[k]!==f[k]) diff[k]= f[k]===undefined?'∅':f[k]; variants[ch.name]=diff; }
  // "04 Properties & code": TEXT nodes with import/export that mention the component
  const snippets = pg.findAll(n=>n.type==='TEXT' && /export default|import /.test(n.characters) && n.characters.includes(set.name)).map(t=>t.characters);
  results.push({name:set.name, id:set.id, page:pg.name.trim(), count:isSet?set.children.length:1, props:defs, defaultVariant:dv.name, default:base, defaultWithHidden: await ser(dv,0,true), variantDiffs:variants, snippets});
}
return {result: results, pad: 'x'.repeat(120000)};
```

JSON shape: `default` = full tree of the default variant; `variantDiffs[variantName]` = flattened
`/path.prop` keys that differ from the default (`∅` = removed). Inspect with
`python3 scripts/summ.py <Name>` (single-axis diffs) or `python3 scripts/rel.py <Name> <Axis> [filters…]`.

## 2. PNG of the component set

`figma_take_screenshot` with `nodeId: <set id>`, `scale: 1–2`. The bridge caps exports at 1568px, so big sets come out
scaled down. The MCP saves the image under `tool-results/mcp-figma-console-blob-*.png`; copy it to
`design-data/components/<Name>.png`. (`exportAsync({format:'SVG_STRING'})` on icons timed out the bridge, so icons use §3.)

## 3. Icons → SVG

Rebuild SVG from vector paths (no export call). Run on an icon instance, then put the results in a JSON
`{name:{w,svg}}` and run `python3 scripts/add-icons.py icons.json` (writes `packages/ui/src/icons/<name>.svg` + `<Pascal>Icon.tsx`).

```js
function svgOf(root){ const R=root.absoluteTransform; const parts=[];
  for(const v of root.findAll(n=>['VECTOR','ELLIPSE','RECTANGLE'].includes(n.type))){
    const T=v.absoluteTransform; const dx=+(T[0][2]-R[0][2]).toFixed(3), dy=+(T[1][2]-R[1][2]).toFixed(3);
    const st=v.strokes&&v.strokes.some(s=>s.visible!==false); const fi=v.fills!==figma.mixed&&v.fills&&v.fills.some(s=>s.visible!==false);
    if(!st&&!fi) continue;
    const d = v.type==='VECTOR'? v.vectorPaths.map(p=>p.data).join(' ') : v.fillGeometry[0].data;
    parts.push(`<path transform="translate(${dx} ${dy})" d="${d}"${fi?' fill="currentColor"':' fill="none"'}${st?` stroke="currentColor" stroke-width="${v.strokeWeight}" stroke-linecap="${v.strokeCap==='ROUND'?'round':'butt'}" stroke-linejoin="${String(v.strokeJoin).toLowerCase()}"`:''}/>`); }
  return {w:Math.round(root.width),h:Math.round(root.height),svg:parts.join('').replace(/(\d+\.\d{3})\d+/g,'$1')}; }
```

Icons were taken from the instances the atoms use (they are the same components as the Iconography page):
plus, info-circle, chevron-down, list-view, grid-view, view-similar, note-add, check, user, x, image, search, eye,
cart, actions, and the WizPilot mark.
