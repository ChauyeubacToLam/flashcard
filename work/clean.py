import json
from pathlib import Path
d=json.loads(Path('work/decks.json').read_text(encoding='utf8'))
keys=list(dict.fromkeys(w['term'] for x in d[:28] for w in x['words'] if not w['example']))
vals={}
lines=[x.split(' ',1) for x in Path('work/manual.txt').read_text(encoding='utf8').strip().splitlines()]
for (h,s),(next_h,_) in zip(lines,lines[1:]+[(None,None)]):
 k=keys[keys.index(h):keys.index(next_h) if next_h else len(keys)]
 if len(k)!=len(s.split('|')): print('ERROR',h,len(k),len(s.split('|')),k);continue
 vals.update(zip(k,s.split('|')))
assert len(vals)==len(keys)
vals.update({'about':'về, khoảng','for':'cho, dành cho','she':'cô ấy','but':'nhưng','were':'đã là, đã ở (quá khứ của be)','them':'họ (tân ngữ)','should':'nên','which':'cái nào','only':'chỉ','them':'họ, chúng (tân ngữ)'})
for x in d:
 for w in x['words']:
  if not w['example'] and w['term'] in vals:w['meaning']=vals[w['term']]
print(len(vals))
Path('work/decks.json').write_text(json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c'),encoding='utf8')

