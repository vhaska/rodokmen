import assert from 'node:assert/strict';
import { people, sources, relationships, unions } from '../src/data.ts';
const personIds = new Set(people.map(p=>p.id));
const sourceIds = new Set(sources.map(s=>s.id));
assert.equal(personIds.size, people.length, 'Duplicate person id');
assert.equal(sourceIds.size, sources.length, 'Duplicate source id');
const validateSources = (ids:string[],owner:string) => {
  assert(ids.length>0, 'No sources: '+owner);
  for(const id of ids) assert(sourceIds.has(id), 'Missing source '+id+' on '+owner);
};
for(const p of people){
  assert(p.name.trim()&&p.summary.trim()&&p.years.trim(), 'Missing metadata: '+p.id);
  validateSources(p.sources,p.id);
  for(const e of p.events||[])validateSources(e.sources,p.id+' '+e.label);
}
const edgeKeys = new Set<string>();
for(const r of relationships){
  assert(personIds.has(r.parent)&&personIds.has(r.child),'Invalid parent link');
  assert.notEqual(r.parent,r.child,'Self-parent');
  const key=r.parent+'>'+r.child;assert(!edgeKeys.has(key),'Duplicate parent link');edgeKeys.add(key);
  validateSources(r.sources,key);
}
for(const u of unions){assert(personIds.has(u.a)&&personIds.has(u.b)&&u.a!==u.b,'Invalid union');validateSources(u.sources,u.a+' & '+u.b);}
function visit(id:string,path:Set<string>){
  assert(!path.has(id),'Ancestry cycle at '+id);
  for(const r of relationships.filter(r=>r.child===id))visit(r.parent,new Set([...path,id]));
}
for(const p of people)visit(p.id,new Set());
for(const s of sources)if(s.url){const url=new URL(s.url);assert.equal(url.protocol,'https:');assert(['www.familysearch.org','ags.cuzk.cz','www.mza.cz'].includes(url.hostname),'Unapproved external source host');}
assert(people.find(p=>p.id==='adolf-1905')?.years.includes('1909'),'Conflicting year must remain visible');
console.log('OK: '+people.length+' persons, '+relationships.length+' parent relationships, '+unions.length+' unions, '+sources.length+' sources; no broken references or ancestry cycles.');
