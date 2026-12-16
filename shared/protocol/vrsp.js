export const VERSION=1;
export const TYPES=new Set(['session.create','session.close','pair.request','pair.approve','pair.reject','pair.revoke','rtc.offer','rtc.answer','rtc.ice','heartbeat']);
export function decode(raw){if(typeof raw!=='string'||raw.length>131072)throw Error('invalid_size');const m=JSON.parse(raw);if(!m||m.version!==VERSION||!TYPES.has(m.type)||typeof m.requestId!=='string'||m.requestId.length>128||!m.requestId||!m.payload||typeof m.payload!=='object'||Array.isArray(m.payload))throw Error('invalid_message');return m;}
export function event(type,payload={},requestId=null){return {version:VERSION,type,requestId,payload};}
