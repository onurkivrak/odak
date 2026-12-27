const express=require('express'),webpush=require('web-push'),cron=require('node-cron'),fs=require('fs'),path=require('path');
const app=express();app.use(express.json({limit:'1mb'}));app.use(express.static(path.join(__dirname,'public')));
const DB=path.join(__dirname,'data.json');function read(){try{return JSON.parse(fs.readFileSync(DB,'utf8'))}catch{return{subscriptions:[],tasks:[]}}}
function write(d){fs.writeFileSync(DB,JSON.stringify(d,null,2))}
const pub=process.env.VAPID_PUBLIC_KEY,priv=process.env.VAPID_PRIVATE_KEY;
if(pub&&priv)webpush.setVapidDetails(process.env.VAPID_SUBJECT||'mailto:admin@example.com',pub,priv);
app.get('/api/vapid-public-key',(req,res)=>{if(!pub)return res.status(503).send('HATA: VAPID anahtarı yapılandırılmamış.');res.type('text/plain').send(pub)});
app.post('/api/subscribe',(req,res)=>{if(!req.body||!req.body.endpoint)return res.status(400).send('Invalid subscription');let d=read();if(!d.subscriptions.some(s=>s.endpoint===req.body.endpoint))d.subscriptions.push(req.body);write(d);res.sendStatus(201)});
app.post('/api/tasks',(req,res)=>{let d=read();d.tasks=(req.body.tasks||[]).map(t=>({...t}));write(d);res.sendStatus(204)});
function send(sub,payload){return webpush.sendNotification(sub,JSON.stringify(payload)).catch(err=>{if(err.statusCode===404||err.statusCode===410){let d=read();d.subscriptions=d.subscriptions.filter(s=>s.endpoint!==sub.endpoint);write(d)}})}
cron.schedule('* * * * *',async()=>{if(!pub||!priv)return;let d=read(),now=new Date(),hm=now.toTimeString().slice(0,5),date=now.toISOString().slice(0,10);for(const t of d.tasks){if(!t.done&&t.time===hm&&t._sent!==date+' '+hm){await Promise.all(d.subscriptions.map(s=>send(s,{title:'Odak zamanı',body:'Sıradaki görevin: '+t.title})));t._sent=date+' '+hm}}write(d)});
const port=process.env.PORT||3000;app.listen(port,()=>console.log('Odak running on '+port));
