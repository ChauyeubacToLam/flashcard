const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),a=require('node:assert/strict'),fs=require('fs');
const path=process.cwd()+'/outputs/';
let base=pathToFileURL(path+'Lat-Tu.html').href;
(async()=>{
const server=require('child_process').spawn(process.execPath,['outputs/lop-hoc.cjs'],{env:{...process.env,PORT:'0'},windowsHide:true});
let b;
try{
const addr=await new Promise((resolve,reject)=>{server.stdout.once('data',d=>resolve(d.toString().match(/http:\/\/127.0.0.1:\d+/)[0]));server.once('error',reject);server.stderr.once('data',x=>reject(Error(x.toString())))});
b=await chromium.launch({channel:'chrome',headless:true});
const p=await b.newPage({viewport:{width:1340,height:850},timezoneId:'Asia/Ho_Chi_Minh'});p.on('pageerror',e=>{console.error(e);process.exitCode=1});p.setDefaultTimeout(7000);
let shot=async(name)=>{await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'work/'+name+'.png',animations:'disabled'})},click=sel=>p.click(sel),n=sel=>p.locator(sel).count();
await p.goto(base);await shot('overview');await click('#more');a.equal(await n('.deckCard'),67);await shot('lib');
await click('[data-cat="IELTS"]');a.equal(await n('.deckCard'),10);await click('[data-cat="TOEIC"]');a.equal(await n('.deckCard'),10);
await p.fill('#deckQuery','công tác');a.equal(await n('.deckCard'),1);await click('.deckCard');await click('#learn');await click('#studyCard');await shot('reader');await click('#saveWord');a.ok(await p.isDisabled('#saveWord'));await click('#nextWord');await click('#deckBack');a.match(await p.innerText('#learn'),/Học tiếp/);await click('#learn');a.match(await p.innerText('#deckmeta'),/2 \/ 36/);await click('#deckBack');await click('#saveAll');await click('#deck [data-close]');a.equal(await p.innerText('#badge'),'39');
await click('#search');await p.fill('#query','hoc bong');await p.waitForSelector('#hits .entry:has-text("scholarship")');await shot('dict');await click('#hits .entry:has-text("scholarship") .keep');await click('#lookup [data-close]');await p.reload();a.equal(await p.innerText('#badge'),'40');
await click('#more');await click('#import');await p.fill('#deckName','Tự học');await p.fill('#raw',Array.from({length:500},(_,i)=>'x'+i+'|Nghĩa '+i).join('\n'));await click('#importDeck .primary');await p.waitForSelector('#deck[open]');a.match(await p.innerText('#deckmeta'),/500/);await click('#decklist .link');a.equal(await n('#decklist .entry'),80);await click('#deck [data-close]');await p.reload();await click('#more');a.equal(await n('.deckCard'),68);console.log('Library, filter, reader, save, dictionary, 500-row import passed');
const testQuiz=async(name)=>{
 await click('button[data-page=games]');await p.fill('#player',name);await p.selectOption('#pool','1');await click('#begin');for(let i=0;i<10;i++){a.equal(await n('.choice'),4);await click('.choice');a.equal(await n('.right'),1);if(i===0)await shot('quiz');await click('#next')}
 await p.waitForSelector('#saveScore:has-text("Đã ghi")');await click('#toRank');await p.waitForSelector('.rankrow');a.ok((await p.innerText('#board')).includes(name))
};
await testQuiz('Mèo Cam');await p.reload();await click('button[data-page=ranking]');await p.waitForSelector('.rankrow');console.log('Local quiz and ranking passed');
await p.goto(addr);await p.setViewportSize({width:390,height:844});await shot('phone');await testQuiz('Mây');const p2=await b.newPage();await p2.goto(addr);await p2.click('button[data-page=ranking]');await p2.waitForSelector('.rankrow:has-text("Mây")');console.log('Shared leaderboard passed on second client');
for(const width of [320,360,768,1024,1340]){
 await p.setViewportSize({width,height:780});for(const tab of ['dashboard','library','notebook','practice','games','ranking']){
 await click('button[data-page='+tab+']');const delta=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
 if(delta>0)console.log('OVERFLOW:',width,tab,delta)
 }}
console.log('Checked all tabs & widths');
}finally{if(b)await b.close();server.kill()}
})()


