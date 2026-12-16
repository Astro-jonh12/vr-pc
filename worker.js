export default {async fetch(request,env){if(request.headers.get('Upgrade')?.toLowerCase()==='websocket'){return env.ROOMS.get(env.ROOMS.idFromName('signaling')).fetch(request);}return env.ASSETS.fetch(request);}};
export class Signaling{
 constructor(ctx){this.ctx=ctx;}
 async fetch(request){const pair=new WebSocketPair();const [client,server]=Object.values(pair);this.ctx.acceptWebSocket(server);server.serializeAttachment({});return new Response(null,{status:101,webSocket:client});}
 send(s,m){try{s?.send(JSON.stringify(m));}catch{}}
 peers(code){return this.ctx.getWebSockets().filter(s=>s.deserializeAttachment()?.code===code);}
 leave(s){const a=s.deserializeAttachment()||{};if(!a.code)return;s.serializeAttachment({});for(const p of this.peers(a.code)){if(a.role==='tx'){p.serializeAttachment({});this.send(p,{type:'ended'});}else this.send(p,{type:'peer-left'});}}
 webSocketMessage(s,raw){if(typeof raw!=='string'||raw.length>131072)return;let m;try{m=JSON.parse(raw);}catch{return;}if(!m||typeof m!=='object')return;const a=s.deserializeAttachment()||{};
 if(m.type==='create'&&!a.code){let code;do{code=Array.from(crypto.getRandomValues(new Uint8Array(6)),x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();}while(this.peers(code).length);s.serializeAttachment({code,role:'tx'});this.send(s,{type:'created',code});return;}
 if(m.type==='join'&&!a.code){const code=String(m.code||'').toUpperCase(),peers=this.peers(code),tx=peers.find(p=>p.deserializeAttachment().role==='tx');if(!tx||peers.length!==1){this.send(s,{type:'error',message:'Código inválido ou sala ocupada.'});return;}s.serializeAttachment({code,role:'rx'});this.send(s,{type:'joined'});this.send(tx,{type:'peer-ready'});return;}
 if(m.type==='leave'){this.leave(s);return;}if(a.code&&['offer','answer','ice'].includes(m.type))for(const p of this.peers(a.code))if(p!==s)this.send(p,m);
 }
 webSocketClose(s){this.leave(s);try{s.close(1000,'Closed');}catch{}}
 webSocketError(s){this.leave(s);try{s.close(1011,'Error');}catch{}}
}