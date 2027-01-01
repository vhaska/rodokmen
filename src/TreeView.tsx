import { useLanguage } from './LanguageContext';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ReactFlow, Background, BackgroundVariant, Controls, MiniMap, Handle, Position, BaseEdge, getStraightPath, useReactFlow, useViewport, ReactFlowProvider, type Node, type Edge, type NodeProps, type EdgeProps } from '@xyflow/react';
import { MapPin, Users, GitFork, Layers, ChevronDown, Download, PanelRightOpen, ArrowLeft, Info, X, Clock } from 'lucide-react';
import { collateralIds } from './data';
import { branches, confidence, confidenceVisual, confidenceOrder, evidenceStroke, lifeDates, type Person } from './model';
import { groups, layout, CARD_W, CARD_H, visiblePartnerLinks, marriageLabelGeometry } from './graph';
import { download, gedcom, graphSvg } from './export';
import { ALL_GENERATIONS } from './treeView';
import type { TreeViewController } from './useTreeView';
import { notesForPerson } from './researchNotes';
import { lifeTimeline, timelineFamilyJunctions, YEAR_HEIGHT, type TimeNode } from './lifeTimeline';

type GraphNode=Node<{person:Person;selected:boolean;onSelect:()=>void;time?:TimeNode},'person'>;
function PersonNode({data}:NodeProps<GraphNode>){
 const {t,years,place:localPlace,timelineNote}=useLanguage();
 const p=data.person;const time=data.time;const measurable=time?.life.kind==='span'&&time.life.end!>time.life.start!;const dates=years(lifeDates(p));const hasOpenQuestion=['documented','family'].includes(p.status)&&notesForPerson(p.id).some(note=>note.kind==='verify');return <div role="button" tabIndex={0} aria-label={t('Zobrazit předky:')+' '+(p.placeholder?t(p.name):p.name)+(dates?' '+dates:'')} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();data.onSelect()}}} className={'person-node evidence-'+p.status+' '+(data.selected?'selected':'')+(p.placeholder?' placeholder':'')+(collateralIds.has(p.id)?' collateral':'')+(time?' chronological-card '+(!measurable?' incomplete-life':'')+(time.height<83?' compact-life':''):'')} title={time?years(time.life.label)+' · '+timelineNote(time.note):undefined} style={{'--branch':branches[p.branch].color} as React.CSSProperties}>
 <Handle type="target" position={Position.Top} className="handle"/>
 <div className="node-top"><span className="node-avatar">{(p.placeholder?t(p.name):p.name)[0]}</span><div className="node-text"><strong>{p.placeholder?t(p.name):p.name}{collateralIds.has(p.id)?' · '+t('vedlejší'):''}</strong>{(dates||time)&&<span>{dates||years(time?.life.label||"")}</span>}</div></div>
 {time&&<div className="life-card-note">{timelineNote(time.note)}</div>}
 {measurable&&time?.life.birthLatest!==undefined&&<i className="life-birth-uncertainty" style={{height:(time.life.birthLatest-time.life.start!)*YEAR_HEIGHT}}/>}
 <div className="node-footer"><span>{p.placeholder?<><Users size={11}/>{t("Soukromá osoba")}</>:<><MapPin size={11}/>{p.place?localPlace(p.place):t('Místo neznámé')}</>}</span><span className="node-evidence">{hasOpenQuestion&&<span className="open-question-mark" title={t("Některý údaj nebo vazba potřebuje ověření (viz detail)")}>?</span>}<span className={'evidence-mark evidence-'+p.status} title={t(confidence[p.status])} aria-label={t(confidence[p.status])}>{confidenceVisual[p.status].marker}</span></span></div>
 <Handle type="source" position={Position.Bottom} className="handle"/>{time&&<><Handle id="parent-left" type="source" position={Position.Left} className="handle"/><Handle id="parent-right" type="source" position={Position.Right} className="handle"/><Handle id="child-left" type="target" position={Position.Left} className="handle" style={{top:12}}/><Handle id="child-right" type="target" position={Position.Right} className="handle" style={{top:12}}/></>}<Handle id="spouse-left" type="target" position={Position.Left} className="handle"/><Handle id="spouse-right" type="source" position={Position.Right} className="handle"/>
 </div>;
}
type JunctionNode=Node<Record<string,never>,'junction'>;
function FamilyJunctionNode(){
 const {t}=useLanguage();
 return <div className="family-junction" title={t("Společný bod rodičovské vazby (nikoli datum události)")}>
 <Handle id="in-left" type="target" position={Position.Left} className="handle"/>
 <Handle id="in-right" type="target" position={Position.Right} className="handle"/>
 <Handle type="source" position={Position.Bottom} className="handle"/>
 </div>
}
const nodeTypes={person:PersonNode,junction:FamilyJunctionNode};
type MarriageGraphEdge=Edge<{date?:string;status:Person['status']},'marriage'>;
function MarriageEdge({id,sourceX,sourceY,targetX,targetY,style,data}:EdgeProps<MarriageGraphEdge>){
 const {t,years}=useLanguage();
 const [path]=getStraightPath({sourceX,sourceY,targetX,targetY});
 const label=marriageLabelGeometry(sourceX,sourceY,targetX,targetY);
 const date=data?.date?years(data.date):undefined;
 return <>
  <BaseEdge id={id} path={path} style={style}/>
  {date&&<g transform={`translate(${label.x} ${label.y}) rotate(${label.angle})`} pointerEvents="none">
   <text className={'marriage-date-label evidence-'+data!.status} y={-7} textAnchor="middle"><title>{t('Sňatek / partnerství')} · {date} · {t(confidence[data!.status])}</title>{date}</text>
  </g>}
 </>;
}
const edgeTypes={marriage:MarriageEdge};

