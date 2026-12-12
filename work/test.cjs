const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),a=require('node:assert/strict');
const url=pathToFileURL(process.cwd()+'/outputs/Lat-Tu.html').href;
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});
try{
 const p=await b.newPage({viewport:{width:390,height:844},timezoneId:'Asia/Ho_Chi_Minh'});
 p.setDefaultTimeout(3000);
 p.on('pageerror',e=>{console.error(e);process.exitCode=1});
 const date=async d=>p.clock.setFixedTime(new Date(d+'T00:01:00+07:00'));
 const shot=async name=>{await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'work/'+name+'.png',fullPage:true})};
 const click=sel=>p.click(sel),text=sel=>p.innerText(sel),count=sel=>p.locator(sel).count(),has=async(sel,str)=>a.ok((await text(sel)).includes(str),sel+' needs '+str+' got '+await text(sel));
 const add=async(t,m,e='')=>{await click('#add');await p.fill('#term',t);await p.fill('#meaning',m);await p.fill('#example',e);await click('[type=submit]')};
 const rate=async days=>{a.ok(!await p.isVisible('#grade'));await click('#flip');await click('[data-days="'+days+'"]')};
 await date('2026-12-19');await p.goto(url);
 for(const width of [320,375,768,1024,1440,390]){
 await p.setViewportSize({width,height:780});a.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))}
 await add('  review ',' ');await has('#meaningError','nhập nghĩa');a.equal(await count('.item'),3);await shot('invalid');await click('#cancel');
 await add('  ','abc');await has('#termError','nhập từ');await click('#close');
 await add(' recall ','nhớ lại','I recall the first lesson.');a.equal(await count('.item'),4);a.equal(await p.inputValue('#term'),'');
 await click('#start');await has('#flash','recall');a.ok(!(await text('#flash')).includes('nhớ lại'));await click('#flip');await has('#flash','I recall');await click('[data-days="3"]');await has('#last','22/12/2026');
 await rate(1);await rate(3);await rate(7);await has('#results','20/12/2026');await has('#results','26/12/2026');await shot('end');
 await click('#done');await p.reload();await has('#headline','Đã ôn xong');await shot('emptyDue');await click('#onlyDue');a.equal(await count('.item'),0);
 await date('2026-12-20');await p.reload();await click('#onlyDue');a.equal(await count('.item'),1);await has('#cards','focus');await date('2026-12-23');await p.reload();await has('#headline','3 thẻ');await click('#start');await rate(3);await has('#last','26/12/2026');await click('#exit');await p.reload();
 await click('.item button');await p.fill('#term','Recall');await click('[type=submit]');await has('#cards','Recall');await has('#cards','26/12/2026');await click('.item button');await click('#remove');await click('#keep');await click('#remove');await click('#delete');await p.reload();a.equal(await count('.item'),3);
 console.log('Personal mode passed, including overdue, reload, exact dates, edit, delete and validation');
 await p.goto(url+'#buoc1');await p.waitForSelector('#mode:visible');await has('#mode','Bước 1');await add('recall','nhớ lại');await has('#headline','1 thẻ');await p.reload();a.equal(await count('.item'),0);
 await p.goto(url+'#buoc2');await p.waitForSelector('#mode:has-text("Bước 2")');await click('#start');await rate(3);await has('#finished','hoàn thành');
 await p.goto(url+'#buoc3');await p.waitForSelector('#mode:has-text("Bước 3")');a.equal(await count('.item'),0);await shot('step3');await date('2026-12-31');await add('review','ôn lại');await click('#start');await rate(1);await has('#results','01/01/2027');await p.reload();a.equal(await count('.item'),1);
 await p.goto(url);await p.reload();a.equal(await count('.item'),3);console.log('Demo modes, year rollover, isolation passed');
 if(require('fs').existsSync('outputs/So-tay-demo.html')){
 await p.goto(url.replace('Lat-Tu','So-tay-demo'));await shot('guideMobile');await p.setViewportSize({width:1280,height:840});await p.screenshot({path:'work/guide.png'});await click('.copybtn');await p.waitForSelector('.copybtn:has-text("Đã chép")');for(const id of ['live','test','talk','one']){await click('[data-tab="'+id+'"]');a.ok(await p.isVisible('#'+id))}
 console.log('Guide passed');
 }
}finally{await b.close()}
})()


