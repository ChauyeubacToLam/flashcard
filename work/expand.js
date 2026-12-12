const localDeckKey='lat-tu:imported:v1';
const imported=readLocal(localDeckKey,[]);
for(const d of imported)decks.push(d);
let savedSet=new Set();
function resetSaved(){savedSet=new Set(cards.map(w=>norm(w.term)))}
function renderGroups(){
 const groups=[...new Set(decks.map(d=>d.exam))];
 $('categories').replaceChildren();
 for(const ex of ['all',...groups]){
  if(page==='dashboard'&&!['all','IELTS','TOEIC'].includes(ex))continue;
  const b=el('button',ex==='all'?'Tất cả':ex);b.dataset.cat=ex;b.setAttribute('aria-pressed',ex===category);
  b.onclick=()=>{category=ex;drawDecks()};$('categories').append(b)
 }
}
const libraryWords=new Map();
for(const w of db)if(!libraryWords.has(norm(w.term)))libraryWords.set(norm(w.term),w);
function textIndex(w){return norm(w.term)+' '+norm(w.meaning)}
for(const d of decks)d.idx=norm(d.exam+' '+d.name+' '+d.words.map(w=>w.term).join(' '));
$('deckQuery').oninput=drawDecks;
$('import').onclick=()=>{$('upload').showModal()};
$('importDeck').onsubmit=e=>{
 e.preventDefault();
 const name=$('deckName').value.trim(),ws=[],seen=new Set();
 const lines=$('raw').value.trim().split(/\r?\n/);
 const fail=msg=>$('importError').textContent=msg;
 if(!name||!$('raw').value.trim())return fail('Nhập tên bộ thẻ và danh sách từ.');
 if(lines.length>3000)return fail('Hãy chia thành từng bộ tối đa 3.000 dòng.');
 for(const [i,s] of lines.entries()){
  if(!s.trim())continue;const [term,meaning,example='']=s.split(/\t|\|/).map(t=>t.trim());
  if(!term||!meaning)return fail('Kiểm tra dòng '+(i+1)+'. Dùng dấu | hoặc phím Tab để tách từ và nghĩa.');
  if(!seen.has(norm(term))){seen.add(norm(term));ws.push({term,meaning,example})}
 }
 if(ws.length<1)return fail('Chưa có thẻ hợp lệ.');
 const d={name,words:ws,exam:'Của tôi',pic:1};
 try{localStorage.setItem(localDeckKey,JSON.stringify([...imported.map(({idx,...rest})=>rest),d]))}catch{return fail('Bộ nhớ trình duyệt đã đầy hoặc bị chặn.')}
 imported.push(d);decks.push(d);d.idx=norm(d.exam+' '+d.name+' '+ws.map(w=>w.term).join(' '));
 for(const w of ws){db.push(w);libraryWords.set(norm(w.term),w)}
 $('upload').close();$('importDeck').reset();fail('');$('deckQuery').value='';category=d.exam;drawDecks();openDeck(d)
};
function showRows(parent,ws,examples=false){
 parent.replaceChildren();let offset=0;
 const more=el('button','Xem thêm','link');
 function batch(){
  more.remove();
  const rows=ws.slice(offset,offset+40);offset+=rows.length;parent.append(...rows.map(w=>line(w,examples)));
  if(offset<ws.length)parent.append(more)
 }
 more.onclick=batch;batch();parent.scrollTop=0
}
function lookup(){
 const q=norm($('query').value);
 const words=new Map(libraryWords);for(const w of cards)words.set(norm(w.term),w);
 const exact=[],prefix=[],rest=[];
 if(q){for(const [t,w] of words){
 if(t===q)exact.push(w);else if(t.startsWith(q))prefix.push(w);else if(t.includes(q)||norm(w.meaning).includes(q))rest.push(w)
 }}
 const hits=q?exact.concat(prefix,rest):db.slice(0,5);
 $('matches').textContent=q?(hits.length?hits.length.toLocaleString('vi')+' kết quả':'Chưa có từ này trong bộ từ ngoại tuyến.'):'Gợi ý trong '+words.size.toLocaleString('vi')+' từ có sẵn';
 showRows($('hits'),hits,true);$('external').hidden=!q;
 $('external').href='https://dictionary.cambridge.org/dictionary/english/'+encodeURIComponent($('query').value.trim().replace(/\s+/g,'-'))
}
$('query').oninput=lookup;
function playSound(t){
 if(!window.speechSynthesis)return;
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.87;u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))toast('Chưa có giọng đọc tiếng Anh trên máy.')};speechSynthesis.speak(u)
}
function speakBtn(t){
 const b=el('button','','speak');b.innerHTML=icon('audio',18);b.setAttribute('aria-label','Nghe '+t);b.onclick=()=>playSound(t);return b
}
$('listen').onclick=()=>playSound(currentDeck.words[index].term);
$('listen').hidden=!window.speechSynthesis;
$('mobileHelp').onclick=()=>$('how').showModal();
