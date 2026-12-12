const titles={dashboard:'Học từ vựng',library:'Bộ thẻ theo chủ đề',notebook:'Sổ tay của tôi',practice:'Ôn tập',games:'Quiz từ vựng',ranking:'Bảng xếp hạng'};
const shared=['http:','https:'].includes(location.protocol);
const db=decks.flatMap(d=>d.words).concat(topics.flatMap(t=>t[2].map(([term,meaning,example])=>({term,meaning,example}))),[{term:'recall',meaning:'nhớ lại',example:'I recall the first lesson.'},{term:'review',meaning:'ôn lại',example:'I review my notes every evening.'},{term:'education',meaning:'giáo dục',example:'Education opens doors.'},...samples()]);
let page='dashboard',category='all',currentDeck,index=0,showBack=false,game=null;
const norm=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
const saved=w=>cards.some(c=>norm(c.term)===norm(w.term));
function insert(words){
 updateDate();let n=0;
 for(const w of words.slice().reverse())if(!saved(w)){cards.unshift({term:w.term,meaning:w.meaning,example:w.example,tile:3,due:today});n++}
 save();home();return n
}
function go(p){
 if(page==='games'&&game&&p!=='games'&&!window.confirm('Rời Quiz? Lượt đang chơi sẽ không được tính điểm.'))return;
 if(p==='games'&&game)return;
 game=null;page=p;filter=p==='practice';category='all';home();window.scrollTo(0,0);
 if(page==='games')setupQuiz();if(page==='ranking')drawBoard()
}
function layout(){
 document.body.classList.remove('reviewing');document.body.dataset.page=page;
 $('title').textContent=titles[page];$('badge').textContent=cards.length;
 for(const b of document.querySelectorAll('[data-page]'))if(b.tagName==='BUTTON')b.setAttribute('aria-current',b.dataset.page===page?'page':'false');
 $('dash').hidden=!['dashboard','practice'].includes(page);
 $('catalog').hidden=stage!==0||!['dashboard','library'].includes(page);
 $('notebook').hidden=!['dashboard','practice','notebook'].includes(page);
 $('games').hidden=page!=='games';$('ranking').hidden=page!=='ranking';
 $('add').hidden=page==='games';$('play').hidden=!['dashboard','library'].includes(page);
 const done=cards.filter(c=>c.reviewed===today).length,left=due().length,percent=Math.round(100*done/(done+left||1));
 $('wordcount').textContent=cards.length+' từ trong sổ tay';
 $('percent').textContent=percent+'%';$('ring').style.setProperty('--pct',percent+'%');
 $('todayDone').textContent=done;$('todayLeft').textContent=left;
 if(!$('catalog').hidden)drawDecks()
}
for(const b of document.querySelectorAll('button[data-page]'))b.onclick=()=>go(b.dataset.page);
$('more').onclick=()=>{const cat=category;go('library');category=cat;drawDecks()};
$('play').onclick=()=>go('games');$('help').onclick=()=>$('how').showModal();
for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>b.closest('dialog').close();
for(const b of document.querySelectorAll('[data-cat]'))b.onclick=()=>{category=b.dataset.cat;drawDecks()};
function drawDecks(){
 for(const b of document.querySelectorAll('[data-cat]'))b.setAttribute('aria-pressed',b.dataset.cat===category);
 $('decks').replaceChildren();
 const decksShown=decks.filter(d=>category==='all'||d.exam===category);
 for(const d of decksShown.slice(0,page==='dashboard'?(innerWidth<=760?4:3):decks.length)){
  const b=el('button','','deckCard');
  b.innerHTML=cover(d.pic)+'<span class="exam '+d.exam+'">'+d.exam+'</span>';
  const detail=el('div','','detail'),count=d.words.filter(saved).length;
  const meta=el('div','','deckMeta');meta.innerHTML=icon('layers',16);meta.append(d.words.length+' thẻ'+(count?' · Đã lưu '+count:''));
  detail.append(el('strong',d.name),meta);const arr=el('span','','goDeck');arr.innerHTML=icon('arrow',19);detail.append(arr);
  b.append(detail);b.onclick=()=>openDeck(d);$('decks').append(b)
 }
}
function saveBtn(b,w){
 b.disabled=saved(w);b.innerHTML=b.disabled?icon('check',17)+'Đã lưu':icon('bookmark',17)+'Lưu từ';
 b.setAttribute('aria-label',(b.disabled?'Đã lưu ':'Lưu từ ')+w.term);
 b.onclick=()=>{insert([w]);saveBtn(b,w);if($('deck').open)deckCount()}
}
function line(w,example=false){
 const row=el('div','','entry'),col=el('div'),b=el('button','','keep');
 col.append(el('strong',w.term),el('span',w.meaning));if(example&&w.example)col.append(el('small',w.example));
 saveBtn(b,w);row.append(col,b);return row
}
function deckCount(){
 const d=currentDeck,n=d.words.filter(saved).length;
 $('deckmeta').textContent=d.exam+'  ·  '+( $('reader').hidden?d.words.length+' thẻ':'Thẻ '+(index+1)+' / '+d.words.length)+'  ·  Đã lưu '+n;
 $('saveAll').disabled=n===d.words.length;$('saveAll').textContent=$('saveAll').disabled?'Đã lưu cả bộ':'Lưu cả bộ'
}
function positionKey(d){return 'lat-tu:card:'+decks.indexOf(d)+':'+d.name}
function resumeAt(d){
 const pos=readLocal(positionKey(d),0);
 return Number.isInteger(pos)&&pos>=0&&pos<d.words.length?pos:0
}
function openDeck(d){
 const pos=resumeAt(d);
 $('learn').textContent=pos?'Học tiếp · '+(pos+1):'Học thẻ';
 $('restartDeck').hidden=!pos;
 $('removeDeck').hidden=!imported.includes(d);
 currentDeck=d;$('deckTitle').textContent=d.name;$('preview').hidden=false;$('reader').hidden=true;
 $('decklist').replaceChildren(...d.words.map(w=>line(w)));deckCount();if(!$('deck').open)$('deck').showModal();$('deck').scrollTop=0
}
$('saveAll').onclick=()=>{insert(currentDeck.words);openDeck(currentDeck)};
function launchReader(i){$('preview').hidden=true;$('reader').hidden=false;readWord(i)}
$('learn').onclick=()=>launchReader(resumeAt(currentDeck));
$('restartDeck').onclick=()=>launchReader(0);
$('removeDeck').onclick=()=>{
 if(!imported.includes(currentDeck)||!window.confirm('Xóa bộ tự nhập “'+currentDeck.name+'”? Các từ đã lưu trong sổ tay vẫn còn.'))return;
 try{
 localStorage.setItem(localDeckKey,JSON.stringify(imported.filter(d=>d!==currentDeck).map(({idx,...rest})=>rest)));
 location.reload()
 }catch{window.alert('Chưa xóa được bộ thẻ. Vui lòng kiểm tra bộ nhớ trình duyệt.')}
};
function readWord(n){
 try{localStorage.setItem(positionKey(currentDeck),JSON.stringify(n))}catch{}
 index=n;showBack=false;deckCount();const w=currentDeck.words[index];
 $('studyCard').replaceChildren(el('small','TỪ TIẾNG ANH','tag'),el('strong',w.term,'word'),el('span','Chạm để lật thẻ'));
 saveBtn($('saveWord'),w);$('prevWord').disabled=!index;$('nextWord').textContent=index===currentDeck.words.length-1?'Xong':'Tiếp →';$('deck').scrollTop=0
}
$('studyCard').onclick=()=>{
 if(showBack){readWord(index);return}
 showBack=true;const w=currentDeck.words[index];$('studyCard').replaceChildren(el('small',w.term,'back'),el('strong',w.meaning,'word'),el('span',w.example,'example'))
};
$('deckBack').onclick=()=>openDeck(currentDeck);
$('prevWord').onclick=()=>readWord(index-1);
$('nextWord').onclick=()=>{
 if(index+1<currentDeck.words.length){readWord(index+1);return}
 try{localStorage.removeItem(positionKey(currentDeck))}catch{}
 openDeck(currentDeck)
};
$('quizDeck').onclick=()=>{$('deck').close();go('games');$('pool').value=String(decks.indexOf(currentDeck))};
$('search').onclick=()=>{$('query').value='';search();$('lookup').showModal();$('query').focus()};
$('manual').onclick=()=>{const term=$('query').value.trim();$('lookup').close();if(page!=='dashboard')go('notebook');edit();$('term').value=term;if(term)$('meaning').focus()};
function search(){
 const q=norm($('query').value);const words=[...new Map([...db,...cards].map(w=>[norm(w.term),w])).values()];
 const hits=words.filter(w=>!q||norm(w.term).includes(q)||norm(w.meaning).includes(q));
 function order(w){const t=norm(w.term);return t===q?0:t.startsWith(q)?1:2}
 hits.sort((a,b)=>order(a)-order(b));
 $('matches').textContent=q?(hits.length?hits.length+' kết quả':'Chưa có từ này trong bộ từ ngoại tuyến.'):'Gợi ý trong '+words.length+' từ có sẵn';
 $('hits').replaceChildren(...hits.slice(0,q?hits.length:5).map(w=>line(w,true)));
 $('external').hidden=!q;$('external').href='https://dictionary.cambridge.org/dictionary/english/'+encodeURIComponent($('query').value.trim().replace(/\s+/g,'-'));
}
$('query').oninput=search;
document.addEventListener('keydown',e=>{
 if(e.target.matches('input,textarea,select')||e.ctrlKey||e.metaKey||e.altKey)return;
 if($('deck').open&&!$('reader').hidden){
  if(e.key==='ArrowRight')$('nextWord').click();if(e.key==='ArrowLeft')$('prevWord').click();return
 }
 if(document.querySelector('dialog[open]'))return;
 if(e.key==='/'&&!stage&&$('study').hidden&&!game){e.preventDefault();$('search').click()}
 if(!$('study').hidden&&queue.length){
  if(e.code==='Space'&&!openBack){e.preventDefault();$('flip').click()}
  if(openBack&&['1','2','3'].includes(e.key))$('grade').children[Number(e.key)-1].click()
 }
});
const shuffle=xs=>{const ys=[...xs];for(let i=ys.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ys[i],ys[j]]=[ys[j],ys[i]]}return ys};
const rankKey='lat-tu:rank:2',playerKey='lat-tu:player:2';
function readLocal(k,def){try{return JSON.parse(localStorage.getItem(k))??def}catch{return def}}
function quizScreen(id){for(const s of ['setup','round','report'])$(s).hidden=s!==id}
function poolChoices(){
 const unique=[...new Map(cards.map(c=>[norm(c.term),c])).values()];
 return [['mix','Tất cả chủ đề',decks.flatMap(d=>d.words)],...['IELTS','TOEIC'].map(ex=>[ex,ex+' tổng hợp',decks.filter(d=>d.exam===ex).flatMap(d=>d.words)]),...decks.map((d,i)=>[String(i),d.exam+' · '+d.name,d.words]),['mine','Sổ tay của tôi'+(unique.length<10?' (cần 10 từ)':''),unique]]
}
function setupQuiz(){
 const v=$('pool').value;quizScreen('setup');$('badName').textContent='';
 $('player').value=readLocal(playerKey,'');
 $('scope').textContent=shared?'Biệt danh, bộ từ và điểm sẽ hiện trên bảng chung của phòng.':'Điểm và biệt danh được lưu trên trình duyệt này.';
 $('pool').replaceChildren();for(const [key,name,words] of poolChoices()){
 const opt=new Option(name,key);opt.disabled=words.length<10;$('pool').add(opt);if(key===v&&!opt.disabled)$('pool').value=key
 }
}
$('begin').onclick=()=>{
 const player=$('player').value.trim();
 if(!player){$('badName').textContent='Hãy nhập biệt danh để tính điểm.';$('player').focus();return}
 const [,name,words]=poolChoices().find(p=>p[0]===$('pool').value);
 if(words.length<10)return;
 try{localStorage.setItem(playerKey,JSON.stringify(player))}catch{}
 game={player,name,words,qs:shuffle([...new Map(words.map(w=>[norm(w.term),w])).values()]).slice(0,10),n:0,score:0,missed:[]};quizScreen('round');question()
};
function question(){
 const g=game,w=g.qs[g.n];g.lock=false;
 $('number').textContent='Câu '+(g.n+1)+' / 10';$('points').textContent=g.score+' điểm';
 $('roundBar').style.width=10*g.n+'%';$('question').textContent=w.term;
 $('answers').replaceChildren();$('feedback').textContent='';$('next').hidden=true;
 const options=shuffle([w.meaning,...shuffle([...new Set([...g.words,...db].map(x=>x.meaning).filter(m=>norm(m)!==norm(w.meaning)))]).slice(0,3)]);
 for(const [i,m] of options.entries()){
  const b=el('button','','choice');b.append(el('b','ABCD'[i]),el('span',m));$('answers').append(b);
  b.onclick=()=>{
   if(g.lock)return;g.lock=true;
   const ok=m===w.meaning;if(ok)g.score+=100;else{g.missed.push(w);b.classList.add('wrong')}
   for(const [j,btn] of [...$('answers').children].entries()){btn.disabled=true;if(options[j]===w.meaning)btn.classList.add('right')}
   $('feedback').textContent=(ok?'Chính xác! +100 điểm':'Đáp án đúng là “'+w.meaning+'”.')+' '+(w.example||'');
   $('feedback').className=ok?'correct':'incorrect';$('points').textContent=g.score+' điểm';
   $('roundBar').style.width=10*(g.n+1)+'%';$('next').textContent=g.n===9?'Xem kết quả':'Câu tiếp theo →';$('next').hidden=false;$('next').focus({preventScroll:true})
  }
 }
}
$('next').onclick=()=>{
 if(!game?.lock)return;if(++game.n<10){question();return}
 const g=game;game=null;quizScreen('report');
 $('score').textContent=g.score+' / 1.000 điểm';$('verdict').textContent='Bạn trả lời đúng '+g.score/100+' trên 10 câu.';
 $('mistakes').replaceChildren();if(g.missed.length){$('mistakes').append(el('h3','Từ cần xem lại'),...g.missed.map(w=>line(w,true)))}
 record({player:g.player,name:g.name,score:g.score});window.scrollTo(0,0)
};
$('replay').onclick=setupQuiz;$('toRank').onclick=()=>go('ranking');$('reload').onclick=drawBoard;
let recording=Promise.resolve();
function record(row){
 $('saveScore').textContent='Đang ghi điểm…';
 recording=(async()=>{try{
  if(shared){const r=await fetch('/api/scores',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(row),signal:AbortSignal.timeout(5000)});if(!r.ok)throw Error()}
  else{
   const ranking=readLocal(rankKey,[]);const j=ranking.findIndex(r=>r.player.toLowerCase()===row.player.toLowerCase());
   if(j<0)ranking.push(row);else if(row.score>=ranking[j].score)ranking[j]=row;
   localStorage.setItem(rankKey,JSON.stringify(ranking))
  }
  $('saveScore').textContent='Đã ghi nhận kết quả của '+row.player+'.'
 }catch{$('saveScore').textContent='Không thể ghi điểm vào bảng xếp hạng.'}})()
}
async function drawBoard(){
 $('rankInfo').textContent='Điểm Quiz cao nhất của mỗi biệt danh '+(shared?'trong phòng này.':'trên trình duyệt này.');
 const board=$('board');board.textContent='Đang tải…';await recording;
 try{
 let rows=shared?await (await fetch('/api/scores',{cache:'no-store',signal:AbortSignal.timeout(5000)})).json():readLocal(rankKey,[]);
 rows.sort((a,b)=>b.score-a.score);board.replaceChildren();
 if(!rows.length){const box=el('div','','empty');box.innerHTML='<div class="gameicon">'+icon('cup',42)+'</div><h2>Chưa có điểm nào</h2><p>Hoàn thành một lượt Quiz để ghi tên vào bảng.</p>';
 const b=el('button','Chơi Quiz','primary');b.onclick=()=>go('games');box.append(b);board.append(box)}
 let rank=1;rows.forEach((r,i)=>{if(i&&r.score!==rows[i-1].score)rank=i+1;const row=el('div','','rankrow');const n=el('b','#'+rank,'place p'+rank),who=el('div');who.append(el('strong',r.player),el('small',r.name));row.append(n,who,el('b',r.score+' điểm'));board.append(row)})
 }catch{board.textContent='Chưa thể tải điểm. Vui lòng thử Làm mới.'}
}
if(stage)document.body.classList.add('demo');

