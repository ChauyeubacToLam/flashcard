from pathlib import Path
import json,re
def read(x):return Path('work',x).read_text(encoding='utf-8')
lex=json.loads(read('lex.json'))
decks=[]
v={}
def put(ex,name,pic,words):
 assert len(words)>=10,(name,len(words))
 decks.append(dict(exam=ex,name=name,pic=int(pic),words=words))
 v.update({w['term']:w for w in words})
def word(t,m,e=''):return dict(term=t,meaning=m,example=e)
for block in read('words.txt').strip().split('\n\n'):
 h,*rows=block.splitlines()
 put(*h.split('|'),[word(*r.split('|')) for r in rows])
corrections=dict(book='sách',English='tiếng Anh',class_='lớp học',study='học tập',review='ôn lại',recall='nhớ lại',focus='tập trung',habit='thói quen',curious='tò mò',ability='khả năng',problem='vấn đề',nature='thiên nhiên',interest='sự quan tâm · tiền lãi',industry='ngành công nghiệp',bill='hóa đơn',trade='thương mại',order='đơn đặt hàng',charge='khoản phí',train='tàu hỏa',present='trình bày · hiện tại',fly='bay',school='trường học',letter='lá thư · chữ cái',application='đơn xin · ứng dụng',essay='bài luận',education='giáo dục',salary='tiền lương',test='bài kiểm tra',holiday='kỳ nghỉ',key='chìa khóa',evidence='bằng chứng',classroom='phòng học',price='giá cả',water='nước',time='thời gian',information='thông tin',make='làm, tạo ra',good='tốt',will='sẽ · ý chí',right='bên phải · đúng',would='sẽ (trong câu giả định)',life='cuộc sống',people='người, mọi người',there='ở đó',just='vừa mới · chỉ',get='nhận được',been='phân từ quá khứ của be',has='có (ngôi thứ ba số ít)',had='đã có',their='của họ',back='trở lại · lưng',more='nhiều hơn',other='khác',after='sau',some='một vài',going='đang đi',can='có thể · lon',work='làm việc · công việc',use='sử dụng',apple='quả táo',bank='ngân hàng · bờ sông',light='ánh sáng · nhẹ',take='cầm, lấy',set='bộ · đặt',orange='quả cam · màu cam',teacher='giáo viên',learn='học',man='người đàn ông')
corrections.update({'you':'bạn, các bạn','the':'mạo từ xác định','are':'thì, là, ở (dạng của be)','it':'nó, điều đó','be':'thì, là, ở','is':'thì, là, ở','this':'này, cái này','class':'lớp học','that':'đó, cái đó · rằng','his':'của anh ấy','they':'họ','we':'chúng tôi, chúng ta','how':'như thế nào','if':'nếu','when':'khi nào','all':'tất cả','an':'một (mạo từ)','do':'làm','us':'chúng tôi, chúng ta (tân ngữ)','one':'một','no':'không','like':'thích · giống như','my':'của tôi','new':'mới','our':'của chúng ta','what':'cái gì','who':'ai','so':'vì vậy · rất','me':'tôi (tân ngữ)','off':'tắt · rời khỏi','out':'ra ngoài','know':'biết','now':'bây giờ','first':'đầu tiên','say':'nói','see':'nhìn thấy','last':'cuối cùng · vừa qua','go':'đi','most':'hầu hết','too':'cũng · quá','her':'của cô ấy · cô ấy (tân ngữ)','from':'từ','or':'hoặc','day':'ngày','was':'đã là, đã ở','also':'cũng','by':'bởi · bên cạnh','who':'ai','way':'con đường · cách thức','even':'thậm chí · chẵn','your':'của bạn','very':'rất'})
for w in list(lex):
 g=lex[w]
 parts=[p for p in g.split(' · ') if not re.search(r'(^[-+.)]|[({}]|[()]\s*$|^\w?\s*:|^thường|^dùng trong|^viết |^thì quá|^tiếng |ngôi (thứ|\d)|số (nhiều|ít) của|^xem |\.{3}|^dạng |^thể |^biến thể|^bất quy tắc|\bwik|\bcủa động từ)',p,re.I) and len(p)<=57 and p.count(')')==p.count('(')]
 if not parts: del lex[w]
 else:lex[w]=' · '.join(parts)[:118].strip(' ·')
lex.update(corrections)
for line in read('packs.txt').splitlines():
 e,n,i,ts=line.split('|');ws=[]
 for t in dict.fromkeys(ts.split()):
  if t in v:ws.append(v[t])
  elif t in lex:ws.append(word(t,lex[t]))
 put(e,n,i,ws)
