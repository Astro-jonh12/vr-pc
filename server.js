import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {networkInterfaces} from 'node:os';
import {randomBytes} from 'node:crypto';
import {WebSocketServer, WebSocket} from 'ws';
const port=Number(process.env.PORT||8080), rooms=new Map();
const assets={'/':['index.html','text/html'],'/app.js':['app.js','text/javascript'],'/style.css':['style.css','text/css']};
const server=http.createServer(async(req,res)=>{
 const a=assets[req.url?.split('?')[0]];
 if(!a){res.writeHead(404).end();return;}
 try{res.writeHead(200,{'Content-Type':a[1]+'; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(await readFile(new URL('./public/'+a[0],import.meta.url)));}catch{res.end();}
});
const wss=new WebSocketServer({server,maxPayload:128*1024});
const send=(s,m)=>{if(s?.readyState===WebSocket.OPEN)s.send(JSON.stringify(m));};
function leave(s){const r=rooms.get(s.code);if(!r)return;if(r.tx===s){rooms.delete(s.code);send(r.rx,{type:'ended'});if(r.rx)r.rx.code=null;}else if(r.rx===s){r.rx=null;send(r.tx,{type:'peer-left'});}s.code=null;}
wss.on('connection',s=>{
 let count=0;const timer=setInterval(()=>{count=0;if(s.alive===false){s.terminate();return;}s.alive=false;s.ping();},30000);s.on('pong',()=>s.alive=true);
 s.on('error',()=>{});s.on('close',()=>{clearInterval(timer);leave(s);});
 s.on('message',raw=>{
 if(++count>300){s.close(1008);return;}
 let m;try{m=JSON.parse(raw);}catch{return;}if(!m||typeof m!=='object')return;
 if(m.type==='create'&&!s.code){let code;do{code=randomBytes(6).toString('hex').toUpperCase();}while(rooms.has(code));rooms.set(code,{tx:s,rx:null});s.code=code;send(s,{type:'created',code});return;}
 if(m.type==='join'&&!s.code){const code=String(m.code||'').toUpperCase(),r=rooms.get(code);if(!r||r.rx){send(s,{type:'error',message:'Código inválido ou sala ocupada.'});return;}r.rx=s;s.code=code;send(s,{type:'joined'});send(r.tx,{type:'peer-ready'});return;}
 const r=rooms.get(s.code);if(!r)return;
 if(m.type==='leave'){leave(s);return;}
 if(['offer','answer','ice'].includes(m.type)){const other=r.tx===s?r.rx:r.tx;send(other,m);}
 });
});
server.listen(port,'0.0.0.0',()=>{console.log('PC: http://localhost:'+port);for(const list of Object.values(networkInterfaces()))for(const a of list||[])if(a.family==='IPv4'&&!a.internal)console.log('Celular: http://'+a.address+':'+port+'/?transport=usb');});
