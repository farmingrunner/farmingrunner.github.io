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
export function drawRecorded(ids,n=6){const remaining=[...ids],selected=[],indices=[];while(remaining.length&&selected.length<n){const i=unbiasedIndex(remaining.length);indices.push(i);selected.push(remaining.splice(i,1)[0]);}return {selected,indices};}
const displayId=x=>'FR-'+x.slice(0,8).toUpperCase()+'-'+x.slice(-4).toUpperCase();
const claimDeadline=r=>new Date(Date.parse(dayKST(r.drawn_at)+'T00:00:00+09:00')+15*86400000).toISOString();
const publicDraw=r=>({event_id:r.event_id,drawn_at:r.drawn_at,eligible_count:r.eligible_count,manifest_hash:r.manifest_hash,winner_count:JSON.parse(r.winners).length,claim_deadline:claimDeadline(r)});
const adminDraw=r=>({...publicDraw(r),winners:JSON.parse(r.winners).map(displayId)});
export function personalResult(r,pid,t){if(!r)return null;const won=JSON.parse(r.winners).includes(pid),deadline=claimDeadline(r);return {event_id:r.event_id,won,claim_deadline:deadline,claim_open:won&&t<deadline};}
async function daily(db,pid,t,advance=false){
 const day=dayKST(t);
 const participant=await first(db,'SELECT created_at FROM participants WHERE id=?',pid);
 const allowance=3*Math.max(1,Math.floor((Date.parse(day)-Date.parse(dayKST(participant.created_at)))/86400000)+1);
 const used=(await first(db,'SELECT COUNT(*) AS n FROM correct_answers WHERE participant_id=?',pid)).n;
 const remaining=Math.max(0,allowance-used);
 let row=await first(db,'SELECT * FROM daily_quiz WHERE participant_id=? AND day_kst=?',pid,day);
 const locked=row&&[0,1,2].some(i=>Math.floor(row.failures/4**i)%4>=3);
 if(!row||(advance&&!locked&&row.cursor>=JSON.parse(row.ids).length&&remaining>0)){
  const fresh=await all(db,'SELECT id FROM questions WHERE release_at<=? AND NOT EXISTS (SELECT 1 FROM correct_answers WHERE participant_id=? AND question_id=questions.id) ORDER BY id LIMIT ?',t,pid,Math.min(3,remaining));
  const ids=JSON.stringify(fresh.map(x=>x.id));
  if(!row)await run(db,'INSERT OR IGNORE INTO daily_quiz VALUES(?,?,?,?,?)',pid,day,ids,0,0);
  else if(fresh.length)await run(db,'UPDATE daily_quiz SET ids=?,cursor=0,failures=0 WHERE participant_id=? AND day_kst=? AND ids=? AND cursor=? AND failures=?',ids,pid,day,row.ids,row.cursor,row.failures);
  row=await first(db,'SELECT * FROM daily_quiz WHERE participant_id=? AND day_kst=?',pid,day);
 }
 const available=(await first(db,'SELECT COUNT(*) AS n FROM questions WHERE release_at<=? AND NOT EXISTS (SELECT 1 FROM correct_answers WHERE participant_id=? AND question_id=questions.id)',t,pid)).n;
 return {...row,list:JSON.parse(row.ids),allowance,remaining,available};
}
async function dailyView(db,s){
 const locked=[0,1,2].some(i=>Math.floor(s.failures/4**i)%4>=3), complete=s.cursor>=s.list.length;
 const q=locked||complete?null:await first(db,'SELECT id,en,ko FROM questions WHERE id=?',s.list[s.cursor]);
 const safe=q?{id:q.id,en:{q:JSON.parse(q.en).q,options:JSON.parse(q.en).options},ko:{q:JSON.parse(q.ko).q,options:JSON.parse(q.ko).options}}:null;
 return {allowance:s.allowance,remaining:s.remaining,available:s.available,day:s.day_kst,position:s.cursor+1,size:s.list.length,failures:s.failures,mistakes:Math.floor(s.failures/4**s.cursor)%4,locked,complete,question:safe};
}
export async function handle(req,env){
 const u=new URL(req.url),p=u.pathname,db=env.DB,t=now(),method=req.method;
 if(req.headers.get('Origin')&&req.headers.get('Origin')!==ORIGIN)return fail('origin denied',403);
 if(method==='OPTIONS')return reply({},false?204:200);
 if(method==='GET'&&p==='/health')return reply({ok:true,version:3});

 if(method==='GET'&&p==='/events'){const rows=await all(db,'SELECT id,start_at,end_at,draw_at,threshold,kind,enabled,regions FROM events ORDER BY start_at');return reply(rows.map(r=>({...r,regions:JSON.parse(r.regions)})));}
 if(method==='GET'&&p.startsWith('/results/')){const r=await first(db,'SELECT * FROM drawings WHERE event_id=?',p.slice(9));return r?reply(publicDraw(r)):fail('not published',404);}
 if(method==='GET'&&p.startsWith('/badge/')){const who=p.slice(7);if(!/^[a-f0-9-]{36}$/.test(who))return fail('invalid id');const r=await first(db,'SELECT COUNT(a.question_id) AS count FROM participants p LEFT JOIN correct_answers a ON p.id=a.participant_id WHERE p.id=? GROUP BY p.id',who);return r?reply({id:who,count:r.count,levels:[10,20,30,50,100,200,365].filter(x=>x<=r.count)}):fail('not found',404);}
 if(method==='POST'&&p==='/register'){const b=await req.json();if(!await captcha(b.captcha,env))return fail('verification failed',403);const token=random(),pid=id();await run(db,'INSERT INTO participants VALUES(?,?,?)',pid,await sha(token),t);return reply({id:pid,token},201);}
 if(p==='/admin/audit'&&method==='POST'){if(!env.ADMIN_SECRET||req.headers.get('Authorization')!=='Bearer '+env.ADMIN_SECRET)return fail('not authorized',401);const b=await req.json(),r=await first(db,'SELECT * FROM draw_audit WHERE event_id=?',b.event);return r?reply(r):fail('audit not found',404);}
 if(p==='/admin/draw'&&method==='POST'){if(!env.ADMIN_SECRET||req.headers.get('Authorization')!=='Bearer '+env.ADMIN_SECRET)return fail('not authorized',401);const b=await req.json(),event=await first(db,'SELECT * FROM events WHERE id=?',b.event);if(!event||!event.enabled||t<event.draw_at||t<event.end_at)return fail('draw unavailable',409);const existing=await first(db,'SELECT * FROM drawings WHERE event_id=?',event.id);if(existing)return reply(adminDraw(existing));const entries=await all(db,'SELECT participant_id,region,entered_at FROM entries WHERE event_id=? AND entered_at>=? AND entered_at<? ORDER BY participant_id',event.id,event.start_at,event.end_at);const regions=JSON.parse(event.regions),ids=entries.filter(x=>regions.includes(x.region)).map(x=>x.participant_id);const manifest=JSON.stringify(ids),hash=await sha(manifest),{selected,indices}=drawRecorded(ids),winners=JSON.stringify(selected.slice(0,3)),alternates=JSON.stringify(selected.slice(3)),participantCount=(await first(db,'SELECT COUNT(*) AS n FROM participants WHERE created_at<?',event.end_at)).n;await db.batch([query(db,'INSERT OR IGNORE INTO draw_audit VALUES(?,?,?,?,?,?,?,?,?,?,?)',event.id,t,participantCount,ids.length,JSON.stringify(event),manifest,hash,'crypto.getRandomValues rejection sampling; ordered removal v1',JSON.stringify(indices),winners,alternates),query(db,'INSERT OR IGNORE INTO drawings SELECT event_id,drawn_at,eligible_count,manifest_hash,winners FROM draw_audit WHERE event_id=?',event.id)]);const saved=await first(db,'SELECT * FROM drawings WHERE event_id=?',event.id);return reply(adminDraw(saved));}
 const participant=await authenticate(req,db);if(!participant)return fail('invalid participant key',401);const pid=participant.id;
 if(method==='GET'&&p.startsWith('/my-result/')){const r=await first(db,'SELECT * FROM drawings WHERE event_id=?',p.slice(11));return r?reply(personalResult(r,pid,t)):fail('not published',404);}
 if(method==='GET'&&p==='/progress'){const rows=await all(db,'SELECT question_id,answered_at,day_kst FROM correct_answers WHERE participant_id=? ORDER BY question_id',pid);return reply({id:pid,total:rows.length,today:rows.filter(r=>r.day_kst===dayKST(t)).length,correct:rows.map(r=>r.question_id),answers:rows.map(r=>({id:r.question_id,at:r.answered_at})),levels:[10,20,30,50,100,200,365].filter(x=>x<=rows.length)});}
 if(method==='GET'&&p==='/questions')return reply(await dailyView(db,await daily(db,pid,t,true)));
 if(method==='POST'&&p==='/answer'){
  const b=await req.json();if(!Number.isInteger(b.id)||!Number.isInteger(b.choice)||b.choice<0||b.choice>3)return fail('invalid answer');
  const s=await daily(db,pid,t);if([0,1,2].some(i=>Math.floor(s.failures/4**i)%4>=3)||s.cursor>=s.list.length||b.id!==s.list[s.cursor]||b.day!==s.day_kst||b.position!==s.cursor+1||b.failures!==s.failures)return fail('question unavailable or stale',409);
  const q=await first(db,'SELECT * FROM questions WHERE id=? AND release_at<=?',b.id,t);if(!q)return fail('question unavailable',404);
  const correct=b.choice===q.correct, where='participant_id=? AND day_kst=? AND ids=? AND cursor=? AND failures=?', args=[pid,s.day_kst,s.ids,s.cursor,s.failures];
  const update=query(db,'UPDATE daily_quiz SET cursor=?,failures=? WHERE '+where,correct?s.cursor+1:0,s.failures+(correct?0:4**s.cursor),...args);
  let credited=false;
  if(correct){
   const insert=query(db,'INSERT OR IGNORE INTO correct_answers SELECT ?,?,?,? WHERE EXISTS (SELECT 1 FROM daily_quiz WHERE '+where+') AND (SELECT COUNT(*) FROM correct_answers WHERE participant_id=?)<?',pid,q.id,t,s.day_kst,...args,pid,s.allowance);
   const [i,u]=await db.batch([insert,update]);if(u.meta.changes!==1)return fail('question unavailable or stale',409);credited=i.meta.changes===1;
  }else{const u=await update.run();if(u.meta.changes!==1)return fail('question unavailable or stale',409);}
  return reply({correct,credited,...(correct?{explanation:{en:JSON.parse(q.en).explanation,ko:JSON.parse(q.ko).explanation}}:{}),daily:await dailyView(db,await daily(db,pid,t))});
 }
 if(method==='POST'&&p==='/enter'){const b=await req.json(),e=await first(db,'SELECT * FROM events WHERE id=?',b.event);if(!e||!e.enabled||t<e.start_at||t>=e.end_at)return fail('entry closed',409);if(b.adult!==true||b.acceptRules!==true||!JSON.parse(e.regions).includes(b.region))return fail('not eligible',403);const count=await first(db,'SELECT COUNT(*) AS n FROM correct_answers WHERE participant_id=? AND (?=\'lifetime\' OR (answered_at>=? AND answered_at<?))',pid,e.kind,e.start_at,e.end_at);if(count.n<e.threshold)return fail('threshold not reached',409);await run(db,'INSERT OR IGNORE INTO entries VALUES(?,?,?,?)',e.id,pid,b.region,t);return reply({entered:true,event:e.id,id:pid});}
 return fail('not found',404)
}
export default {async fetch(req,env){try{return await handle(req,env)}catch(e){return fail('request failed',500)}}};
