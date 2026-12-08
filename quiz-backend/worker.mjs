const ORIGIN='https://farmingrunner.github.io';
const now=()=>new Date().toISOString();
const dayKST=t=>new Date(Date.parse(t)+9*3600000).toISOString().slice(0,10);
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
const random=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const id=()=>crypto.randomUUID();
const reply=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','Access-Control-Allow-Origin':ORIGIN,'Access-Control-Allow-Headers':'Authorization,Content-Type','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Origin'}});
const fail=(message,status=400)=>reply({error:message},status);
const query=(db,sql,...args)=>db.prepare(sql).bind(...args);
const all=async(db,sql,...args)=>(await query(db,sql,...args).all()).results;
const first=async(db,sql,...args)=>query(db,sql,...args).first();
const run=async(db,sql,...args)=>query(db,sql,...args).run();
async function authenticate(req,db){const h=req.headers.get('Authorization')||'';if(!/^Bearer [a-f0-9]{64}$/.test(h))return null;return first(db,'SELECT id FROM participants WHERE token_hash=?',await sha(h.slice(7)));}
async function captcha(token,env){if(!env.TURNSTILE_SECRET||typeof token!=='string'||token.length>2048)return false;const body=new URLSearchParams({secret:env.TURNSTILE_SECRET,response:token});const resp=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body});if(!resp.ok)return false;const r=await resp.json();return r.success===true&&r.hostname==='farmingrunner.github.io'&&r.action==='register';}
function unbiasedIndex(n){if(!Number.isSafeInteger(n)||n<1||n>0xffffffff)throw Error('invalid count');const lim=2**32-(2**32%n);let x;do{x=crypto.getRandomValues(new Uint32Array(1))[0]}while(x>=lim);return x%n}
export function choose(ids,n=3){const remaining=[...ids],out=[];while(remaining.length&&out.length<n)out.push(remaining.splice(unbiasedIndex(remaining.length),1)[0]);return out}
export async function handle(req,env){
 const u=new URL(req.url),p=u.pathname,db=env.DB,t=now(),method=req.method;
 if(req.headers.get('Origin')&&req.headers.get('Origin')!==ORIGIN)return fail('origin denied',403);
 if(method==='OPTIONS')return reply({},204===200?204:200);
 if(method==='GET'&&p==='/health')return reply({ok:true,version:1});
 if(method==='GET'&&p==='/questions'){let rows=await all(db,'SELECT id,en,ko FROM questions WHERE release_at<=? ORDER BY id',t);return reply(rows.map(r=>{const en=JSON.parse(r.en),ko=JSON.parse(r.ko);return{id:r.id,en:{q:en.q,options:en.options},ko:{q:ko.q,options:ko.options}}}));}
 if(method==='GET'&&p==='/events'){const rows=await all(db,'SELECT id,start_at,end_at,draw_at,threshold,kind,enabled,regions FROM events ORDER BY start_at');return reply(rows.map(r=>({...r,regions:JSON.parse(r.regions)})));}
 if(method==='GET'&&p.startsWith('/results/')){const r=await first(db,'SELECT * FROM drawings WHERE event_id=?',p.slice(9));return r?reply({...r,winners:JSON.parse(r.winners)}):fail('not published',404);}
 if(method==='GET'&&p.startsWith('/badge/')){const who=p.slice(7);if(!/^[a-f0-9-]{36}$/.test(who))return fail('invalid id');const r=await first(db,'SELECT COUNT(a.question_id) AS count FROM participants p LEFT JOIN correct_answers a ON p.id=a.participant_id WHERE p.id=? GROUP BY p.id',who);return r?reply({id:who,count:r.count,levels:[10,20,30,50,100,200,365].filter(x=>x<=r.count)}):fail('not found',404);}
 if(method==='POST'&&p==='/register'){const b=await req.json();if(!await captcha(b.captcha,env))return fail('verification failed',403);const token=random(),pid=id();await run(db,'INSERT INTO participants VALUES(?,?,?)',pid,await sha(token),t);return reply({id:pid,token},201);}
 if(p==='/admin/draw'&&method==='POST'){if(!env.ADMIN_SECRET||req.headers.get('Authorization')!=='Bearer '+env.ADMIN_SECRET)return fail('not authorized',401);const b=await req.json(),event=await first(db,'SELECT * FROM events WHERE id=?',b.event);if(!event||!event.enabled||t<event.draw_at||t<event.end_at)return fail('draw unavailable',409);const existing=await first(db,'SELECT * FROM drawings WHERE event_id=?',event.id);if(existing)return reply({...existing,winners:JSON.parse(existing.winners)});const ids=(await all(db,'SELECT participant_id FROM entries WHERE event_id=? ORDER BY participant_id',event.id)).map(x=>x.participant_id);const hash=await sha(JSON.stringify(ids)),winners=choose(ids,3);await run(db,'INSERT OR IGNORE INTO drawings VALUES(?,?,?,?,?)',event.id,t,ids.length,hash,JSON.stringify(winners));const saved=await first(db,'SELECT * FROM drawings WHERE event_id=?',event.id);return reply({...saved,winners:JSON.parse(saved.winners)});}
 const participant=await authenticate(req,db);if(!participant)return fail('invalid participant key',401);const pid=participant.id;
 if(method==='GET'&&p==='/progress'){const rows=await all(db,'SELECT question_id,answered_at,day_kst FROM correct_answers WHERE participant_id=? ORDER BY question_id',pid);return reply({id:pid,total:rows.length,today:rows.filter(r=>r.day_kst===dayKST(t)).length,correct:rows.map(r=>r.question_id),answers:rows.map(r=>({id:r.question_id,at:r.answered_at})),levels:[10,20,30,50,100,200,365].filter(x=>x<=rows.length)});}
 if(method==='POST'&&p==='/answer'){const b=await req.json();if(!Number.isInteger(b.id)||!Number.isInteger(b.choice)||b.choice<0||b.choice>3)return fail('invalid answer');const q=await first(db,'SELECT * FROM questions WHERE id=? AND release_at<=?',b.id,t);if(!q)return fail('question unavailable',404);const correct=b.choice===q.correct;let credited=false;if(correct){const r=await run(db,'INSERT OR IGNORE INTO correct_answers SELECT ?,?,?,? WHERE (SELECT COUNT(*) FROM correct_answers WHERE participant_id=? AND day_kst=?)<3',pid,q.id,t,dayKST(t),pid,dayKST(t));credited=r.meta.changes===1;}return reply({correct,credited,explanation:{en:JSON.parse(q.en).explanation,ko:JSON.parse(q.ko).explanation}});}
 if(method==='POST'&&p==='/enter'){const b=await req.json(),e=await first(db,'SELECT * FROM events WHERE id=?',b.event);if(!e||!e.enabled||t<e.start_at||t>=e.end_at)return fail('entry closed',409);if(b.adult!==true||b.acceptRules!==true||!JSON.parse(e.regions).includes(b.region))return fail('not eligible',403);const count=await first(db,'SELECT COUNT(*) AS n FROM correct_answers WHERE participant_id=? AND (?=\'lifetime\' OR (answered_at>=? AND answered_at<?))',pid,e.kind,e.start_at,e.end_at);if(count.n<e.threshold)return fail('threshold not reached',409);await run(db,'INSERT OR IGNORE INTO entries VALUES(?,?,?,?)',e.id,pid,b.region,t);return reply({entered:true,event:e.id,id:pid});}
 return fail('not found',404)
}
export default {async fetch(req,env){try{return await handle(req,env)}catch(e){return fail('request failed',500)}}};
