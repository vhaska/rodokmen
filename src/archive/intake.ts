import type { Confidence, Event, Person, Relationship, Source, Union } from '../model.ts';

export type Identity = { personId: string; anchorSource: string; match: string[] };
export type FindingBatch = {
  id: string;
  reviewedAt: string;
  publicSafe: boolean;
  identities: Identity[];
  sources: Source[];
  events: { personId: string; event: Event }[];
  unions: Union[];
  relationships: Relationship[];
};
type Registry = { people: Person[]; sources: Source[]; unions: Union[]; relationships: Relationship[] };
const statuses: Confidence[] = ['uncertain','probable','family','documented'];
const kinds = ['birth','baptism','birth-baptism','death','burial','marriage','residence','other'];
const check: (v: unknown, message: string) => asserts v = (v, message)=> { if (!v) throw new Error(message); };
const nonempty = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;
const unique = (values: string[]) => [...new Set(values)];
const samePair = (x: Union,y: Union) => (x.a===y.a&&x.b===y.b)||(x.a===y.b&&x.b===y.a);
const stronger = (a: Confidence,b: Confidence): Confidence => statuses.indexOf(a)>=statuses.indexOf(b)?a:b;
const joinNotes = (a?: string,b?: string) => unique([a,b].filter(nonempty)).join('\n')||undefined;

export function dateQuality(date?: string): 'day'|'year'|'estimate'|'bound'|'candidate'|'unknown' {
  if(!date?.trim()) return 'unknown';
  const d=date.trim();
  if(d.endsWith('?'))return 'candidate';
  if(/^(před|po) /.test(d))return 'bound';
  if(/^asi /.test(d))return 'estimate';
  if(/^\d{4}$/.test(d))return 'year';
  const m=d.match(/^(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})$/);
  if(m){
    const value=new Date(Date.UTC(+m[3],+m[2]-1,+m[1]));
    if(value.getUTCFullYear()===+m[3]&&value.getUTCMonth()===+m[2]-1&&value.getUTCDate()===+m[1])return 'day';
  }
  return 'unknown';
}
function validDate(date: string): boolean {
  const d=date.trim();
  const quality=dateQuality(d);
  if(quality==='candidate')return validDate(d.slice(0,-1).trim());
  if(quality==='estimate'||quality==='bound'){
    const value=d.replace(/^(asi|před|po) /,'');
    if(quality==='estimate'&&/^\d{4}\s*[–-]\s*\d{4}$/.test(value)){
      const range=value.split(/[–-]/).map(Number);return range[0]<=range[1];
    }
    return ['day','year'].includes(dateQuality(value));
  }
  return quality==='day'||quality==='year';
}
const dateKey=(date:string)=>date.replace(/\s+/g,'').replace(/^(\d)\./,'0$1.').replace(/\.(\d)\./,'.0$1.');
const vitalKinds=(kind:Event['kind'])=>kind==='birth-baptism'?['birth','baptism']:[kind];
const overlap=(a:Event,b:Event)=>vitalKinds(a.kind).some(k=>vitalKinds(b.kind).includes(k));
const yearOf=(s:string)=>s.match(/\d{4}/)?.[0];
function refreshYears(p:Person):void {
  const existing=(p.events||[]).filter(e=>e.status!=='uncertain'&&['day','year'].includes(dateQuality(e.date)));
  const birth=existing.find(e=>e.kind==='birth'||e.kind==='birth-baptism');
  const baptism=existing.find(e=>e.kind==='baptism'||e.kind==='birth-baptism');
  const death=existing.find(e=>e.kind==='death');
  // Do not collapse legacy unresolved alternatives or invent a birth from a baptism.
  if((p.events||[]).filter(e=>e.kind==='birth'||e.kind==='birth-baptism').some(e=>e.status==='uncertain'))return;
  const start=birth||baptism;
  if(start&&death) p.years=(birth?'':'křest ')+yearOf(start.date)+'–'+yearOf(death.date);
  else if(death) p.years='zemřel '+yearOf(death.date);
  else if(start) p.years=(birth?'nar. ':'křest ')+yearOf(start.date);
}

