import { mkdirSync,writeFileSync,readFileSync } from 'node:fs';
import { people,relationships,unions,sources,collateralIds } from '../src/data.ts';
import { confidence,branches } from '../src/model.ts';
import { vitalCoverage } from '../src/facts.ts';
import { gedcom } from '../src/gedcom.ts';
import { completion,labels } from '../src/archive/coverage.ts';
const publicPeople=people.filter(p=>!p.placeholder);
const publicIds=new Set(publicPeople.map(p=>p.id));
const csv=(rows:unknown[][])=>'\uFEFF'+rows.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(';')).join('\r\n')+'\r\n';
const facts=publicPeople.map(person=>({person,...vitalCoverage(person,unions)}));
const fmt=(events:{date?:string;place?:string;status?:string;sources:string[]}[])=>events.map(e=>[e.date||'datum neznámé',e.place||'místo neznámé',e.status?confidence[e.status as keyof typeof confidence]:'',e.sources.join(', ')].filter(Boolean).join(' · ')).join('<br>')||'—';
const table=(s:string)=>s.replaceAll('|','&#124;').replaceAll('\n',' ');
const registered=unions.filter(u=>u.date);
const byId=new Map(people.map(p=>[p.id,p]));
const checklist=publicPeople.map(person=>({person,...completion(person,unions)}));
const distances=new Map<string,number>([['public-root',0]]);
const pending=['public-root'];
while(pending.length){
 const child=pending.shift()!;
 for(const r of relationships.filter(r=>r.child===child))if(!distances.has(r.parent)){distances.set(r.parent,distances.get(child)!+1);pending.push(r.parent);}
}
const deathPriority=(x:typeof checklist[number])=>x.death==='missing'||x.death==='candidate'?0:x.death==='exact'?2:1;
const sortedChecklist=[...checklist].sort((a,b)=>Number(collateralIds.has(a.person.id))-Number(collateralIds.has(b.person.id))||deathPriority(a)-deathPriority(b)||(distances.get(a.person.id)??100)-(distances.get(b.person.id)??100));
const completePartner=(u:typeof unions[number],id:string)=>byId.get(u.a===id?u.b:u.a)?.name??'Neznámý partner';
const partnerSummary=(item:typeof checklist[number])=>item.partners.map(u=>completePartner(u,item.person.id)+' ('+(u.date||'datum neznámé')+'; '+confidence[u.status]+')').join(' | ');
const gaps=(item:typeof checklist[number])=>[
 item.death!=='exact'?'ověřit datum úmrtí':null,
 item.birth!=='exact'?'ověřit datum narození':null,
 item.missingPartner?'ověřit partnera nebo zda vůbec existoval':null,
 item.partners.some(u=>!u.date||u.status==='uncertain')?'dohledat sňatek známé dvojice':null
].filter(Boolean).join('; ');
export const archiveFiles:Record<string,string>={
 'public/rodokmen.ged':gedcom(true),
 'exports/persons.csv':csv([['ID','Jméno','Rodné jméno','Varianty','Větev','Vedlejší','Pohlaví','Životní roky / zmínka','Obecná lokalita','Povolání','Jistota osoby','Souhrn','Prameny'],...publicPeople.map(p=>[p.id,p.name,p.birthName,p.aliases?.join(' | '),branches[p.branch].name,collateralIds.has(p.id)?'ano':'ne',p.sex,p.years,p.place,p.occupation,confidence[p.status],p.summary,p.sources.join(', ')])]),
 'exports/events.csv':csv([['Osoba ID','Osoba','Partner ID','Partner','Typ','Událost','Datum','Místo','Stav','Prameny','Poznámka'],...publicPeople.flatMap(p=>(p.events||[]).map(e=>[p.id,p.name,'','',e.kind,e.label,e.date,e.place,confidence[e.status],e.sources.join(', '),e.note])),...unions.filter(u=>publicIds.has(u.a)&&publicIds.has(u.b)).map(u=>[u.a,people.find(p=>p.id===u.a)?.name,u.b,people.find(p=>p.id===u.b)?.name,'union','Sňatek / partnerství',u.date,u.place,confidence[u.status],u.sources.join(', '),u.note])]),
 'exports/relationships.csv':csv([['Rodič ID','Dítě ID','Stav','Prameny','Poznámka'],...relationships.filter(r=>publicIds.has(r.parent)&&publicIds.has(r.child)).map(r=>[r.parent,r.child,confidence[r.status],r.sources.join(', '),r.note])]),
 'exports/life-coverage.csv':csv([['Osoba ID','Jméno','Větev','Vedlejší','Narození','Křest','Úmrtí','Sňatek','Partneři / sňatky','Další krok'],...sortedChecklist.map(item=>[item.person.id,item.person.name,branches[item.person.branch].name,collateralIds.has(item.person.id)?'ano':'ne',labels[item.birth],labels[item.baptism],labels[item.death],labels[item.marriage],partnerSummary(item),gaps(item)])]),
 'research/life-priority.md':[
 '# Prioritní fronta životních údajů','',
 'Automaticky z kanonických dat. Přímé osoby před vedlejšími, nejdříve chybějící či sporné úmrtí, uvnitř skupiny od nejbližší generace. Přesný den znamená den uvedený v evidenci s doloženým nebo rodinným stavem; nejde o nové ověření originálu. Hranice (např. před 1840), odhad a pravděpodobnost nejsou přesná data. Chybějící partner neznamená, že osoba byla vdaná/ženatá.','',
 '| Osoba (ID) | Narození | Křest | Úmrtí | Partner a sňatek (stav) | Další krok |','|---|---|---|---|---|---|',
 ...sortedChecklist.map(item=>'| '+[item.person.name+' ('+item.person.id+')',labels[item.birth],labels[item.baptism],labels[item.death],partnerSummary(item)||'nezjištěno',gaps(item)||'základní údaje úplné'].map(table).join(' | ')+' |'),
 ''
 ].join('\n'),
 'exports/sources.csv':csv([['ID','Název','Archiv','Signatura / snímek','Přepis / popis','Typ','Odkaz','Veřejné výřezy'],...sources.map(s=>[s.id,s.title,s.archive,s.reference,s.description,s.type,s.url,s.excerpts?.map(e=>e.file).join(', ')])]),
 'research/coverage.md':[
 '# Pokrytí životních údajů osob',
 '',
 'Automaticky odvozeno z dat; upravujte zdroje, nikoli tento soubor. Po změně spusťte `npm run archive`. Anonymní spojovací uzly nejsou v přehledu. Počet zahrnuje odhady a pravděpodobné údaje, nikoli samostatné nejisté kandidáty; tabulka zachovává všechny varianty.',
 '',
 '- Historické osoby: **'+publicPeople.length+'** (z toho vedlejší '+collateralIds.size+').',
 '- Údaj o narození: '+facts.filter(f=>f.birthKnown).length+'; včetně známého místa narození '+facts.filter(f=>f.birthPlace).length+'.',
 '- Údaj o úmrtí: '+facts.filter(f=>f.deathKnown).length+'; včetně známého místa úmrtí '+facts.filter(f=>f.deathPlace).length+'.',
 '- Křest: '+facts.filter(f=>f.baptism.some(e=>e.status!=='uncertain')).length+' osob.',
 '- Datované sňatky v relacích: '+registered.length+' (včetně '+registered.filter(u=>u.status==='uncertain').length+' sporného; místo: '+registered.filter(u=>u.place).length+'). Další samostatné sňatkové záznamy bez přiřazeného partnera jsou v událostech.',
 '- Prameny: '+sources.length+'. Rodičovské vazby: '+relationships.length+' včetně anonymní části.','',
 '| Osoba (ID) | Narození | Křest | Úmrtí | Sňatek / partnerství | Prameny osoby |',
 '|---|---|---|---|---|---|',
 ...facts.map(({person,birth,baptism,death,marriages})=>'| '+[person.name+' ('+person.id+')',fmt(birth),fmt(baptism),fmt(death),[...unions.filter(u=>u.a===person.id||u.b===person.id).map(u=>completePartner(u,person.id)+' · '+fmt([u])),...(person.events||[]).filter(e=>e.kind==='marriage').map(e=>fmt([e]))].join('<br>')||'—',person.sources.join(', ')].map(table).join(' | ')+' |'),
 '',
 '— = v databázi není takový údaj. Údaj o místě pobytu není náhradou za místo narození nebo úmrtí. Úplný rozpis v [events.csv](../exports/events.csv); všechny prameny v [sources.csv](../exports/sources.csv).',''
 ].join('\n')
};
if(process.argv.includes('--check')){
 for(const [path,value] of Object.entries(archiveFiles)){
  if(readFileSync(new URL('../'+path,import.meta.url),'utf8')!==value)throw new Error('Zastaralý výstup '+path+' – spusť npm run archive');
 }
 console.log('OK: all generated public archive files match canonical data.');
}else if(process.argv.includes('--write')){
 mkdirSync(new URL('../exports/',import.meta.url),{recursive:true});
 for(const [path,value] of Object.entries(archiveFiles))writeFileSync(new URL('../'+path,import.meta.url),value);
 console.log('Archive generated: '+Object.keys(archiveFiles).join(', '));
}
