import assert from 'node:assert/strict';
import {existsSync,readdirSync} from 'node:fs';
import { people, sources, relationships, unions } from '../src/data.ts';
import { lifeDates } from '../src/model.ts';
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
for(const s of sources)if(s.url){const url=new URL(s.url);assert.equal(url.protocol,'https:');assert(['www.familysearch.org','ags.cuzk.cz','www.mza.cz','www.wikitree.com','www.minv.sk'].includes(url.hostname),'Unapproved external source host');}
assert(people.find(p=>p.id==='adolf-1905')?.years.includes('1909'),'Conflicting year must remain visible');
console.log('OK: '+people.length+' persons, '+relationships.length+' parent relationships, '+unions.length+' unions, '+sources.length+' sources; no broken references or ancestry cycles.');

assert(people.find(p=>p.id==='public-root')?.placeholder,'Public root must be anonymous');
const ancestry=new Set<string>();
function collect(id:string){if(ancestry.has(id))return;ancestry.add(id);for(const r of relationships.filter(r=>r.child===id))collect(r.parent);}
collect('public-root');
for(const id of ['adolf-1934','vera-1940','marie-1930','frantisek-1932','anna-gazdova','tomas-1894','petr-salaj','jan-szalay','vaclav-kucera-st','fabian-sterba'])assert(ancestry.has(id),'Missing connected lineage: '+id);
assert.equal(unions.find(u=>u.a==='frantisek-1906'&&u.b==='josefa-peterkova')?.date,'29. 4. 1930');
console.log('OK: both sides of the family connect to the anonymous public root.');
const {layout,groups,CARD_W,CARD_H}=await import('../src/graph.ts');
for(const group of groups){
  for(const hypotheses of [true,false]){
    const graph=layout(group.roots,10,hypotheses);
    const ids=new Set(graph.nodes.map(n=>n.person.id));
    assert.equal(ids.size,graph.nodes.length,'Duplicate graph node: '+group.id);
    for(const n of graph.nodes){
      for(const m of graph.nodes){
        if(n===m)continue;
        assert(Math.abs(n.y-m.y)>=CARD_H||Math.abs(n.x-m.x)>=CARD_W,'Overlap '+n.person.id+' '+m.person.id);
      }
    }
    for(const edge of graph.edges){
      const parent=graph.nodes.find(n=>n.person.id===edge.parent)!;
      const child=graph.nodes.find(n=>n.person.id===edge.child)!;
      assert(parent.y<child.y,'Parent below child: '+edge.parent+' '+edge.child);
      if(!hypotheses)assert(!['uncertain','probable'].includes(edge.status));
    }
  }
}
const full=layout(['public-root'],10,true);
assert.equal(full.nodes.length,people.length,'A person is missing from complete graph');
console.log('OK: '+full.nodes.length+' graph nodes, all persons visible, both lines connected, no card overlaps.');

// Parent mentions in children's records must not look like birth/death dates.
for (const p of people) {
  if (/^(doložen|datum neznámé|\d+\. století)/i.test(p.years)) assert.equal(lifeDates(p),'','Archival mention shown on card: '+p.id);
}
for (const id of ['johann-ucitel','johanna-walsch','terezie-meisl','vaclav-peterka']) {
  const p=people.find(p=>p.id===id)!;
  assert.equal(lifeDates(p),'');
  assert(p.years.includes('doložen'),'Detailed archival mention must remain: '+id);
}
assert.equal(lifeDates(people.find(p=>p.id==='jan-1818')!),'křest 1818');
assert.equal(lifeDates(people.find(p=>p.id==='adolf-1905')!),'1905 / 1909–1937');
assert.equal(lifeDates(people.find(p=>p.id==='jan-szalay')!),'asi 1799–1800');
assert.equal(lifeDates(people.find(p=>p.id==='vaclav-kucera-1842')!),'1842 – před 1896');
console.log('OK: compact life-date labels exclude archival evidence dates; detailed notes preserved.');

const excerptFiles=new Set<string>();
for(const s of sources){
  if(s.linkKind)assert(s.url,'Link kind without URL: '+s.id);
  if(s.linkKind==='film')assert(s.url?.includes('/search/film/'),'Film must not be presented as a record: '+s.id);
  if(s.linkKind==='record')assert(s.url?.includes('/ark:/'),'Record must have exact archive identifier: '+s.id);
  if(s.type==='family')assert(!s.excerpts?.length,'Private family material must not be published: '+s.id);
  for(const excerpt of s.excerpts||[]){
    assert(excerpt.caption.trim(),'Missing excerpt caption: '+s.id);
    assert(new RegExp('^'+s.id+'-[a-z]+\\.webp$').test(excerpt.file),'Invalid excerpt filename: '+excerpt.file);
    assert(!excerptFiles.has(excerpt.file),'Duplicate excerpt: '+excerpt.file);excerptFiles.add(excerpt.file);
    assert(existsSync(new URL('../public/evidence/'+excerpt.file,import.meta.url)),'Missing excerpt file: '+excerpt.file);
  }
}
assert.deepEqual([...excerptFiles].sort(),readdirSync(new URL('../public/evidence/',import.meta.url)).sort(),'Orphaned or missing public excerpts');
console.log('OK: '+excerptFiles.size+' archival excerpts across '+sources.filter(s=>s.excerpts?.length).length+' sources; no private scans, all local image files present.');
