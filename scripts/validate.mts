import assert from 'node:assert/strict';
import { vitalCoverage } from '../src/facts.ts';
import {existsSync,readdirSync} from 'node:fs';
import { people, sources, relationships, unions, directPeople, directRelationships, collateralPeople, collateralIds } from '../src/data.ts';
import { personNotes, personNotesFor, noteCategories } from '../src/archive/personNotes.ts';
import { lifeDates, nameWithLifeDates } from '../src/model.ts';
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
assert.equal(new Set(personNotes.map(n=>n.id)).size,personNotes.length,'Duplicate person note ID');
for(const n of personNotes){
  const p=people.find(p=>p.id===n.personId);
  assert(p&&!p.placeholder,'Person note must belong to a historical person: '+n.id);
  assert(n.text.trim()&&noteCategories.includes(n.category),'Missing note text or category '+n.id);
  assert(['documented','probable','uncertain','family'].includes(n.status),'Invalid note confidence '+n.id);
  validateSources(n.sources,n.id);
  assert(n.sources.every(id=>p.sources.includes(id)||p.events?.some(e=>e.sources.includes(id))),'Note source must explicitly refer to the owner: '+n.id);
}
assert(personNotesFor('johann-ucitel').some(n=>n.id==='johann-ucitel-cause'));
assert(!personNotesFor('johanna-walsch').some(n=>n.id==='johann-ucitel-cause'),'Spouse note leaked');
assert(personNotesFor('public-root').length===0);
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
for(const s of sources)if(s.url){const url=new URL(s.url);assert.equal(url.protocol,'https:');assert(['www.familysearch.org','ags.cuzk.cz','www.mza.cz','www.wikitree.com','www.minv.sk','www.matriken.de','or.justice.cz'].includes(url.hostname),'Unapproved external source host');}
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
    const graph=layout(group.roots,10,hypotheses,{includeCollateral:true});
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
const full=layout(['public-root'],10,true,{includeCollateral:true});
assert.equal(full.nodes.length,people.length,'A person is missing from complete graph');
console.log('OK: '+full.nodes.length+' graph nodes, all persons visible, both lines connected, no card overlaps.');

// Parent mentions in children's records must not look like birth/death dates.
for (const p of people) {
  if (/^(doložen|datum neznámé|\d+\. století)/i.test(p.years)) assert.equal(lifeDates(p),'','Archival mention shown on card: '+p.id);
}
for (const id of ['terezie-meisl','vaclav-peterka']) {
  const p=people.find(p=>p.id===id)!;
  assert.equal(lifeDates(p),'');
  assert(p.years.includes('doložen'),'Detailed archival mention must remain: '+id);
}
assert.equal(lifeDates(people.find(p=>p.id==='jan-1818')!),'křest 1818–1889');
const teacher=people.find(p=>p.id==='johann-ucitel')!;
assert.equal(lifeDates(teacher),'zemřel 1819');
assert(teacher.events?.some(e=>e.label==='Úmrtí'&&e.date==='23. 10. 1819'&&e.sources.includes('H9')));
assert(teacher.events?.some(e=>e.label==='Pohřeb'&&e.date==='25. 10. 1819'));
assert(teacher.events?.some(e=>e.kind==='birth'&&e.date==='asi 1777'&&e.status==='probable'),'Birth estimate must remain an estimate');
assert.equal(sources.find(s=>s.id==='H9')?.url,'https://www.familysearch.org/ark:/61903/3:1:33S7-95D5-993?i=41');
assert(people.find(p=>p.id==='johanna-walsch')?.events?.some(e=>e.date==='21. 5. 1792'&&e.sources.includes('W11')));
assert(relationships.some(r=>r.parent==='barbara-walsch-1789'&&r.child==='johanna-walsch'&&r.status==='probable'));
assert(people.find(p=>p.id==='mathias-walsch')?.events?.some(e=>e.date==='8. 4. 1836'&&e.status==='probable'),'W12 identification must remain probable after checking the original');
assert(people.find(p=>p.id==='christina-schlogel')?.sources.includes('W13'));
assert.equal(lifeDates(people.find(p=>p.id==='anna-gazdova')!),'1894–?');
assert.equal(lifeDates(people.find(p=>p.id==='adolf-1905')!),'1909–1937');
assert.equal(lifeDates(people.find(p=>p.id==='jan-szalay')!),'asi 1799–1800');
assert.equal(lifeDates(people.find(p=>p.id==='vaclav-kucera-1842')!),'1842 – před 1896');
console.log('OK: compact life-date labels exclude archival evidence dates; detailed notes preserved.');

