// Chạy với Node.js. Không cần cài gói ngoài.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const host=process.argv.includes('--lan')?'0.0.0.0':'127.0.0.1';
const port=Number(process.env.PORT||4187);
const html=Buffer.from(fs.readFileSync(path.join(__dirname,'Lat-Tu.html'),'utf8').replace('<html lang="vi">','<html lang="vi" data-room>'));
const scores=new Map();
const app=http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Frame-Options','DENY');
 const json=(code,data)=>{res.writeHead(code,{'Content-Type':'application/json;charset=utf-8'});res.end(JSON.stringify(data))};
 if(req.method==='GET'&&['/','/Lat-Tu.html'].includes(req.url)){res.writeHead(200,{'Content-Type':'text/html;charset=utf-8'});return res.end(html)}
 if(req.url!=='/api/scores')return json(404,{});
 if(req.method==='GET')return json(200,[...scores.values()]);
 if(req.method!=='POST'||req.headers['content-type']!=='application/json'||(req.headers.origin&&req.headers.origin!=='http://'+req.headers.host))return json(403,{});
 try{
  let text='';req.setEncoding('utf8');for await(const s of req){text+=s;if(text.length>1024)return json(413,{})}
  const {player,name,score}=JSON.parse(text);
  if(typeof player!=='string'||!player.trim()||player.length>20||typeof name!=='string'||!name.length||name.length>85||!Number.isInteger(score)||score%100||score<0||score>1000)return json(400,{});
  const key=player.trim().normalize('NFC').toLowerCase();
  if(!scores.has(key)&&scores.size>=500)return json(429,{});
  if(!scores.has(key)||score>=scores.get(key).score)scores.set(key,{player:player.trim(),name,score});
  return json(200,{ok:true})
 }catch{return json(400,{})}
});
app.listen(port,host,()=>{
 console.log('Lật Từ • Mở http://127.0.0.1:'+app.address().port);
 if(host==='0.0.0.0')for(const a of Object.values(os.networkInterfaces()).flat())if(a.family==='IPv4'&&!a.internal)console.log('Cùng mạng: http://'+a.address+':'+app.address().port);
 console.log('Điểm chỉ lưu trong phiên. Nhấn Ctrl+C để đóng phòng.');
});
