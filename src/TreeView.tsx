import { useEffect, useMemo, useRef, useState } from 'react';
import { ReactFlow, Background, BackgroundVariant, Controls, MiniMap, Handle, Position, useReactFlow, ReactFlowProvider, type Node, type Edge, type NodeProps } from '@xyflow/react';
import { MapPin, Users, GitFork, Layers, ChevronDown, Download, PanelRightOpen, ArrowLeft, Info, X, Clock } from 'lucide-react';
import { unions, collateralIds } from './data';
import { branches, confidence, confidenceVisual, confidenceOrder, evidenceStroke, lifeDates, type Person } from './model';
import { groups, layout, CARD_W, CARD_H } from './graph';
import { download, gedcom, graphSvg } from './export';
import { ALL_GENERATIONS } from './treeView';
import type { TreeViewController } from './useTreeView';
import { notesForPerson } from './researchNotes';
import { LifeTimeline } from './LifeTimeline';

type GraphNode=Node<{person:Person;selected:boolean;onSelect:()=>void},'person'>;
function PersonNode({data}:NodeProps<GraphNode>){
 const p=data.person;const dates=lifeDates(p);const hasOpenQuestion=['documented','family'].includes(p.status)&&notesForPerson(p.id).some(note=>note.kind==='verify');return <div role="button" tabIndex={0} aria-label={'Zobrazit předky: '+p.name+(dates?' '+dates:'')} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();data.onSelect()}}} className={'person-node evidence-'+p.status+' '+(data.selected?'selected':'')+(p.placeholder?' placeholder':'')+(collateralIds.has(p.id)?' collateral':'')} style={{'--branch':branches[p.branch].color} as React.CSSProperties}>
 <Handle type="target" position={Position.Top} className="handle"/>
 <div className="node-top"><span className="node-avatar">{p.name[0]}</span><div className="node-text"><strong>{p.name}{collateralIds.has(p.id)?' · vedlejší':''}</strong>{dates&&<span>{dates}</span>}</div></div>
 <div className="node-footer"><span>{p.placeholder?<><Users size={11}/>Soukromá osoba</>:<><MapPin size={11}/>{p.place||'Místo neznámé'}</>}</span><span className="node-evidence">{hasOpenQuestion&&<span className="open-question-mark" title="Některý údaj nebo vazba potřebuje ověření (viz detail)">?</span>}<span className={'evidence-mark evidence-'+p.status} title={confidence[p.status]} aria-label={confidence[p.status]}>{confidenceVisual[p.status].marker}</span></span></div>
 <Handle type="source" position={Position.Bottom} className="handle"/><Handle id="spouse-left" type="target" position={Position.Left} className="handle"/><Handle id="spouse-right" type="source" position={Position.Right} className="handle"/>
 </div>;
}
const nodeTypes={person:PersonNode};
const fitOptions={padding:{top:'22px',bottom:'24px',left:'24px',right:'24px'},maxZoom:1.15} as const;
function Graph({data,selected,onSelect}:{data:ReturnType<typeof layout>;selected:string;onSelect:(id:string)=>void}){
 const rf=useReactFlow();
 const surface=useRef<HTMLDivElement>(null);
 const nodes:GraphNode[]=useMemo(()=>data.nodes.map(n=>({id:n.person.id,type:'person',position:{x:n.x,y:n.y},data:{person:n.person,selected:n.person.id===selected,onSelect:()=>onSelect(n.person.id)},draggable:false,selectable:true,style:{width:CARD_W,height:CARD_H}})),[data,selected,onSelect]);
 const edges:Edge[]=useMemo(()=>{
 const parentEdges:Edge[]=data.edges.map(r=>({id:r.parent+'-'+r.child,source:r.parent,target:r.child,type:'smoothstep',style:{stroke:evidenceStroke(r.status),strokeWidth:2.2,strokeDasharray:confidenceVisual[r.status].dash}}));
 const partnerEdges:Edge[]=unions.flatMap(u=>{const a=data.nodes.find(n=>n.person.id===u.a),b=data.nodes.find(n=>n.person.id===u.b);if(!a||!b||a.y!==b.y)return [];const [left,right]=a.x<b.x?[a,b]:[b,a];if(data.nodes.some(n=>n.y===a.y&&n.x>left.x&&n.x<right.x))return [];return [{id:'union-'+u.a+'-'+u.b,source:left.person.id,target:right.person.id,sourceHandle:'spouse-right',targetHandle:'spouse-left',type:'straight',style:{stroke:evidenceStroke(u.status),strokeWidth:2,strokeDasharray:'2 4'}}];});
 return [...parentEdges,...partnerEdges];
 },[data]);
 useEffect(()=>{let frame=0;const fit=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>rf.fitView({...fitOptions,duration:200}))};fit();const observer=new ResizeObserver(fit);if(surface.current)observer.observe(surface.current);return()=>{observer.disconnect();cancelAnimationFrame(frame)}},[data,rf]);
 return <div ref={surface} className="graph-surface"><ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} onNodeClick={(_,n)=>onSelect(n.id)} fitView fitViewOptions={fitOptions} minZoom={.12} maxZoom={2.2} nodesConnectable={false} nodesDraggable={false} elementsSelectable={true} proOptions={{hideAttribution:true}} zoomOnScroll panOnDrag>
 <Background variant={BackgroundVariant.Dots} gap={21} size={1} color="var(--dots)"/>
 <Controls position="bottom-left" showInteractive={false}/>
 <MiniMap position="bottom-right" pannable zoomable nodeColor={n=>evidenceStroke((n.data as GraphNode['data']).person.status)} maskColor="var(--minimap-mask)" style={{width:130,height:90}}/>
 </ReactFlow></div>
}
export function TreeView({controller,details,onPersonSelect,onGroupSelect,onShowDetails}:{controller:TreeViewController;details:boolean;onPersonSelect:(id:string)=>void;onGroupSelect:(id:string)=>void;onShowDetails:()=>void}){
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
 const groupLabel=groups.find(g=>g.id===group)?.label||'Celý rodokmen';
 const compactGroupLabels:Record<string,string>={'all':'Celý strom','maternal-grandfather':'Děda · matka','maternal-grandmother':'Babi · matka','paternal-grandfather':'Děda · otec','paternal-grandmother':'Babi · otec','salaj':'Salajovi','gazda':'Gazdovi','kucera':'Kučerovi','tomas':'Tomáš Salaj'};
 const branchOption=(g:(typeof groups)[number])=><option key={g.id} value={g.id}>{g.directOnly?g.label+' · '+g.subtitle:g.label}</option>;
 return <section className="tree-main" aria-label="Rodokmen">
 <div className="graph-toolbar" role="toolbar" aria-label="Ovládání rodokmenu">
  <button className="toolbar-btn tool-icon back-btn" disabled={!canGoBack} onClick={goBack} title="Předchozí zobrazení" aria-label="Zpět"><ArrowLeft size={17}/></button>
  <label className="branch-select" title="Vyberte rodovou větev"><GitFork size={16}/><span className="branch-label" aria-hidden="true"><span className="branch-label-full">{focus?"Osobní větev":groupLabel}</span><span className="branch-label-short">{focus?"Osobní větev":compactGroupLabels[group]||groupLabel}</span></span><ChevronDown size={13}/><select aria-label="Rodová větev" value={focus?"person":group} onChange={e=>onGroupSelect(e.target.value)}>
   {focus&&<option value="person" disabled>Osobní větev</option>}
   <optgroup label="Rodiče">{groups.slice(0,3).map(branchOption)}</optgroup>
   <optgroup label="Prarodiče">{groups.filter(g=>g.directOnly).map(branchOption)}</optgroup>
   <optgroup label="Další rodové linie">{groups.slice(7).filter(g=>controller.includeCollateral||!g.collateral).map(branchOption)}</optgroup>
  </select></label>
  <label className="depth-select"><Layers size={15}/><select aria-label="Počet generací" value={depth} onChange={e=>setDepth(Number(e.target.value))}><option value={2}>3 generace</option><option value={3}>4 generace</option><option value={4}>5 generací</option><option value={6}>7 generací</option><option value={ALL_GENERATIONS}>Všechny gen.</option></select></label>
  <button className={'toolbar-btn timeline-toggle '+(timelineMode?'pressed':'')} aria-label="Zobrazení rodokmenu podle časové osy" aria-pressed={timelineMode} title="Přepnout klasický strom / časovou osu" onClick={()=>setTimelineMode(!timelineMode)}><Clock size={15}/><span>Časová osa</span></button>
  <span className="toolbar-stats" title="Počet osob a generací ve viditelné větvi">{graph.nodes.filter(n=>!n.person.placeholder).length} osob · {graph.nodes.length?graph.maxDepth+1:0} gen.</span>
  <div className="toolbar-spacer"/>
  <div className="legend-wrap"><button className={'toolbar-btn tool-icon '+(legendOpen?'pressed':'')} title="Legenda a ovládání plátna" aria-label="Legenda a ovládání plátna" aria-expanded={legendOpen} onClick={()=>{setLegendOpen(!legendOpen);setExportOpen(false)}}><Info size={16}/></button>
  {legendOpen&&<div className="graph-legend evidence-legend" aria-label="Legenda jistoty osob a rodinných vazeb"><div className="legend-heading"><strong>Legenda</strong><button className="icon-btn small" aria-label="Zavřít legendu" onClick={()=>setLegendOpen(false)}><X size={14}/></button></div>{confidenceOrder.map(status=><span key={status} title={confidence[status]}><i className={'legend-line evidence-'+status}/><b className={'evidence-mark evidence-'+status}>{confidenceVisual[status].marker}</b>{status==='documented'?'Doloženo':status==='family'?'Rodinný údaj':status==='probable'?'Pravděpodobné':'Nejisté'}</span>)}<span><i className="legend-line spouse"/>Partneři</span><span><b className="open-question-mark">?</b>Otevřená otázka v detailu</span><p>Posouvejte plátno, kolečkem přibližujte. Kliknutím na jméno zobrazíte jeho přímé předky.</p></div>}
  </div>
  <div className="export-wrap"><button className="toolbar-btn tool-icon" title="Export" aria-label="Export" aria-expanded={exportOpen} onClick={()=>{setExportOpen(!exportOpen);setLegendOpen(false)}}><Download size={16}/></button>{exportOpen&&<div className="export-menu"><button onClick={()=>{download('rodokmen.ged',gedcom(controller.includeCollateral),'text/plain;charset=utf-8');setExportOpen(false)}}>{controller.includeCollateral?'Celý rodokmen':'Přímí předci'} · GEDCOM</button><button onClick={()=>{download('rodokmen.svg',graphSvg(graph.nodes,graph.edges),'image/svg+xml');setExportOpen(false)}}>{timelineMode?'Klasický strom · SVG':'Viditelný graf · SVG'}</button></div>}</div>
  {!details&&<button className="toolbar-btn tool-icon" title="Zobrazit detail" aria-label="Zobrazit detail" onClick={onShowDetails}><PanelRightOpen size={17}/></button>}
 </div>
 <div className="graph-content">{timelineMode?<LifeTimeline nodes={graph.nodes} edges={graph.edges} selected={selected} onSelect={onPersonSelect}/>:<ReactFlowProvider key={group+":"+focus}><Graph data={graph} selected={selected} onSelect={onPersonSelect}/></ReactFlowProvider>}</div>
 </section>;
}