const {webSources,webResearchNotes}=await import('../src/webEvidence.ts');
assert.equal(new Set(webSources.map(s=>s.id)).size,webSources.length,'Duplicate website research source');
const privateMeisel = webSources.filter(s=>s.privateEvidence?.archive==='meisel-matriky-2026-12-31.zip');
assert.equal(privateMeisel.length,9,'Missing archived Meisel sources');
assert.equal(new Set(privateMeisel.flatMap(s=>s.privateEvidence!.files)).size,10,'Missing archived Meisel images');
for(const s of privateMeisel){assert(s.url&&s.linkKind==='record','Archived source requires exact record link: '+s.id);assert(s.privateEvidence!.files.every(f=>/^[0-9]{2}_[A-Za-z0-9_]+\.jpg$/.test(f)),'Invalid private filename');assert(!s.excerpts?.length,'Private image must not be published: '+s.id);}

assert(privateMeisel.every(s=>webResearchNotes.find(n=>n.id==='meisl-origin')?.sources.includes(s.id)),'Archived source missing from Terezie research note');
assert(webSources.filter(s=>s.id.startsWith('ME')).every(s=>!sources.some(existing=>existing.id===s.id)),'Research-only sources must not modify the canonical export before verification');
console.log('OK: 9 Meisel sources reference 10 private archival images, with direct original links and no public excerpts.');
const excerptFiles=new Set<string>();
for(const s of webSources){
  if(s.linkKind)assert(s.url,'Link kind without URL: '+s.id);
  if(s.linkKind==='film')assert(s.url?.includes('/search/film/'),'Film must not be presented as a record: '+s.id);
  if(s.linkKind==='record'){
    const url=new URL(s.url!);
    const exactFamilySearch=url.hostname==='www.familysearch.org'&&url.pathname.startsWith('/ark:/61903/3:1:');
    const exactActaPublica=url.hostname==='www.mza.cz'&&/^\/actapublica\/matrika\/detail\/\d+$/.test(url.pathname)&&/^[\w-]+\.jp2$/.test(url.searchParams.get('image')||'');
    assert(exactFamilySearch||exactActaPublica,'Record must have exact archive identifier: '+s.id);
  }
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

// A focused view is exactly a pedigree, independent of global branch labels.
const { ALL_GENERATIONS, groupView, personView, rootIds, visibleGraph, viewFromHash, viewHash, restoreView } = await import('../src/treeView.ts');
function expectedAncestors(id: string, depth: number) {
  const found = new Set([id]);
  const queue = [{ id, depth: 0 }];
  // Shortest path wins when a direct ancestor appears in more than one generation.
  for (const curr of queue) {
    if (curr.depth >= depth) continue;
    for (const edge of relationships.filter(r => r.child === curr.id)) {
      if (!found.has(edge.parent)) {
        found.add(edge.parent);
        queue.push({ id: edge.parent, depth: curr.depth+1 });
      }
    }
  }
  return found;
}
const baseView = groupView();
for (const person of people) {
  {
    const focus = personView(groupView(), person.id);
    assert.equal(focus.depth, ALL_GENERATIONS);
    assert.deepEqual(rootIds(focus), [person.id]);
    assert.deepEqual(viewFromHash(viewHash(focus)), focus);
    for (const depth of [2,3,4,6,ALL_GENERATIONS]) {
      const shown = visibleGraph({...focus,depth});
      const ids = new Set(shown.nodes.map(n => n.person.id));
      assert.deepEqual(ids, expectedAncestors(person.id, depth === ALL_GENERATIONS ? Infinity : depth), 'Wrong visible pedigree: '+person.id);
      assert.equal(ids.size, shown.nodes.length);
      for (const edge of shown.edges) {
        assert(ids.has(edge.parent) && ids.has(edge.child));
        assert(shown.nodes.find(n=>n.person.id===edge.parent)!.y < shown.nodes.find(n=>n.person.id===edge.child)!.y);
      }
    }
  }
}
const grandfather = personView(baseView,'frantisek-1932');
const grandfatherIds = new Set(visibleGraph(grandfather).nodes.map(n=>n.person.id));
assert(grandfatherIds.has('frantisek-1906') && grandfatherIds.has('josefa-peterkova'));
for(const excluded of ['marie-1930','public-mother','public-root','adolf-1905','tomas-1927']) assert(!grandfatherIds.has(excluded),'Unrelated branch leaked into grandfather view: '+excluded);
assert(!visibleGraph(personView(baseView,'marie-1930')).nodes.some(n=>n.person.id==='tomas-1927'),'Collateral sibling in focused pedigree');
assert.equal(personView(grandfather,'unknown'),grandfather);
assert.equal(personView(grandfather,'frantisek-1932'),grandfather);
assert.deepEqual(viewFromHash('#osoba/%oops'),baseView);
assert.deepEqual(viewFromHash('#osoba/unknown'),baseView);
assert.deepEqual(viewFromHash('#vetev/maternal'), groupView('maternal'));
const saved = {...personView(groupView('maternal'), 'frantisek-1932'), depth: 4};
assert.deepEqual(restoreView(viewHash(saved), saved), saved, 'History should restore depth');
assert.deepEqual(restoreView('#vetev/paternal', saved), groupView('paternal'), 'An unrelated history state must not override URL');
assert.deepEqual(restoreView(viewHash(saved), {...saved,depth:0}), viewFromHash(viewHash(saved)));
assert.deepEqual(groupView('all'),baseView);
assert.equal(visibleGraph({...baseView,depth:ALL_GENERATIONS}).nodes.length,directPeople.length);
assert.equal(visibleGraph({...baseView,depth:ALL_GENERATIONS},true).nodes.length,people.length);
assert(collateralPeople.every(p=>!ancestry.has(p.id)), 'Collateral person is a direct ancestor');
assert(directPeople.every(p=>ancestry.has(p.id)), 'Direct dataset contains non-ancestor');
assert(directRelationships.every(r=>!collateralIds.has(r.parent)&&!collateralIds.has(r.child)));
assert(!visibleGraph(groupView('maternal-grandmother')).nodes.some(n=>collateralIds.has(n.person.id)));
assert(visibleGraph(groupView('maternal-grandmother'),true).nodes.some(n=>n.person.id==='tomas-1927'));
assert(visibleGraph(personView(baseView,'marie-1930'),true).nodes.some(n=>n.person.id==='tomas-1927'));
console.log('OK: focused pedigree tests for every person, generation filters, collateral exclusion, URL and history restoration. František Kučera: '+grandfatherIds.size+' persons.');
const grandparents = [
  ['maternal-grandfather','frantisek-1932','public-mother'],
  ['maternal-grandmother','marie-1930','public-mother'],
  ['paternal-grandfather','adolf-1934','public-father'],
  ['paternal-grandmother','vera-1940','public-father'],
] as const;
for (const [group, id, parent] of grandparents) {
  assert(relationships.some(r=>r.child===parent && r.parent===id),'Grandparent shortcut points to wrong person');
  assert.deepEqual(rootIds(groupView(group)), [id]);
  assert.deepEqual(viewFromHash(viewHash(groupView(group))),groupView(group));
  assert.deepEqual(new Set(visibleGraph(groupView(group)).nodes.map(n=>n.person.id)),expectedAncestors(id,Infinity));
}
console.log('OK: all four grandparent shortcuts show only the corresponding direct pedigree.');

assert(visibleGraph({...baseView,depth:ALL_GENERATIONS}).edges.some(e=>['probable','uncertain'].includes(e.status)), 'Uncertain relationships must always remain visible');

// Every explicit uncertainty must have a concrete, source-linked research task.
// A documented identity may still have tasks about an individual fact or a different relationship.
const {researchNotes,notesForPerson,notesForParentLink,notesForPartnerLink}=await import('../src/researchNotes.ts');
const {confidenceVisual,confidenceOrder}=await import('../src/model.ts');
const researchIds=new Set<string>();
for(const note of researchNotes){
  assert(note.id&&note.title.trim()&&note.reason.trim()&&note.next.trim(),'Incomplete research note');
  assert(!researchIds.has(note.id),'Duplicate research task '+note.id);
  researchIds.add(note.id);
  assert(note.people.length>0,'Research task without affected persons: '+note.id);
  for(const id of note.people)assert(personIds.has(id),'Unknown person on '+note.id+': '+id);
  validateSources(note.sources,'Research task '+note.id);
  for(const [parent,child] of note.parentLinks||[])
    assert(relationships.some(r=>r.parent===parent&&r.child===child),'Unknown research parent link '+note.id);
  for(const [a,b] of note.partnerLinks||[])
    assert(unions.some(u=>u.a===a&&u.b===b||u.a===b&&u.b===a),'Unknown research partner link '+note.id);
}
const isUncertain=(status:string)=>status==='uncertain'||status==='probable';
for(const p of people.filter(p=>isUncertain(p.status)))
  assert(notesForPerson(p.id).some(note=>note.kind==='verify'),'Missing verification task for '+p.id);
for(const r of relationships.filter(r=>isUncertain(r.status)))
  assert(notesForParentLink(r).some(note=>note.kind==='verify'),'Unexplained uncertain parent link: '+r.parent+' > '+r.child);
for(const u of unions.filter(u=>isUncertain(u.status)))
  assert(notesForPartnerLink(u).some(note=>note.kind==='verify'),'Unexplained uncertain union: '+u.a+' & '+u.b);
// A task's context and relation metadata must not turn it into somebody else's personal task.
assert.deepEqual(notesForPerson('johann-ucitel').map(n=>n.id),['teacher-origin']);
assert.deepEqual(notesForPerson('johanna-walsch').map(n=>n.id),['walsch-mathias-identity']);
assert.deepEqual(notesForPerson('mathias-walsch').map(n=>n.id),['walsch-mathias-identity']);
assert.equal(people.find(p=>p.id==='josef-walsch-1725')?.years,'1725–1775');
assert.equal(unions.find(u=>u.a==='josef-walsch-1725'&&u.b==='johanna-fuchs')?.date,'11. 1. 1750');
for(const id of ['andreas-walsch-1718','valentin-schlogel-1718','mathes-walsch-1718','christina-schlogel','barthl-fuchs','josef-walsch-1725','johanna-fuchs'])assert(ancestry.has(id),'Missing connected Walsch ancestor: '+id);
assert(!notesForPerson('adolf-1872').some(n=>n.id==='johann-identity'));
assert(notesForParentLink({parent:'jan-1818',child:'adolf-1872'}).some(n=>n.id==='johann-identity'));
assert(!notesForPerson('matej-duchacek').some(n=>n.id==='anna-duchacek-birth'));
assert(!notesForPerson('katerina-kovarova').some(n=>n.id==='kovar-house'));
assert(!notesForPerson('vaclav-kucera-1842').some(n=>n.id==='kucera-archive'));
assert(notesForPerson('frantisek-1906').some(n=>n.id==='kucera-archive'));
for(const p of people)
  assert.deepEqual(notesForPerson(p.id).map(n=>n.id),researchNotes.filter(n=>n.people.includes(p.id)).map(n=>n.id));
assert.deepEqual(researchNotes.filter(n=>n.assignee==='owner').map(n=>n.people[0]).sort(),['adolf-1934','frantisek-1932','marie-1930','vera-1940']);
assert(researchNotes.filter(n=>n.assignee==='owner').every(n=>n.people.length===1));
assert(personNotesFor('adolf-1905').some(n=>n.category==='Vyznání'&&n.sources.includes('H12')));
assert(people.find(p=>p.id==='adolf-1905')?.events?.find(e=>e.kind==='birth')?.date==='11. 5. 1909');
assert(people.find(p=>p.id==='frantiska-svobodova')?.events?.some(e=>e.kind==='birth'&&e.date==='5. 11. 1878'&&e.place?.includes('Rozsíčka')&&e.status==='documented'&&e.sources.includes('H17')));
assert(relationships.filter(r=>r.sources.includes('H17')).length===6);
for(const id of ['H12','H13','H14']){const source=sources.find(s=>s.id===id);assert(source?.linkKind==='record'&&source.privateEvidence?.files.length&&!source.excerpts?.length);}
console.log('OK: personal research task scope is explicit; relatives and relationship endpoints do not inherit tasks.');
assert.equal(new Set(confidenceOrder.map(c=>confidenceVisual[c].color)).size,4,'Evidence colors must differ');
assert.equal(new Set(confidenceOrder.map(c=>confidenceVisual[c].marker)).size,4,'Evidence symbols must differ');
console.log('OK: '+researchNotes.length+' specific source-linked research tasks; all explicitly uncertain persons and relationships are covered.');

// Names show only life dates from the existing record, never the date of an archival mention.
assert.equal(nameWithLifeDates(people.find(p=>p.id==='adolf-1872')), 'Adolf Haške (1872–1941)');
assert.equal(nameWithLifeDates(people.find(p=>p.id==='johann-ucitel')), 'Johann Haschke (zemřel 1819)');
assert.equal(nameWithLifeDates(people.find(p=>p.id==='josef-1847')), 'Josef Ducháček (1847–?)');
assert.equal(nameWithLifeDates(people.find(p=>p.id==='adolf-1905')), 'Adolf Haške (1909–1937)');
assert.equal(nameWithLifeDates(undefined), '');


// Chronological chart must preserve all visible people and never confuse estimated
// birth ranges or archival mentions with complete lifespans.
const {parseLifeSpan,lifeTimeline,timelineFamilyJunctions,timelinePercentage,timelineDuration,YEAR_HEIGHT,TIMELINE_CARD_W}=await import('../src/lifeTimeline.ts');
const l=(years:string)=>parseLifeSpan({years});
assert.deepEqual(l('1872–1941'),{kind:'span',start:1872,end:1941,birthLatest:undefined,label:'1872–1941'});
assert.equal(l('asi 1804–1805').kind,'birth-range');
assert.equal(l('asi 1804–1805').end,undefined);
assert.equal(l('1905 / 1909–1937').birthLatest,1909);
assert.equal(l('1776–před 1840').kind,'upper-bound');
assert.equal(l('nar. 1894').end,undefined);
assert.equal(l('doložena 1818').kind,'mention');
assert.equal(l('křest 1818').kind,'baptism');
assert.equal(l('zemřel 1819').kind,'death');
assert.equal(l('křest 1792?').approximate,true);
assert.equal(lifeDates(people.find(p=>p.id==='johanna-walsch')!),'křest 1792?');
assert.equal(l('19. století').start,undefined);
assert.equal(parseLifeSpan({years:'1990–2020',placeholder:true}).kind,'unknown');
assert.equal(timelinePercentage(1900,1700,400),50);
assert.equal(timelineDuration(1900,1980,400),2*timelineDuration(1900,1940,400));
const {visibleGraph:chronologicalGraph,groupView:chronologicalGroup}=await import('../src/treeView.ts');
const chronGraph=chronologicalGraph({...chronologicalGroup(),depth:-1});
const chron=lifeTimeline(chronGraph.nodes);
assert.equal(chron.nodes.length,chronGraph.nodes.length);
assert.equal(new Set(chron.nodes.map(r=>r.person.id)).size,chronGraph.nodes.length);
assert.equal(chron.start%100,0);
assert(chron.end>=Math.max(...chron.nodes.flatMap(n=>[n.life.start,n.life.end].filter((y):y is number=>y!==undefined))));
assert(chron.nodes.every(r=>!collateralIds.has(r.person.id)));
assert.equal(lifeTimeline([]).hasDates,false);
for(const n of chron.nodes){
 if(n.life.kind==='span'&&n.life.end!>n.life.start!){
  assert.equal(n.y,(n.life.start!-chron.start)*YEAR_HEIGHT);
  assert.equal(n.height,(n.life.end!-n.life.start!)*YEAR_HEIGHT);
 }
 if(!n.yearPositioned)assert(n.y>chron.axisBottom);
}
for(const a of chron.nodes)for(const b of chron.nodes)if(a!==b)assert(a.x+TIMELINE_CARD_W<=b.x||b.x+TIMELINE_CARD_W<=a.x||a.y+a.height<=b.y||b.y+b.height<=a.y,'Chronological card overlap: '+a.person.id+' '+b.person.id);
const shorter=chron.nodes.find(n=>n.person.id==='adolf-1934')!;
const longer=chron.nodes.find(n=>n.person.id==='marie-1930')!;
assert(shorter.height<longer.height);
assert.equal(shorter.height/longer.height,54/82);
console.log('OK: chronological timeline uses one common scale, preserves pedigree filters and distinguishes uncertain or missing life dates.');
const forks=timelineFamilyJunctions(chron.nodes,chronGraph.edges);
const szalay=forks.find(f=>f.parents.includes('matyas-szalay')&&f.parents.includes('maria-viparina'));
assert(szalay?.children.some(c=>c.id==='jan-szalay'),'Szalay parents must share one junction');
assert.equal(new Set(forks.map(f=>f.id)).size,forks.length);
for(const f of forks){
 for(const n of chron.nodes)assert(f.x<n.x||f.x>n.x+TIMELINE_CARD_W||f.y<n.y||f.y>n.y+n.height,'Junction inside card '+n.person.id);
 for(const c of f.children)assert.equal(c.links.length,2);
}
assert.equal(timelineFamilyJunctions(chron.nodes.filter(n=>n.person.id!=='maria-viparina'),chronGraph.edges).some(f=>f.children.some(c=>c.id==='jan-szalay')),false);
const pairLinks=chronGraph.edges.filter(r=>r.child==='jan-szalay');
const extraChild=chron.nodes.find(n=>n.person.id==='adolf-1934')!;
const shared=timelineFamilyJunctions(chron.nodes,[...pairLinks,...pairLinks.map(r=>({...r,child:extraChild.person.id}))]);
assert.equal(shared.length,1);assert.equal(shared[0].children.length,2);
console.log('OK: chronological co-parents converge in one shared junction, including multiple children.');
const {readFileSync}=await import('node:fs');
const journal=readFileSync(new URL('../research/project-history.md',import.meta.url),'utf8');
const journalEntries=journal.split(/^## /m).slice(1);
assert(journalEntries.length>=8,'Project history entries missing');
assert(journalEntries.every(e=>e.split('\n')[0].includes(' | ')&&/^\- /m.test(e)),'Malformed history entry');
assert(journal.includes('591a5fd7'),'Initial temporal view not linked in journal');
console.log('OK: project history has structured chronological entries.');



// Language switching is a presentation-only operation; all current person
// summaries, occupation and event labels must have both translations.
const {translate,localYears,localPlace,localTimelineNote}=await import('../src/i18n.ts');
const {localSummary}=await import('../src/personTranslations.ts');
for(const lang of ['de','en'] as const){
 for(const p of people){
  assert.notEqual(localSummary(lang,p.summary),p.summary,'Missing summary translation: '+p.id+' '+lang);
  assert.equal(localSummary('cs',p.summary),p.summary);
  if(p.occupation)assert.notEqual(translate(lang,p.occupation),p.occupation);
  for(const e of p.events||[]){assert.notEqual(translate(lang,e.label),e.label);if(e.note)assert.notEqual(translate(lang,e.note),e.note);}
 }
 for(const r of [...relationships,...unions])if(r.note)assert.notEqual(translate(lang,r.note),r.note);
 for(const s of sources)assert(translate(lang,s.title).length>0);
 assert.equal(translate(lang,'Nepřeložený nový text'),'Nepřeložený nový text');
 assert.equal(localSummary(lang,'Nový nepřeložený text'),'Nový nepřeložený text');
 assert.equal(localYears(lang,'1905 / 1909–1937'),'1905 / 1909–1937');
}
assert.equal(localYears('de','křest 1818'),'Taufe 1818');
assert.equal(localYears('en','1842 – před 1896'),'1842 – before 1896');
assert.equal(localPlace('en','Sklené č. 16'),'Sklené no. 16');
assert.equal(localTimelineNote('en','≈ 54 let'),'≈ 54 years');
console.log('OK: German and English biographies, occupations, events, relationship notes and original-data fallbacks.');

const {sourceCitation,hasExactImage,needsExactImage}=await import('../src/citations.ts');
for(const s of webSources){
 const cited=sourceCitation(s);
 assert(cited.display.trim() && cited.text.trim(),'Missing standardized citation: '+s.id);
 if(s.url)assert(cited.text.includes(s.url),'Citation missing exact available URL: '+s.id);
 if(s.linkKind==='film'||s.linkKind==='inventory')assert(!hasExactImage(s),'Film/inventory is not a direct original image');
}
for(const s of privateMeisel){
 const cited=sourceCitation(s);
 assert(cited.exact&&cited.hasVerifiedArchiveDetails&&cited.accessed==='2026-12-31','Meisel source needs archive-first citation: '+s.id);
 assert(cited.text.includes('snímek')&&cited.text.includes('Sbírka matrik'),'Meisel citation missing book/image context: '+s.id);
}
const w12=webSources.find(s=>s.id==='W12')!;
assert(hasExactImage(w12)&&sourceCitation(w12).hasVerifiedArchiveDetails&&w12.privateEvidence?.files.length===2&&!w12.excerpts?.length,'W12 must be linked, documented and preserved only in private evidence');
assert(people.find(p=>p.id==='mathias-walsch')?.events?.some(e=>e.kind==='death'&&e.date==='8. 4. 1836'&&e.place==='Sklené č. 6'&&e.status==='probable'&&e.sources.includes('W12')),'W12 death must remain marked highly probable identity');
assert(needsExactImage(webSources.find(s=>s.id==='S1')!));
assert(!needsExactImage(webSources.find(s=>s.id==='ME1')!));
assert(!hasExactImage(webSources.find(s=>s.id==='S10')!),'Unverified older lead must not be presented as verified');
console.log('OK: standardized source citations, exact-record and missing-link categories validated.');

assert(people.find(p=>p.id==='jan-1818')?.events?.some(e=>e.kind==='death'&&e.date==='20. 11. 1889'&&e.place==='Vítějeves č. 44'&&e.status==='probable'&&e.sources.includes('H10')));
assert(people.find(p=>p.id==='jan-1818')?.events?.some(e=>e.kind==='burial'&&e.date==='22. 11. 1889'));
assert(webSources.find(s=>s.id==='H10')?.privateEvidence?.files.length===3&&hasExactImage(webSources.find(s=>s.id==='H10')!));

const privateRoot=new URL('../private/originals/',import.meta.url);
const privateNames=new Set([...sources.flatMap(s=>s.privateEvidence?.files??[]),...(existsSync(privateRoot)?readdirSync(privateRoot,{recursive:true}).map(f=>String(f).split('/').pop()):[])]);
assert(!readdirSync(new URL('../public/',import.meta.url),{recursive:true}).some(f=>privateNames.has(String(f).split('/').pop())),'Private archival file found in public/');
assert(!existsSync(new URL('../public/rodokmen-pro-chat.md',import.meta.url)));
assert(!vitalCoverage(people.find(p=>p.id==='terezie-meisl')!,unions).deathKnown,'Unresolved H15 must not become confirmed death');
