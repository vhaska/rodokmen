import type { Person, Event, Union } from '../model.ts';
import { vitalFacts, familyFacts } from '../facts.ts';
import { dateQuality } from './intake.ts';

type Fact = Pick<Event,'date'|'status'>|Pick<Union,'date'|'status'>;
export type Coverage = 'exact'|'year'|'estimate'|'bound'|'probable'|'candidate'|'missing';
export const labels:Record<Coverage,string>={exact:'přesný den',year:'pouze rok',estimate:'odhad',bound:'hranice',probable:'pravděpodobné',candidate:'k ověření',missing:'chybí'};
export function coverage(facts:Fact[]):Coverage {
  const valid=facts.filter(f=>f.date&&dateQuality(f.date)!=='unknown');
  const accepted=valid.filter(f=>f.status==='documented'||f.status==='family');
  for(const [quality,label] of [['day','exact'],['year','year'],['estimate','estimate'],['bound','bound']] as const){
    if(accepted.some(f=>dateQuality(f.date)===quality))return label;
  }
  if(valid.some(f=>f.status==='probable'))return 'probable';
  return valid.length?'candidate':'missing';
}
export function completion(person:Person,unions:Union[]){
  const partners=familyFacts(person,unions);
  const birth=coverage(vitalFacts(person,'birth'));
  const baptism=coverage(vitalFacts(person,'baptism'));
  const death=coverage(vitalFacts(person,'death'));
  const marriage=coverage([...partners,...(person.events||[]).filter(e=>e.kind==='marriage')]);
  const missingPartner=partners.length===0||partners.every(u=>u.status==='uncertain');
  return {birth,baptism,death,marriage,partners,missingPartner};
}
