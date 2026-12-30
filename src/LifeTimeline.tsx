import {useMemo,useState,type CSSProperties} from 'react';
import {branches,confidence,confidenceVisual,evidenceStroke,type Relationship} from './model';
import {collateralIds,unions} from './data';
import {lifeTimeline,timelinePercentage,timelineDuration,TIMELINE_ROW,type LifeSpan} from './lifeTimeline';
import type {Positioned} from './graph';

const description=(life:LifeSpan)=>{
 switch(life.kind){
  case 'span':return life.birthLatest!==undefined?'Nejistý rok narození; konec života známý':life.end===life.start?'Narození a úmrtí v témže roce':'Známý rok narození i úmrtí';
  case 'upper-bound':return 'Úmrtí před uvedeným rokem; přerušovaná čára není skutečná délka života';
  case 'birth-range':return 'Odhadovaný rozsah roku narození, úmrtí neznámé';
  case 'birth':return life.approximate?'Odhadovaný rok narození, úmrtí neznámé':'Narození známé, úmrtí neznámé';
  case 'baptism':return 'Doložený křest, nikoli datum narození';
  case 'mention':return 'Doložená zmínka, nikoli datum narození';
  case 'death':return 'Pouze úmrtí';
  default:return 'Bez přesného roku pro časovou osu';
 }
};
export function LifeTimeline({nodes,edges,selected,onSelect}:{nodes:Positioned[];edges:Relationship[];selected:string;onSelect:(id:string)=>void}){
 const data=useMemo(()=>lifeTimeline(nodes),[nodes]);
 const [showLinks,setShowLinks]=useState(true);
 const [zoom,setZoom]=useState(4);
 const [hover,setHover]=useState<string|null>(null);
 const {rows,hasDates,start,years,ticks}=data;
 const pos=(year:number)=>timelinePercentage(year,start,years);
 const width=(a:number,b:number)=>timelineDuration(a,b,years);
 const index=new Map(rows.map(n=>[n.person.id,n]));
 const links=showLinks?edges.flatMap(r=>{
  const a=index.get(r.parent),b=index.get(r.child);
  if(!a||!b||a.life.start===undefined||b.life.start===undefined)return [];
  return [{id:r.parent+'-'+r.child,a,b,status:r.status,partner:false}];
 }):[];
 const partners=showLinks?unions.flatMap(u=>{
  const a=index.get(u.a),b=index.get(u.b);
  if(!a||!b||a.life.start===undefined||b.life.start===undefined)return [];
  return [{id:'union-'+u.a+'-'+u.b,a,b,status:u.status,partner:true}];
 }):[];
 return <div className="life-view" aria-label="Rodokmen na časové ose">
   <div className="life-options">
    <div className="life-key"><span><i className="life-key-bar"/>Známá délka života</span><span><i className="life-key-point"/>Jedno datum</span><span><i className="life-key-dash"/>Odhad / neznámé období</span></div>
    <div className="life-controls"><label><input type="checkbox" checked={showLinks} onChange={e=>setShowLinks(e.target.checked)}/>Vazby</label><label>Měřítko <select aria-label="Měřítko časové osy" value={zoom} onChange={e=>setZoom(+e.target.value)}><option value={2}>Malé</option><option value={4}>Střední</option><option value={7}>Velké</option><option value={12}>Detailní</option></select></label></div>
   </div>
   <div className="life-scroll" tabIndex={0} aria-label="Posuvná časová osa">
    <div className="life-grid" style={{'--time-min':hasDates?years*zoom+'px':'320px','--life-row':TIMELINE_ROW+'px'} as CSSProperties}>
     <div className="life-axis-name">Osoba</div>
     <div className="life-axis">
      {hasDates?ticks.map(year=><div key={year} className={'life-tick '+(year%100===0?'century':'quarter')} style={{left:pos(year)+'%'}}><span>{year%100===0?year:year%50===0?year:''}</span></div>):<span className="life-empty-axis">V této větvi chybí přesné roky.</span>}
     </div>
     <div className="life-labels">
      {rows.map(({person:p,life})=><button key={p.id} onClick={()=>onSelect(p.id)} onMouseEnter={()=>setHover(p.id)} onMouseLeave={()=>setHover(null)} className={'life-person '+(selected===p.id?'is-selected':'')} style={{'--branch':branches[p.branch].color} as CSSProperties} title={p.name+' · '+life.label+' · '+confidence[p.status]}>
       <i className="life-branch-color"/><span><strong>{p.name}{collateralIds.has(p.id)?' · vedlejší':''}</strong><small>{life.label}</small></span><b className={'evidence-mark evidence-'+p.status} title={confidence[p.status]}>{confidenceVisual[p.status].marker}</b>
      </button>)}
     </div>
     <div className="life-tracks" style={{height:rows.length*TIMELINE_ROW}}>
      {ticks.map(year=><i key={year} className={'life-gridline '+(year%100===0?'century':'quarter')} style={{left:pos(year)+'%'}}/>)}
      {showLinks&&hasDates&&<svg className="life-links" viewBox={'0 0 '+years+' '+rows.length*TIMELINE_ROW} preserveAspectRatio="none" aria-hidden="true">
        {[...links,...partners].map(({id,a,b,status,partner})=>{
         const ax=a.life.start!-start,bx=b.life.start!-start, ay=a.row*TIMELINE_ROW+TIMELINE_ROW/2, by=b.row*TIMELINE_ROW+TIMELINE_ROW/2;
         const active=hover===a.person.id||hover===b.person.id||selected===a.person.id||selected===b.person.id;
         return <path key={id} d={'M '+ax+' '+ay+' C '+ax+' '+((ay+by)/2)+', '+bx+' '+((ay+by)/2)+', '+bx+' '+by} stroke={evidenceStroke(status)} strokeDasharray={partner?'2 4':confidenceVisual[status].dash} strokeWidth={active?2:1.2} opacity={active ? .85 : hover ? .09 : .26} vectorEffect="non-scaling-stroke" fill="none"/>;
        })}
      </svg>}
      {rows.map(({person:p,life,row})=>{
       const {start:a,end:b,birthLatest:latest,kind}=life;
       const details=p.name+' · '+life.label+' · '+description(life);
       const color={'--branch':branches[p.branch].color} as CSSProperties;
       const select=()=>onSelect(p.id);
       const hoverProps={onMouseEnter:()=>setHover(p.id),onMouseLeave:()=>setHover(null)};
       return <div key={p.id} className={'life-track '+(selected===p.id?'is-selected':'')} style={{top:row*TIMELINE_ROW,...color}}>
        {a===undefined?<span className="life-undated">{p.placeholder?'Data nezveřejněna':'Bez roku narození nebo úmrtí'}</span>:
        kind==='span'&&b!==undefined&&b>a?<button title={details} aria-label={details} className={'life-bar '+(selected===p.id?'is-selected':'')} style={{left:pos(a)+'%',width:width(a,b)+'%'}} onClick={select} {...hoverProps}>
         {latest!==undefined&&<i className="life-uncertain-segment" style={{width:(latest-a)/(b-a)*100+'%'}}/>}<strong>{p.name}</strong><span>{latest===undefined?'≈ '+(b-a)+' let':'≈ '+(b-latest)+'–'+(b-a)+' let'}</span>
        </button>:
        kind==='upper-bound'&&b!==undefined?<><div className="life-bound" style={{left:pos(a)+'%',width:width(a,b)+'%'}} title={details}/><button className="life-marker birth" style={{left:pos(a)+'%'}} title={details} aria-label={details} onClick={select} {...hoverProps}/><i className="life-bound-end" style={{left:pos(b)+'%'}} title={life.label}/></>:
        kind==='birth-range'&&latest!==undefined?<button className="life-range" style={{left:pos(a)+'%',width:width(a,latest)+'%'}} title={details} aria-label={details} onClick={select} {...hoverProps}><i/></button>:
        <button className={'life-marker '+kind+(life.approximate?' approximate':'')+(selected===p.id?' is-selected':'')} style={{left:pos(a)+'%'}} title={details} aria-label={details} onClick={select} {...hoverProps}/>}
       </div>;
      })}
     </div>
    </div>
   </div>
 </div>;
}
