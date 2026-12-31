import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { people, relationships, unions, collateralIds, research } from '../src/data.ts';
import { personNotes } from '../src/archive/personNotes.ts';
import { webSources, webResearchNotes } from '../src/webEvidence.ts';
import { sourceCitation } from '../src/citations.ts';
import { confidence, branches } from '../src/model.ts';
import { vitalCoverage } from '../src/facts.ts';

// This export is private. Never import it into the frontend or copy it to public/.
export function chatDatabase(){
 const persons=people.filter(p=>!p.placeholder);
 const byId=new Map(people.map(p=>[p.id,p]));
 const name=(id:string)=>{const p=byId.get(id);return p?.placeholder?'anonymní spojovací uzel ('+id+')':(p?.name||id)+' ('+id+')'};
 const sourceIds=(ids:string[])=>ids.join(', ');
 // Keep confirmed/family and probable paths separate from hypotheses. Generation
 // means minimum number of parent edges; no placeholder's name is disclosed.
 const depth=new Map<string,number>([['public-root',0]]);
 const queue=['public-root'];
 while(queue.length){const child=queue.shift()!;for(const r of relationships.filter(r=>r.child===child)){
  if(!depth.has(r.parent)){depth.set(r.parent,depth.get(child)!+1);queue.push(r.parent)}
 }}
 const sorted=[...persons].sort((a,b)=>(depth.get(a.id)??100)-(depth.get(b.id)??100)||a.name.localeCompare(b.name,'cs'));
 const personLines=sorted.map(p=>{
  const vital=vitalCoverage(p,unions);
  const event=(es:typeof vital.birth)=>es.map(e=>[e.date,e.place,confidence[e.status],sourceIds(e.sources)].filter(Boolean).join(' · ')).join('; ')||'nezjištěno';
  return '- '+p.name+' ('+p.id+') | '+p.years+' | '+branches[p.branch].name+' | '+(collateralIds.has(p.id)?'vedlejší':p.status==='uncertain'?'kandidát':'přímá větev (jistota vazeb viz detail)')+' | narození: '+event(vital.birth)+' | úmrtí: '+event(vital.death);
 });
 const sections=[
 '# Rodokmen Vojtěcha Hašky — soukromá znalostní databáze',
 'Automaticky generovaný textový export všech aktuálně evidovaných osob a výzkumných údajů. Zdrojem pravdy je datový model repozitáře vhaska/rodokmen; tento soubor generuje npm run archive a udržuje se také v Library. Nejde o veřejný web ani jeho export. Anonymní spojovací uzly neobsahují osobní údaje žijících lidí.',
 '## Jak databázi používat',
 'Vyhledej osobu podle jména, varianty nebo stabilního ID. V detailu jsou data, role, vazby a všechny prameny. Doložený záznam není automaticky doložená totožnost; respektuj jistotu konkrétní události a každé rodičovské vazby. Nepřeváděj rok pouhé zmínky na rok narození či úmrtí, sčítání na vlastní křest ani odhad na přesné datum. Kandidáty nezahrnuj do potvrzených faktů. Pokud údaj není uveden, řekni „neznámý“ a až poté zahaj nový výzkum. Uváděj ID pramene a citaci; nevymýšlej odkazy. Doplňuj nové informace kanonicky, nikoli ručním editováním tohoto exportu.',
 'Evidováno: '+persons.length+' historických osob (z toho '+collateralIds.size+' vedlejších), '+relationships.length+' rodičovských vazeb včetně anonymní části, '+unions.length+' partnerství, '+personNotes.length+' osobních poznámek, '+webSources.length+' pramenů včetně výzkumných, '+webResearchNotes.length+' otevřených úkolů.',
 '## Rychlý rejstřík osob',
 ...personLines,
 '## Priorita: chybějící údaje o úmrtí přímých větví (od nejbližších generací)',
 ...sorted.filter(p=>!collateralIds.has(p.id)&&!vitalCoverage(p,unions).deathKnown).map(p=>'- '+name(p.id)+' — '+p.years+'; generace '+(depth.get(p.id)??'neurčena')+'; jistota osoby '+confidence[p.status]+'; zdroje '+sourceIds(p.sources)),
 '## Detail osob',
 ...sorted.flatMap(p=>[
  '### '+name(p.id),
  '- Větev: '+branches[p.branch].name+'; '+(collateralIds.has(p.id)?'vedlejší':'přímá větev (včetně kandidátů)')+'; generace '+(depth.get(p.id)??'neurčena')+'; pohlaví '+p.sex+'; jistota osoby: '+confidence[p.status]+'.',
  '- Životní údaj: '+p.years+'; rodné jméno: '+(p.birthName||'neuvedeno')+'; varianty: '+(p.aliases?.join(', ')||'neuvedeny')+'; obecná lokalita: '+(p.place||'neznámá')+'; povolání: '+(p.occupation||'neznámé')+'.',
  '- Souhrn: '+p.summary+' Prameny: '+sourceIds(p.sources)+'.',
  ...((p.events||[]).length?(p.events||[]).map(e=>'- Událost ['+e.kind+']: '+e.label+' | '+(e.date||'datum neznámé')+' | '+(e.place||'místo neznámé')+' | '+confidence[e.status]+' | '+sourceIds(e.sources)+(e.note?' | '+e.note:'')):['- Žádné samostatné datované události.']),
  ...relationships.filter(r=>r.child===p.id||r.parent===p.id).map(r=>'- '+(r.child===p.id?'Rodič: '+name(r.parent):'Dítě: '+name(r.child))+' | '+confidence[r.status]+' | '+sourceIds(r.sources)+(r.note?' | '+r.note:'')),
  ...unions.filter(u=>u.a===p.id||u.b===p.id).map(u=>'- Partner/sňatek: '+name(u.a===p.id?u.b:u.a)+' | '+(u.date||'datum sňatku neznámé')+' | '+(u.place||'místo sňatku neznámé')+' | '+confidence[u.status]+' | '+sourceIds(u.sources)+(u.note?' | '+u.note:'')),
  ...personNotes.filter(n=>n.personId===p.id).map(n=>'- Osobní poznámka ['+n.category+'; '+n.id+']: '+n.text+' | doloženo '+(n.attested||'datum neznámé')+' | '+(n.place||'místo neznámé')+' | '+confidence[n.status]+' | '+sourceIds(n.sources)),
  ...webResearchNotes.filter(n=>n.people.includes(p.id)).map(n=>'- Otevřený úkol: '+n.title+' ('+n.id+'); viz oddíl Úkoly.'),
 ]),
 '## Anonymní spojovací vazby',
 ...relationships.filter(r=>byId.get(r.parent)?.placeholder||byId.get(r.child)?.placeholder).map(r=>'- Rodič '+name(r.parent)+' → dítě '+name(r.child)+' | '+confidence[r.status]+' | '+sourceIds(r.sources)+(r.note?' | '+r.note:'')),
 '## Prameny a citace (včetně výzkumných, nikoli nutně připojených k osobě)',
 ...webSources.flatMap(s=>[
  '### '+s.id+' — '+s.title,
  '- '+sourceCitation(s).text,
  '- Typ: '+s.type+'; archiv: '+s.archive+'; referenční údaj: '+s.reference,
  '- Přepis/popisy: '+s.description,
  ...(s.privateEvidence?['- Soukromé důkazy: '+s.privateEvidence.archive+'; '+s.privateEvidence.files.join(', ')]:[]),
  ...(s.excerpts?.length?['- Dříve publikované výřezy: '+s.excerpts.map(e=>e.file+' ('+e.caption+')').join('; ')]:[]),
 ]),
 '## Úkoly a nevyřešené identity',
 ...webResearchNotes.flatMap(n=>[
  '### '+n.id+' — '+n.title,
  '- Osoby: '+n.people.map(name).join('; ')+'; typ: '+n.kind+'; řeší: '+(n.assignee==='owner'?'Vojtěch':'badatel')+'; prameny: '+sourceIds(n.sources),
  '- Důvod: '+n.reason,
  '- Další krok: '+n.next,
  ...(n.parentLinks?.length?['- Rodičovské vazby: '+n.parentLinks.map(([a,b])=>name(a)+' → '+name(b)).join('; ')]:[]),
  ...(n.partnerLinks?.length?['- Partnerské vazby: '+n.partnerLinks.map(([a,b])=>name(a)+' / '+name(b)).join('; ')]:[]),
  ...(n.links||[]).map(l=>'- '+l.label+': '+l.url),
 ]),
 '## Starší úkoly podle větví',
 ...research.flatMap(r=>['### '+r.title,...r.items.map(i=>'- '+i)]),
 '## Výzkumné protokoly (historické a pracovní údaje; přednost má aktuální detail!)',
 ];
 const base=new URL('../research/',import.meta.url);
 for(const f of readdirSync(base).filter(f=>f.endsWith('.md')&&f!=='coverage.md').sort()){
  sections.push('### research/'+f,readFileSync(new URL(f,base),'utf8').trim());
 }
 const privateBase=new URL('../private/originals/',import.meta.url);
 sections.push('## Soukromé archivní textové přepisy (pracovní, nepřipojené osoby nejsou potvrzené vztahy)');
 for(const folder of (existsSync(privateBase)?readdirSync(privateBase,{withFileTypes:true}):[]).filter(x=>x.isDirectory()).map(x=>x.name).sort()){
  const dir=new URL(folder+'/',privateBase);
  for(const f of readdirSync(dir).filter(f=>f.endsWith('.md')).sort())sections.push('### private/originals/'+folder+'/'+f,readFileSync(new URL(f,dir),'utf8').trim());
 }
 return sections.join('\n\n')+'\n';
}
