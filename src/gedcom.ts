import { people, relationships, unions, sources, collateralIds } from './data.ts';
import { confidence, type Event, type Person, type Union } from './model.ts';
import { notesForPerson } from './researchNotes.ts';
import { personNotesFor } from './archive/personNotes.ts';
import { includesKind } from './facts.ts';

const months=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
/** GEDCOM 5.5.1 date syntax; a question mark is a note, not a fictional date. */
export function gedcomDate(value:string):string|undefined{
 const s=value.trim().replace(/[–—]/g,'-');
 let m=s.match(/^asi (\d{4})\s*-\s*(\d{4})$/);
 if(m&&+m[1]<=+m[2])return 'BET '+m[1]+' AND '+m[2];
 m=s.match(/^(asi|před|po)\s+(.+)$/);
 if(m){const d=gedcomDate(m[2]);return d?({asi:'ABT',před:'BEF',po:'AFT'}[m[1]]+' '+d):undefined;}
 m=s.match(/^(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})$/);
 if(m){const day=+m[1],month=+m[2],year=+m[3];const dt=new Date(Date.UTC(year,month-1,day));if(dt.getUTCDate()===day&&dt.getUTCMonth()===month-1&&month>=1&&month<=12)return day+' '+months[month-1]+' '+m[3];}
 if(/^\d{4}$/.test(s))return s;
 return undefined;
}
const isHypothesis=(status:string)=>status==='probable'||status==='uncertain';
const stable=(s:string)=>{let h=2166136261;for(const c of s){h^=c.codePointAt(0)!;h=Math.imul(h,16777619);}return (h>>>0).toString(16).padStart(8,'0').toUpperCase()};
const nameValue=(p:Person,raw:string)=>{
 const v=raw.replace(/\s*\([^)]*\)\s*$/,'').trim();
 if(p.placeholder||!v.includes(' '))return v;
 const words=v.split(/\s+/);const surname=words.pop()!;return words.join(' ')+' /'+surname+'/';
};
/** Public structured export. Anonymous placeholders preserve both pedigrees without names/dates of living persons. */
export function gedcom(includeCollateral=false,includeHypotheses=true,includeAnonymous=true){
 const selected=people.filter(p=>(includeAnonymous||!p.placeholder)&&(includeCollateral||!collateralIds.has(p.id)));
 const ids=new Map(selected.map(p=>[p.id,'I'+stable(p.id)]));
 const sid=new Map(sources.map(s=>[s.id,'S'+s.id]));
 const peopleById=new Map(selected.map(p=>[p.id,p]));
 const lines:string[]=[];
 // GEDCOM 5.5.1 supports CONT and CONC. Split conservatively by UTF-8 bytes.
 const add=(level:number,tag:string,value?:string)=>{
  const prefix=level+' '+tag;
  if(value===undefined||value===''){lines.push(prefix);return;}
  const rows=value.replace(/@/g,'@@').split(/\r?\n/);
  const bytes=new TextEncoder();
  for(let i=0;i<rows.length;i++){
   let head=i===0?prefix:(level+1)+' CONT', part='';
   for(const c of rows[i]){if(bytes.encode(head+' '+part+c).length>248){lines.push(head+' '+part);head=(level+1)+' CONC';part='';}part+=c;}
   lines.push(head+(part?' '+part:''));
  }
 };
 const pointer=(level:number,tag:string,id:string)=>lines.push(level+' '+tag+' @'+id+'@');
 const record=(id:string,tag:string)=>lines.push('0 @'+id+'@ '+tag);
 const cite=(level:number,refs:string[])=>{for(const id of new Set(refs)){const x=sid.get(id);if(x){pointer(level,'SOUR',x);const src=sources.find(s=>s.id===id)!;add(level+1,'PAGE',src.reference);}}};
 const event=(tag:string,e:Pick<Event,'label'|'date'|'place'|'sources'|'note'|'status'>,asNote=false)=>{
  add(1,tag,tag==='DEAT'&&!e.date&&!e.place?'Y':undefined);
  if(tag==='EVEN')add(2,'TYPE',e.label);
  const dt=gedcomDate(e.date);
  if(dt&&!asNote)add(2,'DATE',dt);
  if(e.place&&!asNote)add(2,'PLAC',e.place);
  const notes=[e.status?confidence[e.status]:'',asNote||!dt?e.date:'',asNote?e.place:'',e.note].filter(Boolean);
  if(notes.length)add(2,'NOTE',notes.join('; '));
  cite(2,e.sources);
 };
 type Family={id:string;parents:string[];children:{id:string;uncertain:boolean;note:string;sources:string[]}[];union?:Union;};
 const families=new Map<string,Family>();
 const getFamily=(parents:string[])=>{
  const key=[...parents].sort().join('|');let f=families.get(key);
  if(!f){f={id:'F'+stable(key),parents,children:[]};families.set(key,f);}return f;
 };
 for(const u of unions){if(ids.has(u.a)&&ids.has(u.b)&&(includeHypotheses||!isHypothesis(u.status)))getFamily([u.a,u.b]).union=u;}
 for(const p of selected){
  const rel=relationships.filter(r=>r.child===p.id&&ids.has(r.parent)&&(includeHypotheses||!isHypothesis(r.status)));
  if(rel.length)getFamily(rel.map(r=>r.parent)).children.push({id:p.id,uncertain:rel.some(r=>isHypothesis(r.status)),note:rel.map(r=>peopleById.get(r.parent)!.name+': '+confidence[r.status]+(r.note?' ('+r.note+')':'')).join('; '),sources:rel.flatMap(r=>r.sources)});
 }
 add(0,'HEAD');add(1,'SOUR','RODOKMEN-HASKA');add(2,'NAME','Rodokmen Haškových');add(1,'GEDC');add(2,'VERS','5.5.1');add(2,'FORM','LINEAGE-LINKED');add(1,'CHAR','UTF-8');pointer(1,'SUBM','SUB1');
 record('SUB1','SUBM');add(1,'NAME','Rodinný archiv');
 for(const p of selected){
  record(ids.get(p.id)!,'INDI');add(1,'NAME',nameValue(p,p.birthName||p.name));
  if(!p.placeholder)for(const alias of [...new Set(p.aliases||[])])if(alias!==(p.birthName||p.name)){add(1,'NAME',nameValue(p,alias));add(2,'NOTE','Varianta jména v pramenech / rodinném soupisu');}
  add(1,'SEX',p.sex);add(1,'NOTE',p.placeholder?'Anonymní spojovací uzel; jméno a životní údaje nejsou veřejné.':p.name+'; '+p.years+'; '+confidence[p.status]+'; '+p.summary);
  if(p.occupation)add(1,'OCCU',p.occupation);
  if(!p.placeholder&&p.place)add(1,'NOTE','Obecná lokalita (nikoli místo narození nebo úmrtí): '+p.place);
  cite(1,p.sources);
  const used=new Set<string>();
  for(const e of p.events||[]){
   const tags:string[]=([['birth','BIRT'],['baptism','CHR'],['death','DEAT']] as const).filter(([k])=>includesKind(e,k)).map(([,tag])=>tag);
   if(e.kind==='burial')tags.push('BURI');
   if(e.kind==='residence'){event('RESI',e);continue;}
   if(!tags.length){event('EVEN',e);continue;}
   for(const tag of tags){
    // H1 is preferred over H2 in the unresolved conflict. Retain the alternative
    // and all standalone candidates as generic events, not duplicate vital facts.
    const preferred=p.id==='adolf-1905'&&tag==='BIRT'&&e.sources.includes('H1');
    if(used.has(tag)||(e.status==='uncertain'&&!preferred)){event('EVEN',e);continue;}
    used.add(tag);event(tag,e);
   }
  }
  if(!p.placeholder)for(const n of personNotesFor(p.id)){if(!includeHypotheses&&isHypothesis(n.status))continue;add(1,'NOTE',[n.category,n.attested?'Doloženo k datu: '+n.attested:'',n.place,confidence[n.status],n.text,'Prameny: '+n.sources.join(', ')].filter(Boolean).join('; '));}
  if(!p.placeholder)for(const n of notesForPerson(p.id)){add(1,'NOTE','Výzkum: '+n.title+'; '+n.reason+'; Další krok: '+n.next+'; prameny '+n.sources.join(', '));}
  for(const f of families.values()){
   if(f.parents.includes(p.id))pointer(1,'FAMS',f.id);
   const child=f.children.find(c=>c.id===p.id);
   if(child){pointer(1,'FAMC',f.id);if(child.uncertain)add(2,'STAT','challenged');add(2,'NOTE',child.note);}
  }
 }
 for(const f of families.values()){
  record(f.id,'FAM');
  for(const id of f.parents){const p=peopleById.get(id)!;pointer(1,p.sex==='F'?'WIFE':'HUSB',ids.get(id)!);}
  for(const child of f.children)pointer(1,'CHIL',ids.get(child.id)!);
  if(f.union){
   const u=f.union;
   if(u.date||u.place){
    const uncertain=u.status==='uncertain';
    event(uncertain?'EVEN':'MARR',{label:'Možný sňatek',date:u.date?.replace(/\?$/,'')||'',place:u.place,sources:u.sources,note:[u.date?.endsWith('?')?'Přiřazení ke dvojici nejisté.':null,u.note].filter(Boolean).join(' '),status:u.status});
   }
   add(1,'NOTE',confidence[u.status]+(u.note?'; '+u.note:''));cite(1,u.sources);
  }
  for(const c of f.children){add(1,'NOTE',peopleById.get(c.id)!.name+': '+c.note);cite(1,c.sources);}
 }
 for(const s of sources){record(sid.get(s.id)!,'SOUR');add(1,'TITL',s.title);add(1,'AUTH',s.archive);add(1,'TEXT',s.description);add(1,'NOTE',s.id+'; '+s.reference+(s.url?'; '+s.url:''));}
 add(0,'TRLR');return lines.join('\r\n')+'\r\n';
}
