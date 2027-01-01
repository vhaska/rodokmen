import type { Positioned } from './graph.ts';
import type { Relationship } from './model.ts';
import { branches,confidence,confidenceVisual,lifeDates } from './model.ts';
import { CARD_H,CARD_W,visiblePartnerLinks,marriageLabelGeometry } from './graph.ts';
export function download(name:string,content:string,mime:string){
 const url=URL.createObjectURL(new Blob([content],{type:mime}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
export { gedcom } from './gedcom.ts';
const xml=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]!));
export function graphSvg(nodes:Positioned[],edges:Relationship[]){
 const w=Math.max(...nodes.map(n=>n.x+CARD_W),0)+80,h=Math.max(...nodes.map(n=>n.y+CARD_H),0)+80;
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="-40 -40 '+w+' '+h+'"><rect x="-40" y="-40" width="'+w+'" height="'+h+'" fill="#f5f2eb"/><g font-family="Arial, sans-serif">';
 for(const e of edges){const a=nodes.find(n=>n.person.id===e.parent),b=nodes.find(n=>n.person.id===e.child);if(a&&b){const ax=a.x+CARD_W/2,bx=b.x+CARD_W/2,ay=a.y+CARD_H,by=b.y,mid=(ay+by)/2;svg+='<path d="M '+ax+' '+ay+' V '+mid+' H '+bx+' V '+by+'" fill="none" stroke="'+confidenceVisual[e.status].color+'" stroke-width="2" '+(confidenceVisual[e.status].dash?'stroke-dasharray="'+confidenceVisual[e.status].dash+'"':'')+'/>';}}
 for(const {union:u,left:l,right:r} of visiblePartnerLinks(nodes)){
  const sx=l.x+CARD_W,sy=l.y+CARD_H/2,tx=r.x,ty=r.y+CARD_H/2;
  svg+='<path d="M '+sx+' '+sy+' L '+tx+' '+ty+'" stroke="'+confidenceVisual[u.status].color+'" stroke-width="2" stroke-dasharray="2 4" fill="none"/>';
  if(u.date){
   const label=marriageLabelGeometry(sx,sy,tx,ty);
   svg+='<g transform="translate('+label.x+' '+label.y+') rotate('+label.angle+')"><text class="marriage-date-label" y="-7" text-anchor="middle" font-size="11" font-weight="bold" fill="'+(['probable','uncertain'].includes(u.status)?confidenceVisual[u.status].color:'#243b35')+'" stroke="#f5f2eb" stroke-width="3" stroke-linejoin="round" paint-order="stroke fill"><title>'+xml('Sňatek / partnerství · '+confidence[u.status])+'</title>'+xml(u.date)+'</text></g>';
  }
 }

 for(const {person:p,x,y} of nodes){svg+='<g transform="translate('+x+' '+y+')"><rect width="'+CARD_W+'" height="'+CARD_H+'" rx="10" fill="#fffdf8" stroke="'+confidenceVisual[p.status].color+'"/><rect width="5" height="'+CARD_H+'" rx="2" fill="'+branches[p.branch].color+'"/><text x="15" y="28" font-size="12" font-weight="bold" fill="#243b35">'+xml(p.name)+'</text><text x="15" y="50" font-size="12" fill="#69756e">'+xml(lifeDates(p))+'</text><text x="15" y="71" font-size="11" fill="#69756e">'+xml((p.place||'').length>31?(p.place||'').slice(0,30)+'…':p.place||'')+'</text><g><title>'+xml(confidence[p.status])+'</title><rect x="'+(CARD_W-25)+'" y="'+(CARD_H-26)+'" width="18" height="18" rx="4" fill="#ffffff" stroke="'+confidenceVisual[p.status].color+'"/><text x="'+(CARD_W-16)+'" y="'+(CARD_H-13)+'" font-size="12" text-anchor="middle" font-weight="bold" fill="'+confidenceVisual[p.status].color+'">'+xml(confidenceVisual[p.status].marker)+'</text></g></g>';}
 return svg+'</g></svg>';
}

