exec(open('work/build.py',encoding='utf8').read().split('for name,out')[0])
def write(f,s):Path('outputs',f).write_text(s,encoding='utf8')
a=read('app.html')
brand=a[a.index('<div class="logo">'):a.index('<div class="date">')].strip()
shell=read('shell.html').replace('@@brand',brand).replace('<header>','<header>'+brand.replace('class="logo"','class="logo" id="mobileBrand"')).replace('id="search"','id="search" aria-label="Tra từ điển"')
shell=shell.replace('<div id="categories">','''<div class="libbar"><input id="deckQuery" aria-label="Tìm bộ thẻ" placeholder="Tìm chủ đề hoặc từ trong bộ…"><button id="import" class="outline">Nhập bộ thẻ</button></div><div id="categories">''')
a=a[:a.index('<div class="wrap">')]+shell+a[a.index('<section id="study"'):]
a=a.replace('</style>',read('style.css')+"""
body[data-page=dashboard] .libbar{display:none}.speak{color:#2a60bd;padding:0;width:40px;min-height:36px;vertical-align:middle}.entry strong{margin-right:6px}#reader .soundrow{display:flex;justify-content:center;margin-top:8px}#studyCard{margin-top:5px}.entry:nth-child(40n){border:0}.groupTitle{line-height:1.4}#mobileHelp{font-size:13px;color:#345caa}#deckmeta{overflow-wrap:anywhere}#deckTitle{overflow-wrap:anywhere}#categories{align-items:center}body[data-page=library] #categories{padding-top:3px}#intro{gap:6px}.deckCard{align-self:stretch}#intro #play{flex:none}#side .logo svg{width:40px}#games .choice span{min-width:0}#pool{max-width:100%}.tipline{font-size:14px;color:var(--muted);margin:6px 0 15px}#answers .choice b{flex-shrink:0}
@media(max-width:560px){#mobileHelp{padding:0 4px}footer{flex-wrap:wrap}.deckMeta{white-space:normal}body[data-page=library] #play{display:none}#decks .groupTitle small{font-size:12px}.detail strong{line-height:1.32}.libbar{display:grid;grid-template-columns:1fr auto}.libbar input{min-width:0;font-size:14px}.libbar button{font-size:13px}}
</style>""")
a=a.replace('</footer>','<button id="mobileHelp">Hướng dẫn & nguồn</button></footer>')
a=a.replace('<div id="notice"',read('dialogs.html').replace('<button id="studyCard"','<div class="soundrow"><button id="listen" class="link"><i data-icon="audio"></i>Nghe phát âm</button></div><button id="studyCard"').replace('Đây là bộ từ luyện tập tự biên soạn.', '''Các bộ luyện thi do Lật Từ chọn theo chủ đề, không phải tài liệu chính thức. Ba nhóm Nền tảng, Mở rộng và Chuyên sâu được xếp gần đúng theo tần suất tiếng Anh, mỗi bộ 500 từ. Các số trên bìa là thứ tự trong kho đã lọc.</p><p><b>Ghi công dữ liệu</b><br>Trích lọc và rút gọn nghĩa của cộng đồng <a href="https://vi.wiktionary.org/" target="_blank" rel="noopener">Wiktionary tiếng Việt</a> qua <a href="https://kaikki.org/viwiktionary/Ti%E1%BA%BFng%20Anh/index.html" target="_blank" rel="noopener">Kaikki.org / Wiktextract</a>. Sắp xếp bằng <a href="https://github.com/rspeer/wordfreq" target="_blank" rel="noopener">wordfreq, Robyn Speer</a>. Dữ liệu từ vựng đã điều chỉnh được chia sẻ theo <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Nghĩa được lọc tự động và có thể chưa đúng trong một số ngữ cảnh.''')+'''<dialog id="upload"><form id="importDeck"><div class="bar"><h2>Nhập bộ thẻ</h2><button type="button" class="icon" data-close aria-label="Đóng"><i data-icon="x"></i></button></div><label for="deckName">Tên bộ thẻ</label><input id="deckName" maxlength="55" placeholder="Từ vựng tuần này"><label for="raw">Danh sách từ</label><p>Dán 2–3 cột từ bảng tính, hoặc gõ mỗi thẻ một dòng. Tách từ, nghĩa và ví dụ bằng dấu |. Cột ví dụ có thể bỏ trống.</p><textarea id="raw" rows="6" placeholder="recall | nhớ lại | I recall the first lesson.&#10;review | ôn lại"></textarea><p class="err" id="importError" role="alert"></p><small>Mỗi bộ tối đa 3.000 dòng. Từ trùng trong bộ chỉ lưu một lần. Quiz cần ít nhất 10 từ.</small><div class="actions"><button class="primary">Lưu bộ thẻ</button></div></form></dialog><div id="notice"''')
js=read('app.js').strip().removesuffix('home();')
js=js.replace('const icons={',"""const icons={
 house:'M3 10l9-7 9 7v10H15V14H9v6H3Z',
 layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 pad:'M7 6h10q4 0 5 11 0 5-6-1H8q-6 6-6 1Q3 6 7 6ZM6 11h4m-2-2v4m7-1h.3M18 10h.3',
 cup:'M6 4h12v5a6 6 0 0 1-12 0ZM6 6H2q0 6 5 6m11-6h4q0 6-5 6m-5 3v5m-5 1h10',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3h.1',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
 check:'M4 12l5 5L20 6',bookmark:'M6 3H18v18l-6-4-6 4Z',
 audio:'M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
""")
js=js.replace('function home(){','function home(){\n resetSaved();').replace(" $('label').textContent"," layout();$('label').textContent").replace("toast();$('home').hidden=true;","toast();document.body.classList.add('reviewing');$('home').hidden=true;").replace('c.due=dateKey','c.reviewed=dateKey();c.due=dateKey').replace('for(const c of filter?due():cards){','''const entries=filter?due():cards;
 let idx=0;const nextPage=el('button','Xem thêm','link');
 function renderPage(){
 nextPage.remove();
 for(const c of entries.slice(idx,idx+60)){''').replace(' if(!has||filter&&!count){',""" idx+=60;if(idx<entries.length)$('cards').append(nextPage)
 }
 nextPage.onclick=renderPage;renderPage();
 if(!has||filter&&!count){""").replace("$('form').reset();$('editor').close();home();","$('form').reset();$('editor').close();if(page==='library'||page==='ranking')go('notebook');else home();")
