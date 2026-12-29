"""Turns the web export into bargin-landing/app: fixed file names (so each update replaces the last),
no folders starting with _ (GitHub Pages skips them), and a page for each address."""
import hashlib, json, os, re, shutil, glob
from PIL import Image
S='/home/claude/webapp'; O='/home/claude/site/app'
shutil.rmtree(O, ignore_errors=True); os.makedirs(O+'/files')
js=glob.glob(S+'/_expo/static/js/web/*.js'); assert len(js)==1, js
code=open(js[0]).read()
used={}
for p in glob.glob(S+'/assets/**/*', recursive=True):
    if not os.path.isfile(p): continue
    rel='assets/'+os.path.relpath(p,S+'/assets')
    if '/node_modules/' in rel or 'logo-glow' in rel or 'expo-logo' in rel: continue
    name=re.sub(r'\.[0-9a-f]{32}(?=\.)','',os.path.basename(rel))
    assert name not in used; used[name]=rel
    dst=f'{O}/files/{name}'
    if name=='icon.png': Image.open(p).convert('RGBA').resize((256,256),Image.LANCZOS).save(dst,optimize=True)
    else: shutil.copy(p,dst)
    n=code.count(rel); assert n, rel
    code=code.replace(rel,'files/'+name)
css=''.join(open(f).read() for f in sorted(glob.glob(S+'/_expo/static/css/*.css')))
open(O+'/files/app.js','w').write(code); v=hashlib.sha256(code.encode()).hexdigest()[:10]
Image.open(S+'/'+used['icon.png']).convert('RGBA').resize((192,192),Image.LANCZOS).save(O+'/files/icon-192.png',optimize=True)
Image.open(S+'/'+used['icon.png']).convert('RGBA').resize((512,512),Image.LANCZOS).save(O+'/files/icon-512.png',optimize=True)
json.dump({"name":"Bargin","short_name":"Bargin","start_url":"/app/","scope":"/app/","display":"standalone","background_color":"#0B1F3A","theme_color":"#0B1F3A",
 "icons":[{"src":"/app/files/icon-192.png","sizes":"192x192","type":"image/png"},{"src":"/app/files/icon-512.png","sizes":"512x512","type":"image/png"}]},open(O+'/manifest.webmanifest','w'))
html=f'''<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Bargin</title>
<meta name="description" content="Check what a Vinted or Depop listing could make you, in your browser.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#0B1F3A">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Bargin">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="manifest" href="/app/manifest.webmanifest">
<link rel="icon" href="/app/files/icon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/app/files/app.js?v={v}" as="script">
<style>{css}
html,body{{height:100%;margin:0;background:#0B1F3A;color-scheme:dark}}body{{overflow:hidden;font-family:system-ui,sans-serif}}#root{{display:flex;height:100%;flex:1}}
[role=dialog] div:focus-visible:not([role]){{outline:none}}input,textarea{{outline-color:#34D399}}*{{scrollbar-color:#2A4468 transparent}}
#wait{{margin:auto;text-align:center;color:#A9BBD6}}#wait img{{width:64px;height:64px;border-radius:17px;display:block;margin:0 auto 14px}}</style>
</head>
<body>
<div id="root"><div id="wait"><img src="/app/files/icon-192.png" alt="">Opening Bargin</div></div>
<noscript>Bargin needs JavaScript switched on.</noscript>
<script src="/app/files/app.js?v={v}" defer></script>
</body>
</html>
'''
for n in ('index','scan','tracking','history','explore','insights','reset-password'): open(f'{O}/{n}.html','w').write(html)
left=re.findall(r'_expo/static[^"\']{0,60}',code)[:3]; print('v',v,'left',left)
