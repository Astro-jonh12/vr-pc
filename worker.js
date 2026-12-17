export default {async fetch(request,env){if(request.headers.get('Upgrade')?.toLowerCase()==='websocket'){return env.ROOMS.get(env.ROOMS.idFromName('signaling')).fetch(request);}return env.ASSETS.fetch(request);}};
export class Signaling{
 constructor(ctx){this.ctx=ctx;}
 async fetch(request){const pair=new WebSocketPair();const [client,server]=Object.values(pair);this.ctx.acceptWebSocket(server);server.serializeAttachment({});return new Response(null,{status:101,webSocket:client});}
 send(s,m){try{s?.send(JSON.stringify(m));}catch{}}
 peers(code){return this.ctx.getWebSockets().filter(s=>s.deserializeAttachment()?.code===code);}
 leave(s){const a=s.deserializeAttachment()||{};if(!a.code)return;s.serializeAttachment({});for(const p of this.peers(a.code)){if(a.role==='tx'){p.serializeAttachment({});this.send(p,{type:'ended'});}else this.send(p,{type:'peer-left'});}}
 webSocketMessage(s,raw){if(typeof raw!=='string'||raw.length>131072)return;let m;try{m=JSON.parse(raw);}catch{return;}if(!m||typeof m!=='object')return;const a=s.deserializeAttachment()||{};const now=Date.now();if(now-(a.window||0)>60000){a.window=now;a.count=0;}a.count=(a.count||0)+1;if(a.count>300){s.close(1008,'Rate limit');return;}s.serializeAttachment(a);
 if(m.type==='create'&&!a.code){let code;do{let v;do{v=crypto.getRandomValues(new Uint32Array(1))[0];}while(v>=4200000000);code=String(v%100000000).padStart(8,'0');}while(this.peers(code).length);s.serializeAttachment({code,role:'tx',expires:Date.now()+300000});this.send(s,{type:'created',code});return;}
 if(m.type==='join'&&!a.code){const code=String(m.code||'').toUpperCase(),peers=this.peers(code),tx=peers.find(p=>p.deserializeAttachment().role==='tx');if(!tx||peers.length!==1||tx.deserializeAttachment().expires<Date.now()){this.send(s,{type:'error',message:'Código inválido ou sala ocupada.'});return;}s.serializeAttachment({code,role:'pending'});this.send(s,{type:'pair-pending'});this.send(tx,{type:'pair-request'});return;}
 if(a.role==='tx'&&['approve','reject'].includes(m.type)){const p=this.peers(a.code).find(p=>p.deserializeAttachment().role==='pending');if(!p)return;if(m.type==='approve'){p.serializeAttachment({code:a.code,role:'rx'});this.send(p,{type:'joined'});this.send(s,{type:'peer-ready'});}else{p.serializeAttachment({});this.send(p,{type:'pair-rejected'});}return;}
 if(m.type==='leave'){this.leave(s);return;}if(a.code&&['tx','rx'].includes(a.role)&&['offer','answer','ice'].includes(m.type))for(const p of this.peers(a.code))if(p!==s&&['tx','rx'].includes(p.deserializeAttachment().role))this.send(p,m);
 }
 webSocketClose(s){this.leave(s);try{s.close(1000,'Closed');}catch{}}
 webSocketError(s){this.leave(s);try{s.close(1011,'Error');}catch{}}
}