/** Apply reviewed records by immutable ID. Never match or merge by name. */
export function applyFindings(base: Registry,batches: FindingBatch[]): Registry {
  const graph:Registry=structuredClone(base);
  const persons=new Map(graph.people.map(p=>[p.id,p]));
  const sourceMap=new Map(graph.sources.map(s=>[s.id,s]));
  const batchIds=new Set<string>();
  const checkRefs=(refs:string[],owner:string)=>{
    check(Array.isArray(refs)&&refs.length>0,owner+': chybí pramen');
    for(const id of refs)check(sourceMap.has(id),owner+': neznámý pramen '+id);
  };
  const requireStatus=(status:Confidence)=>check(statuses.includes(status),'Neplatný stav jistoty: '+status);
  for(const b of batches){
    check(typeof b==='object'&&b!==null&&nonempty(b.id)&&/^[a-z0-9][a-z0-9-]+$/.test(b.id),'Neplatné ID dávky');
    check(!batchIds.has(b.id),'Duplicitní dávka: '+b.id);batchIds.add(b.id);
    check(/^\d{4}-\d{2}-\d{2}$/.test(b.reviewedAt)&&!Number.isNaN(Date.parse(b.reviewedAt)),'Chybí datum revize');
    check(b.publicSafe===true,'Chybí potvrzení bezpečnosti pro veřejné zveřejnění');
    for(const name of ['identities','sources','events','unions','relationships'] as const)check(Array.isArray(b[name]),'Chybí pole '+name);
    check(b.events.length+b.unions.length+b.relationships.length>0,'Prázdná dávka');
    const reviewed=new Set<string>();
    for(const i of b.identities){
      const p=persons.get(i.personId);
      check(p&&!p.placeholder,'Neznámá nebo neveřejná osoba: '+i.personId);
      check(!reviewed.has(i.personId),'Duplicitní identifikace: '+i.personId);
      check(p.sources.includes(i.anchorSource),'Pramen identifikace není u osoby '+i.personId);
      check(Array.isArray(i.match)&&i.match.length>=2&&i.match.every(nonempty)&&new Set(i.match).size>=2,'Uveď nejméně dva různé rozlišovací znaky osoby '+i.personId);
      reviewed.add(i.personId);
    }
    const reviewedPerson=(id:string)=>{
      check(reviewed.has(id),'Chybí ověřená identita '+id);
      return persons.get(id)!;
    };
    for(const s of b.sources){
      check(nonempty(s.id)&&/^F-[a-zA-Z0-9-]+$/.test(s.id),'Nový pramen musí mít stabilní ID F-...');
      check(!sourceMap.has(s.id),'ID pramene již existuje '+s.id);
      check([s.title,s.archive,s.reference,s.description].every(nonempty),'Neúplná citace/přepis '+s.id);
      check(['register','family','index','map'].includes(s.type),'Neplatný typ pramene');
      check(!s.excerpts?.length,'Intake nesmí publikovat reprodukce; souhlas řeš zvlášť');
      if(s.type==='register'){
        check(s.linkKind==='record'&&nonempty(s.url),'Matriční originál musí mít přímý odkaz');
        const url=new URL(s.url);
        check(url.protocol==='https:'&&((url.hostname==='www.familysearch.org'&&url.pathname.startsWith('/ark:/61903/3:1:'))||(url.hostname==='www.mza.cz'&&/^\/actapublica\/matrika\/detail\/\d+$/.test(url.pathname)&&/^[\w-]+\.jp2$/.test(url.searchParams.get('image')||''))),'Odkaz nevede na konkrétní originál: '+s.id);
        check(nonempty(s.privateEvidence?.archive)&&Array.isArray(s.privateEvidence?.files)&&s.privateEvidence!.files.length>0&&s.privateEvidence!.files.every(f=>nonempty(f)&&!/[\\/:]/.test(f)),'Chybí evidence soukromého snímku: '+s.id);
      }
      sourceMap.set(s.id,s);graph.sources.push(s);
    }
    const used=new Set<string>();
    const cite=(p:Person,refs:string[])=>{checkRefs(refs,p.id);p.sources=unique([...p.sources,...refs]);refs.forEach(r=>used.add(r));};
    for(const {personId,event:e} of b.events){
      const p=reviewedPerson(personId);
      check(kinds.includes(e.kind)&&nonempty(e.label)&&nonempty(e.date)&&validDate(e.date),'Neplatný druh nebo datum události: '+personId);
      requireStatus(e.status);checkRefs(e.sources,personId);
      check(dateQuality(e.date)!=='candidate'||e.status==='uncertain','Datum s otazníkem musí zůstat kandidátem');
      check(!e.place||nonempty(e.place),'Neplatné místo '+personId);
      p.events??=[];
      const same=p.events.find(old=>(old.status==='uncertain')===(e.status==='uncertain')&&old.kind===e.kind&&dateKey(old.date)===dateKey(e.date)&&(!['other','residence','marriage'].includes(e.kind)||old.label===e.label)&&(!old.place||!e.place||old.place===e.place));
      if(e.status!=='uncertain'&&['birth','baptism','birth-baptism','death','burial'].includes(e.kind)){
        const conflicting=p.events.some(old=>old.status!=='uncertain'&&overlap(old,e)&&(dateKey(old.date)!==dateKey(e.date)||Boolean(old.place&&e.place&&old.place!==e.place)));
        check(!conflicting,'Rozpor životních faktů u '+personId+'; zachovej jako uncertain nebo ručně vyřeš rozpor se zdroji');
      }
      if(same){same.sources=unique([...same.sources,...e.sources]);same.place??=e.place;same.note=joinNotes(same.note,e.note);same.status=stronger(same.status,e.status);}
      else p.events.push(structuredClone(e));
      cite(p,e.sources);
      if(e.status!=='uncertain'&&['birth','baptism','birth-baptism','death'].includes(e.kind))refreshYears(p);
    }
    for(const u of b.unions){
      const a=reviewedPerson(u.a),c=reviewedPerson(u.b);
      check(a.id!==c.id,'Partner nesmí být stejná osoba');requireStatus(u.status);checkRefs(u.sources,'sňatek '+u.a+' '+u.b);
      check(!u.date||validDate(u.date),'Neplatné datum sňatku');
      check(!u.date?.endsWith('?')||u.status==='uncertain','Sporný sňatek musí zůstat označen');
      const old=graph.unions.find(x=>samePair(x,u));
      if(old){
        check(!(old.date&&u.date&&dateKey(old.date)!==dateKey(u.date))&&!(old.place&&u.place&&old.place!==u.place),'Rozpor sňatku; nejprve zdokumentuj a vyřeš obě varianty');
        const hadDate=Boolean(old.date);
        check(!(hadDate&&old.status!=='uncertain'&&u.status==='uncertain'&&!old.place&&u.place),'Nejisté místo nelze připsat k doloženému sňatku');
        old.date??=u.date;old.place??=u.place;old.sources=unique([...old.sources,...u.sources]);old.note=joinNotes(old.note,u.note);
        // Existing undated family relation does not prove a candidate wedding.
        if(u.date)old.status=hadDate?stronger(old.status,u.status):u.status;else if(!old.date)old.status=stronger(old.status,u.status);
      }else graph.unions.push(structuredClone(u));
      cite(a,u.sources);cite(c,u.sources);
    }
    for(const r of b.relationships){
      const parent=reviewedPerson(r.parent),child=reviewedPerson(r.child);
      check(parent.id!==child.id,'Vlastní rodič');requireStatus(r.status);checkRefs(r.sources,'rodičovská vazba');
      const old=graph.relationships.find(x=>x.parent===r.parent&&x.child===r.child);
      if(old){old.status=stronger(old.status,r.status);old.sources=unique([...old.sources,...r.sources]);old.note=joinNotes(old.note,r.note);}
      else{
        check(graph.relationships.filter(x=>x.child===r.child).length<2,'Třetí rodič; rozpor je nutné řešit ručně');
        const visited=new Set<string>();
        const visit=(id:string):boolean=>{if(id===r.child)return true;if(visited.has(id))return false;visited.add(id);return graph.relationships.filter(x=>x.child===id).some(x=>visit(x.parent));};
        check(!visit(r.parent),'Cyklus předků');
        graph.relationships.push(structuredClone(r));
      }
      cite(parent,r.sources);cite(child,r.sources);
    }
    for(const s of b.sources)check(used.has(s.id),'Nepoužitý nový pramen '+s.id);
  }
  return graph;
}
