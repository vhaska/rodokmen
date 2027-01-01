import { LanguageProvider,LanguageSwitch,useLanguage,useLanguageSelection } from './LanguageContext';
import type { Language } from './i18n';
import {useEffect,useMemo,useState,useRef} from 'react';
import {TreePine,Search,BookOpen,MapPin,GitBranch,Users,FileText,ExternalLink,ArrowUpRight,Sun,Moon,X,ChevronRight,Clock,CheckCircle2,AlertCircle,Link2,PanelRightClose,Layers,Menu,ZoomIn,Check,History} from 'lucide-react';
import {people,research,collateralIds,unions} from './data';
import {branches,confidence,confidenceVisual,lifeDates,type Person,type Source,type Event} from './model';
import {byId,matchPerson,related,partnersOf} from './graph';
import { vitalCoverage } from './facts';
import { TreeView } from './TreeView';
import projectHistory from '../research/project-history.md?raw';
import uiHistory from '../research/ui-history.md?raw';
import { useTreeView } from './useTreeView';
import type {ResearchNote} from './researchNotes';
import {webSources as sources, webResearchNotes as researchNotes, notesForPerson, notesForParentLink, notesForPartnerLink} from './webEvidence';
import {sourceCitation,hasExactImage,needsExactImage} from './citations';
import {personNotesFor} from './archive/personNotes';
import {ReviewView,ReviewPersonSummary} from './ReviewView';

