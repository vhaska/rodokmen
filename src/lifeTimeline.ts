import type { Person } from './model.ts';
import type { Positioned } from './graph.ts';

/** Only the existing years field is interpreted. An archival mention is NOT a birth,
 * and an estimated birth range must never be treated as a two-year lifespan. */
export type LifeSpan = {
  kind: 'span' | 'birth' | 'birth-range' | 'baptism' | 'mention' | 'upper-bound' | 'death' | 'unknown';
  start?: number;
  birthLatest?: number;
  end?: number;
  approximate?: boolean;
  label: string;
};

export function parseLifeSpan(person: Pick<Person, 'years' | 'placeholder'>): LifeSpan {
  const label = person.years.trim();
  if (person.placeholder) return {kind:'unknown',label:'Data nezveřejněna'};
  const s = label.replace(/[–—]/g,'-').replace(/\s+/g,' ').trim();
  let m: RegExpMatchArray | null;
  if ((m=s.match(/^doložen[ay]? (\d{4})$/i))) return {kind:'mention', start:+m[1],label};
  if ((m=s.match(/^křest (\d{4})$/i))) return {kind:'baptism',start:+m[1],label};
  if ((m=s.match(/^(?:zemřel[ay]?|úmrtí) (\d{4})$/i))) return {kind:'death',start:+m[1],label};
  if ((m=s.match(/^asi (\d{4})\s*-\s*(\d{4})$/i)) && +m[2]>=+m[1]) return {kind:'birth-range',start:+m[1],birthLatest:+m[2],approximate:true,label};
  if ((m=s.match(/^(\d{4})\s*(?:\/\s*(\d{4})\s*)?-\s*před\s+(\d{4})$/i)) && +m[3]>+m[1]) return {kind:'upper-bound',start:+m[1],birthLatest:m[2]?+m[2]:undefined,end:+m[3],label};
  if ((m=s.match(/^(?:nar\.\s*)?(\d{4})(?:\s*\/\s*(\d{4}))?\s*-\s*(\d{4})$/i)) && +m[3]>=+(m[2]||m[1]) && (!m[2]||+m[2]>=+m[1])) return {kind:'span',start:+m[1],birthLatest:m[2]?+m[2]:undefined,end:+m[3],label};
  if ((m=s.match(/^(?:nar\.\s*|asi\s*)?(\d{4})(?:\s*-\s*\?)?$/i))) return {kind:'birth',start:+m[1],approximate:s.startsWith('asi'),label};
  return {kind:'unknown',label};
}

export const TIMELINE_ROW = 48;
export const TIMELINE_AXIS = 58;
export function lifeTimeline(nodes: Positioned[]) {
  // Keep the original pedigree generation/branch order instead of reordering relatives by name.
  const rows = [...nodes].sort((a,b)=>b.depth-a.depth||a.x-b.x).map((node,index)=>({...node,life:parseLifeSpan(node.person),row:index}));
  const dates=rows.flatMap(({life})=>[life.start,life.birthLatest,life.end].filter((v):v is number=>v!==undefined));
  const hasDates=dates.length>0;
  const start=hasDates?Math.floor((Math.min(...dates)-5)/100)*100:0;
  const end=hasDates?Math.ceil((Math.max(...dates)+5)/100)*100:100;
  const years=end-start;
  const ticks=hasDates?Array.from({length:years/25+1},(_,i)=>start+i*25):[];
  return {rows,hasDates,start,end,years,ticks};
}
export const timelinePercentage=(year:number,start:number,years:number)=>(year-start)/years*100;
export const timelineDuration=(yearA:number,yearB:number,years:number)=>(yearB-yearA)/years*100;
