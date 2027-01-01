import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {reviewCases,reviewSources,issueReviewUrl,latestDecision,parseReviewBody,type ReviewLedger} from '../src/reviewCases.ts';
import {recordReview} from './record-review.mts';
const ledger=JSON.parse(readFileSync('research/reviews.json','utf8')) as ReviewLedger;
assert.equal(ledger.schema,1);
assert(Array.isArray(ledger.decisions));
assert.equal(new Set(ledger.decisions.map(d=>d.issue)).size,ledger.decisions.length);
for(const d of ledger.decisions){assert.equal(d.reviewer,'vhaska');assert(/^[a-f0-9]{16}$/.test(d.version));assert(Number.isSafeInteger(d.issue));assert(Number.isFinite(Date.parse(d.reviewedAt)));assert(['confirmed','transcription','rejected','needs-research'].includes(d.choice))}
assert(reviewCases.length>0);
assert.equal(new Set(reviewCases.map(c=>c.id)).size,reviewCases.length);
for(const c of reviewCases){assert(reviewSources(c).length>0);assert(/^[a-f0-9]{16}$/.test(c.version));assert(c.date);assert(c.sourceIds.length)}
const c=reviewCases.find(c=>c.personId==='terezie-meisl'&&c.date==='8. 8. 1902')??reviewCases[0];
const request=new URL(issueReviewUrl(c,'confirmed'));
assert.equal(request.origin,'https://github.com');
const event={action:'opened',repository:{full_name:'vhaska/rodokmen',owner:{login:'vhaska'}},sender:{login:'vhaska'},issue:{number:123,title:request.searchParams.get('title')!,body:request.searchParams.get('body')!,created_at:'2027-01-01T10:00:00Z',user:{login:'vhaska'}}};
const empty:ReviewLedger={schema:1,decisions:[]};
const d=recordReview(event,empty)!;
assert.equal(d.caseId,c.id);assert.equal(d.choice,'confirmed');
assert.equal(latestDecision({schema:1,decisions:[d]},c)?.issue,123);
assert.equal(latestDecision({schema:1,decisions:[d]},{...c,version:'ffffffffffffffff'}),undefined);
assert.equal(recordReview(event,{schema:1,decisions:[d]}),undefined);
assert.throws(()=>recordReview({...event,sender:{login:'someone-else'}},empty));
assert.throws(()=>recordReview({...event,issue:{...event.issue,user:{login:'someone-else'}}},empty));
assert.throws(()=>recordReview({...event,issue:{...event.issue,body:event.issue.body.replace(c.version,'ffffffffffffffff')}},empty));
assert.equal(parseReviewBody(event.issue.body+'\nextra'),undefined);
console.log('OK: '+reviewCases.length+' candidate reviews, owner authorization, version binding, idempotency, and decisions validated.');
