import type { Event, Person, Union } from './model.ts';
export type VitalKind = 'birth' | 'baptism' | 'death';
export const includesKind=(e:Event,kind:VitalKind)=>e.kind===kind||(e.kind==='birth-baptism'&&(kind==='birth'||kind==='baptism'));
/** Facts are returned even when contested; consumers decide how to label/import them. */
export const vitalFacts=(p:Person,kind:VitalKind)=>(p.events||[]).filter(e=>includesKind(e,kind));
export const familyFacts=(p:Person,unions:Union[])=>unions.filter(u=>u.a===p.id||u.b===p.id);
export const factText=(e:Pick<Event,'date'|'place'>)=>[e.date,e.place].filter(Boolean).join(' · ');
export const isCandidate=(e:Event)=>e.status==='uncertain';
/** A general location is not a birth/death location. No guessing from prose or life-year labels. */
export function vitalCoverage(p:Person,unions:Union[]){
 const birth=vitalFacts(p,'birth'),death=vitalFacts(p,'death'),baptism=vitalFacts(p,'baptism');
 const marriages=familyFacts(p,unions).filter(u=>u.date||u.place);
 const birthKnown=birth.some(e=>!isCandidate(e)),deathKnown=death.some(e=>!isCandidate(e));
 return {birth,death,baptism,marriages,birthKnown,deathKnown,birthPlace:birth.some(e=>!isCandidate(e)&&e.place),deathPlace:death.some(e=>!isCandidate(e)&&e.place)};
}
