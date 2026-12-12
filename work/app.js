'use strict';
const $ = id=>document.getElementById(id);
const icons={
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',
 plus:'M12 4v16M4 12h16',x:'M5 5l14 14M19 5 5 19',arrow:'M4 12h16m-7-7 7 7-7 7',
 sun:'M2 12h2m16 0h2M12 2v2m0 16v2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
 drive:'M5 4h14l3 10v4q0 2-2 2H4q-2 0-2-2v-4L5 4ZM2 14h20M6 17h.2M10 17h.2',
 flip:'M2 11a10 10 0 0 1 17-6l3 3m0-6v6h-6M22 13A10 10 0 0 1 5 19l-3-3m0 6v-6h6',
 pen:'M15 5l4 4m-16 12 5-1L21 7q1-1 0-2l-2-2q-1-1-2 0L4 16l-1 5Z',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
 focus:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 11.7v.6',
 lamp:'M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9ZM10 21h4M9 9q0-3 3-3',
 plant:'M12 21v-7Q2 14 2 5q10 0 10 9Zm0 2v-5q0-10 10-10 0 10-10 10M5 21h14',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'
};
function icon(name,size=20){return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon,el.closest('footer')?16:19));
function el(tag,txt,cls){const n=document.createElement(tag);n.textContent=txt;if(cls)n.className=cls;return n}
const stage=Number(location.hash.match(/^#buoc([123])$/)?.[1]||0);
const schedule=stage===0||stage===3;
const key='lat-tu:v1:'+(stage?'demo':'personal');
const pad=n=>String(n).padStart(2,'0');
function dateKey(plus=0){
 const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+plus);
 return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
}
function showDate(date){return date.split('-').reverse().join('/')}
let today=dateKey(),filter=false,editing=null,toastTimer,queue=[],results=[],openBack=false,canStore=true;
function samples(){return [
 {term:'focus',meaning:'tập trung',example:'I focus better in a quiet room.',due:today,tile:0},
 {term:'curious',meaning:'tò mò',example:'She is curious about the stars.',due:today,tile:1},
 {term:'habit',meaning:'thói quen',example:'Reading before bed is a good habit.',due:today,tile:2}
]}
function storageError(){canStore=false;$('warning').hidden=false;$('warning').textContent='Không thể lưu trên trình duyệt này. Thay đổi chỉ có hiệu lực khi trang đang mở.';$('local').textContent='Đang dùng bộ nhớ tạm'}
function load(){
 if(!schedule)return stage===2?[{term:'recall',meaning:'nhớ lại',example:'I recall the first lesson.',tile:3,due:today}]:[];
 try{
  const raw=localStorage.getItem(key);
  if(raw!==null){
   const data=JSON.parse(raw);
   if(!Array.isArray(data)||!data.every(c=>c&&['term','meaning','example','due'].every(k=>typeof c[k]==='string')&&/^\d{4}-\d{2}-\d{2}$/.test(c.due)&&[0,1,2,3].includes(c.tile)))throw Error();
   return data;
  }
 }catch{storageError();return []}
 return stage?[]:samples();
}
let cards=load();
function save(){if(schedule&&canStore){try{localStorage.setItem(key,JSON.stringify(cards))}catch{storageError()}}}
save();
if(stage){
 $('mode').hidden=false;
 $('mode').textContent='Bản diễn thử · Bước '+stage+' · '+['','Thêm và lưu thẻ','Lật thẻ và tự đánh giá','Hẹn ngày ôn'][stage];
 if(!schedule)$('local').textContent='Bản thử này sẽ trở về ban đầu khi tải lại';
 if(stage===2)document.querySelectorAll('#grade small').forEach(n=>n.hidden=true);
}
function toast(msg=''){clearTimeout(toastTimer);$('notice').textContent=msg;if(msg)toastTimer=setTimeout(()=>toast(),2700)}
function updateDate(){
 today=dateKey();
 const day=new Date().getDay();
 $('date').textContent=(day?'Thứ '+['','Hai','Ba','Tư','Năm','Sáu','Bảy'][day]:'Chủ nhật')+', '+showDate(today)
}
function due(){return cards.filter(c=>c.due<=today)}
function home(){
 updateDate();$('home').hidden=false;$('study').hidden=true;$('exit').hidden=true;$('add').hidden=false;
 const count=due().length,has=cards.length>0;
 $('label').textContent=stage===1?'Thẻ từ vựng':'Ôn tập hôm nay';
 $('headline').textContent=stage===1?(has?cards.length+' thẻ đã thêm':'Tạo thẻ mới'):count?count+' thẻ cần ôn':has?'Đã ôn xong!':'Tạo thẻ mới';
 const hint=has&&!count?'Lần ôn tới vào '+showDate(cards.map(c=>c.due).sort()[0]):'';
 $('hint').hidden=!hint;$('hint').textContent=hint;
 const ready=count&&stage!==1;
 $('start').innerHTML=(ready?'Bắt đầu ôn':has?'Thêm thẻ mới':'Thêm thẻ')+icon(ready?'arrow':'plus');
 $('start').onclick=ready?start:()=>edit();
 $('filters').hidden=!schedule||!has;
 $('all').setAttribute('aria-pressed',!filter);$('onlyDue').setAttribute('aria-pressed',filter);
 $('cards').replaceChildren();
 for(const c of filter?due():cards){
  const row=el('div','','item'),tile=el('span','','tile c'+c.tile);
  tile.innerHTML=icon(['focus','lamp','plant','book'][c.tile],24);
  const next=el('span','','next'+(c.due<=today?' due':''));
  next.innerHTML=icon('clock',15);
  next.append(c.due===today?'Hôm nay':c.due<today?'Quá hạn':showDate(c.due));
  next.title='Ngày ôn '+showDate(c.due);if(!schedule) next.style.visibility='hidden';
  const pen=el('button','','icon');pen.innerHTML=icon('pen',18);pen.setAttribute('aria-label','Sửa thẻ '+c.term);pen.onclick=()=>edit(c);
  row.append(tile,el('strong',c.term),el('span',c.meaning,'meaning'),next,pen);$('cards').append(row);
 }
 if(!has||filter&&!count){
  const box=el('div','','empty');box.append(el('strong',has?'Bạn đã ôn hết thẻ đến hạn.':'Chưa có thẻ nào.'));
  if(!has)box.append(el('p','Nhập từ và nghĩa để bắt đầu.'));
  if(!stage&&!has){const b=el('button','Dùng 3 thẻ mẫu','gold');b.onclick=()=>{cards=samples();save();home()};box.append(b)}
  $('cards').append(box);
 }
}
$('all').onclick=()=>{filter=false;home()};$('onlyDue').onclick=()=>{filter=true;home()};
$('add').onclick=()=>edit();
function clearError(id){$(id+'Error').textContent='';$(id).removeAttribute('aria-invalid')}
function edit(c=null){
 toast();editing=c;$('formTitle').textContent=c?'Sửa thẻ':'Thêm thẻ';$('remove').hidden=!c;
 for(const k of ['term','meaning','example'])$(k).value=c?.[k]||'';
 clearError('term');clearError('meaning');$('editor').showModal();$('term').focus()
}
for(const k of ['term','meaning'])$(k).oninput=()=>clearError(k);
$('close').onclick=$('cancel').onclick=()=>$('editor').close();
$('form').onsubmit=e=>{
 e.preventDefault();updateDate();
 const fields={};let bad=null;
 for(const k of ['term','meaning','example']){
  fields[k]=$(k).value.trim();
  if(!fields[k]&&k!=='example'){
   $(k+'Error').textContent=k==='term'?'Hãy nhập từ cần học.':'Hãy nhập nghĩa của từ.';
   $(k).setAttribute('aria-invalid','true');bad??=$(k)
  }
 }
 if(bad){bad.focus();return}
 if(editing)Object.assign(editing,fields);else cards.unshift({...fields,due:today,tile:3});
 save();$('form').reset();$('editor').close();home();
 toast((editing?'Đã cập nhật “':'Đã thêm “')+fields.term+'”');
};
$('remove').onclick=()=>{$('removeText').textContent='Thẻ “'+editing.term+'” sẽ bị xóa khỏi bộ thẻ của bạn.';$('confirm').showModal()};
$('keep').onclick=()=>$('confirm').close();
$('delete').onclick=()=>{cards=cards.filter(c=>c!==editing);save();$('confirm').close();$('editor').close();home();toast('Đã xóa thẻ')};
function start(){
 updateDate();queue=due();results=[];if(!queue.length){home();return}
 toast();$('home').hidden=true;$('study').hidden=false;$('exit').hidden=false;$('add').hidden=true;
 $('summary').hidden=true;$('review').hidden=false;window.scrollTo(0,0);front()
}
function front(){
 openBack=false;const n=results.length,total=n+queue.length;
 if(!queue.length){
  $('review').hidden=true;$('exit').hidden=true;$('summary').hidden=false;
  $('finished').textContent=schedule?'Đã ôn hết thẻ đến hạn!':'Đã hoàn thành lượt ôn!';
  $('results').replaceChildren();
  for(const c of results){
   const line=el('div','','result');line.append(el('strong',c.term),el('span',schedule?'Ôn lại '+showDate(c.due):'Đã xem'));$('results').append(line)
  }
  $('finished').focus();return
 }
 $('position').textContent='Thẻ '+(n+1)+' / '+total;$('left').textContent='Đã ôn '+n+' thẻ';
 $('fill').style.width=100*n/total+'%';
 $('flash').replaceChildren(el('div','Thử nhớ nghĩa của từ','tag'),el('h1',queue[0].term,'word'));
 $('grade').hidden=true;$('flip').hidden=false;
 const recent=results.at(-1);
 $('last').textContent=recent&&schedule?'“'+recent.term+'” · Ôn lại '+showDate(recent.due):'';
 $('flip').focus({preventScroll:true})
}
$('flip').onclick=()=>{
 if(openBack||!queue.length)return;
 openBack=true;const c=queue[0];
 $('flash').replaceChildren(el('div',c.term,'word back'),el('h1',c.meaning,'word'));
 if(c.example)$('flash').append(el('p',c.example,'example'));
 $('flip').hidden=true;$('grade').hidden=false;
 $('grade').firstElementChild.focus({preventScroll:true})
};
for(const b of $('grade').children)b.onclick=()=>{
 if(!openBack||!queue.length)return;
 const c=queue.shift();if(schedule){c.due=dateKey(Number(b.dataset.days));save()}
 results.push(c);updateDate();front()
};
$('done').onclick=$('exit').onclick=()=>{queue=[];results=[];home();$('start').focus({preventScroll:true});window.scrollTo(0,0)};
function refresh(){if(today!==dateKey()){if($('study').hidden)home();else updateDate()}}
window.addEventListener('focus',refresh);setInterval(refresh,30000);
window.addEventListener('hashchange',()=>location.reload());
home();

