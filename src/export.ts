import { people, relationships, unions, sources, collateralIds } from './data';
import type { Positioned } from './graph';
import type { Relationship } from './model';
import { branches,confidence,confidenceVisual,lifeDates } from './model';
import { CARD_H,CARD_W } from './graph';
export function download(name:string,content:string,mime:string){
 const url=URL.createObjectURL(new Blob([content],{type:mime}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
export function gedcom(includeCollateral = false){
 const publicPeople=people.filter(p=>!p.placeholder&&(includeCollateral||!collateralIds.has(p.id)));
 const ids=new Map(publicPeople.map((p,i)=>[p.id,'I'+(i+1)]));
 const sid=new Map(sources.map((s,i)=>[s.id,'S'+(i+1)]));
 const families:{id:string;parents:string[];children:string[];note:string;sources:string[];date?:string}[]=[];
 const index=new Map<string,number>();
 const esc=(str:string)=>str.replace(/[\r\n]/g,' ');
 for(const u of unions.filter(u=>ids.has(u.a)&&ids.has(u.b))){
   const key=[u.a,u.b].sort().join('|');index.set(key,families.length);
   families.push({id:'F'+(families.length+1),parents:[u.a,u.b],children:[],note:confidence[u.status]+(u.note?' – '+u.note:''),sources:u.sources,date:u.date});
 }
 for(const p of publicPeople){
   const rel=relationships.filter(r=>r.child===p.id&&ids.has(r.parent));
   if(!rel.length)continue;
   const parents=rel.map(r=>r.parent);
   const key=[...parents].sort().join('|');
   if(!index.has(key)){index.set(key,families.length);families.push({id:'F'+(families.length+1),parents,children:[],note:'',sources:[]});}
   const f=families[index.get(key)!];f.children.push(p.id);
   f.note+='; '+p.name+': '+rel.map(r=>confidence[r.status]+(r.note?' ('+r.note+')':'')).join(', ');
   f.sources=[...new Set([...f.sources,...rel.flatMap(r=>r.sources)])];
 }
 const lines=['0 HEAD','1 SOUR RODOKMEN-HASKA','1 GEDC','2 VERS 5.5.1','2 FORM LINEAGE-LINKED','1 CHAR UTF-8'];
 for(const p of publicPeople){
   lines.push('0 @'+ids.get(p.id)+'@ INDI','1 NAME '+esc(p.name),'1 SEX '+p.sex,'1 NOTE '+esc(p.years+'; '+confidence[p.status]+'; '+p.summary));
   if(p.occupation)lines.push('1 OCCU '+esc(p.occupation));
   for(const s of p.sources)if(sid.has(s))lines.push('1 SOUR @'+sid.get(s)+'@');
   for(const ev of p.events||[]){lines.push('1 EVEN','2 TYPE '+esc(ev.label),'2 NOTE '+esc(ev.date+(ev.place?' – '+ev.place:'')));for(const s of ev.sources)if(sid.has(s))lines.push('2 SOUR @'+sid.get(s)+'@');}
   for(const f of families){if(f.parents.includes(p.id))lines.push('1 FAMS @'+f.id+'@');if(f.children.includes(p.id))lines.push('1 FAMC @'+f.id+'@');}
 }
 for(const f of families){
   lines.push('0 @'+f.id+'@ FAM');
   for(const par of f.parents){const person=people.find(p=>p.id===par);lines.push('1 '+(person?.sex==='F'?'WIFE':'HUSB')+' @'+ids.get(par)+'@');}
   for(const child of f.children)lines.push('1 CHIL @'+ids.get(child)+'@');
   if(f.date)lines.push('1 EVEN','2 TYPE Sňatek / uváděný sňatek','2 NOTE '+esc(f.date));
   if(f.note)lines.push('1 NOTE '+esc(f.note));
   for(const s of f.sources)if(sid.has(s))lines.push('1 SOUR @'+sid.get(s)+'@');
 }
 for(const s of sources){lines.push('0 @'+sid.get(s.id)+'@ SOUR','1 TITL '+esc(s.title),'1 AUTH '+esc(s.archive),'1 NOTE '+esc(s.reference+'; '+s.description+(s.url?' '+s.url:'')));}
 return lines.concat('0 TRLR').join('\r\n');
}
const xml=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]!));
export function graphSvg(nodes:Positioned[],edges:Relationship[]){
 const w=Math.max(...nodes.map(n=>n.x+CARD_W),0)+80,h=Math.max(...nodes.map(n=>n.y+CARD_H),0)+80;
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="-40 -40 '+w+' '+h+'"><rect x="-40" y="-40" width="'+w+'" height="'+h+'" fill="#f5f2eb"/><g font-family="Arial, sans-serif">';
 for(const e of edges){const a=nodes.find(n=>n.person.id===e.parent),b=nodes.find(n=>n.person.id===e.child);if(a&&b){const ax=a.x+CARD_W/2,bx=b.x+CARD_W/2,ay=a.y+CARD_H,by=b.y,mid=(ay+by)/2;svg+='<path d="M '+ax+' '+ay+' V '+mid+' H '+bx+' V '+by+'" fill="none" stroke="'+confidenceVisual[e.status].color+'" stroke-width="2" '+(confidenceVisual[e.status].dash?'stroke-dasharray="'+confidenceVisual[e.status].dash+'"':'')+'/>';}}
 for(const u of unions){const a=nodes.find(n=>n.person.id===u.a),b=nodes.find(n=>n.person.id===u.b);if(a&&b&&a.y===b.y){const [l,r]=a.x<b.x?[a,b]:[b,a];if(!nodes.some(n=>n.y===l.y&&n.x>l.x&&n.x<r.x))svg+='<path d="M '+(l.x+CARD_W)+' '+(l.y+CARD_H/2)+' H '+r.x+'" stroke="'+confidenceVisual[u.status].color+'" stroke-width="2" stroke-dasharray="2 4" fill="none"/>';}}
 for(const {person:p,x,y} of nodes){svg+='<g transform="translate('+x+' '+y+')"><rect width="'+CARD_W+'" height="'+CARD_H+'" rx="10" fill="#fffdf8" stroke="'+confidenceVisual[p.status].color+'"/><rect width="5" height="'+CARD_H+'" rx="2" fill="'+branches[p.branch].color+'"/><text x="15" y="28" font-size="12" font-weight="bold" fill="#243b35">'+xml(p.name)+'</text><text x="15" y="50" font-size="12" fill="#69756e">'+xml(lifeDates(p))+'</text><text x="15" y="71" font-size="11" fill="#69756e">'+xml((p.place||'').length>31?(p.place||'').slice(0,30)+'…':p.place||'')+'</text><g><title>'+xml(confidence[p.status])+'</title><rect x="'+(CARD_W-25)+'" y="'+(CARD_H-26)+'" width="18" height="18" rx="4" fill="#ffffff" stroke="'+confidenceVisual[p.status].color+'"/><text x="'+(CARD_W-16)+'" y="'+(CARD_H-13)+'" font-size="12" text-anchor="middle" font-weight="bold" fill="'+confidenceVisual[p.status].color+'">'+xml(confidenceVisual[p.status].marker)+'</text></g></g>';}
 return svg+'</g></svg>';
}