const sourceLabels:Record<NonNullable<Source['linkKind']>,string>={
 record:'Otevřít matriční snímek',film:'Otevřít celý mikrofilm',inventory:'Otevřít inventář matrik',map:'Otevřít archivní mapu',profile:'Otevřít profil / vodítko'
};
const sourceNotes:Partial<Record<NonNullable<Source['linkKind']>,string>>={
 film:'Odkaz vede na celý mikrofilm, nikoli přímo na záznam.',inventory:'Odkaz vede na archivní inventář, nikoli na snímek matriky.',profile:'Sekundární vodítko, ne důkaz z matriky.'
};
function SourceRefs({ids}:{ids:string[]}){
 const {t}=useLanguage();
 return <div className="source-refs" aria-label={t("Prameny k údaji")}>{[...new Set(ids)].map(id=><button type="button" className="source-chip" key={id} title={t(sources.find(s=>s.id===id)?.title||id)} onClick={()=>{const card=document.getElementById('detail-source-'+id);card?.scrollIntoView({behavior:'smooth',block:'start'});card?.focus({preventScroll:true});}}><BookOpen size={12}/>{id}</button>)}</div>
}
function SourceCard({source,compact=false}:{source:Source;compact?:boolean}){
 const {lang,t}=useLanguage();
 const kind=source.linkKind;
 const citation=sourceCitation(source);
 const [citationCopy,setCitationCopy]=useState<'idle'|'copied'|'failed'>('idle');
 const copyCitation=async()=>{try{await navigator.clipboard.writeText(citation.text);setCitationCopy('copied')}catch{setCitationCopy('failed')}};
 return <article id={compact?'detail-source-'+source.id:undefined} tabIndex={compact?-1:undefined} className={'source-card '+(compact?' compact':'')}>
  <div className="source-icon">{source.type==='map'?<MapPin size={18}/>:<FileText size={18}/>}</div>
  <div className="source-info"><div className="source-meta">{source.id} · {source.archive}</div><h4>{t(source.title)}</h4><p className="archive-reference" lang="cs">{source.reference}</p>{lang!=='cs'&&<small className="original-language">{t("Původní české znění")}</small>}<p lang="cs">{source.description}</p>
   {source.url?<><a className="source-link" href={source.url} target="_blank" rel="noreferrer">{kind?t(sourceLabels[kind]):t("Otevřít zdroj")} <ArrowUpRight size={14}/></a>{kind&&sourceNotes[kind]&&<span className="source-note">{t(sourceNotes[kind]!)}</span>}</>:<span className="source-note">{source.type==='family'?t("Soukromý pramen / rodinný přepis - sken nezveřejňujeme."):t("Přesný odkaz na snímek zatím chybí.")}</span>}
   <div className="source-citation">
      <div className="citation-header"><strong>{t("Standardizovaná citace")}</strong><button type="button" className="source-chip citation-copy" onClick={copyCitation}>{citationCopy==='copied'?<Check size={13}/>:<FileText size={13}/>} {t(citationCopy==='copied'?"Citace zkopírována":"Kopírovat citaci")}</button></div>
      <p lang="cs">{citation.display}</p>
      {citation.exact&&<small className="citation-status evidence-documented">✓ {t("Přímý odkaz na konkrétní snímek")}</small>}
      {needsExactImage(source)&&<small className="citation-status evidence-uncertain">? {t("Přesný odkaz na originál je třeba doplnit")}</small>}
      {citationCopy==='failed'&&<small role="status">{t("Kopírování se nezdařilo; označte text ručně.")}</small>}
   </div>
   {source.excerpts?.length?<div className="excerpts"><div className="excerpt-heading">{t("Archivní snímky")} <span>{source.excerpts.length}</span></div>{source.excerpts.map(excerpt=>{const url=import.meta.env.BASE_URL+'evidence/'+excerpt.file;return <a className="excerpt" key={excerpt.file} href={url} target="_blank" rel="noreferrer" aria-label={t('Zvětšit:')+' '+excerpt.caption+' '+t('(nová záložka)')}><img src={url} alt={excerpt.caption} loading="lazy" decoding="async"/><span><span>{excerpt.caption}</span><ZoomIn size={15}/></span></a>})}</div>:source.type!=='family'&&!source.privateEvidence&&<span className="source-note">{t("Výřez zatím nemáme.")}</span>}
   {source.privateEvidence&&<span className="source-note">{t("Výřezy jsou uložené v soukromém archivu; originál otevřete odkazem výše.")} ({source.privateEvidence.files.length})</span>}
  </div>
 </article>
}
function ResearchTask({note,compact=false,onSelect}:{note:ResearchNote;compact?:boolean;onSelect?:(id:string)=>void}){
 const {lang,t,displayName}=useLanguage();
 return <article className={'research-task '+(note.kind==='verify'?'task-verify':'task-extend')} id={compact?'research-note-'+note.id:undefined} tabIndex={compact?-1:undefined}>
  <div className="research-task-meta"><span className="research-kind"><b>{note.kind==='verify'?'?':'+'}</b>{note.kind==='verify'?t("Ověřit"):t("Doplnit")}</span>{note.assignee==='owner'&&<span>{t("Úkol pro mě")}</span>}{!compact&&<span>{t(branches[note.branch].name)}</span>}</div>
  {lang!=='cs'&&<small className="original-language">{t("Původní české znění")}</small>}<h4>{t(note.title)}</h4>
  <div className="research-task-part"><strong>{t("Proč to zatím není uzavřené")}</strong><p lang="cs">{note.reason}</p></div>
  <div className="research-task-part"><strong>{t("Další krok výzkumu")}</strong><p lang="cs">{note.next}</p></div>
  {note.links&&<div className="research-targets"><strong>{t("Prameny k prohledání")}</strong>{note.links.map(link=><a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={12}/></a>)}</div>}
  {compact?<SourceRefs ids={note.sources}/>:<><div className="research-source-list">{note.sources.map(id=>{const source=sources.find(s=>s.id===id);return source?.url?<a key={id} href={source.url} target="_blank" rel="noreferrer" title={t(source.title)}>{id} <ArrowUpRight size={12}/></a>:<span key={id} title={source?t(source.title):id}>{id}</span>})}</div><div className="research-people">{note.people.map(id=>{const person=byId.get(id);return person&&onSelect?<button key={id} onClick={()=>onSelect(id)}>{displayName(person)}<ChevronRight size={12}/></button>:null})}</div></>}
 </article>
}
function ResearchLinks({notes}:{notes:ResearchNote[]}){
 const {t}=useLanguage();
 return notes.length?<div className="research-links">{notes.map(note=><button type="button" key={note.id} title={t(note.title)} onClick={()=>{const card=document.getElementById('research-note-'+note.id);card?.scrollIntoView({behavior:'smooth',block:'start'});card?.focus({preventScroll:true})}}><span aria-hidden="true">{note.kind==='verify'?'?':'+'}</span> {t(note.title)}</button>)}</div>:null;
}
function FactRows({events,refs=false}:{events:Event[];refs?:boolean}){
 const {t,years,place:localPlace}=useLanguage();
 return events.length?<>{events.map((e,i)=><div className="fact-value" key={i}><strong>{years(e.date)}</strong>{e.place&&<span>{localPlace(e.place)}</span>}{e.status&&<small className={'relation-confidence evidence-'+e.status}>{confidenceVisual[e.status].marker} {t(confidence[e.status])}</small>}{refs&&e.note&&<small>{t(e.note)}</small>}{refs?<SourceRefs ids={e.sources}/>:<small className="fact-source-ids">{e.sources.join(', ')}</small>}{!e.place&&<small>{t("Místo neznámé")}</small>}</div>)}</>:<span className="fact-missing">{t("Nezjištěno")}</span>;
}
function MarriageRows({person,refs=false}:{person:Person;refs?:boolean}){
 const {t,years,place:localPlace,displayName}=useLanguage();
 const partners=partnersOf(person.id);
 const unmatched=person.events?.filter(e=>e.kind==='marriage')||[];
 return partners.length||unmatched.length?<>{partners.map(u=><div className="fact-value" key={u.a+u.b}><strong>{u.date?years(u.date):t("Datum nezjištěno")}</strong><span>{displayName(byId.get(u.a===person.id?u.b:u.a))}</span><span>{u.place?localPlace(u.place):t("Místo nezjištěno")}</span><small className={'relation-confidence evidence-'+u.status}>{confidenceVisual[u.status].marker} {t(confidence[u.status])}</small>{refs&&u.note&&<small>{t(u.note)}</small>}{refs?<SourceRefs ids={u.sources}/>:<small className="fact-source-ids">{u.sources.join(', ')}</small>}</div>)}{unmatched.length>0&&<FactRows events={unmatched} refs={refs}/>}</>:<span className="fact-missing">{t("Nezjištěno")}</span>;
}
function VitalDetails({person}:{person:Person}){
 const {t}=useLanguage();
 if(person.placeholder)return null;
 const v=vitalCoverage(person,unions);
 return <section className="detail-section vital-section"><h3>{t("Životní údaje")}</h3><div className="vital-facts">{([['Narození',v.birth],['Křest',v.baptism],['Úmrtí',v.death]] as const).map(([label,events])=><div className="vital-row" key={t(label)}><h4>{t(label)}</h4><div><FactRows events={events} refs/></div></div>)}<div className="vital-row"><h4>{t("Sňatek / partnerství")}</h4><div><MarriageRows person={person} refs/></div></div></div>{person.aliases?.length?<div className="fact-aliases"><strong>{t("Varianty jména")}</strong><p>{person.aliases.join(' · ')}</p><SourceRefs ids={person.sources}/></div>:null}</section>;
}
function PeopleRegister({persons,onSelect}:{persons:Person[];onSelect:(id:string)=>void}){
 const {t}=useLanguage();
 const [missing,setMissing]=useState(false);
 const rows=persons.map(person=>({person,...vitalCoverage(person,unions)}));
 const counts={birth:rows.filter(r=>r.birthKnown).length,death:rows.filter(r=>r.deathKnown).length,marriage:rows.filter(r=>r.marriages.length>0).length};
 const shown=missing?rows.filter(r=>!r.birthKnown||!r.deathKnown||!r.birthPlace||!r.deathPlace||!r.marriages.some(u=>u.date&&u.place&&u.status!=='uncertain')):rows;
 return <div className="register"><div className="register-summary"><span><strong>{persons.length}</strong> {t("osob")}</span><span><strong>{counts.birth}</strong> {t("s údajem o narození")}</span><span><strong>{counts.death}</strong> {t("s údajem o úmrtí")}</span><span><strong>{counts.marriage}</strong> {t("s datovaným sňatkem")}</span></div><label className="register-filter"><input type="checkbox" checked={missing} onChange={e=>setMissing(e.target.checked)}/> {t("Pouze osoby s neúplnými životními údaji")} <span>{shown.length} osob</span></label><div className="register-scroll"><table className="person-register"><thead><tr><th>{t("Osoba / rodová větev")}</th><th>{t("Narození")}</th><th>{t("Křest")}</th><th>{t("Úmrtí")}</th><th>{t("Sňatek / partnerství")}</th></tr></thead><tbody>{shown.map(({person,birth,baptism,death})=><tr key={person.id}><td><button className="register-person" onClick={()=>onSelect(person.id)}><strong>{person.name}</strong><small>{t(branches[person.branch].name)}{collateralIds.has(person.id)?' · '+t('vedlejší'):''}</small><small className={'relation-confidence evidence-'+person.status}>{confidenceVisual[person.status].marker} {t(confidence[person.status])}</small></button></td><td><FactRows events={birth}/></td><td><FactRows events={baptism}/></td><td><FactRows events={death}/></td><td><MarriageRows person={person}/></td></tr>)}</tbody></table>{!shown.length&&<p className="register-empty">{t("Žádná osoba neodpovídá filtru.")}</p>}</div></div>;
}
function Details({person,onSelect,onClose,includeCollateral}:{person:Person;onSelect:(id:string)=>void;onClose:()=>void;includeCollateral:boolean}){
 const {lang,t,years,place:localPlace,summary,displayName}=useLanguage();
 const relatedPeople=related(person).filter(r=>includeCollateral||!collateralIds.has(r.person.id)),personUnions=partnersOf(person.id).filter(u=>includeCollateral||!collateralIds.has(u.a)&&!collateralIds.has(u.b));
 const openNotes=notesForPerson(person.id);
 const lifeNotes=person.placeholder?[]:personNotesFor(person.id);
 const personalNotes=(notes:ResearchNote[])=>notes.filter(note=>openNotes.some(own=>own.id===note.id));
 const relatedNotes=(r:typeof relatedPeople[number])=>personalNotes([...new Map([...(r.edge&&(r.edge.parent===person.id||r.edge.child===person.id)?notesForParentLink(r.edge):[]),...(r.union?notesForPartnerLink(r.union):[]),...(r.sharedParentEdge?notesForParentLink(r.sharedParentEdge):[])].map(note=>[note.id,note])).values()]);
 const relatedRefs=(r:typeof relatedPeople[number])=>[...(r.edge?.sources||[]),...(r.union?.sources||[]),...(r.sharedParentEdge?.sources||[])];
 const citations=sources.filter(s=>person.sources.includes(s.id)||person.events?.some(e=>e.sources.includes(s.id))||personUnions.some(u=>u.sources.includes(s.id))||relatedPeople.some(r=>relatedRefs(r).includes(s.id))||openNotes.some(note=>note.sources.includes(s.id))||lifeNotes.some(note=>note.sources.includes(s.id)));
 const [copied,setCopied]=useState(false);
 const detailScroll=useRef<HTMLDivElement>(null);
 useEffect(()=>{setCopied(false);detailScroll.current?.scrollTo({top:0})},[person.id]);
 return <aside className="detail-panel" aria-label={t("Detail osoby")}>
 <div className="detail-summary">
  <div className="detail-summary-top"><div className="person-branch"><span style={{background:branches[person.branch].color}}/>{t(branches[person.branch].name)}</div><div className="detail-tools"><button className="icon-btn" title={copied?t("Odkaz zkopírován"):t("Kopírovat odkaz")} aria-label={copied?t("Odkaz zkopírován"):t("Kopírovat odkaz")} onClick={async()=>{try{await navigator.clipboard.writeText(location.origin+location.pathname+location.search+"#osoba/"+encodeURIComponent(person.id));setCopied(true)}catch{setCopied(false)}}}>{copied?<Check size={16}/>:<Link2 size={16}/>}</button><button className="icon-btn" title={t("Skrýt detail")} aria-label={t("Skrýt detail")} onClick={onClose}><PanelRightClose size={18}/></button></div></div>
  <h2>{person.placeholder?t(person.name):person.name}</h2><div className="detail-summary-meta"><p>{years(person.years)}</p><div className={'confidence '+person.status}><span className={'evidence-mark evidence-'+person.status} aria-hidden="true">{confidenceVisual[person.status].marker}</span> {t(confidence[person.status])}</div></div>
 </div>
 <div className="detail-scroll" ref={detailScroll}>
 <VitalDetails person={person}/>
 <ReviewPersonSummary personId={person.id}/>
 {openNotes.length>0&&<div className="detail-section research-detail"><h3>{t("Otevřené otázky a další výzkum")} <span>{openNotes.length}</span></h3>{openNotes.map(note=><ResearchTask key={note.id} note={note} compact/>)}</div>}
 <div className="detail-section"><h3>{t("Životní příběh a poznámky")}</h3><p>{summary(person.summary)}</p>{person.place&&<div className="fact"><MapPin size={15}/><span>{localPlace(person.place)}</span></div>}{person.occupation&&<div className="fact"><Users size={15}/><span>{t(person.occupation)}</span></div>}<SourceRefs ids={person.sources}/></div>
 {lifeNotes.length>0&&<div className="detail-section"><h3>{t("Ostatní poznámky")} <span>{lifeNotes.length}</span></h3>{lang!=='cs'&&<small className="original-language">{t("Původní české znění")}</small>}<div className="timeline">{lifeNotes.map(n=><div key={n.id} className="event"><span className="event-dot"/><strong>{t(n.category)}</strong>{(n.attested||n.place)&&<p>{n.attested?t("Doloženo k datu")+': '+years(n.attested):''}{n.place?' · '+localPlace(n.place):''}</p>}<p lang="cs">{n.text}</p><small className={'relation-confidence evidence-'+n.status}>{confidenceVisual[n.status].marker} {t(confidence[n.status])}</small><SourceRefs ids={n.sources}/></div>)}</div></div>}
 {(person.events||[]).some(e=>!['birth','baptism','birth-baptism','death','marriage'].includes(e.kind))&&<div className="detail-section"><h3>{t("Další životní události")}</h3><div className="timeline">{person.events?.filter(e=>!['birth','baptism','birth-baptism','death','marriage'].includes(e.kind)).map((e,i)=><div key={i} className="event"><span className="event-dot"/><strong>{years(e.date)}</strong><p>{t(e.label)}{e.place?' · '+localPlace(e.place):''}</p>{e.note&&<p>{t(e.note)}</p>}{e.status&&<small className={'relation-confidence evidence-'+e.status}>{confidenceVisual[e.status].marker} {t(confidence[e.status])}</small>}<SourceRefs ids={e.sources}/></div>)}</div></div>}
 <div className="detail-section"><h3>{t("Rodinné vazby")} <span>{relatedPeople.length}</span></h3>{relatedPeople.length?relatedPeople.map((r,i)=>{const relation=r.edge||r.union;const statuses=[relation?.status,r.sharedParentEdge?.status];const uncertain=statuses.includes('uncertain')?'uncertain':statuses.includes('probable')?'probable':relation?.status;
 return <div className="related-row" key={i}><button className="relative" onClick={()=>onSelect(r.person.id)}><span className="relative-initial" style={{'--branch':branches[r.person.branch].color} as React.CSSProperties}>{r.person.name[0]}</span><span><small>{t(r.relation)}{uncertain&&<span className={'relation-confidence evidence-'+uncertain}> · {confidenceVisual[uncertain].marker} {t(confidence[uncertain])}</span>}</small><strong>{r.person.placeholder?t(r.person.name):r.person.name}</strong>{lifeDates(r.person)&&<small className="relative-life-dates">{years(lifeDates(r.person))}</small>}{relation?.note&&<small>{t(relation.note)}</small>}{r.sharedParentEdge?.note&&r.sharedParentEdge.note!==relation?.note&&<small>{t(r.sharedParentEdge.note)}</small>}</span><ChevronRight size={15}/></button><ResearchLinks notes={relatedNotes(r)}/><SourceRefs ids={relatedRefs(r)}/></div>}):<p>{t("Další vazby zatím neevidujeme.")}</p>}</div>
 <div className="detail-section"><h3>{t("Prameny a důkazy")} <span>{citations.length}</span></h3>{citations.map(s=><SourceCard key={s.id} source={s} compact/>)}</div>
 </div></aside>
}
function ProjectHistory(){
 const {lang,t}=useLanguage();
 const entries=[projectHistory,uiHistory].flatMap(journal=>journal.split(/^## /m).slice(1)).map(block=>{
  const [heading,...lines]=block.trim().split('\n');
  const [date,...title]=heading.split(' | ');
  return {date,title:title.join(' | '),items:lines.filter(line=>line.startsWith('- ')).map(line=>line.slice(2)),commits:lines.filter(line=>line.startsWith('Commit: ')).map(line=>line.slice(8).trim()).filter(sha=>/^[a-f0-9]{7,40}$/.test(sha))};
 }).sort((a,b)=>{const key=(date:string)=>date.match(/\d+/g)?.map(Number).reverse().reduce((n,x)=>n*100+x,0)??0;return key(a.date)-key(b.date);});
 return <div className="project-history">{lang!=='cs'&&<p className="original-language">{t("Archivní přepisy a výzkumné záznamy jsou v původním znění.")}</p>}<p className="project-history-intro">{t("Záznamy popisují průběh genealogického výzkumu a vývoje webu, nikoli data historických událostí. První dny jsou retrospektivně zrekonstruované; další změny se zapisují průběžně.")} <a href="https://github.com/vhaska/rodokmen/blob/main/research/project-history.md" target="_blank" rel="noreferrer">{t("Deník v GitHubu")} <ArrowUpRight size={13}/></a></p>{entries.map((entry,i)=><article key={i} className="project-history-entry"><div className="project-history-date">{entry.date}</div><div className="project-history-body"><h2 lang="cs">{entry.title}</h2><ul lang="cs">{entry.items.map((item,j)=><li key={j}>{item}</li>)}</ul>{entry.commits.length>0&&<div className="project-history-commits">{entry.commits.map(sha=><a key={sha} href={'https://github.com/vhaska/rodokmen/commit/'+sha} target="_blank" rel="noreferrer" title={t("Související změna v GitHubu")}>{sha}<ArrowUpRight size={11}/></a>)}</div>}</div></article>)}</div>;
}
type View='tree'|'people'|'sources'|'timeline'|'places'|'research'|'history'|'review';
const nav:{id:View;name:string;icon:typeof TreePine}[]=[{id:'tree',name:'Rodokmen',icon:GitBranch},{id:'people',name:'Osoby',icon:Users},{id:'sources',name:'Prameny',icon:BookOpen},{id:'timeline',name:'Časová osa',icon:Clock},{id:'places',name:'Místa',icon:MapPin},{id:'research',name:'Výzkum',icon:Layers},{id:'review',name:'Ověřování',icon:CheckCircle2},{id:'history',name:'Historie',icon:History}];

