const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),a=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});
try{const p=await b.newPage({viewport:{width:360,height:780}});
await p.goto(pathToFileURL(process.cwd()+'/outputs/So-tay-demo.html').href);
for(const id of ['one','live','test','talk']){
await p.click('[data-tab="'+id+'"]');a.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
for(const link of await p.locator('a:visible').all()){
const href=await link.getAttribute('href');
const popup=p.waitForEvent('popup');await link.click();const page=await popup;await page.waitForLoadState();a.ok(page.url().endsWith(href));
if(href.includes('#'))a.ok(await page.isVisible('#mode'));
if(href.includes('.txt'))a.ok((await page.innerText('body')).includes('hãy tạo ngay'));
await page.close();console.log(id,href)}
if(id==='test'){await p.click('.check');a.equal(await p.innerText('#score'),'Đã thử 1/8');await p.click('#reset');a.equal(await p.innerText('#score'),'Đã thử 0/8')}
}
}finally{await b.close()}})()

