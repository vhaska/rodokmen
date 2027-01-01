import { personNotesFor } from './archive/personNotes.ts';
import { people, relationships, unions, collateralIds } from './data.ts';
import type { Person, Relationship, Union } from './model.ts';
export const CARD_W=230, CARD_H=99;
const GAP=96, ROW=175;
export type Positioned = {person:Person;x:number;y:number;depth:number};
export const byId = new Map(people.map(p=>[p.id,p]));
export const parentsOf=(id:string)=>relationships.filter(r=>r.child===id);
export const childrenOf=(id:string)=>relationships.filter(r=>r.parent===id);
export const partnersOf=(id:string)=>unions.filter(u=>u.a===id||u.b===id);
export const groups=[
 {id:'all',label:'Celý rodokmen',subtitle:'Mateřská i otcovská větev',roots:['public-root']},
 {id:'maternal',label:'Po matce',subtitle:'Kučerovi, Salajovi a Gazdovi',roots:['public-mother']},
 {id:'paternal',label:'Po otci',subtitle:'Haškovi, Ducháčkovi a Štěrbovi',roots:['public-father']},
 {id:'maternal-grandfather',label:'Dědeček po matce',subtitle:'František Kučera',roots:['frantisek-1932'],directOnly:true},
 {id:'maternal-grandmother',label:'Babička po matce',subtitle:'Marie Kučerová (Salajová)',roots:['marie-1930'],directOnly:true},
 {id:'paternal-grandfather',label:'Dědeček po otci',subtitle:'Adolf Haške / Haška',roots:['adolf-1934'],directOnly:true},
 {id:'paternal-grandmother',label:'Babička po otci',subtitle:'Věra Štěrbová / Hašková',roots:['vera-1940'],directOnly:true},
 {id:'haska',label:'Haškovi',subtitle:'Přímá linie',roots:['adolf-1905']},
 {id:'duchacek',label:'Ducháčkovi',subtitle:'Vítějeves',roots:['marie-1910']},
 {id:'sterba',label:'Štěrbovi',subtitle:'Bohuňov a Poříčí',roots:['vera-1940']},
 {id:'salaj',label:'Salajovi / Szalay',subtitle:'Huty',roots:['marie-1930']},
 {id:'gazda',label:'Gazdovi / Jakdovi',subtitle:'Annin původ',roots:['anna-gazdova']},
 {id:'kucera',label:'Kučerovi a Peterkovi',subtitle:'Sulkovec a Hlásnice',roots:['frantisek-1932']},
 {id:'tomas',label:'Tomáš Salaj (vedlejší větev)',subtitle:'Bratr Marie',roots:['tomas-1927'],collateral:true}
];
const allowed=(r:Relationship,show:boolean)=>show||!['uncertain','probable'].includes(r.status);
// Contour-based pedigree layout. Each subtree stays in its own horizontal
// interval at every shared level; unlike independent row centering, this
// preserves the real family grouping and keeps parent pairs in order.
export function layout(roots:string[],depthLimit:number,showHypotheses:boolean,options:{includeCollateral?:boolean}={}){
 const claimed=new Set<string>();
 const combine=(trees:Positioned[][]):Positioned[]=>{
  const result:Positioned[]=[];const rootXs:number[]=[];
  for(const tree of trees){
   if(!tree.length)continue;
   let shift=0;
   if(result.length){
    const comparisons:number[]=[];
    for(const n of tree) {
     const overlaps=result.filter(a=>a.depth===n.depth);
     if(overlaps.length) comparisons.push(Math.max(...overlaps.map(a=>a.x))+CARD_W+GAP-n.x);
    }
    shift=Math.max(CARD_W+GAP,...comparisons);
   }
   rootXs.push(tree[0].x+shift);
   result.push(...tree.map(n=>({...n,x:n.x+shift})));
  }
  const midpoint=rootXs.length?(rootXs[0]+rootXs[rootXs.length-1])/2:0;
  return result.map(n=>({...n,x:n.x-midpoint}));
 };
 function visit(id:string,depth:number,path:Set<string>):Positioned[]{
  if(path.has(id)||claimed.has(id))return [];
  const person=byId.get(id);if(!person)return [];
  claimed.add(id);
  const links=depth<depthLimit?parentsOf(id).filter(r=>allowed(r,showHypotheses)):[];
  // Data order is intentional (mother's family left, father's right at root).
  const trees=links.map(r=>visit(r.parent,depth+1,new Set([...path,id])));
  return [{person,x:0,y:0,depth},...combine(trees)];
 }
 let nodes=combine(roots.map(id=>visit(id,0,new Set())));
 // Optional collateral people are kept in a separate dataset. Insert known
 // siblings beside their direct relative only when an actual parent edge is visible.
 if(options.includeCollateral===true){
  for(const person of people.filter(p=>collateralIds.has(p.id)&&!nodes.some(n=>n.person.id===p.id))){
   const parentIds=new Set(parentsOf(person.id).filter(r=>allowed(r,showHypotheses)).map(r=>r.parent));
   const anchor=nodes.find(n=>!collateralIds.has(n.person.id)&&parentsOf(n.person.id).some(r=>parentIds.has(r.parent)&&allowed(r,showHypotheses)&&nodes.some(p=>p.person.id===r.parent&&p.depth===n.depth+1)));
   if(!anchor)continue;
   const x=anchor.x+CARD_W+GAP;
   const next=nodes.filter(n=>n.depth===anchor.depth&&n.x>anchor.x).sort((a,b)=>a.x-b.x)[0];
   const shift=next?Math.max(0,x+CARD_W+GAP-next.x):0;
   nodes=nodes.map(n=>n.depth===anchor.depth&&n.x>anchor.x?{...n,x:n.x+shift}:n);
   nodes.push({person,x,y:0,depth:anchor.depth});
  }
 }
 const maxDepth=Math.max(0,...nodes.map(n=>n.depth));
 const minX=Math.min(0,...nodes.map(n=>n.x));
 const all=nodes.map(n=>({...n,x:n.x-minX,y:(maxDepth-n.depth)*ROW}));
 const ids=new Set(all.map(n=>n.person.id));
 const edges=relationships.filter(r=>ids.has(r.parent)&&ids.has(r.child)&&allowed(r,showHypotheses));
 return {nodes:all,edges,maxDepth};
}
/** Marriage links are only drawn between unobstructed adjacent partners. */
export function visiblePartnerLinks(nodes:Positioned[],links:Union[]=unions){
 const byId=new Map(nodes.map(n=>[n.person.id,n]));
 return links.flatMap(union=>{
  const a=byId.get(union.a),b=byId.get(union.b);
  if(!a||!b||a.y!==b.y)return [];
  const [left,right]=a.x<=b.x?[a,b]:[b,a];
  if(nodes.some(n=>n.y===left.y&&n.x>left.x&&n.x<right.x))return [];
  return [{union,left,right}];
 });
}
/** A date sits above the midpoint of its own edge, rotated parallel to it.
 * The label stays upright even for a right-to-left edge. */