# Expand each of the ten illustrated units with related terms.
extra=['conversation communication speaker dialogue group relationship communicate friend discuss chat friendly social culture audience confidence attention language express opinion community contact information listener misunderstanding meaning polite reply answer question discussion message agreement immigrant society participate public speak share idea local tradition volunteer connect media exchange argument meet present identity response conversation',
'knowledge learner school university academic teacher campus learn grade education writing student certificate presentation science study book scholarship exam skill course skill college topic research subject theory grammar project reading library tutor training mathematics essay history assignment graduate literacy attendance international tuition participate class review program lesson classroom practice',
'hotel guest train flight trip schedule journey guide travel visitor map local tourism route visit transport traffic baggage booking arrival seat delay arrival station reservation car passenger luggage airport ticket departure boarding tourist receipt foreign tour rental agency expense ride entrance taxi restaurant gate cancel terminal transfer vehicle insurance',
'office file manager document company staff employee assistant business organization schedule training project deadline team task work telephone client email message support equipment desk report form presentation secretary copy reception supply notice discuss agreement business solution presentation request sign printer cancel assistant feedback information date',
'planet energy environmental animal plant ocean natural nature atmosphere land water fuel waste recycle climate forest soil river wildlife greenhouse global emission protection protect pollution air clean damage species weather field preserve carbon oil power oxygen lake disease temperature risk region change threaten sea tree habitat',
'service food table breakfast meal waiter payment plate bill price juice restaurant reservation hotel drink seat meal lunch cost dinner fruit guest water eat meal coffee salad beverage dessert bread dish fish serve choice cook kitchen offer tip cash request taste salt rice meat coffee tea food',
'knowledge experiment study computer program digital computer data technology science development design information technology access automatic communication software internet equipment machine laboratory process technical system method modern user invention industry society test electricity machine result measurement application electronic engineering network change engineer analyze communication',
'staff employee employer job worker office position manager recruitment career apply work training opportunity candidate department education professional industry company employment business application team manager skill resume certificate reference performance experience ability letter knowledge responsible development offer requirement notice hire wage vacancy agreement work degree',
'health mental physical diet food sleep research illness doctor exercise disease medical life risk daily care treatment prevent support physical active medicine rest patient work study anxiety stress practice benefit time exercise habit training body mind balance healthy natural regular sport sleep reduce problem health activity energy',
'package service product supplier transport order payment price stock trade customer goods cost shipping purchase business industry freight sale retail store discount supply packaging store import contract merchandise company delivery service return letter sales charge distribute purchase mail transport policy production service delay price invoice tracking amount request package']
for d,terms in zip(decks,extra):
 ws=d['words'];seen={w['term'] for w in ws}
 for t in terms.split():
  if t in seen or t not in lex:continue
  seen.add(t);ws.append(v.get(t,word(t,lex[t])))
  if len(ws)>=36:break
put('Đời sống','Tết Việt & gia đình',4,[word(*r.split('/')) for r in 'Lunar New Year/Tết Nguyên đán;peach blossom/hoa đào;lucky money/tiền mừng tuổi;family reunion/sự đoàn tụ gia đình;sticky rice/gạo nếp;kumquat tree/cây quất;ancestor/tổ tiên;red envelope/phong bao lì xì;fireworks/pháo hoa;New Year’s Eve/đêm giao thừa;apricot blossom/hoa mai;wish/lời chúc;festival/lễ hội;tradition/truyền thống;celebrate/ăn mừng;spring/mùa xuân;greeting/lời chào;relative/họ hàng;ritual/nghi lễ;fortune/vận may'.split(';')])
for cat,defs in [('IELTS','a double-edged sword/con dao hai lưỡi;on the same page/có cùng cách hiểu;once in a blue moon/rất hiếm khi;the tip of the iceberg/phần nổi của tảng băng;broaden your horizons/mở rộng tầm nhìn;a piece of cake/việc rất dễ;out of the blue/bất ngờ;get the hang of/dần thành thạo;learn by heart/học thuộc lòng;in the long run/về lâu dài;break the ice/phá tan sự ngại ngùng;under the weather/cảm thấy không khỏe'),('TOEIC','on track/đúng tiến độ;call it a day/dừng làm việc hôm nay;get down to business/bắt tay vào việc;cut costs/cắt giảm chi phí;in charge of/phụ trách;meet a deadline/hoàn thành đúng hạn;keep in touch/giữ liên lạc;out of stock/hết hàng;in advance/trước thời hạn;at short notice/báo trước rất gấp;on behalf of/thay mặt cho;follow up/theo dõi tiếp')]:
 put(cat,'Thành ngữ & cụm từ',0,[word(*r.split('/')) for r in defs.split(';')])
allwords=[word(t,m) for t,m in lex.items() if re.fullmatch('[a-z]{3,19}',t) and len(m)<86 and not re.search('^([A-Za-z] |\\d)|\\b(dục|gái điếm|giết|tình dục|tục tĩu|thô tục|tinh dịch|cứt|đái|ỉa|chửi|địt|đĩ|khốn nạn|lồn)\\b|[\\[\\]{}]|[;:]$',m,re.I)]
print('Candidates:',len(allwords))
for i in range(36):
 batch=allwords[i*500:i*500+500];cat=['Nền tảng','Mở rộng','Chuyên sâu'][0 if i<6 else 1 if i<18 else 2]
 put(cat,'Từ '+f'{i*500+1:,} – {(i+1)*500:,}'.replace(',','.'),i%6,batch)
print(len(decks),sum(len(d['words']) for d in decks),len(v))
print([(d['exam'],d['name'],len(d['words'])) for d in decks[:31]])
Path('work/decks.json').write_text(json.dumps(decks,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c'),encoding='utf8')