function App(){
 const {lang,setLang}=useLanguageSelection();
 return <LanguageProvider lang={lang}><AppContent lang={lang} onLanguageChange={setLang}/></LanguageProvider>;
}
function AppContent({lang,onLanguageChange}:{lang:Language;onLanguageChange:(lang:Language)=>void}){
 const {t,years,place:localPlace,summary,displayName}=useLanguage();
 const [view,setView]=useState<View>('tree');
 const tree=useTreeView();
 const {focusId,group}=tree.state;
 const shownPeople=useMemo(()=>people.filter(p=>tree.includeCollateral||!collateralIds.has(p.id)),[tree.includeCollateral]);
 const [details,setDetails]=useState(!!focusId);
 useEffect(()=>{setDetails(!!focusId);setView('tree')},[focusId,group]);
 const [query,setQuery]=useState('');
 const [searchOpen,setSearchOpen]=useState(false);
 const [theme,setTheme]=useState<'light'|'dark'>(()=>document.documentElement.dataset.theme==='light'?'light':'dark');
 const [mobileNav,setMobileNav]=useState(false);
 useEffect(()=>{const dismiss=(e:PointerEvent)=>{if(!(e.target as HTMLElement)?.closest('.search-wrap,.language-switch'))setSearchOpen(false)};document.addEventListener('pointerdown',dismiss);return()=>document.removeEventListener('pointerdown',dismiss)},[]);
 const [sourceFilter,setSourceFilter]=useState('all');
 const [personFilter,setPersonFilter]=useState('all');
 const [researchFilter,setResearchFilter]=useState('all');
 const filteredResearch=researchNotes.filter(n=>(tree.includeCollateral||n.id!=='salaj-collateral')&&(researchFilter==='all'||(researchFilter==='owner'?n.assignee==='owner':n.branch===researchFilter)));
 const selectedPerson=byId.get(tree.selectedId)!;
 const matches=(p:Person,q:string)=>matchPerson(p,q)||matchPerson({...p,summary:summary(p.summary),occupation:p.occupation?t(p.occupation):undefined,years:years(p.years),place:p.place?localPlace(p.place):undefined},q);
 const results=query.trim()?shownPeople.filter(p=>!p.placeholder&&matches(p,query.trim())):[];
 const openPerson=(id:string)=>{tree.focusPerson(id);setView('tree');setDetails(true);setSearchOpen(false);setQuery('')};
 useEffect(()=>{document.documentElement.dataset.theme=theme;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#111916':'#f6f5f0');try{localStorage.setItem('rodokmen-theme',theme)}catch{/* Theme remains usable when storage is disabled. */}},[theme]);
 const switchGroup=(id:string)=>{tree.selectGroup(id);setView('tree');setDetails(false);setSearchOpen(false);setQuery('')};
 const changeView=(v:View)=>{setView(v);setMobileNav(false);setSearchOpen(false)};
 const listedPeople=shownPeople.filter(p=>!p.placeholder&&(personFilter==='all'||p.branch===personFilter)&&(!query||matches(p,query)));
 const eventList=[...shownPeople.flatMap(p=>(p.events||[]).map(e=>({...e,person:p}))),...unions.filter(u=>u.date&&shownPeople.some(p=>p.id===u.a)&&shownPeople.some(p=>p.id===u.b)).map(u=>({person:byId.get(u.a)!,date:u.date!,place:u.place,label:t("Sňatek / partnerství")+" · "+byId.get(u.b)?.name,status:u.status}))].sort((a,b)=>Number(a.date.match(/\d{4}/)?.[0]||0)-Number(b.date.match(/\d{4}/)?.[0]||0));
 const places=[...new Set(shownPeople.flatMap(p=>p.place?.split(' / ')||[]))].filter(p=>p!=='Slovensko');
 return <div className="app">
 <header className="topbar"><button className="icon-btn mobile-toggle" aria-label={t("Menu")} aria-expanded={mobileNav} onClick={()=>setMobileNav(!mobileNav)}><Menu size={21}/></button>
 <nav aria-label={t("Hlavní navigace")} className={mobileNav?'main-nav open':'main-nav'}>{nav.map(n=><button key={n.id} className={view===n.id?'active':''} aria-current={view===n.id?'page':undefined} onClick={()=>changeView(n.id)}><n.icon size={16}/><span>{t(n.name)}</span></button>)}</nav>
 <div className="top-actions"><div className="search-wrap"><Search size={16}/><input aria-label={t("Hledat osobu")} placeholder={t("Hledat osobu…")} value={query} onFocus={()=>setSearchOpen(true)} onChange={e=>{setQuery(e.target.value);setSearchOpen(true)}} onKeyDown={e=>{if(e.key==='Escape')setSearchOpen(false);if(e.key==='Enter'&&results[0])openPerson(results[0].id)}}/>{query&&<button className="icon-btn small" aria-label={t("Vymazat hledání")} onClick={()=>setQuery('')}><X size={14}/></button>}
 {searchOpen&&query.trim()&&<div className="search-results"><div className="eyebrow">{results.length} {t("výsledků")}</div>{results.length?results.slice(0,12).map(p=><button key={p.id} onClick={()=>openPerson(p.id)}><span className="result-dot" style={{background:branches[p.branch].color}}/><span><b>{p.name}</b><small>{[years(lifeDates(p)),localPlace(p.place||"")].filter(Boolean).join(' · ')}</small></span><ChevronRight size={14}/></button>):<p>{t("Nenalezena žádná osoba.")}</p>}</div>}</div>
 <button className={"icon-btn collateral-toggle "+(tree.includeCollateral?"pressed":"")} title={t("Zobrazit vedlejší rodové linie")} aria-label={t("Zobrazit vedlejší rodové linie")} aria-pressed={tree.includeCollateral} onClick={tree.toggleCollateral}><Users size={17}/><span>{t("Vedlejší")}</span></button><button className="icon-btn theme-toggle" title={theme==='dark'?t("Světlý režim"):t("Tmavý režim")} aria-label={theme==='dark'?t("Zapnout světlý režim"):t("Zapnout tmavý režim")} onClick={()=>setTheme(theme==='light'?'dark':'light')}>{theme==='light'?<Moon size={18}/>:<Sun size={18}/>}</button><LanguageSwitch lang={lang} onChange={onLanguageChange}/></div></header>
 {view==='tree'?<main className="workspace"><TreeView controller={tree} details={details} onPersonSelect={openPerson} onGroupSelect={switchGroup} onShowDetails={()=>setDetails(true)}/>{details&&<Details person={selectedPerson} includeCollateral={tree.includeCollateral} onSelect={openPerson} onClose={()=>setDetails(false)}/>}</main>
 :<main className="content-page"><div className="page-heading"><div><h1>{t(nav.find(n=>n.id===view)?.name||"")}</h1><p>{view==='people'?t("Životní údaje, jejich prameny a mezery ve výzkumu. Kliknutím na osobu otevřete úplný detail."):view==='sources'?t("Matriční záznamy, rodinné doklady a historické mapy."):view==='timeline'?t("Doložené a uváděné životní události."):view==='places'?t("Obce spojené s historií našich rodů."):view==='history'?t("Průběh genealogického bádání, nové nálezy a vývoj rodokmenu."):view==='review'?t("Kontrola kandidátních dat a jejich pramenů."):t("Otázky, které čekají na ověření.")}</p></div></div>
 {view==='history'&&<ProjectHistory/>}
 {view==='review'&&<ReviewView onSelect={openPerson}/>}
 {view==='people'&&<><div className="filter-row"><select value={personFilter} onChange={e=>setPersonFilter(e.target.value)} aria-label={t("Filtrovat rod")}><option value="all">{t("Všechny rody")}</option><option value="owner">{t("Moje úkoly / pamětníci")}</option>{Object.entries(branches).filter(([id])=>id!=='root').map(([id,b])=><option key={id} value={id}>{t(b.name)}</option>)}</select><span>{listedPeople.length} {t("osob")}</span></div><PeopleRegister persons={listedPeople} onSelect={openPerson}/></>}
 {view==='sources'&&<><div className="filter-row"><select value={sourceFilter} onChange={e=>setSourceFilter(e.target.value)} aria-label={t("Typ pramene")}><option value="all">{t("Všechny prameny")}</option><option value="register">{t("Matriky")}</option><option value="family">{t("Rodinné doklady")}</option><option value="index">{t("Rejstříky")}</option><option value="map">{t("Historické mapy")}</option><option value="excerpts">{t("S archivním snímkem")}</option><option value="private-evidence">{t("Se soukromým výřezem")}</option><option value="exact-image">{t("S přesným odkazem na snímek")}</option><option value="missing-image">{t("Chybí přesný odkaz na snímek")}</option></select><span>{sources.filter(s=>sourceFilter==='all'||s.type===sourceFilter||(sourceFilter==='excerpts'&&s.excerpts?.length)||(sourceFilter==='private-evidence'&&s.privateEvidence)||(sourceFilter==='exact-image'&&hasExactImage(s))||(sourceFilter==='missing-image'&&needsExactImage(s))).length} {t("pramenů")}</span></div><div className="source-grid">{sources.filter(s=>sourceFilter==='all'||s.type===sourceFilter||(sourceFilter==='excerpts'&&s.excerpts?.length)||(sourceFilter==='private-evidence'&&s.privateEvidence)||(sourceFilter==='exact-image'&&hasExactImage(s))||(sourceFilter==='missing-image'&&needsExactImage(s))).map(s=><SourceCard key={s.id} source={s}/>)}</div></>}
 {view==='timeline'&&<div className="global-timeline">{eventList.map((e,i)=><button key={i} className="global-event" onClick={()=>openPerson(e.person.id)}><span className="global-date">{e.date}</span><span className="global-marker" style={{background:branches[e.person.branch].color}}/><span className="event-person"><b>{displayName(e.person)}</b><small>{t(e.label)} · {localPlace(e.place||t("místo nezjištěno"))}{e.status&&" · "+t(confidence[e.status])}</small></span><ArrowUpRight size={16}/></button>)}</div>}
 {view==='places'&&<><div className="place-grid">{places.map(place=><article key={place} className="place-card"><MapPin size={24}/><h3>{localPlace(place)}</h3><div>{shownPeople.filter(p=>p.place?.split(' / ').includes(place)).length} {t("osob")}</div><a href={'https://www.openstreetmap.org/search?query='+encodeURIComponent(place)} target="_blank" rel="noreferrer">{t("Najít na mapě")} <ExternalLink size={14}/></a></article>)}</div><h2 className="section-title">{t("Historické mapy")}</h2><div className="source-grid">{sources.filter(s=>s.type==='map').map(s=><SourceCard key={s.id} source={s}/>)}</div></>}
 {view==='research'&&<><div className="filter-row research-filters"><select aria-label={t("Rodová větev výzkumu")} value={researchFilter} onChange={e=>setResearchFilter(e.target.value)}><option value="all">{t("Všechny rody")}</option>{Object.entries(branches).filter(([id])=>id!=='root').map(([id,b])=><option key={id} value={id}>{t(b.name)}</option>)}</select><span>{filteredResearch.length} {t("otevřených úkolů")}</span></div><div className="research-grid detailed-research-grid">{filteredResearch.map(note=><ResearchTask key={note.id} note={note} onSelect={openPerson}/>)}</div><details className="research-overview"><summary>{t("Další vodítka z dosavadního výzkumu")}</summary><div className="research-grid" lang="cs">{research.map(r=><article key={r.title} className="research-card"><h2>{r.title}</h2><ul>{r.items.map(item=><li key={item}><AlertCircle size={17}/>{item}</li>)}</ul></article>)}</div></details><article className="research-method"><h3>{t("Jak číst důkazy")}</h3><p>{t("Barva karty označuje evidenci k osobě, barva čáry evidenci k příbuzenské vazbě. Zelená osoba tedy nemusí být potvrzeným přímým předkem, pokud je návaznost nejistá. Otevřený úkol neznamená automaticky zpochybnění celé osoby; může se týkat pouze jména, data, chybějícího odkazu nebo rozšíření větve. Návrhy dalšího výzkumu nejsou nové archivní nálezy.")}</p></article></>}
 </main>}
 </div>
}
export default App;


