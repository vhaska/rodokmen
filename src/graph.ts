import { people, relationships, unions } from './data';
import type { Person, Relationship } from './model';
export const CARD_W=230, CARD_H=99;
export type Positioned = {person:Person;x:number;y:number;depth:number};
export const byId = new Map(people.map(p=>[p.id,p]));
export const parentsOf=(id:string)=>relationships.filter(r=>r.child===id);
export const childrenOf=(id:string)=>relationships.filter(r=>r.parent===id);
export const partnersOf=(id:string)=>unions.filter(u=>u.a===id||u.b===id);
export const groups=[
 {id:'paternal',label:'Haškovi a Ducháčkovi',subtitle:'Otcovská větev',roots:['adolf-1934','vera-1940']},
 {id:'maternal',label:'Kučerovi a Salajovi',subtitle:'Mateřská větev',roots:['frantisek-1932','marie-1930','tomas-1927']},
 {id:'haska',label:'Haškovi',subtitle:'Přímá linie',roots:['adolf-1905']},
 {id:'duchacek',label:'Ducháčkovi',subtitle:'Vítějeves',roots:['marie-1910']},
 {id:'salaj',label:'Salajovi',subtitle:'Huty',roots:['marie-1930']},
 {id:'kucera',label:'Kučerovi',subtitle:'Sulkovec',roots:['frantisek-1932']},
 {id:'all',label:'Všechny rody',subtitle:'Celý veřejný rodokmen',roots:['adolf-1934','vera-1940','frantisek-1932','marie-1930','tomas-1927']}
];
export function layout(roots:string[],depthLimit:number,showHypotheses:boolean){
 const nodes = new Map<string,Positioned>(); let cursor=0;
 const visit=(id:string, depth:number,path:Set<string>):number=>{
   if(path.has(id)) return cursor;
   const existing=nodes.get(id); if(existing) return existing.x;
   const person=byId.get(id);if(!person)return cursor;
   const edges=depth<depthLimit?parentsOf(id).filter(r=>showHypotheses||!['uncertain','probable'].includes(r.status)):[];
   const parentX=edges.map(r=>visit(r.parent,depth+1,new Set([...path,id])));
   let x:number;
   if(parentX.length)x=parentX.reduce((a,b)=>a+b,0)/parentX.length;
   else{x=cursor;cursor+=CARD_W+45;}
   nodes.set(id,{person,x,y:0,depth});return x;
 };
 // Siblings with shared parents still need distinct positions on their generation row.
 roots.forEach(id=>{visit(id,0,new Set());cursor+=30;});
 const all=[...nodes.values()];
 const maxDepth=Math.max(0,...all.map(n=>n.depth));
 // Center each generation, retaining ancestral order while avoiding wide empty leaf slots.
 const rows = Array.from({length:maxDepth+1},(_,d)=>all.filter(n=>n.depth===d).sort((a,b)=>a.x-b.x));
 const widest=Math.max(1,...rows.map(row=>row.length));
 const step=CARD_W+52;
 const totalWidth=(widest-1)*step;
 for(let d=0;d<=maxDepth;d++){
   const row=rows[d];
   const offset=(totalWidth-(row.length-1)*step)/2;
   row.forEach((n,i)=>{n.x=offset+i*step;n.y=(maxDepth-d)*155;});
 }
 const edges=relationships.filter(r=>nodes.has(r.parent)&&nodes.has(r.child)&&(showHypotheses||!['uncertain','probable'].includes(r.status)));
 return {nodes:all,edges,maxDepth};
}
export function normalize(q:string){return q.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
export function matchPerson(p:Person,q:string){return normalize([p.name,p.years,p.place,p.occupation,p.summary,...(p.aliases||[])].join(' ')).includes(normalize(q))}
export function related(p:Person):{relation:string;person:Person;edge?:Relationship}[]{
 const result:{relation:string;person:Person;edge?:Relationship}[]=[];
 for(const r of parentsOf(p.id)){const person=byId.get(r.parent);if(person)result.push({relation:'Rodič',person,edge:r});}
 for(const u of partnersOf(p.id)){const person=byId.get(u.a===p.id?u.b:u.a);if(person)result.push({relation:'Partner / partnerka',person});}
 for(const r of childrenOf(p.id)){const person=byId.get(r.child);if(person)result.push({relation:'Dítě',person,edge:r});} return result;
}
