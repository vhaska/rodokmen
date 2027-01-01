import {directPeople,unions} from './data.ts';
import {webSources} from './webEvidence.ts';
import type {Branch,Event,Source} from './model.ts';
export type ReviewChoice='confirmed'|'transcription'|'rejected'|'needs-research';
export type ReviewCase={id:string;version:string;personId:string;personName:string;branch:Branch;title:string;date:string;place?:string;reason:string;sourceIds:string[];status:'probable'|'uncertain'};
export type ReviewDecision={caseId:string;version:string;choice:ReviewChoice;issue:number;reviewer:string;reviewedAt:string};
export type ReviewLedger={schema:1;decisions:ReviewDecision[]};
export const reviewOwner='vhaska';
export const reviewRepo='vhaska/rodokmen';
export const choices=['confirmed','transcription','rejected','needs-research'] as const;
const sourceById=new Map(webSources.map(s=>[s.id,s]));
export const reviewSources=(c:ReviewCase):Source[]=>c.sourceIds.map(id=>sourceById.get(id)).filter((s):s is Source=>!!s);
// Version is a deterministic change detector, not an authentication credential.
function digest(value:unknown){
 let h=0xcbf29ce484222325n;
 for(const byte of new TextEncoder().encode(JSON.stringify(value)))h=BigInt.asUintN(64,(h^BigInt(byte))*0x100000001b3n);
 return h.toString(16).padStart(16,'0');
}
function make(base:Omit<ReviewCase,'id'|'version'>,kind:string):ReviewCase{
 const sourceIds=[...new Set(base.sourceIds)].sort();
 const id=base.personId+'-'+kind+'-'+digest([base.date,sourceIds]);
 const version=digest([base.personId,base.title,base.date,base.place??'',base.reason,base.status,sourceIds.map(id=>{
  const s=sourceById.get(id);return [id,s?.title,s?.archive,s?.reference,s?.description,s?.url];
 })]);
 return {...base,sourceIds,id,version};
}
const vitalKinds=new Set(['birth','birth-baptism','baptism','death','marriage','burial']);
const exactDate=(date:string)=>/^\d{1,2}\.\s*\d{1,2}\.\s*\d{4}$/.test(date.trim());
const eligibleSource=(ids:string[])=>ids.some(id=>{const s=sourceById.get(id);return s&&(s.type==='register'||s.type==='index')});
const ancestors=new Map(directPeople.filter(p=>!p.placeholder&&p.branch!=='root').map(p=>[p.id,p]));
const candidates:ReviewCase[]=[];
for(const p of ancestors.values()){
 for(const e of p.events??[]){
  if(!vitalKinds.has(e.kind)||!exactDate(e.date)||!['probable','uncertain'].includes(e.status)||!eligibleSource(e.sources))continue;
  candidates.push(make({personId:p.id,personName:p.name,branch:p.branch,title:e.label,date:e.date,place:e.place,
   reason:e.note||p.summary,sourceIds:e.sources,status:e.status as 'probable'|'uncertain'},e.kind));
 }
}
for(const u of unions){
 const a=ancestors.get(u.a),b=ancestors.get(u.b);
 if(!a||!b||!u.date||!exactDate(u.date)||!['probable','uncertain'].includes(u.status)||!eligibleSource(u.sources))continue;
 candidates.push(make({personId:a.id,personName:a.name+' a '+b.name,branch:a.branch,title:'Sňatek – kandidátní totožnost',date:u.date,place:u.place,
  reason:u.note||'Ověřit totožnost obou snoubenců a datum sňatku.',sourceIds:u.sources,status:u.status as 'probable'|'uncertain'},'marriage-'+b.id));
}
// The existing supplemental Meisel evidence is intentionally not promoted to a canonical date.
const meisl=ancestors.get('terezie-meisl');
if(meisl&&sourceById.has('ME1')&&!candidates.some(c=>c.personId===meisl.id&&c.sourceIds.includes('ME1')&&c.date==='15. 11. 1838')){
 candidates.push(make({personId:meisl.id,personName:meisl.name,branch:meisl.branch,title:'Narození – kandidátní totožnost',date:'15. 11. 1838',place:'Březina č. 54',reason:'ME1 a H4 uvádějí otce Johanna Meisela, zatímco H3 uvádí Josefa. Shoduje se dům a matka Terezie ze Slatiny. Potvrdit čtení i totožnost samostatně.',sourceIds:['ME1','H3','H4'],status:'probable'},'birth-baptism'));
}
export const reviewCases=[...new Map(candidates.map(c=>[c.id,c])).values()].sort((a,b)=>
 Number(b.personId==='terezie-meisl')-Number(a.personId==='terezie-meisl')||Number(b.title.includes('Úmrtí'))-Number(a.title.includes('Úmrtí'))||a.personName.localeCompare(b.personName,'cs'));
export const latestDecision=(ledger:ReviewLedger,c:ReviewCase)=>ledger.decisions.filter(d=>d.caseId===c.id&&d.version===c.version).sort((a,b)=>a.reviewedAt.localeCompare(b.reviewedAt)||a.issue-b.issue).at(-1);
export function issueReviewUrl(c:ReviewCase,choice:ReviewChoice){
 const body=['RODOKMEN-REVIEW-V1','case: '+c.id,'version: '+c.version,'decision: '+choice].join('\n');
 return 'https://github.com/'+reviewRepo+'/issues/new?'+new URLSearchParams({title:'Ověření rodokmenu: '+c.id,body}).toString();
}
export function parseReviewBody(body:string){
 const m=/^RODOKMEN-REVIEW-V1\r?\ncase: ([a-z0-9-]+)\r?\nversion: ([a-f0-9]{16})\r?\ndecision: (confirmed|transcription|rejected|needs-research)\s*$/.exec(body);
 return m?{caseId:m[1],version:m[2],choice:m[3] as ReviewChoice}:undefined;
}