ux=read('ux.js').replace("const saved=w=>cards.some(c=>norm(c.term)===norm(w.term));","const saved=w=>savedSet.has(norm(w.term));").replace("if(!saved(w)){cards.unshift","if(!saved(w)){savedSet.add(norm(w.term));cards.unshift").replace("game=null;page=p;","game=null;$('deckQuery').value='';page=p;").replace("$('add').hidden=page==='games';","$('add').hidden=page==='games';$('search').hidden=page==='games';").replace("function drawDecks(){","function drawDecks(){\n renderGroups();")
ux=ux.replace("const decksShown=decks.filter(d=>category==='all'||d.exam===category);","""const q=norm($('deckQuery').value);
 const decksShown=decks.filter(d=>(category==='all'||d.exam===category)&&(!q||d.idx.includes(q)));
 if(!decksShown.length)$('decks').append(el('p','Không tìm thấy bộ thẻ phù hợp.','groupTitle'));
 const order=[...new Set(decksShown.map(d=>d.exam))];let previous='';
 if(page==='library')decksShown.sort((a,b)=>order.indexOf(a.exam)-order.indexOf(b.exam));
 $('more').firstChild.textContent='Xem tất cả ('+decksShown.length+')';""").replace("const b=el('button','','deckCard');","""if(page==='library'&&previous!==d.exam){
 previous=d.exam;const h=el('h2',d.exam,'groupTitle'),group=decksShown.filter(t=>t.exam===previous);
 h.append(el('small',group.length+' bộ · '+group.reduce((n,t)=>n+t.words.length,0).toLocaleString('vi')+' thẻ'));$('decks').append(h)
 }
 const b=el('button','','deckCard');""")
