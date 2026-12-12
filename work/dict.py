import json,re,sys,collections
from pathlib import Path
sys.path.insert(0,'work/lib')
import wordfreq
freq={w:i for i,w in enumerate(wordfreq.top_n_list('en',200000))}
words={}
ban=re.compile(r'fuck|piss|bitch|bastard|cunt|sexy?|shit|penis|porn|naked|nude|vagina|dick|pussy|cocaine|whore|condom|breast|nigg|asshole|anal$|rape$|slut$|fag$|cock$|damn$|tình dục|thô tục|tục tĩu|dương vật|giao cấu|âm hộ|khiêu dâm|chửi|bộ phận sinh dục|vú\b|hiếp dâm',re.I)
for row in open('work/wiki.jsonl',encoding='utf8'):
 d=json.loads(row)
 w=d['word']
 if d['pos'] not in ['noun','adj','adv','verb','prep','conj','pron','intj','det','num'] or not re.fullmatch('[a-z][a-z -]{1,29}',w) or ban.search(w):continue
 for sense in d.get('senses',[]):
  g=' '.join(sense.get('glosses',[])).strip(' .')
  if sense.get('form_of') or sense.get('alt_of') or not 2<=len(g)<=80 or not re.search('[^\\x00-\\x7f]',g) or re.search('^(xem|dạng |như |quá khứ|viết tắt|số nhiều|số ít|biến thể|so sánh hơn|từ viết|cách viết|ngôi thứ|phân từ|danh động|động từ|viết khác|cũng như|chia động)|[={}<>#]|\\b(tiếng lóng|số nhiều của|viết tắt của|từ cổ)\\b',g,re.I) or ban.search(g):continue
  if w not in words:words[w]=[]
  if g not in words[w] and len(words[w])<2:words[w].append(g)
  if len(words[w])==2:break
out={w:' · '.join(words[w]) for w in sorted(words,key=lambda w:freq.get(w,1e8))}
Path('work/lex.json').write_text(json.dumps(out,ensure_ascii=False),encoding='utf8')
print(len(out),len([w for w in out if w in freq]),list(out.items())[:20],list(out.items())[15600:15605])