export function marriageLabelGeometry(sx:number,sy:number,tx:number,ty:number){
 let angle=Math.atan2(ty-sy,tx-sx)*180/Math.PI;
 if(angle>90)angle-=180;else if(angle< -90)angle+=180;
 return {x:(sx+tx)/2,y:(sy+ty)/2,angle,length:Math.hypot(tx-sx,ty-sy)};
}
export function normalize(q:string){return q.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
export function matchPerson(p:Person,q:string){return normalize([p.name,p.years,p.place,p.occupation,p.summary,p.birthName,...(p.aliases||[]),...(p.events||[]).flatMap(e=>[e.label,e.date,e.place,e.note,e.sources.join(' ')]),...personNotesFor(p.id).flatMap(n=>[n.category,n.text,n.attested,n.place,n.sources.join(' ')]),...partnersOf(p.id).flatMap(u=>[u.date,u.place,u.note])].join(' ')).includes(normalize(q))}
export function related(p:Person):{relation:string;person:Person;edge?:Relationship;union?:Union;sharedParentEdge?:Relationship}[]{
 const result:{relation:string;person:Person;edge?:Relationship;union?:Union;sharedParentEdge?:Relationship}[]=[];
 const seen=new Set<string>([p.id]);
 for(const r of parentsOf(p.id)){const person=byId.get(r.parent);if(person){result.push({relation:'Rodič',person,edge:r});seen.add(person.id)}}
 for(const u of partnersOf(p.id)){const person=byId.get(u.a===p.id?u.b:u.a);if(person){result.push({relation:'Partner / partnerka',person,union:u});seen.add(person.id)}}
 for(const r of childrenOf(p.id)){const person=byId.get(r.child);if(person){result.push({relation:'Dítě',person,edge:r});seen.add(person.id)}}
 for(const par of parentsOf(p.id))for(const r of childrenOf(par.parent)){const person=byId.get(r.child);if(person&&!seen.has(person.id)){result.push({relation:'Sourozenec / polosourozenec',person,edge:r,sharedParentEdge:par});seen.add(person.id)}}
 return result;
}

