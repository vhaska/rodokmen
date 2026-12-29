import {useEffect,useMemo,useState,useRef} from 'react';
import { ReactFlow, Background, BackgroundVariant, Controls, MiniMap, Handle, Position, useReactFlow, ReactFlowProvider, type Node, type Edge, type NodeProps } from '@xyflow/react';
import {TreePine,Search,BookOpen,MapPin,GitBranch,Users,FileText,ExternalLink,ArrowUpRight,Download,Sun,Moon,X,ChevronDown,ChevronRight,Clock,CheckCircle2,AlertCircle,Link2,PanelRightClose,PanelRightOpen,Focus,Layers,Menu,GitFork,ZoomIn} from 'lucide-react';
import {people,sources,unions,relationships,research} from './data';
import {branches,confidence,lifeDates,type Person,type Source} from './model';
import {byId,groups,layout,matchPerson,related,partnersOf,CARD_W,CARD_H,normalize} from './graph';
import {download,gedcom,graphSvg} from './export';

type GraphNode=Node<{person:Person;selected:boolean},'person'>;
function PersonNode({data}:NodeProps<GraphNode>){
 const p=data.person;const dates=lifeDates(p);return <div className={'person-node '+(data.selected?'selected':'')+(p.placeholder?' placeholder':'')} style={{'--branch':branches[p.branch].color} as React.CSSProperties}>
 <Handle type="target" position={Position.Top} className="handle"/>
 <div className="node-top"><span className="node-avatar">{p.name[0]}</span><div className="node-text"><strong>{p.name}</strong>{dates&&<span>{dates}</span>}</div></div>
 <div className="node-footer"><span>{p.placeholder?<><Users size={11}/>Soukromá osoba</>:<><MapPin size={11}/>{p.place||'Místo neznámé'}</>}</span><span className={'status-dot '+p.status} title={confidence[p.status]}/></div>
 <Handle type="source" position={Position.Bottom} className="handle"/><Handle id="spouse-left" type="target" position={Position.Left} className="handle"/><Handle id="spouse-right" type="source" position={Position.Right} className="handle"/>
 </div>;
}
const nodeTypes={person:PersonNode};
function Graph({data,selected,onSelect}:{data:ReturnType<typeof layout>;selected:string;onSelect:(id:string)=>void}){
 const rf=useReactFlow();const previous=useRef('');
 const nodes:GraphNode[]=useMemo(()=>data.nodes.map(n=>({id:n.person.id,type:'person',position:{x:n.x,y:n.y},data:{person:n.person,selected:n.person.id===selected},draggable:false,selectable:true,style:{width:CARD_W,height:CARD_H}})),[data,selected]);
 const edges:Edge[]=useMemo(()=>{
 const parentEdges:Edge[]=data.edges.map(r=>({id:r.parent+'-'+r.child,source:r.parent,target:r.child,type:'smoothstep',style:{stroke:['uncertain','probable'].includes(r.status)?'#bd8a46':'#81978f',strokeWidth:1.75,strokeDasharray:['uncertain','probable'].includes(r.status)?'6 4':undefined}}));
 const partnerEdges:Edge[]=unions.flatMap(u=>{const a=data.nodes.find(n=>n.person.id===u.a),b=data.nodes.find(n=>n.person.id===u.b);if(!a||!b||a.y!==b.y)return [];const [left,right]=a.x<b.x?[a,b]:[b,a];if(data.nodes.some(n=>n.y===a.y&&n.x>left.x&&n.x<right.x))return [];return [{id:'union-'+u.a+'-'+u.b,source:left.person.id,target:right.person.id,sourceHandle:'spouse-right',targetHandle:'spouse-left',type:'straight',style:{stroke:['uncertain','probable'].includes(u.status)?'#bd8a46':'#a0a9a0',strokeWidth:1.7,strokeDasharray:'3 3'}}];});
 return [...parentEdges,...partnerEdges];
 },[data]);
 useEffect(()=>{const key=data.nodes.map(n=>n.person.id+':'+n.x+':'+n.y).join('|');if(key!==previous.current){previous.current=key;const frame=requestAnimationFrame(()=>rf.fitView({padding:{top:'60px',bottom:'28px',left:'28px',right:'28px'},duration:350,maxZoom:1.15}));return()=>cancelAnimationFrame(frame);}},[data,rf]);
 return <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} onNodeClick={(_,n)=>onSelect(n.id)} onNodeDoubleClick={(_,n)=>{rf.setCenter(n.position.x+CARD_W/2,n.position.y+CARD_H/2,{zoom:1.25,duration:300});}} fitView fitViewOptions={{padding:{top:'60px',bottom:'28px',left:'28px',right:'28px'},maxZoom:1.15}} minZoom={.12} maxZoom={2.2} nodesConnectable={false} nodesDraggable={false} elementsSelectable={true} proOptions={{hideAttribution:true}} zoomOnScroll panOnDrag>
 <Background variant={BackgroundVariant.Dots} gap={21} size={1} color="var(--dots)"/>
 <Controls position="bottom-left" showInteractive={false}/>
 <MiniMap position="bottom-right" pannable zoomable nodeColor={n=>branches[(n.data as GraphNode['data']).person.branch].color} maskColor="var(--minimap-mask)" style={{width:130,height:90}}/>
 </ReactFlow>
}
const sourceLabels:Record<NonNullable<Source['linkKind']>,string>={
 record:'Otevřít matriční snímek',film:'Otevřít celý mikrofilm',inventory:'Otevřít inventář matrik',map:'Otevřít archivní mapu',profile:'Otevřít profil / vodítko'
};
const sourceNotes:Partial<Record<NonNullable<Source['linkKind']>,string>>>={
 film:'Odkaz vede na celý mikrofilm, nikoli přímo na záznam.',inventory:'Odkaz vede na archivní inventář, nikoli na snímek matriky.',profile:'Sekundární vodítko, ne důkaz z matriky.'
};
function SourceRefs({ids}:{ids:string[]}){
 return <div className="source-refs" aria-label="Prameny k údaji">{[...new Set(ids)].map(id=><button type="button" className="source-chip" key={id} title={sources.find(s=>s.id===id)?.title||id} onClick={()=>{const card=document.getElementById('detail-source-'+id);card?.scrollIntoView({behavior:'smooth',block:'start'});card?.focus({preventScroll:true});}}><BookOpen size={12}/>{id}</button>)}</div>
}
function SourceCard({source,compact=false}:{source:Source;compact?:boolean}){
 const kind=source.linkKind;
 return <article id={compact?'detail-source-'+source.id:undefined} tabIndex={compact?-1:undefined} className={'source-card '+(compact?' compact':'')}>
  <div className="source-icon">{source.type==='map'?<MapPin size={18}/>:<FileText size={18}/>}</div>
  <div className="source-info"><div className="source-meta">{source.id} · {source.archive}</div><h4>{source.title}</h4><p className="archive-reference">{source.reference}</p><p>{source.description}</p>
   {source.url?<><a className="source-link" href={source.url} target="_blank" rel="noreferrer">{kind?sourceLabels[kind]:'Otevřít zdroj'} <ArrowUpRight size={14}/></a>{kind&&sourceNotes[kind]&&<span className="source-note">{sourceNotes[kind]}</span>}</>:<span className="source-note">{source.type==='family'?'Soukromý pramen / rodinný přepis - sken nezveřejňujeme.':'Přesný odkaz na snímek zatím chybí.'}</span>}
   {source.excerpts?.length?<div className="excerpts"><div className="excerpt-heading">Archivní snímky <span>{source.excerpts.length}</span></div>{source.excerpts.map(excerpt=>{const url=import.meta.env.BASE_URL+'evidence/'+excerpt.file;return <a className="excerpt" key={excerpt.file} href={url} target="_blank" rel="noreferrer" aria-label={'Zvětšit: '+excerpt.caption+' (nová záložka)'}><img src={url} alt={excerpt.caption} loading="lazy" decoding="async"/><span><span>{excerpt.caption}</span><ZoomIn size={15}/></span></a>})}</div>:source.type!=='family'&&<span className="source-note">Výřez zatím nemáme.</span>}
  </div>
 </article>
}
function Details({person,onSelect,onClose,onFocus}:{person:Person;onSelect:(id:string)=>void;onClose:()=>void;onFocus:()=>void}){
 const relatedPeople=related(person),personUnions=partnersOf(person.id),occasions=personUnions.filter(u=>u.date);
 const relatedRefs=(r:typeof relatedPeople[number])=>[...(r.edge?.sources||[]),...(r.union?.sources||[]),...(r.sharedParentEdge?.sources||[])];
 const citations=sources.filter(s=>person.sources.includes(s.id)||person.events?.some(e=>e.sources.includes(s.id))||personUnions.some(u=>u.sources.includes(s.id))||relatedPeople.some(r=>relatedRefs(r).includes(s.id)));
 const [copied,setCopied]=useState(false);
 const detailScroll=useRef<HTMLDivElement>(null);
 useEffect(()=>{setCopied(false);detailScroll.current?.scrollTo({top:0})},[person.id]);
 return <aside className="detail-panel"><div className="detail-heading"><span>Detail osoby</span><button className="icon-btn" title="Skrýt detail" aria-label="Skrýt detail" onClick={onClose}><PanelRightClose size={18}/></button></div><div className="detail-scroll" ref={detailScroll}>
 <div className="person-hero" style={{'--branch':branches[person.branch].color} as React.CSSProperties}><span className="hero-avatar">{person.name.split(' ').slice(0,2).map(s=>s[0]).join('')}</span><div className="person-branch"><span style={{background:branches[person.branch].color}}/>{branches[person.branch].name}</div><h2>{person.name}</h2><p>{person.years}</p><div className={'confidence '+person.status}>{person.status==='documented'?<CheckCircle2 size={14}/>:<AlertCircle size={14}/>} {confidence[person.status]}</div></div>
 <div className="detail-actions"><button onClick={onFocus}><GitBranch size={16}/> Předci osoby</button><button title="Kopírovat odkaz" onClick={async()=>{try{await navigator.clipboard.writeText(location.href);setCopied(true)}catch{setCopied(false)}}}><Link2 size={16}/>{copied?'Zkopírováno':'Odkaz'}</button></div>
 <div className="detail-section"><h3>Životní příběh a poznámky</h3><p>{person.summary}</p>{person.place&&<div className="fact"><MapPin size={15}/><span>{person.place}</span></div>}{person.occupation&&<div className="fact"><Users size={15}/><span>{person.occupation}</span></div>}<SourceRefs ids={person.sources}/></div>
 {(person.events?.length||occasions.length)>0&&<div className="detail-section"><h3>Životní události</h3><div className="timeline">{person.events?.map((e,i)=><div key={i} className="event"><span className="event-dot"/><strong>{e.date}</strong><p>{e.label}{e.place?' · '+e.place:''}</p>{e.note&&<p>{e.note}</p>}<SourceRefs ids={e.sources}/></div>)}{occasions.map(u=><div key={u.a+u.b} className="event"><span className="event-dot"/><strong>{u.date}</strong><p>Sňatek / uváděný sňatek · {byId.get(u.a===person.id?u.b:u.a)?.name}</p>{u.note&&<p>{u.note}</p>}<small>{confidence[u.status]}</small><SourceRefs ids={u.sources}/></div>)}</div></div>}
 <div className="detail-section"><h3>Rodinné vazby <span>{relatedPeople.length}</span></h3>{relatedPeople.length?relatedPeople.map((r,i)=>{const relation=r.edge||r.union;const statuses=[relation?.status,r.sharedParentEdge?.status];const uncertain=statuses.includes('uncertain')?'uncertain':statuses.includes('probable')?'probable':relation?.status;
 return <div className="related-row" key={i}><button className="relative" onClick={()=>onSelect(r.person.id)}><span className="relative-initial" style={{color:branches[r.person.branch].color}}>{r.person.name[0]}</span><span><small>{r.relation}{uncertain?' · '+confidence[uncertain]:''}</small><strong>{r.person.name}</strong>{relation?.note&&<small>{relation.note}</small>}{r.sharedParentEdge?.note&&r.sharedParentEdge.note!==relation?.note&&<small>{r.sharedParentEdge.note}</small>}</span><ChevronRight size={15}/></button><SourceRefs ids={relatedRefs(r)}/></div>}):<p>Další vazby zatím neevidujeme.</p>}</div>
 <div className="detail-section"><h3>Prameny a důkazy <span>{citations.length}</span></h3>{citations.map(s=><SourceCard key={s.id} source={s} compact/>)}</div>
 </div></aside>
}
type View='tree'|'people'|'sources'|'timeline'|'places'|'research';
const nav:{id:View;name:string;icon:typeof TreePine}[]=[{id:'tree',name:'Rodokmen',icon:GitBranch},{id:'people',name:'Osoby',icon:Users},{id:'sources',name:'Prameny',icon:BookOpen},{id:'timeline',name:'Časová osa',icon:Clock},{id:'places',name:'Místa',icon:MapPin},{id:'research',name:'Výzkum',icon:Layers}];
const firstId=()=>{const id=decodeURIComponent(location.hash.replace(/^#osoba\//,''));return byId.has(id)?id:'public-root'};
function App(){
 const [view,setView]=useState<View>('tree');
 const [group,setGroup]=useState('all');
 const [focus,setFocus]=useState<string|null>(null);
 const [selected,setSelected]=useState(firstId);
 const [details,setDetails]=useState(firstId()!=='public-root');
 const [query,setQuery]=useState('');
 const [searchOpen,setSearchOpen]=useState(false);
 const [depth,setDepth]=useState(firstId()==='public-root'?3:10);
 const [hypotheses,setHypotheses]=useState(true);
 const [theme,setTheme]=useState(()=>localStorage.getItem('rodokmen-theme')||'light');
 const [exportOpen,setExportOpen]=useState(false);
 const [mobileNav,setMobileNav]=useState(false);
 useEffect(()=>{const dismiss=(e:PointerEvent)=>{if(!(e.target as HTMLElement)?.closest('.search-wrap'))setSearchOpen(false);if(!(e.target as HTMLElement)?.closest('.export-wrap'))setExportOpen(false)};document.addEventListener('pointerdown',dismiss);return()=>document.removeEventListener('pointerdown',dismiss)},[]);
 const [sourceFilter,setSourceFilter]=useState('all');
 const [personFilter,setPersonFilter]=useState('all');
 const currentGroup=groups.find(g=>g.id===group)!;
 const roots=useMemo(()=>focus?[focus]:currentGroup.roots,[focus,currentGroup]);
 const graph=useMemo(()=>layout(roots,depth,hypotheses),[roots,depth,hypotheses]);
 const selectedPerson=byId.get(selected)!;
 const results=useMemo(()=>query.trim()?people.filter(p=>!p.placeholder&&matchPerson(p,query.trim())):[],[query]);
 const openPerson=(id:string,ensureVisible=false)=>{setSelected(id);setDetails(true);if(ensureVisible){setView('tree');if(!graph.nodes.some(n=>n.person.id===id)){setFocus(id);setDepth(10);}};history.replaceState(null,'','#osoba/'+encodeURIComponent(id));setSearchOpen(false);setQuery('');};
 useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('rodokmen-theme',theme)},[theme]);
 useEffect(()=>{const listener=()=>{const id=firstId();setSelected(id);setDetails(true);setFocus(id);setDepth(10);setView('tree')};window.addEventListener('hashchange',listener);return()=>window.removeEventListener('hashchange',listener)},[]);
 const switchGroup=(id:string)=>{setGroup(id);setFocus(null);setDepth(id==='all'?3:10);setView('tree');const roots=groups.find(g=>g.id===id)!.roots;setSelected(roots[0]);setDetails(false);history.replaceState(null,'','#osoba/'+roots[0]);};
 const changeView=(v:View)=>{setView(v);setMobileNav(false);setSearchOpen(false)};
 const listedPeople=people.filter(p=>!p.placeholder&&(personFilter==='all'||p.branch===personFilter)&&(!query||matchPerson(p,query)));
 const eventList=people.flatMap(p=>(p.events||[]).map(e=>({...e,person:p}))).sort((a,b)=>Number(a.date.match(/\d{4}/)?.[0]||0)-Number(b.date.match(/\d{4}/)?.[0]||0));
 const places=[...new Set(people.flatMap(p=>p.place?.split(' / ')||[]))].filter(p=>p!=='Slovensko');
 return <div className="app">
 <header className="topbar"><a className="brand" href="#" onClick={e=>{e.preventDefault();switchGroup('all')}}><span className="brand-icon"><TreePine size={24} strokeWidth={1.7}/></span><span><b>Rodokmen</b><small>Haškovi a spřízněné rody</small></span></a>
 <nav className={mobileNav?'main-nav open':'main-nav'}>{nav.map(n=><button key={n.id} className={view===n.id?'active':''} onClick={()=>changeView(n.id)}><n.icon size={16}/><span>{n.name}</span></button>)}</nav>
 <div className="top-actions"><div className="search-wrap"><Search size={16}/><input aria-label="Hledat osobu" placeholder="Hledat osobu…" value={query} onFocus={()=>setSearchOpen(true)} onChange={e=>{setQuery(e.target.value);setSearchOpen(true)}} onKeyDown={e=>{if(e.key==='Escape')setSearchOpen(false);if(e.key==='Enter'&&results[0])openPerson(results[0].id,true)}}/>{query&&<button className="icon-btn small" aria-label="Vymazat hledání" onClick={()=>setQuery('')}><X size={14}/></button>}
 {searchOpen&&query.trim()&&<div className="search-results"><div className="eyebrow">{results.length} výsledků</div>{results.length?results.slice(0,12).map(p=><button key={p.id} onClick={()=>openPerson(p.id,true)}><span className="result-dot" style={{background:branches[p.branch].color}}/><span><b>{p.name}</b><small>{[lifeDates(p),p.place].filter(Boolean).join(' · ')}</small></span><ChevronRight size={14}/></button>):<p>Nenalezena žádná osoba.</p>}</div>}</div>
 <button className="icon-btn theme-toggle" title="Změnit téma" aria-label="Změnit téma" onClick={()=>setTheme(theme==='light'?'dark':'light')}>{theme==='light'?<Moon size={18}/>:<Sun size={18}/>}</button><button className="icon-btn mobile-toggle" aria-label="Menu" onClick={()=>setMobileNav(!mobileNav)}><Menu size={21}/></button></div></header>
 {view==='tree'?<main className="workspace"><section className="tree-main"><div className="tree-header"><div><div className="eyebrow"><span className="live-dot"/> RODINNÝ ARCHIV</div><h1>{focus?'Předci osoby':currentGroup.label}</h1><p>{focus?byId.get(focus)?.name:'Obě strany rodiny v jednom stromu. Předci jsou nahoře, potomci dole.'}</p></div><div className="header-stats"><div><b>{graph.nodes.filter(n=>!n.person.placeholder).length}</b><span>historických osob</span></div><div><b>{graph.maxDepth+1}</b><span>zobrazených generací</span></div></div></div>
 <div className="branch-tabs" aria-label="Hlavní rodové větve">{groups.slice(0,3).map(g=><button key={g.id} className={group===g.id&&!focus?'active':''} onClick={()=>switchGroup(g.id)}><GitBranch size={16}/><span><b>{g.label}</b><small>{g.subtitle}</small></span></button>)}</div><div className="graph-toolbar"><div className="branch-select"><GitFork size={16}/><select aria-label="Rodová větev" value={group} onChange={e=>switchGroup(e.target.value)}>{groups.map(g=><option key={g.id} value={g.id}>{g.label}</option>)}</select><ChevronDown size={14}/></div>
 {focus&&<button className="toolbar-btn" onClick={()=>setFocus(null)}><X size={15}/> Zpět na větev</button>}
 <label className="depth-select"><Layers size={15}/><select aria-label="Počet generací" value={depth} onChange={e=>setDepth(Number(e.target.value))}><option value={2}>3 generace</option><option value={3}>4 generace</option><option value={4}>5 generací</option><option value={6}>7 generací</option><option value={10}>Všechny generace</option></select></label>{depth!==10&&<button className="toolbar-btn all-generations" onClick={()=>setDepth(10)}><Layers size={15}/> Všechny generace</button>}
 <label className="toggle"><input type="checkbox" checked={hypotheses} onChange={e=>setHypotheses(e.target.checked)}/><span/> Hypotézy</label>
 <div className="toolbar-spacer"/><div className="export-wrap"><button className="toolbar-btn" onClick={()=>setExportOpen(!exportOpen)}><Download size={15}/><span>Export</span><ChevronDown size={13}/></button>{exportOpen&&<div className="export-menu"><button onClick={()=>{download('rodokmen.ged',gedcom(),'text/plain;charset=utf-8');setExportOpen(false)}}>Celý rodokmen · GEDCOM</button><button onClick={()=>{download('rodokmen.svg',graphSvg(graph.nodes,graph.edges),'image/svg+xml');setExportOpen(false)}}>Viditelný graf · SVG</button></div>}</div>
 {!details&&<button className="icon-btn" title="Zobrazit detail" onClick={()=>setDetails(true)}><PanelRightOpen size={18}/></button>}</div>
 <div className="graph-content"><ReactFlowProvider><Graph data={graph} selected={selected} onSelect={openPerson}/></ReactFlowProvider><div className="graph-legend"><span><i className="legend-line"/>Doložená / rodinná vazba</span><span><i className="legend-line dashed"/>Pravděpodobná / nejistá</span><span><i className="legend-line spouse"/>Partneři</span></div></div>
 <footer className="tree-footer"><span><Focus size={14}/> Posunujte plátno, kolečkem přibližujte. Kliknutím otevřete osobu.</span><span>{people.filter(p=>!p.placeholder).length} historických osob · {sources.length} pramenů</span></footer>
 </section>{details&&<Details person={selectedPerson} onSelect={id=>openPerson(id,true)} onClose={()=>setDetails(false)} onFocus={()=>{setFocus(selected);setDepth(10)}}/>}</main>
 :<main className="content-page"><div className="page-heading"><div><div className="eyebrow">RODINNÝ ARCHIV</div><h1>{nav.find(n=>n.id===view)?.name}</h1><p>{view==='people'?'Přehled historických osob v jednotlivých rodových větvích.':view==='sources'?'Matriční záznamy, rodinné doklady a historické mapy.':view==='timeline'?'Doložené a uváděné životní události.':view==='places'?'Obce spojené s historií našich rodů.':'Otázky, které čekají na ověření.'}</p></div></div>
 {view==='people'&&<><div className="filter-row"><select value={personFilter} onChange={e=>setPersonFilter(e.target.value)} aria-label="Filtrovat rod"><option value="all">Všechny rody</option>{Object.entries(branches).filter(([id])=>id!=='root').map(([id,b])=><option key={id} value={id}>{b.name}</option>)}</select><span>{listedPeople.length} osob</span></div><div className="person-grid">{listedPeople.map(p=><button key={p.id} className="person-list" onClick={()=>openPerson(p.id,true)}><span className="relative-initial" style={{color:branches[p.branch].color}}>{p.name[0]}</span><span><strong>{p.name}</strong><small>{[lifeDates(p),p.place].filter(Boolean).join(' · ')}</small></span><span className={'status-dot '+p.status}/><ChevronRight size={16}/></button>)}</div></>}
 {view==='sources'&&<><div className="filter-row"><select value={sourceFilter} onChange={e=>setSourceFilter(e.target.value)} aria-label="Typ pramene"><option value="all">Všechny prameny</option><option value="register">Matriky</option><option value="family">Rodinné doklady</option><option value="index">Rejstříky</option><option value="map">Historické mapy</option><option value="excerpts">S archivním snímkem</option></select><span>{sources.filter(s=>sourceFilter==='all'||s.type===sourceFilter||(sourceFilter==='excerpts'&&s.excerpts?.length)).length} pramenů</span></div><div className="source-grid">{sources.filter(s=>sourceFilter==='all'||s.type===sourceFilter||(sourceFilter==='excerpts'&&s.excerpts?.length)).map(s=><SourceCard key={s.id} source={s}/>)}</div></>}
 {view==='timeline'&&<div className="global-timeline">{eventList.map((e,i)=><button key={i} className="global-event" onClick={()=>openPerson(e.person.id,true)}><span className="global-date">{e.date}</span><span className="global-marker" style={{background:branches[e.person.branch].color}}/><span className="event-person"><b>{e.person.name}</b><small>{e.label} · {e.place||e.person.place||''}</small></span><ArrowUpRight size={16}/></button>)}</div>}
 {view==='places'&&<><div className="place-grid">{places.map(place=><article key={place} className="place-card"><MapPin size={24}/><h3>{place}</h3><div>{people.filter(p=>p.place?.split(' / ').includes(place)).length} osob</div><a href={'https://www.openstreetmap.org/search?query='+encodeURIComponent(place)} target="_blank" rel="noreferrer">Najít na mapě <ExternalLink size={14}/></a></article>)}</div><h2 className="section-title">Historické mapy</h2><div className="source-grid">{sources.filter(s=>s.type==='map').map(s=><SourceCard key={s.id} source={s}/>)}</div></>}
 {view==='research'&&<div className="research-grid">{research.map(r=><article key={r.title} className="research-card"><h2>{r.title}</h2><ul>{r.items.map(item=><li key={item}><AlertCircle size={17}/>{item}</li>)}</ul></article>)}<article className="research-card"><h2>Jak číst výsledky</h2><p>Vazby vycházejí ze soupisů rodinného výzkumu z 26.–28. prosince 2026. Současné generace jsou anonymní spojovací uzly. Plná čára značí doloženou nebo rodinnou vazbu, přerušovaná pravděpodobnou či nejistou. Fotografie soukromých dokumentů nejsou veřejné.</p></article></div>}
 </main>}
 </div>
}
export default App;