const fitOptions={padding:{top:'22px',bottom:'24px',left:'24px',right:'24px'},maxZoom:1.15} as const;
function CenturyAxis({time}:{time:ReturnType<typeof lifeTimeline>}){
 const {t}=useLanguage();
 const {y,zoom}=useViewport();
 return <div className="century-overlay" aria-label={t("Svislá časová osa")}>
  {time.ticks.map(year=><div key={year} className={'century-line '+(year%100===0?'major':'minor')} style={{top:y+(year-time.start)*YEAR_HEIGHT*zoom}}>{(year%100===0||zoom>.6&&year%50===0)&&<span>{year}</span>}</div>)}
  {time.unknownCount>0&&<div className="century-line undated-line" style={{top:y+time.axisBottom*zoom+12*zoom}}><span>{t("Bez data")}</span></div>}
 </div>
}
function Graph({data,selected,onSelect,timeline}:{data:ReturnType<typeof layout>;selected:string;onSelect:(id:string)=>void;timeline:boolean}){
 const {t}=useLanguage();
 const rf=useReactFlow();
 const surface=useRef<HTMLDivElement>(null);
 const [showLinks,setShowLinks]=useState(true);
 const time=useMemo(()=>timeline?lifeTimeline(data.nodes):undefined,[data,timeline]);
 const positioned=time?.nodes||data.nodes;
 const junctions=useMemo(()=>time&&showLinks?timelineFamilyJunctions(time.nodes,data.edges):[],[time,showLinks,data.edges]);
 const nodes:(GraphNode|JunctionNode)[]=useMemo(()=>[...positioned.map((n):GraphNode=>({id:n.person.id,type:'person',position:{x:n.x,y:n.y},data:{person:n.person,selected:n.person.id===selected,onSelect:()=>onSelect(n.person.id),time:timeline?n as TimeNode:undefined},draggable:false,selectable:true,style:{width:CARD_W,height:timeline?(n as TimeNode).height:CARD_H}})),...junctions.map((j):JunctionNode=>({id:j.id,type:"junction",position:{x:j.x-5,y:j.y-5},data:{},style:{width:10,height:10},draggable:false,selectable:false,focusable:false}))],[positioned,selected,onSelect,timeline,junctions]);
 const edges:Edge[]=useMemo(()=>{
 if(timeline&&!showLinks)return [];
 const pos=new Map(positioned.map(n=>[n.person.id,n]));
 const joinedChildren=new Set(junctions.flatMap(j=>j.children.map(c=>c.id)));
 const stroke=(status:Person['status'])=>({stroke:evidenceStroke(status),strokeWidth:2.2,strokeDasharray:confidenceVisual[status].dash});
 const weakest=(statuses:Person['status'][])=>confidenceOrder[Math.max(...statuses.map(s=>confidenceOrder.indexOf(s)))];
 const parentEdges:Edge[]=data.edges.filter(r=>!joinedChildren.has(r.child)).map(r=>{
  const a=pos.get(r.parent),b=pos.get(r.child);
  const side=a&&b&&b.x>=a.x?'right':'left';
  return {id:r.parent+'-'+r.child,source:r.parent,target:r.child,type:'smoothstep',...(timeline?{sourceHandle:'parent-'+side,targetHandle:'child-'+(side==='right'?'left':'right')}:{}),style:{stroke:evidenceStroke(r.status),strokeWidth:2.2,strokeDasharray:confidenceVisual[r.status].dash}};
 });
 const familyEdges:Edge[]=junctions.flatMap(j=>[
  ...j.parents.map((id):Edge=>{
   const a=pos.get(id)!;
   const side=j.x>=a.x+CARD_W/2?'right':'left';
   const status=weakest(j.children.flatMap(c=>c.links.filter(r=>r.parent===id).map(r=>r.status)));
   return {id:j.id+':parent:'+id,source:id,target:j.id,sourceHandle:'parent-'+side,targetHandle:side==='right'?'in-left':'in-right',type:'smoothstep',style:stroke(status)};
  }),
  ...j.children.map((c):Edge=>{
   const child=pos.get(c.id)!;
   return {id:j.id+':child:'+c.id,source:j.id,target:c.id,targetHandle:j.x<=child.x+CARD_W/2?'child-left':'child-right',type:'smoothstep',style:stroke(weakest(c.links.map(r=>r.status)))};
  })
 ]);
 const partnerEdges:MarriageGraphEdge[]=visiblePartnerLinks(data.nodes).map(({union:u,left,right})=>{
  const actualLeft=pos.get(left.person.id)!,actualRight=pos.get(right.person.id)!;
  const [l,r]=actualLeft.x<=actualRight.x?[actualLeft,actualRight]:[actualRight,actualLeft];
  return {id:'union-'+u.a+'-'+u.b,source:l.person.id,target:r.person.id,sourceHandle:'spouse-right',targetHandle:'spouse-left',type:'marriage',data:{date:u.date,status:u.status},style:{stroke:evidenceStroke(u.status),strokeWidth:2,strokeDasharray:'2 4'}};
 });

 return [...parentEdges,...familyEdges,...partnerEdges];
 },[data,positioned,timeline,showLinks,junctions]);
 useEffect(()=>{let frame=0;const fit=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>time?rf.fitBounds({x:0,y:0,width:time.width,height:time.height},{padding:{top:'32px',bottom:'28px',left:'82px',right:'24px'},duration:200}):rf.fitView({...fitOptions,duration:200}))};fit();const observer=new ResizeObserver(fit);if(surface.current)observer.observe(surface.current);return()=>{observer.disconnect();cancelAnimationFrame(frame)}},[data,rf,time]);
 return <div ref={surface} className={'graph-surface '+(timeline?'chronological-graph':'')}><ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} edgeTypes={edgeTypes} onNodeClick={(_,n)=>{if(n.type==="person")onSelect(n.id)}} fitView={!timeline} fitViewOptions={fitOptions} minZoom={timeline ? .025 : .12} maxZoom={2.2} nodesConnectable={false} nodesDraggable={false} elementsSelectable={true} proOptions={{hideAttribution:true}} zoomOnScroll panOnDrag>
 <Background variant={BackgroundVariant.Dots} gap={21} size={1} color="var(--dots)"/>
 <Controls position="bottom-left" showInteractive={false} aria-label={t("Ovládání grafu")}/>
 <MiniMap position="bottom-right" pannable zoomable nodeColor={n=>n.type==="person"?evidenceStroke((n.data as GraphNode['data']).person.status):"transparent"} maskColor="var(--minimap-mask)" style={{width:130,height:90}}/>
 </ReactFlow>
 {time&&<><CenturyAxis time={time}/><div className="chronological-key"><label><input type="checkbox" checked={showLinks} onChange={e=>setShowLinks(e.target.checked)}/>{t("Vazby")}</label><span>{t("Výška = délka života · společný bod = rodiče · přerušované karty = neúplná data")}</span></div></>}
 </div>
}
export function TreeView({controller,details,onPersonSelect,onGroupSelect,onShowDetails}:{controller:TreeViewController;details:boolean;onPersonSelect:(id:string)=>void;onGroupSelect:(id:string)=>void;onShowDetails:()=>void}){
 const {t}=useLanguage();
 const {state,graph,selectedId:selected,canGoBack,goBack,setDepth}=controller;
 const {group,focusId:focus,depth}=state;
 const [timelineMode,setTimelineMode]=useState(()=>{try{return localStorage.getItem('rodokmen-graph-mode')==='timeline'}catch{return false}});
 useEffect(()=>{try{localStorage.setItem('rodokmen-graph-mode',timelineMode?'timeline':'tree')}catch{/* The toggle remains usable. */}},[timelineMode]);
 const [exportOpen,setExportOpen]=useState(false);
 const [legendOpen,setLegendOpen]=useState(false);
 useEffect(()=>{
  const dismiss=(e:PointerEvent)=>{
   const target=e.target as HTMLElement;
   if(!target.closest('.export-wrap'))setExportOpen(false);
   if(!target.closest('.legend-wrap'))setLegendOpen(false);
  };
  const escape=(event:KeyboardEvent)=>{if(event.key==='Escape'){setExportOpen(false);setLegendOpen(false)}};
  document.addEventListener('pointerdown',dismiss);document.addEventListener('keydown',escape);
  return()=>{document.removeEventListener('pointerdown',dismiss);document.removeEventListener('keydown',escape)};
 },[]);
 const groupLabel=t(groups.find(g=>g.id===group)?.label||'Celý rodokmen');
 const compactGroupLabels:Record<string,string>={'all':'Celý strom','maternal-grandfather':'Děda · matka','maternal-grandmother':'Babi · matka','paternal-grandfather':'Děda · otec','paternal-grandmother':'Babi · otec','salaj':'Salajovi','gazda':'Gazdovi','kucera':'Kučerovi','tomas':'Tomáš Salaj'};
 const branchOption=(g:(typeof groups)[number])=><option key={g.id} value={g.id}>{g.directOnly?t(g.label)+' · '+g.subtitle:t(g.label)}</option>;
 return <section className="tree-main" aria-label={t("Rodokmen")}>
 <div className="graph-toolbar" role="toolbar" aria-label={t("Ovládání rodokmenu")}>
  <button className="toolbar-btn tool-icon back-btn" disabled={!canGoBack} onClick={goBack} title={t("Předchozí zobrazení")} aria-label={t("Zpět")}><ArrowLeft size={17}/></button>
  <label className="branch-select" title={t("Vyberte rodovou větev")}><GitFork size={16}/><span className="branch-label" aria-hidden="true"><span className="branch-label-full">{focus?t("Osobní větev"):groupLabel}</span><span className="branch-label-short">{focus?t("Osobní větev"):t(compactGroupLabels[group]||groupLabel)}</span></span><ChevronDown size={13}/><select aria-label={t("Rodová větev")} value={focus?"person":group} onChange={e=>onGroupSelect(e.target.value)}>
   {focus&&<option value="person" disabled>{t("Osobní větev")}</option>}
   <optgroup label={t("Rodiče")}>{groups.slice(0,3).map(branchOption)}</optgroup>
   <optgroup label={t("Prarodiče")}>{groups.filter(g=>g.directOnly).map(branchOption)}</optgroup>
   <optgroup label={t("Další rodové linie")}>{groups.slice(7).filter(g=>controller.includeCollateral||!g.collateral).map(branchOption)}</optgroup>
  </select></label>
  <label className="depth-select"><Layers size={15}/><select aria-label={t("Počet generací")} value={depth} onChange={e=>setDepth(Number(e.target.value))}><option value={2}>{t("3 generace")}</option><option value={3}>{t("4 generace")}</option><option value={4}>{t("5 generací")}</option><option value={6}>{t("7 generací")}</option><option value={ALL_GENERATIONS}>{t("Všechny gen.")}</option></select></label>
  <button className={'toolbar-btn timeline-toggle '+(timelineMode?'pressed':'')} aria-label={t("Zobrazení rodokmenu podle časové osy")} aria-pressed={timelineMode} title={t("Přepnout klasický strom / časovou osu")} onClick={()=>setTimelineMode(!timelineMode)}><Clock size={15}/><span>{t("Časová osa")}</span></button>
  <span className="toolbar-stats" title={t("Počet osob a generací ve viditelné větvi")}>{graph.nodes.filter(n=>!n.person.placeholder).length} {t("osob")} · {graph.nodes.length?graph.maxDepth+1:0} {t("gen.")}</span>
  <div className="toolbar-spacer"/>
  <div className="legend-wrap"><button className={'toolbar-btn tool-icon '+(legendOpen?'pressed':'')} title={t("Legenda a ovládání plátna")} aria-label={t("Legenda a ovládání plátna")} aria-expanded={legendOpen} onClick={()=>{setLegendOpen(!legendOpen);setExportOpen(false)}}><Info size={16}/></button>
  {legendOpen&&<div className="graph-legend evidence-legend" aria-label={t("Legenda jistoty osob a rodinných vazeb")}><div className="legend-heading"><strong>{t("Legenda")}</strong><button className="icon-btn small" aria-label={t("Zavřít legendu")} onClick={()=>setLegendOpen(false)}><X size={14}/></button></div>{confidenceOrder.map(status=><span key={status} title={t(confidence[status])}><i className={'legend-line evidence-'+status}/><b className={'evidence-mark evidence-'+status}>{confidenceVisual[status].marker}</b>{status==='documented'?t("Doloženo"):status==='family'?t("Rodinný údaj"):status==='probable'?t("Pravděpodobné"):t("Nejisté")}</span>)}<span><i className="legend-line spouse"/>{t("Partneři")}</span><span><b className="open-question-mark">?</b>{t("Otevřená otázka v detailu")}</span><p>{t("Posouvejte plátno, kolečkem přibližujte. Kliknutím na jméno zobrazíte jeho přímé předky.")}</p></div>}
  </div>
  <div className="export-wrap"><button className="toolbar-btn tool-icon" title={t("Export")} aria-label={t("Export")} aria-expanded={exportOpen} onClick={()=>{setExportOpen(!exportOpen);setLegendOpen(false)}}><Download size={16}/></button>{exportOpen&&<div className="export-menu"><button onClick={()=>{download('rodokmen.ged',gedcom(true),'text/plain;charset=utf-8');setExportOpen(false)}}>{t("Celý rodokmen")} · GEDCOM</button><button onClick={()=>{download('rodokmen-primi.ged',gedcom(false),'text/plain;charset=utf-8');setExportOpen(false)}}>{t("Přímí předci")} · GEDCOM</button><button onClick={()=>{download('rodokmen-bez-nejistych-vazeb.ged',gedcom(true,false),'text/plain;charset=utf-8');setExportOpen(false)}}>{t("Bez nejistých vazeb")} · GEDCOM</button><button onClick={()=>{download('rodokmen.svg',graphSvg(graph.nodes,graph.edges),'image/svg+xml');setExportOpen(false)}}>{timelineMode?t('Klasický strom · SVG'):t('Viditelný graf · SVG')}</button></div>}</div>
  {!details&&<button className="toolbar-btn tool-icon" title={t("Zobrazit detail")} aria-label={t("Zobrazit detail")} onClick={onShowDetails}><PanelRightOpen size={17}/></button>}
 </div>
 <div className="graph-content"><ReactFlowProvider key={group+":"+focus+":"+timelineMode}><Graph data={graph} selected={selected} onSelect={onPersonSelect} timeline={timelineMode}/></ReactFlowProvider></div>
 </section>;
}


