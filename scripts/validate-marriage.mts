import assert from 'node:assert/strict';
import {layout,CARD_W,CARD_H,visiblePartnerLinks,marriageLabelGeometry} from '../src/graph.ts';
// Wedding dates belong to the same unobstructed partner edge, never to a person card.
const full=layout(['public-root'],10,true,{includeCollateral:true});
const weddingLinks=visiblePartnerLinks(full.nodes);
const dated=weddingLinks.filter(x=>x.union.date);
assert(dated.length>0);
for(const {union,left,right} of dated){
 assert.equal(left.y,right.y);
 assert(right.x-left.x-CARD_W>=96,'Insufficient marriage-label spacing: '+union.a+' '+union.b);
 const label=marriageLabelGeometry(left.x+CARD_W,left.y+CARD_H/2,right.x,right.y+CARD_H/2);
 assert.equal(label.angle,0);
 assert(label.x>left.x+CARD_W && label.x<right.x);
}
assert.equal(marriageLabelGeometry(0,0,10,10).angle,45);
assert.equal(marriageLabelGeometry(10,10,0,0).angle,45);
assert.equal(marriageLabelGeometry(0,10,10,0).angle,-45);
const {graphSvg}=await import('../src/export.ts');
const svg=graphSvg(full.nodes,full.edges);
assert.equal((svg.match(/class="marriage-date-label"/g)||[]).length,dated.length);
for(const {union} of dated)assert(svg.includes('>'+union.date+'</text>'));
console.log('OK: wedding dates align with the corresponding partner edge in graph and SVG export.');

