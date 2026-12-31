import { DatabaseSync } from 'node:sqlite';
import { mkdirSync,renameSync,rmSync } from 'node:fs';
import { dirname,resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { people,sources,unions,relationships,collateralIds } from '../src/data.ts';
import { findings } from '../src/archive/findings.ts';
import { completion } from '../src/archive/coverage.ts';
import { dateQuality } from '../src/archive/intake.ts';

const target=resolve(process.argv[2]||'exports/rodokmen.sqlite3');
mkdirSync(dirname(target),{recursive:true});
const temp=target+'.tmp-'+process.pid;
const db=new DatabaseSync(temp);
const hash=(...values:unknown[])=>createHash('sha256').update(JSON.stringify(values)).digest('hex').slice(0,24);
const nullable=(v:unknown)=>typeof v==='string'&&v.length?v:null;
try {
 db.exec(`PRAGMA foreign_keys=ON;
 BEGIN;
 CREATE TABLE person(id TEXT PRIMARY KEY, name TEXT NOT NULL, birth_name TEXT, branch TEXT NOT NULL, sex TEXT NOT NULL CHECK(sex IN ('M','F','U')), life_label TEXT NOT NULL, place TEXT, occupation TEXT, confidence TEXT NOT NULL, summary TEXT NOT NULL, collateral INTEGER NOT NULL);
 CREATE TABLE alias(person_id TEXT NOT NULL REFERENCES person(id), name TEXT NOT NULL, PRIMARY KEY(person_id,name));
 CREATE TABLE source(id TEXT PRIMARY KEY, title TEXT NOT NULL, archive TEXT NOT NULL, reference TEXT NOT NULL, description TEXT NOT NULL, type TEXT NOT NULL, url TEXT, link_kind TEXT);
 CREATE TABLE person_source(person_id TEXT NOT NULL REFERENCES person(id), source_id TEXT NOT NULL REFERENCES source(id), PRIMARY KEY(person_id,source_id));
 CREATE TABLE event(id TEXT PRIMARY KEY, person_id TEXT NOT NULL REFERENCES person(id), kind TEXT NOT NULL, label TEXT NOT NULL, date_text TEXT NOT NULL, date_precision TEXT NOT NULL, place TEXT, confidence TEXT NOT NULL, note TEXT);
 CREATE TABLE event_source(event_id TEXT NOT NULL REFERENCES event(id),source_id TEXT NOT NULL REFERENCES source(id),PRIMARY KEY(event_id,source_id));
 CREATE TABLE partnership(id TEXT PRIMARY KEY, person_a TEXT NOT NULL REFERENCES person(id), person_b TEXT NOT NULL REFERENCES person(id), date_text TEXT, date_precision TEXT NOT NULL, place TEXT, confidence TEXT NOT NULL, note TEXT, CHECK(person_a < person_b), UNIQUE(person_a,person_b));
 CREATE TABLE partnership_source(partnership_id TEXT NOT NULL REFERENCES partnership(id), source_id TEXT NOT NULL REFERENCES source(id), PRIMARY KEY(partnership_id,source_id));
 CREATE TABLE parent_child(parent_id TEXT NOT NULL REFERENCES person(id),child_id TEXT NOT NULL REFERENCES person(id),confidence TEXT NOT NULL,note TEXT,PRIMARY KEY(parent_id,child_id),CHECK(parent_id<>child_id));
 CREATE TABLE parent_child_source(parent_id TEXT NOT NULL,child_id TEXT NOT NULL,source_id TEXT NOT NULL REFERENCES source(id),PRIMARY KEY(parent_id,child_id,source_id),FOREIGN KEY(parent_id,child_id) REFERENCES parent_child(parent_id,child_id));
 CREATE TABLE life_coverage(person_id TEXT PRIMARY KEY REFERENCES person(id),birth TEXT NOT NULL,baptism TEXT NOT NULL,death TEXT NOT NULL,marriage TEXT NOT NULL,partner_missing INTEGER NOT NULL);
 CREATE TABLE finding_batch(id TEXT PRIMARY KEY,reviewed_at TEXT NOT NULL);
 CREATE TABLE finding_identity(batch_id TEXT NOT NULL REFERENCES finding_batch(id),person_id TEXT NOT NULL REFERENCES person(id),anchor_source_id TEXT NOT NULL REFERENCES source(id),matching_details TEXT NOT NULL,PRIMARY KEY(batch_id,person_id));
 CREATE INDEX event_person_kind ON event(person_id,kind);
 CREATE INDEX partnership_person_b ON partnership(person_b);
 CREATE INDEX parent_child_child ON parent_child(child_id);
 CREATE VIEW vital_events AS SELECT p.id AS person_id,p.name,e.kind,e.date_text,e.date_precision,e.place,e.confidence,e.note,e.id AS event_id FROM person p JOIN event e ON p.id=e.person_id WHERE e.kind IN ('birth','birth-baptism','baptism','death','burial','marriage');
 CREATE VIEW partners AS SELECT a.id AS person_id,a.name AS person,b.id AS partner_id,b.name AS partner,u.date_text,u.date_precision,u.place,u.confidence,u.note,u.id AS partnership_id FROM partnership u JOIN person a ON a.id=u.person_a JOIN person b ON b.id=u.person_b UNION ALL SELECT b.id,b.name,a.id,a.name,u.date_text,u.date_precision,u.place,u.confidence,u.note,u.id FROM partnership u JOIN person a ON a.id=u.person_a JOIN person b ON b.id=u.person_b;
 `);
 const statement=(table:string,cols:number)=>db.prepare('INSERT INTO '+table+' VALUES('+Array(cols).fill('?').join(',')+')');
 const ps=statement('person',11),ss=statement('source',8),alias=statement('alias',2),personSource=statement('person_source',2);
 const es=statement('event',9),eventSource=statement('event_source',2),us=statement('partnership',8),unionSource=statement('partnership_source',2),rs=statement('parent_child',4),relSource=statement('parent_child_source',3),cs=statement('life_coverage',6);
 const batch=statement('finding_batch',2),identity=statement('finding_identity',4);
 const publicPeople=people.filter(p=>!p.placeholder);
 const ids=new Set(publicPeople.map(p=>p.id));
 for(const s of sources)ss.run(s.id,s.title,s.archive,s.reference,s.description,s.type,nullable(s.url),nullable(s.linkKind));
 for(const p of publicPeople){
  ps.run(p.id,p.name,nullable(p.birthName),p.branch,p.sex,p.years,nullable(p.place),nullable(p.occupation),p.status,p.summary,Number(collateralIds.has(p.id)));
  for(const name of new Set(p.aliases||[]))alias.run(p.id,name);
  for(const id of new Set(p.sources))personSource.run(p.id,id);
  const collisions=new Map<string,number>();
  for(const e of p.events||[]){
   const key=hash(p.id,e.kind,e.date,e.place,e.label);
   const count=collisions.get(key)||0;collisions.set(key,count+1);
   const id=count?key+'-'+count:key;
   es.run(id,p.id,e.kind,e.label,e.date,dateQuality(e.date),nullable(e.place),e.status,nullable(e.note));
   for(const source of new Set(e.sources))eventSource.run(id,source);
  }
  const c=completion(p,unions);
  cs.run(p.id,c.birth,c.baptism,c.death,c.marriage,Number(c.missingPartner));
 }
 for(const u of unions.filter(u=>ids.has(u.a)&&ids.has(u.b))){
  const [a,b]=[u.a,u.b].sort();const id=hash(a,b);
  us.run(id,a,b,nullable(u.date),dateQuality(u.date),nullable(u.place),u.status,nullable(u.note));
  for(const s of new Set(u.sources))unionSource.run(id,s);
 }
 for(const r of relationships.filter(r=>ids.has(r.parent)&&ids.has(r.child))){
  rs.run(r.parent,r.child,r.status,nullable(r.note));
  for(const s of new Set(r.sources))relSource.run(r.parent,r.child,s);
 }
 for(const b of findings){batch.run(b.id,b.reviewedAt);for(const i of b.identities)identity.run(b.id,i.personId,i.anchorSource,JSON.stringify(i.match));}
 db.exec('COMMIT;');
 const fk=db.prepare('PRAGMA foreign_key_check').all();
 const integrity=db.prepare('PRAGMA integrity_check').get() as {integrity_check:string};
 if(fk.length||integrity.integrity_check!=='ok')throw new Error('SQLite integrity check failed');
 console.log('SQLite: '+publicPeople.length+' historických osob, '+sources.length+' pramenů. Integrita OK: '+target);
 db.close();renameSync(temp,target);
}catch(error){try{db.close()}catch{}rmSync(temp,{force:true});throw error;}
