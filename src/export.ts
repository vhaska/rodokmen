import { unions } from './data';
import type { Positioned } from './graph';
import type { Relationship } from './model';
import { branches,confidence,confidenceVisual,lifeDates } from './model';
import { CARD_H,CARD_W } from './graph';
export function download(name:string,content:string,mime:string){
 const url=URL.createObjectURL(new Blob([content],{type:mime}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
export { gedcom } from './gedcom.ts';
const xml=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]!));
export function graphSvg(nodes:Positioned[],edges:Relationship[]){
 const w=Math.max(...nodes.map(n=>n.x+CARD_W),0)+80,h=Math.max(...nodes.map(n=>n.y+CARD_H),0)+80;
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="-40 -40 '+w+' '+h+'"><rect x="-40" y="-40" width="'+w+'" height="'+h+'" fill="#f5f2eb"/><g font-family="Arial, sans-serif">';
 for(const e of edges){const a=nodes.find(n=>n.person.id===e.parent),b=nodes.find(n=>n.person.id===e.child);if(a&&b){const ax=a.x+CARD_W/2,bx=b.x+CARD_W/2,ay=a.y+CARD_H,by=b.y,mid=(ay+by)/2;svg+='<path d="M '+ax+' '+ay+' V '+mid+' H '+bx+' V '+by+'" fill="none" stroke="'+confidenceVisual[e.status].color+'" stroke-width="2" '+(confidenceVisual[e.status].dash?'stroke-dasharray="'+confidenceVisual[e.status].dash+'"':'')+'/>';}}
 for(const u of unions){const a=nodes.find(n=>n.person.id===u.a),b=nodes.find(n=>n.person.id===u.b);if(a&&b&&a.y===b.y){const [l,r]=a.x<b.x?[a,b]:[b,a];if(!nodes.some(n=>n.y===l.y&&n.x>l.x&&n.x<r.x))svg+='<path d="M '+(l.x+CARD_W)+' '+(l.y+CARD_H/2)+' H '+r.x+'" stroke="'+confidenceVisual[u.status].color+'" stroke-width="2" stroke-dasharray="2 4" fill="none"/>';}}
 for(const {person:p,x,y} of nodes){svg+='<g transform="translate('+x+' '+y+')"><rect width="'+CARD_W+'" height="'+CARD_H+'" rx="10" fill="#fffdf8" stroke="'+confidenceVisual[p.status].color+'"/><rect width="5" height="'+CARD_H+'" rx="2" fill="'+branches[p.branch].color+'"/><text x="15" y="28" font-size="12" font-weight="bold" fill="#243b35">'+xml(p.name)+'</text><text x="15" y="50" font-size="12" fill="#69756e">'+xml(lifeDates(p))+'</text><text x="15" y="71" font-size="11" fill="#69756e">'+xml((p.place||'').length>31?(p.place||'').slice(0,30)+'…':p.place||'')+'</text><g><title>'+xml(confidence[p.status])+'</title><rect x="'+(CARD_W-25)+'" y="'+(CARD_H-26)+'" width="18" height="18" rx="4" fill="#ffffff" stroke="'+confidenceVisual[p.status].color+'"/><text x="'+(CARD_W-16)+'" y="'+(CARD_H-13)+'" font-size="12" text-anchor="middle" font-weight="bold" fill="'+confidenceVisual[p.status].color+'">'+xml(confidenceVisual[p.status].marker)+'</text></g></g>';}
 return svg+'</g></svg>';
}

