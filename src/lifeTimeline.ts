import type { Person, Relationship } from './model.ts';
import type { Positioned } from './graph.ts';

/** Only the existing years field is interpreted. An archival mention is NOT a birth,
 * and an estimated birth range must never be treated as a two-year lifespan. */
export type LifeSpan = {
  kind: 'span' | 'birth' | 'birth-range' | 'baptism' | 'mention' | 'upper-bound' | 'death' | 'unknown';
  start?: number;
  birthLatest?: number;
  end?: number;
  approximate?: boolean;
  century?: number;
  label: string;
};

export function parseLifeSpan(person: Pick<Person, 'years' | 'placeholder' | 'events'>): LifeSpan {
  const label = person.years.trim();
  if (person.placeholder) return {kind:'unknown',label:'Data nezveřejněna'};
  const s = label.replace(/[–—]/g,'-').replace(/\s+/g,' ').trim();
  let m: RegExpMatchArray | null;
  if ((m=s.match(/^doložen[ay]? (\d{4})$/i))) return {kind:'mention', start:+m[1],label};
  if ((m=s.match(/^křest (\d{4})(\?)?$/i))) return {kind:'baptism',start:+m[1],...(m[2]?{approximate:true}:{}),label};
  if ((m=s.match(/^(?:zemřel[ay]?|úmrtí) (\d{4})$/i))) return {kind:'death',start:+m[1],label};
  if ((m=s.match(/^asi (\d{4})\s*-\s*(\d{4})$/i)) && +m[2]>=+m[1]){
    const [start,end]=[+m[1],+m[2]];
    // Distinguish an estimated birth-to-death span from a birth-year range.
    if(person.events?.some(e=>e.kind==='death'&&e.status!=='uncertain'&&Number(e.date.match(/\d{4}$/)?.[0])===end))
      return {kind:'span',start,end,approximate:true,label};
    return {kind:'birth-range',start,birthLatest:end,approximate:true,label};
  }
  if ((m=s.match(/^(\d{4})\s*(?:\/\s*(\d{4})\s*)?-\s*před\s+(\d{4})$/i)) && +m[3]>+m[1]) return {kind:'upper-bound',start:+m[1],birthLatest:m[2]?+m[2]:undefined,end:+m[3],label};
  if ((m=s.match(/^(?:nar\.\s*)?(\d{4})(?:\s*\/\s*(\d{4}))?\s*-\s*(\d{4})$/i)) && +m[3]>=+(m[2]||m[1]) && (!m[2]||+m[2]>=+m[1])) return {kind:'span',start:+m[1],birthLatest:m[2]?+m[2]:undefined,end:+m[3],label};
  if ((m=s.match(/^(?:nar\.\s*|asi\s*)?(\d{4})(?:\s*-\s*\?)?$/i))) return {kind:'birth',start:+m[1],approximate:s.startsWith('asi'),label};
  if ((m=s.match(/^(\d{1,2})\. století$/i))) return {kind:'unknown',century:+m[1],label};
  return {kind:'unknown',label};
}

