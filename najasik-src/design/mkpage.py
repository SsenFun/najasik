import json,sys
src,title,h1,lead,outp=sys.argv[1:6]
desc=json.loads(sys.argv[6])
d=json.load(open(src))
order=[k for k in d if k!='cur']+['cur']
cells=''
for k in order:
    r=d[k];tag='지금 버전' if k=='cur' else '시안 '+k
    cells+=f'''<article{' class="cur"' if k=='cur' else ''}><header><span class="no">{tag}</span><h2>{r['name'] if k!='cur' else '현재 디자인'}</h2></header><p class="ds">{desc.get(k,'비교용으로 넣었어요.')}</p><div class="grid">'''
    for q,lab in (('out_day','집 밖 · 낮'),('out_night','집 밖 · 밤'),('in_day','집 안 · 낮'),('in_night','집 안 · 밤')):
        cells+=f'<figure><img src="{r[q]}" alt="{lab}"><figcaption>{lab}</figcaption></figure>'
    cells+='</div></article>'
html=f'''<title>{title}</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>
:root{{--bg:#1b1d3a;--fg:#f4ecd8;--card:#262a5a;--edge:#0f1028;--muted:#b8bcd8;--gold:#ffd84a}}
body{{background:var(--bg);color:var(--fg);font-family:system-ui,sans-serif;padding-block:20px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}}
h1{{font-size:18px;margin:0 0 6px}}.lead{{color:var(--muted);margin:0 0 16px;font-size:13px;line-height:1.5;max-width:65ch}}
.list{{display:grid;gap:16px;max-width:1100px}}article{{background:var(--card);box-shadow:0 0 0 2px var(--edge);padding:12px}}article.cur{{opacity:.85}}
header{{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}}header h2{{font-size:16px;margin:0;color:var(--gold)}}.no{{font-size:11px;background:var(--edge);color:var(--muted);padding:2px 6px}}
.ds{{margin:6px 0 10px;font-size:13px;color:var(--muted);line-height:1.5;max-width:70ch}}
.grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:8px}}figure{{margin:0}}img{{width:100%;image-rendering:pixelated;display:block;box-shadow:0 0 0 2px var(--edge)}}figcaption{{font-size:12px;color:var(--muted);padding-top:4px}}
</style>
<h1>{h1}</h1><p class="lead">{lead}</p><div class="list">{cells}</div>'''
open(outp,'w').write(html)