ux=ux.replace('col.append(el(\'strong\',w.term),el(\'span\',w.meaning));',"col.append(el('strong',w.term));if(window.speechSynthesis)col.append(speakBtn(w.term));col.append(el('span',w.meaning));")
ux=ux.replace("$('decklist').replaceChildren(...d.words.map(w=>line(w)));","showRows($('decklist'),d.words);$('quizDeck').disabled=d.words.length<10;").replace('...g.words,...db','...g.words,...db.slice(0,20)').replace("$('query').value='';search();","$('query').value='';lookup();")
ux=ux[:ux.index('function search(){')]+ux[ux.index("document.addEventListener('keydown'"):]
ux=ux.replace("const shared=['http:','https:'].includes(location.protocol);","const shared=document.documentElement.hasAttribute('data-room');")
ux=ux.replace("const db=decks",read('expand.js').split('let savedSet')[0]+"\nconst db=decks").replace("if(stage)document.body.classList.add('demo');","""if(stage)document.body.classList.add('demo');
let savedSet"""+read('expand.js').split('let savedSet')[1])
ux=ux.replace('...topics.flatMap','...topics.flatMap')
js=js+'\n'+read('topics.js')+'\nconst decks='+read('decks.json')+';\n'+ux+'\nhome();'
write('Lat-Tu.html',a.replace('@@art',read('cat.svg')).replace('@@font',css).replace('@@js',js))
p=read('prompt.txt').replace('Hãy tạo ngay','Trong Codex, hãy tạo ngay')+'''
6. Mở rộng thành thư viện theo chủ đề IELTS, TOEIC, THPT, SAT, TOEFL và đời sống. Với mỗi bộ, cho lật thẻ, nghe phát âm, lưu từ hoặc lưu cả bộ. Tra Anh–Việt và tìm theo nghĩa tiếng Việt không dấu. Cho nhập bộ từ từ bảng tính. Chỉ dùng dữ liệu tự soạn hoặc có giấy phép phù hợp, ghi nguồn, đếm thẻ thật.

7. Thêm Quiz 10 câu, mỗi câu 4 lựa chọn, đúng được 100 điểm, có thể lưu từ sai. Bảng xếp hạng dùng điểm tốt nhất theo biệt danh. Chạy độc lập với dữ liệu trình duyệt và cung cấp thêm chế độ máy chủ Node.js tùy chọn cho lớp học.

8. Thiết kế sáng, thanh bên, nút xanh đậm có hiệu ứng nhấn, hình minh họa riêng cho các chủ đề và mục tiến độ hôm nay. Trên điện thoại đưa điều hướng xuống dưới. Kiểm tra giao diện và thao tác ở chiều rộng 360px và 1280px.'''
p=p.replace('Trước khi kết thúc, kiểm tra ba tình huống.', 'Với bản cơ bản, kiểm tra ba tình huống.').replace('Chỉ chạy trên trình duyệt, không đăng nhập, không máy chủ riêng','Bản cá nhân chạy trên trình duyệt, không đăng nhập, không máy chủ riêng')
write('Prompt.txt','\ufeff'+p)
write('So-tay-demo.html',read('guide.html').replace('Google AI Studio Build','Codex').replace('@@prompt',p).replace('@@font',css).replace('@@art',read('cat.svg')).replace('Khi có bản xem thử','Dùng phần 1–5 nếu chỉ dựng bản cơ bản. Các mục 6–8 là phần mở rộng. Khi có bản xem thử'))

