import { useEffect, useMemo, useState } from 'react';
import { ReactFlow, Background, BackgroundVariant, Controls, MiniMap, Handle, Position, useReactFlow, ReactFlowProvider, type Node, type Edge, type NodeProps } from '@xyflow/react';
import { MapPin, Users, GitBranch, GitFork, Layers, X, ChevronDown, Download, Focus, PanelRightOpen, ArrowLeft } from 'lucide-react';
import { people, sources, unions } from './data';
import { branches, confidence, confidenceVisual, confidenceOrder, evidenceStroke, lifeDates, type Person } from './model';
import { byId, groups, layout, CARD_W, CARD_H } from './graph';
import { download, gedcom, graphSvg } from './export';
import { ALL_GENERATIONS } from './treeView';
import type { TreeViewController } from './useTreeView';
import { notesForPerson } from './researchNotes';

type GraphNode=Node<{person:Person;selected:boolean;onSelect:()=>void},'person'>;
function PersonNode({data}:NodeProps<GraphNode>){
 const p=data.person;const dates=lifeDates(p);const hasOpenQuestion=['documented','family'].includes(p.status)&&notesForPerson(p.id).some(note=>note.kind==='verify');return <div role="button" tabIndex={0} aria-label={'Zobrazit předky: '+p.name+(dates?' '+dates:'')} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();data.onSelect()}}} className={'person-node evidence-'+p.status+' '+(data.selected?'selected':'')+(p.placeholder?' placeholder':'')} style={{'--branch':branches[p.branch].color} as React.CSSProperties}>
 <Handle type="target" position={Position.Top} className="handle"/>
 <div className="node-top"><span className="node-avatar">{p.name[0]}</span><div className="node-text"><strong>{p.name}</strong>{dates&&<span>{dates}</span>}</div></div>
 <div className="node-footer"><span>{p.placeholder?<><Users size={11}/>Soukromá osoba</>:<><MapPin size={11}/>{p.place||'Místo neznámé'}</>}</span><span className="node-evidence">{hasOpenQuestion&&<span className="open-question-mark" title="Některý údaj nebo vazba potřebuje ověření (viz detail)">?</span>}<span className={'evidence-mark evidence-'+p.status} title={confidence[p.status]} aria-label={confidence[p.status]}>{confidenceVisual[p.status].marker}</span></span></div>
 <Handle type="source" position={Position.Bottom} className="handle"/><Handle id="spouse-left" type="target" position={Position.Left} className="handle"/><Handle id="spouse-right" type="source" position={Position.Right} className="handle"/>
 </div>;
}
const nodeTypes={person:PersonNode};
function Graph({data,selected,onSelect}:{data:ReturnType<typeof layout>;selected:string;onSelect:(id:string)=>void}){
 const rf=useReactFlow();
 const nodes:GraphNode[]=useMemo(()=>data.nodes.map(n=>({id:n.person.id,type:'person',position:{x:n.x,y:n.y},data:{person:n.person,selected:n.person.id===selected,onSelect:()=>onSelect(n.person.id)},draggable:false,selectable:true,style:{width:CARD_W,height:CARD_H}})),[data,selected,onSelect]);
 const edges:Edge[]=useMemo(()=>{
 const parentEdges:Edge[]=data.edges.map(r=>({id:r.parent+'-'+r.child,source:r.parent,target:r.child,type:'smoothstep',style:{stroke:evidenceStroke(r.status),strokeWidth:2.2,strokeDasharray:confidenceVisual[r.status].dash}}));
 const partnerEdges:Edge[]=unions.flatMap(u=>{const a=data.nodes.find(n=>n.person.id===u.a),b=data.nodes.find(n=>n.person.id===u.b);if(!a||!b||a.y!==b.y)return [];const [left,right]=a.x<b.x?[a,b]:[b,a];if(data.nodes.some(n=>n.y===a.y&&n.x>left.x&&n.x<right.x))return [];return [{id:'union-'+u.a+'-'+u.b,source:left.person.id,target:right.person.id,sourceHandle:'spouse-right',targetHandle:'spouse-left',type:'straight',style:{stroke:evidenceStroke(u.status),strokeWidth:2,strokeDasharray:'2 4'}}];});
 return [...parentEdges,...partnerEdges];
 },[data]);
 useEffect(()=>{const frame=requestAnimationFrame(()=>rf.fitView({padding:{top:'60px',bottom:'28px',left:'28px',right:'28px'},duration:350,maxZoom:1.15}));return()=>cancelAnimationFrame(frame);},[data,rf]);
 return <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} onNodeClick={(_,n)=>onSelect(n.id)} fitView fitViewOptions={{padding:{top:'60px',bottom:'28px',left:'28px',right:'28px'},maxZoom:1.15}} minZoom={.12} maxZoom={2.2} nodesConnectable={false} nodesDraggable={false} elementsSelectable={true} proOptions={{hideAttribution:true}} zoomOnScroll panOnDrag>
 <Background variant={BackgroundVariant.Dots} gap={21} size={1} color="var(--dots)"/>
 <Controls position="bottom-left" showInteractive={false}/>
 <MiniMap position="bottom-right" pannable zoomable nodeColor={n=>evidenceStroke((n.data as GraphNode['data']).person.status)} maskColor="var(--minimap-mask)" style={{width:130,height:90}}/>
 </ReactFlow>
}
export function TreeView({controller,details,onPersonSelect,onGroupSelect,onShowDetails}:{controller:TreeViewController;details:boolean;onPersonSelect:(id:string)=>void;onGroupSelect:(id:string)=>void;onShowDetails:()=>void}){
 const {state,graph,selectedId:selected,canGoBack,goBack,setDepth}=controller;
 const {group,focusId:focus,depth}=state;
 const currentGroup=groups.find(g=>g.id===group)!;
 const switchGroup=onGroupSelect;
 const branchButton=(g:(typeof groups)[number])=>{
  const active=focus?g.roots.length===1&&g.roots[0]===focus:group===g.id;
  return <button key={g.id} className={active?'active':''} aria-pressed={active} title={g.subtitle} aria-label={g.label+": "+g.subtitle} onClick={()=>switchGroup(g.id)}><GitBranch size={16}/><span><b>{g.label}</b><small>{g.subtitle}</small></span></button>;
 };
 const [exportOpen,setExportOpen]=useState(false);
 useEffect(()=>{const dismiss=(e:PointerEvent)=>{if(!(e.target as HTMLElement)?.closest('.export-wrap'))setExportOpen(false)};document.addEventListener('pointerdown',dismiss);return()=>document.removeEventListener('pointerdown',dismiss)},[]);
 return <section className="tree-main"><div className="tree-header"><div><div className="eyebrow"><span className="live-dot"/> RODINNÝ ARCHIV</div><h1>{focus?byId.get(focus)?.name:currentGroup.label}</h1><p>{focus?'Přímí předci vybrané osoby. Kliknutím na další jméno prozkoumáte jeho větev.':currentGroup.directOnly?currentGroup.subtitle+' · Přímí předci':'Předci jsou nahoře, potomci dole. Kliknutím na jméno zobrazíte jeho vlastní větev.'}</p></div><div className="header-stats"><div><b>{graph.nodes.filter(n=>!n.person.placeholder).length}</b><span>historických osob</span></div><div><b>{graph.nodes.length?graph.maxDepth+1:0}</b><span>zobrazených generací</span></div></div></div>
 <div className="branch-navigation">
  <div className="branch-tabs" aria-label="Hlavní rodové větve">{groups.slice(0,3).map(branchButton)}</div>
  <div className="grandparent-tabs" aria-label="Rodokmen jednotlivých prarodičů">{groups.filter(g=>g.directOnly).map(branchButton)}</div>
 </div><div className="graph-toolbar"><div className="branch-select"><GitFork size={16}/><select aria-label="Rodová větev" value={focus?"person":group} onChange={e=>switchGroup(e.target.value)}>{focus&&<option value="person" disabled>Osobní větev</option>}{groups.map(g=><option key={g.id} value={g.id}>{g.label}</option>)}</select><ChevronDown size={14}/></div>
 {canGoBack&&<button className="toolbar-btn" onClick={goBack} title="Předchozí zobrazení"><ArrowLeft size={15}/> Zpět</button>}{focus&&<button className="toolbar-btn" onClick={()=>switchGroup("all")}><X size={15}/> Celý rodokmen</button>}
 <label className="depth-select"><Layers size={15}/><select aria-label="Počet generací" value={depth} onChange={e=>setDepth(Number(e.target.value))}><option value={2}>3 generace</option><option value={3}>4 generace</option><option value={4}>5 generací</option><option value={6}>7 generací</option><option value={ALL_GENERATIONS}>Všechny generace</option></select></label>{depth!==ALL_GENERATIONS&&<button className="toolbar-btn all-generations" onClick={()=>setDepth(ALL_GENERATIONS)}><Layers size={15}/> Všechny generace</button>}
 <div className="toolbar-spacer"/><div className="export-wrap"><button className="toolbar-btn" onClick={()=>setExportOpen(!exportOpen)}><Download size={15}/><span>Export</span><ChevronDown size={13}/></button>{exportOpen&&<div className="export-menu"><button onClick={()=>{download('rodokmen.ged',gedcom(),'text/plain;charset=utf-8');setExportOpen(false)}}>Celý rodokmen · GEDCOM</button><button onClick={()=>{download('rodokmen.svg',graphSvg(graph.nodes,graph.edges),'image/svg+xml');setExportOpen(false)}}>Viditelný graf · SVG</button></div>}</div>
 {!details&&<button className="icon-btn" title="Zobrazit detail" onClick={onShowDetails}><PanelRightOpen size={18}/></button>}</div>
 <div className="graph-content"><ReactFlowProvider key={group+":"+focus}><Graph data={graph} selected={selected} onSelect={onPersonSelect}/></ReactFlowProvider><div className="graph-legend evidence-legend" aria-label="Legenda jistoty osob a rodinných vazeb">{confidenceOrder.map(status=><span key={status} title={confidence[status]}><i className={'legend-line evidence-'+status}/><b className={'evidence-mark evidence-'+status}>{confidenceVisual[status].marker}</b>{status==='documented'?'Doloženo':status==='family'?'Rodinný údaj':status==='probable'?'Pravděpodobné':'Nejisté'}</span>)}<span><i className="legend-line spouse"/>Partneři</span><span><b className="open-question-mark">?</b>Otevřená otázka v detailu</span></div></div>
 <footer className="tree-footer"><span><Focus size={14}/> Posunujte plátno, kolečkem přibližujte. Kliknutím na jméno zobrazíte předky dané osoby.</span><span>{people.filter(p=>!p.placeholder).length} historických osob · {sources.length} pramenů</span></footer>
 </section>;
}
