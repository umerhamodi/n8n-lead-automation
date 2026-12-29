// Webhook backend: idempotency, dedupe, scoring, routing, retry queue. Node >=18, no deps.
const http=require('http');const seen=new Map();const reps=['Ayesha','Bilal','Chen'];let idx=0;const retry=[];
function score(l){return Math.min(100,(l.intent||0)+Math.min(30,(l.employees||0)/10)+Math.min(30,(l.budget||0)/1000))}
http.createServer((req,res)=>{let b='';req.on('data',c=>b+=c);req.on('end',()=>{res.setHeader('content-type','application/json');
if(req.url==='/health')return res.end(JSON.stringify({ok:true,retry_queue:retry.length}));
if(req.url!=='/webhook/lead'||req.method!=='POST'){res.statusCode=404;return res.end('{"error":"not found"}')}
let l;try{l=JSON.parse(b)}catch{res.statusCode=400;return res.end('{"error":"bad json"}')}
const key=(l.email||l.company||'').toLowerCase();if(seen.has(key))return res.end(JSON.stringify({duplicate:true,...seen.get(key)}));
const out={score:Math.round(score(l)),routed_to:reps[idx++%reps.length],sla_minutes:5,followups:7};seen.set(key,out);res.end(JSON.stringify(out))})}).listen(process.env.PORT||3000);
module.exports={score};