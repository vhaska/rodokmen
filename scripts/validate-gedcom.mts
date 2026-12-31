import assert from 'node:assert/strict';
import { people,relationships,unions,collateralIds } from '../src/data.ts';
import { gedcom,gedcomDate } from '../src/gedcom.ts';
import { vitalFacts } from '../src/facts.ts';
type Node={tag:string;value:string;children:Node[];id?:string};
const parse=(ged:string)=>{
 const roots:Node[]=[];const stack:Node[]=[];
 for(const line of ged.trimEnd().split('\r\n')){
  assert(Buffer.byteLength(line,'utf8')<=255,'Too long GEDCOM line');
  const m=line.match(/^(\d+) (?:(@[^@]+@) )?([A-Z_]+)(?: (.*))?$/);assert(m,'Invalid line '+line);
  const lvl=+m[1];const n:Node={tag:m[3],value:m[4]||'',children:[],id:m[2]};
  assert(lvl<=stack.length,'Level skipped '+line);
  if(lvl===0)roots.push(n);else stack[lvl-1].children.push(n);
  stack.length=lvl;stack.push(n);
 }
 const entries=roots.filter(n=>n.id);const ids=new Map(entries.map(n=>[n.id!,n]));assert.equal(ids.size,entries.length,'Duplicate cross-reference');
 const walk=(n:Node)=>{if(/^@[^@]+@$/.test(n.value))assert(ids.has(n.value),'Broken pointer: '+n.value);n.children.forEach(walk)};roots.forEach(walk);
 return {roots,ids};
};
const get=(n:Node,tag:string)=>n.children.find(x=>x.tag===tag);
const sub=(n:Node,tag:string)=>n.children.filter(x=>x.tag===tag);
const all=gedcom(true);const {roots,ids}=parse(all);
const indi=roots.filter(n=>n.tag==='INDI'),fam=roots.filter(n=>n.tag==='FAM');
assert.equal(indi.length,people.length);assert.equal(roots[0].tag,'HEAD');assert.equal(roots.at(-1)?.tag,'TRLR');
assert.equal(get(get(roots[0],'GEDC')!,'VERS')?.value,'5.5.1');
assert.equal(get(roots[0],'CHAR')?.value,'UTF-8');
const personNode=(id:string)=>indi[people.findIndex(p=>p.id===id)];
const assertEvent=(id:string,tag:string,date:string,place?:string)=>{
 const ev=get(personNode(id),tag);assert(ev,id+' '+tag+' missing');assert.equal(get(ev,'DATE')?.value,date);
 if(place!==undefined)assert.equal(get(ev,'PLAC')?.value,place);assert(get(ev,'SOUR'),'Event without citation '+id);
};
assertEvent('adolf-1934','BIRT','31 JAN 1934','Vítějeves č. 2');
assertEvent('marie-1930','DEAT','13 OCT 2012','Rozhraní č. 51');
assertEvent('frantisek-1932','BIRT','9 SEP 1932','Sulkovec č. 64');
assertEvent('frantisek-1932','DEAT','19 APR 2004','Letovice č. 55');
assertEvent('adolf-1905','BIRT','11 MAY 1905','Vítějeves');
assert.equal(sub(personNode('adolf-1905'),'BIRT').length,1);assert(sub(personNode('adolf-1905'),'EVEN').some(e=>get(e,'DATE')?.value==='11 MAY 1909'));
assertEvent('jan-1818','CHR','25 DEC 1818','Sklené');if(!vitalFacts(people.find(p=>p.id==='jan-1818')!,'birth').some(e=>e.status!=='uncertain'))assert(!get(personNode('jan-1818'),'BIRT'));
assertEvent('johann-ucitel','BIRT','ABT 1777');assertEvent('johann-ucitel','DEAT','23 OCT 1819','Sklené');assertEvent('johann-ucitel','BURI','25 OCT 1819','Sklené');
assertEvent('johanna-walsch','CHR','21 MAY 1792','Sklené č. 6');
assertEvent('mathias-walsch','DEAT','8 APR 1836','Sklené č. 6');assert(get(get(personNode('mathias-walsch'),'DEAT')!,'NOTE')?.value.includes('Pravděpodobné'));
assertEvent('daniel-1776','DEAT','BEF 4 FEB 1840');
assertEvent('jakub-1805','BIRT','BET 1804 AND 1805');
if(!vitalFacts(people.find(p=>p.id==='andreas-walsch-1718')!,'death').some(e=>e.status!=='uncertain'))assert(!get(personNode('andreas-walsch-1718'),'DEAT'));
if(!vitalFacts(people.find(p=>p.id==='adolf-1934')!,'death').some(e=>e.status!=='uncertain'&&e.place))assert(!get(get(personNode('adolf-1934'),'DEAT')!,'PLAC'),'Unknown death place became asserted');
assert.equal(gedcomDate('31. 1. 1907'),'31 JAN 1907');assert.equal(gedcomDate('asi 1774'),'ABT 1774');assert.equal(gedcomDate('29. 2. 1900'),undefined);assert.equal(gedcomDate('doložen 1818'),undefined);
const familyFor=(a:string,b:string)=>fam.find(f=>f.children.some(c=>['HUSB','WIFE'].includes(c.tag)&&c.value===personNode(a).id)&&f.children.some(c=>['HUSB','WIFE'].includes(c.tag)&&c.value===personNode(b).id))!;
for(const u of unions.filter(u=>u.date)){
 const f=familyFor(u.a,u.b);assert(f,'Missing union');const e=get(f,u.status==='uncertain'?'EVEN':'MARR');assert(e,'Missing marriage event '+u.a);assert.equal(get(e,'DATE')?.value,gedcomDate(u.date!.replace(/\?$/,'')));assert.equal(get(e,'PLAC')?.value,u.place);assert(sub(e,'SOUR').length);
}
for(const r of relationships){const p=personNode(r.parent),c=personNode(r.child);const f=fam.find(f=>f.children.some(x=>['HUSB','WIFE'].includes(x.tag)&&x.value===p.id)&&f.children.some(x=>x.tag==='CHIL'&&x.value===c.id));assert(f,'Missing parent-child family '+r.parent+' > '+r.child);assert(sub(p,'FAMS').some(n=>n.value===f.id));assert(sub(c,'FAMC').some(n=>n.value===f.id));}
for(const p of people){
 const n=personNode(p.id);
 if(p.placeholder){assert(!n.children.some(e=>['BIRT','DEAT','CHR'].includes(e.tag)));assert.equal(sub(n,'NAME').length,1);}
 for(const key of ['birth','baptism','death'] as const){
  const events=vitalFacts(p,key);
  const tag={birth:'BIRT',baptism:'CHR',death:'DEAT'}[key];
  if(events.some(e=>e.status!=='uncertain')||p.id==='adolf-1905'&&key==='birth')assert(get(n,tag),'Vital fact missing '+p.id+' '+tag);
  else assert(!get(n,tag),'Invented '+tag+' for '+p.id);
 }
 for(const e of p.events||[]){assert(e.status&&e.kind);assert(e.sources.length);}
}
const confirmed=parse(gedcom(true,false));assert(!confirmed.roots.some(n=>n.tag==='FAM'&&n.children.some(c=>c.tag==='NOTE'&&c.value.includes('Pravděpodobné'))&&n.children.some(c=>c.tag==='CHIL'&&c.value===personNode('jan-szalay').id)));
assert.equal(parse(gedcom(false)).roots.filter(n=>n.tag==='INDI').length,people.length-collateralIds.size);
assert.equal(parse(gedcom(true,true,false)).roots.filter(n=>n.tag==='INDI').length,people.filter(p=>!p.placeholder).length);
console.log('OK: GEDCOM 5.5.1 parsed independently; '+indi.length+' people, '+fam.length+' families, all '+relationships.length+' parent links reciprocal, '+unions.filter(u=>u.date).length+' dated unions, normalized dates and places, source citations, alternatives and anonymous links.');
