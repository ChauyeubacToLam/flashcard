from pathlib import Path
from base64 import b64encode
import re
def read(name):return Path('work',name).read_text(encoding='utf8')
folder=Path('work/node_modules/@fontsource/be-vietnam-pro')
css='/* '+(folder/'LICENSE').read_text(encoding='utf8')+' */\n'
for weight in [400,600,700,800]:
 for part in (folder/f'{weight}.css').read_text().split('/* '):
  if not part or 'latin-ext' in part:continue
  b=b64encode((folder/re.search(r'url\(([^)]+woff2)\)',part)[1]).read_bytes()).decode()
  css+='/* '+re.sub(r'src: [^;]+;',f"src:url(data:font/woff2;base64,{b}) format('woff2');",part)
for name,out in [('app','Lat-Tu'),('guide','So-tay-demo')]:
 if Path('work',name+'.html').exists():
  s=read(name+'.html').replace('@@art',read('cat.svg')).replace('@@font',css).replace('@@js',read('app.js'))
  if name=='guide':s=s.replace('@@prompt',read('prompt.txt'))
  Path('outputs',out+'.html').write_text(s,encoding='utf8')
if Path('work/prompt.txt').exists():Path('outputs/Prompt.txt').write_text(read('prompt.txt'),encoding='utf-8-sig')
