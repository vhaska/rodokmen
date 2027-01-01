export const normalized=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
export const isDay=s=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s??''))return false;const d=new Date(s+'T00:00:00Z');return !isNaN(+d)&&d.toISOString().slice(0,10)===s};
export function exactDate(s){
 const m=String(s??'').trim().match(/^(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})$/);
 const iso=m?m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0'):s;
 return isDay(iso)?iso:null;
}
export function ancestors(start,edges){
 const depth=new Map([[start,0]]),q=[start];
 for(let i=0;i<q.length;i++)for(const r of edges.filter(r=>r.child===q[i])){
  if(!depth.has(r.parent)){depth.set(r.parent,depth.get(q[i])+1);q.push(r.parent)}
 }
 return depth;
}
const ev=(p,kind)=> (p.events??[]).filter(e=>e.kind===kind||(kind==='birth'&&e.kind==='birth-baptism'));
const documented=e=>e.status==='documented';
const exactFact=(p,kind)=>ev(p,kind).some(e=>documented(e)&&exactDate(e.date)&&e.place);
const unionKey=u=>[u.a,u.b].sort().join('+');
export function makeCases({people,relationships,unions,notes},attempts,today){
 const root=ancestors('public-root',relationships),walsch=ancestors('johanna-walsch',relationships);
 const direct=people.filter(p=>root.has(p.id)&&!p.placeholder),by=new Map(direct.map(p=>[p.id,p]));
 const branch=p=>walsch.has(p.id)?'walsch':p.branch;
 const cases=[];
 const add=(id,kind,persons,title,next,sources=[])=>{
  const list=persons.map(id=>by.get(id)).filter(Boolean);if(!list.length)return;
  const b=list.some(p=>branch(p)==='walsch')?'walsch':branch(list[0]);
  const depth=Math.min(...list.map(p=>root.get(p.id)));
  const base={death:100,marriage:78,birth:76,note:60}[kind] - ((kind==='death'||kind==='birth')&&list.every(p=>ev(p,kind).some(e=>exactDate(e.date)))?15:0);
  const related=attempts.filter(a=>a.caseId===id).sort((a,b)=>a.date.localeCompare(b.date));
  const recent=related.at(-1),blocked=recent?.outcome==='blocked'&&(!recent.retryAfter||recent.retryAfter>today);
  const recentDays=recent?Math.max(0,(Date.parse(today)-Date.parse(recent.date))/86400000):99;
  // Evidence availability is a heuristic, not a probability.
  const score=base-Math.min(depth,20)*3+Math.min(sources.length,5)*2-Math.min(related.length,4)*2-(recentDays<3?12:0);
  cases.push({id,kind,branch:b,depth,score,people:list.map(p=>p.id),title,next,sources,blocked:Boolean(blocked),lastAttempt:recent??null});
 };
 for(const p of direct){
  for(const kind of ['death','birth'])if(!exactFact(p,kind))
   add('person:'+p.id+':'+kind,kind,[p.id],p.name+': '+(kind==='death'?'úmrtí':'narození/křest'),
    'Doplň přesné datum, místo a originální doklad; nejprve porovnej dosavadní události a prameny.',p.sources);
 }
 for(const u of unions)if(by.has(u.a)&&by.has(u.b)&&(!exactDate(u.date)||!u.place||u.status!=='documented'))
  add('union:'+unionKey(u)+':marriage','marriage',[u.a,u.b],by.get(u.a).name+' / '+by.get(u.b).name+': ověřit oddavky','Najdi originální oddací zápis, neodvozuj existenci sňatku pouze ze vztahu.',u.sources);
 for(const n of notes)if(n.assignee!=='owner'&&!['salaj-collateral','salaj-paul'].includes(n.id))
  add('note:'+n.id,'note',n.people,n.title,n.next,n.sources);
 return cases.sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
}
export function selectBatch(cases,limit,attempts=[]){
 const eligible=cases.filter(c=>!c.blocked),out=[],used=new Set();
 const lastBy=new Map();for(const a of attempts)if(!lastBy.has(a.branch)||lastBy.get(a.branch)<a.date)lastBy.set(a.branch,a.date);
 const take=c=>{if(!c||out.length>=limit)return;out.push(c);used.add(c.branch)};
 // Missing deaths first, but still reserve one Walsch case when possible.
 take(eligible[0]);if(limit>=2&&!used.has('walsch'))take(eligible.find(c=>c.branch==='walsch'));
 while(out.length<limit){
  const remaining=eligible.filter(c=>!out.some(x=>x.id===c.id));
  const fresh=remaining.filter(c=>!used.has(c.branch));
  fresh.sort((a,b)=>(lastBy.get(a.branch)??'').localeCompare(lastBy.get(b.branch)??'')||b.score-a.score);
  const c=fresh[0]??remaining[0];if(!c)break;take(c);
 }
 return out;
}
export function uncovered(attempts,caseId,book,from,to){
 const valid=attempts.filter(a=>a.caseId===caseId&&a.book===book&&a.complete&&['found','none'].includes(a.outcome)).map(a=>[a.from,a.to]).sort((a,b)=>a[0]-b[0]);let pos=from;const missing=[];
 for(const [a,b] of valid){if(b<pos||a>to)continue;if(a>pos)missing.push([pos,Math.min(to,a-1)]);pos=Math.max(pos,b+1);if(pos>to)break}
 if(pos<=to)missing.push([pos,to]);return missing;
}
export function audit({people,relationships,unions,sources}){
 const warnings=[],ids=new Set(people.map(p=>p.id)),sourceIds=new Set(sources.map(s=>s.id));
 const dup=(arr,label)=>{const seen=new Set();for(const x of arr){if(seen.has(x))warnings.push({type:'duplicate',detail:label+': '+x});seen.add(x)}};
 dup(people.map(p=>p.id),'person');dup(unions.map(unionKey),'union');dup(relationships.map(r=>r.parent+'>'+r.child),'relation');dup(sources.map(s=>s.id),'source');
 const check=(id,refs)=>{for(const r of refs??[])if(!sourceIds.has(r))warnings.push({type:'source',detail:id+' / '+r})};
 const years=new Map();
 for(const p of people){check(p.id,p.sources);const e=p.events??[];dup(e.map(x=>[x.kind,x.date,x.place,x.status,(x.sources??[]).join(',')].join('|')),p.id+' event');
  for(const x of e){check(p.id,x.sources);if(/^\d{1,2}\.\s*\d{1,2}\.\s*\d{4}$/.test(x.date??'')&&!exactDate(x.date))warnings.push({type:'invalid-date',detail:p.id+' '+x.date})}
  const b=ev(p,'birth').filter(documented).map(x=>exactDate(x.date)).filter(Boolean),d=ev(p,'death').filter(documented).map(x=>exactDate(x.date)).filter(Boolean);
  if(new Set(b).size>1||new Set(d).size>1)warnings.push({type:'contradictory-dates',detail:p.id});
  if(b.some(x=>d.some(y=>x>y)))warnings.push({type:'chronology',detail:p.id+' birth after death'});
  if(b.length===1)years.set(p.id,b[0]);
 }
 for(const r of relationships){check(r.parent+'>'+r.child,r.sources);if(!ids.has(r.parent)||!ids.has(r.child))warnings.push({type:'missing-person',detail:r.parent+'>'+r.child});const a=years.get(r.parent),b=years.get(r.child);if(r.status==='documented'&&a&&b&&a>=b)warnings.push({type:'chronology',detail:r.parent+' parent not older than '+r.child})}
 for(const u of unions){check(unionKey(u),u.sources);if(!ids.has(u.a)||!ids.has(u.b))warnings.push({type:'missing-person',detail:unionKey(u)})}
 return warnings;
}
export function stats({people,relationships,unions,sources},attempts,index){
 const root=ancestors('public-root',relationships),w=ancestors('johanna-walsch',relationships);
 const direct=people.filter(p=>root.has(p.id)&&!p.placeholder);
 const group=p=>w.has(p.id)?'walsch':p.branch;
 const groups={};
 for(const p of direct){const g=groups[group(p)]??={persons:0,birth:0,death:0,oldestDocumentedBirth:null,oldestDocumentedBaptism:null};g.persons++;g.birth+=Number(exactFact(p,'birth'));g.death+=Number(exactFact(p,'death'));
  for(const e of ev(p,'birth').filter(documented)){const d=exactDate(e.date);if(d&&(!g.oldestDocumentedBirth||d<g.oldestDocumentedBirth))g.oldestDocumentedBirth=d}
  for(const e of (p.events??[]).filter(e=>documented(e)&&(e.kind==='baptism'||e.kind==='birth-baptism'))){const d=exactDate(e.date);if(d&&(!g.oldestDocumentedBaptism||d<g.oldestDocumentedBaptism))g.oldestDocumentedBaptism=d}}
 const pairs=unions.filter(u=>direct.some(p=>p.id===u.a)&&direct.some(p=>p.id===u.b));
 return {direct:direct.length,documentedBirthDateAndPlace:direct.filter(p=>exactFact(p,'birth')).length,documentedDeathDateAndPlace:direct.filter(p=>exactFact(p,'death')).length,partnerPairs:pairs.length,documentedMarriageDateAndPlace:pairs.filter(u=>u.status==='documented'&&u.place&&exactDate(u.date)).length,sources:sources.length,attempts:attempts.length,completeAttempts:attempts.filter(a=>a.complete).length,indexedRecords:index.length,groups};
}
export function searchIndex(query,records,sources){
 const words=normalized(query).trim().split(/\s+/).filter(Boolean);if(!words.length)return [];
 const all=[...records.map(r=>({...r,origin:'indexed-record'})),...sources.map(s=>({id:s.id,origin:'source-catalog',title:s.title,archive:s.archive,reference:s.reference,note:s.description,url:s.url}))];
 return all.filter(r=>words.every(w=>normalized(JSON.stringify(r)).includes(w)));
}
export function validateLedger(attempts,records){
 const errors=[],ids=(arr,label)=>{const set=new Set();for(const x of arr){if(typeof x.id!=='string'||!x.id.trim()||set.has(x.id))errors.push(label+' invalid/duplicate id: '+x.id);set.add(x.id)}};
 ids(attempts,'attempt');ids(records,'index');
 for(const a of attempts){
  if(!['found','none','partial','blocked','index-only'].includes(a.outcome)||typeof a.complete!=='boolean'||!a.caseId||!a.branch||!a.book||!isDay(a.date)||!a.note||!a.evidence)errors.push('invalid attempt '+a.id);
  if(!Number.isInteger(a.from)||!Number.isInteger(a.to)||a.from<1||a.to<a.from)errors.push('invalid range '+a.id);
  if(a.complete&&!['found','none'].includes(a.outcome))errors.push('incomplete outcome marked complete '+a.id);
  if(a.retryAfter&&!isDay(a.retryAfter))errors.push('invalid retry '+a.id);
 }
 for(const r of records){if(!r.book||!Number.isInteger(r.frame)||r.frame<1||!r.kind||!r.names?.length||!r.evidence||!['original','index','transcription'].includes(r.reading)||!r.note||!r.url?.startsWith('https://'))errors.push('invalid index '+r.id)}
 return errors;
}