/** Shared vertical scale; all complete lives have exactly this many pixels per year. */
export const YEAR_HEIGHT = 5;
export const UNKNOWN_CARD_H = 116;
export const TIMELINE_CARD_W = 230;
const HORIZONTAL_GAP = 96;
const PRIVACY_GAP = 34;
export type TimeNode = Positioned & {life:LifeSpan;height:number;yearPositioned:boolean;note:string};
export function lifeTimeline(nodes: Positioned[]) {
  const lifeById=new Map(nodes.map(n=>[n.person.id,parseLifeSpan(n.person)]));
  const dates=[...lifeById.values()].flatMap(l=>[l.start,l.birthLatest,l.end,l.century!==undefined?(l.century-1)*100+1:undefined,l.century!==undefined?l.century*100:undefined].filter((v):v is number=>v!==undefined));
  const hasDates=dates.length>0;
  const start=hasDates?Math.floor(Math.min(...dates)/100)*100:0;
  const present=nodes.some(n=>n.person.placeholder)?new Date().getFullYear():0;
  const end=hasDates?Math.max(Math.max(...dates)+5,present):100;
  const years=end-start;
  const ticks=hasDates?Array.from({length:Math.floor(years/25)+1},(_,i)=>start+i*25):[];
  const toY=(year:number)=>(year-start)*YEAR_HEIGHT;
  const axisBottom=years*YEAR_HEIGHT+UNKNOWN_CARD_H;
  const knownY=new Map<string,number>();
  for(const n of nodes){
    const l=lifeById.get(n.person.id)!;
    if(l.start!==undefined)knownY.set(n.person.id,toY(l.start));
    else if(l.century!==undefined)knownY.set(n.person.id,toY((l.century-1)*100+50));
  }
  // An undated person is deliberately kept in an explicitly undated bottom area.
  // Anonymous living nodes are not assigned a fictitious birth date.
  const unknown=nodes.filter(n=>!knownY.has(n.person.id));
  const unknownDepths=[...new Set(unknown.map(n=>n.depth))].sort((a,b)=>b-a);
  const candidates:TimeNode[]=nodes.map(n=>{
    const life=lifeById.get(n.person.id)!;
    const complete=life.kind==='span'&&life.start!==undefined&&life.end!==undefined;
    const known=knownY.get(n.person.id);
    // A same-year lifetime has zero years of known resolution. Use a short marked
    // card rather than pretending to know its duration.
    const measurable=complete&&life.end!>life.start!;
    const height=measurable?(life.end!-life.start!)*YEAR_HEIGHT:UNKNOWN_CARD_H;
    const note=measurable?(life.birthLatest!==undefined?'≈ '+(life.end!-life.birthLatest)+'–'+(life.end!-life.start!)+' let':'≈ '+(life.end!-life.start!)+' let'):
      life.kind==='mention'?'Pouze doložená zmínka':life.kind==='baptism'?'Křest · délka života neznámá':life.kind==='death'?'Pouze úmrtí':life.kind==='upper-bound'?'Úmrtí před uvedeným rokem':life.kind==='birth-range'?'Odhad narození · úmrtí neznámé':life.kind==='birth'?'Úmrtí neznámé':life.century!==undefined?'Pouze století · poloha orientační':complete?'Narození i úmrtí v témže roce':n.person.placeholder?'Data nezveřejněna':'Bez dat pro časové umístění';
    return {...n,life,height,note,yearPositioned:known!==undefined,y:known??axisBottom+PRIVACY_GAP+unknownDepths.indexOf(n.depth)*(UNKNOWN_CARD_H+36)};
  });
  // Keep the original horizontal pedigree coordinates wherever available.
  // Lifespans can overlap across generations; move only horizontally to avoid
  // card collisions, never distort a birth year or life duration vertically.
  const placed:TimeNode[]=[];
  for(const n of [...candidates].sort((a,b)=>a.x-b.x||b.depth-a.depth)){
    const occupied=placed.filter(p=>n.y<p.y+p.height+12&&n.y+n.height+12>p.y);
    const fits=(x:number)=>occupied.every(p=>x+TIMELINE_CARD_W+HORIZONTAL_GAP<=p.x||x>=p.x+TIMELINE_CARD_W+HORIZONTAL_GAP);
    const options=[n.x,...occupied.flatMap(p=>[p.x-TIMELINE_CARD_W-HORIZONTAL_GAP,p.x+TIMELINE_CARD_W+HORIZONTAL_GAP])].sort((a,b)=>Math.abs(a-n.x)-Math.abs(b-n.x)||a-b);
    const x=options.find(fits)??n.x;
    placed.push({...n,x});
  }
  const minX=Math.min(0,...placed.map(n=>n.x));
  const result=placed.map(n=>({...n,x:n.x-minX}));
  const width=Math.max(TIMELINE_CARD_W,...result.map(n=>n.x+TIMELINE_CARD_W));
  const height=Math.max(axisBottom,...result.map(n=>n.y+n.height));
  return {nodes:result,hasDates,start,end,years,ticks,axisBottom,width,height,unknownCount:unknown.length};
}
export const timelinePercentage=(year:number,start:number,years:number)=>(year-start)/years*100;
export const timelineDuration=(yearA:number,yearB:number,years:number)=>(yearB-yearA)/years*100;

/** One shared fork for each visible pair of biological co-parents. Coordinates
 * are routing geometry, not an asserted wedding, birth or other event date. */
export type FamilyJunction = {
  id:string; parents:[string,string]; x:number; y:number;
  children:{id:string;links:Relationship[]}[];
};
export function timelineFamilyJunctions(nodes:TimeNode[],edges:Relationship[]):FamilyJunction[]{
  const byId=new Map(nodes.map(n=>[n.person.id,n]));
  const byChild=new Map<string,Relationship[]>();
  for(const r of edges){
    if(!byId.has(r.parent)||!byId.has(r.child))continue;
    const links=byChild.get(r.child)??[];
    if(!links.some(l=>l.parent===r.parent))links.push(r);
    byChild.set(r.child,links);
  }
  const pairs=new Map<string,FamilyJunction>();
  for(const [child,links] of byChild){
    if(links.length!==2)continue;
    const parents=links.map(l=>l.parent).sort() as [string,string];
    const id='family:'+JSON.stringify(parents);
    const f=pairs.get(id)??{id,parents,x:0,y:0,children:[]};
    f.children.push({id:child,links});
    pairs.set(id,f);
  }
  const placed:FamilyJunction[]=[];
  for(const f of pairs.values()){
    const [a,b]=f.parents.map(id=>byId.get(id)!).sort((p,q)=>p.x-q.x);
    const gap=b.x-(a.x+TIMELINE_CARD_W);
    const px=gap>=20?(a.x+TIMELINE_CARD_W+b.x)/2:b.x+TIMELINE_CARD_W+18;
    const childY=Math.min(...f.children.map(c=>byId.get(c.id)!.y));
    const py=Math.max(8,Math.min(Math.max(a.y+a.height,b.y+b.height)+22,childY-22));
    const clear=(x:number,y:number)=>nodes.every(n=>x<n.x-8||x>n.x+TIMELINE_CARD_W+8||y<n.y-8||y>n.y+n.height+8)&&placed.every(p=>Math.hypot(p.x-x,p.y-y)>18);
    // Prefer a gap between the partners; search nearby open space if occupied.
    const xs=[px,...nodes.flatMap(n=>[n.x-14,n.x+TIMELINE_CARD_W+14]),Math.max(...nodes.map(n=>n.x+TIMELINE_CARD_W))+32].filter(x=>x>=6);
    const ys=[py,...Array.from({length:12},(_,i)=>[py-(i+1)*20,py+(i+1)*20]).flat()].filter(y=>y>=6);
    const candidates=xs.flatMap(x=>ys.map(y=>({x,y,cost:Math.abs(x-px)+Math.abs(y-py)*1.5}))).sort((p,q)=>p.cost-q.cost);
    const point=candidates.find(p=>clear(p.x,p.y))??{x:Math.max(...nodes.map(n=>n.x+TIMELINE_CARD_W))+32+placed.length*24,y:py};
    placed.push({...f,x:point.x,y:point.y});
  }
  return placed;
}
