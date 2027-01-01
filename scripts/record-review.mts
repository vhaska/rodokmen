import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {reviewCases,reviewOwner,reviewRepo,parseReviewBody,type ReviewLedger,type ReviewDecision} from '../src/reviewCases.ts';
type ReviewIssueEvent={action?:string;repository?:{full_name?:string;owner?:{login?:string}};sender?:{login?:string};issue?:{number?:number;title?:string;body?:string;created_at?:string;user?:{login?:string};pull_request?:unknown}};
export function recordReview(event:ReviewIssueEvent,ledger:ReviewLedger):ReviewDecision|undefined{
 if(event.action!=='opened'||event.repository?.full_name!==reviewRepo||event.repository.owner?.login!==reviewOwner||event.sender?.login!==reviewOwner||event.issue?.user?.login!==reviewOwner||event.issue.pull_request)throw new Error('Review must be a new issue authored by the authenticated repository owner.');
 if(ledger.schema!==1||!Array.isArray(ledger.decisions))throw new Error('Invalid review ledger.');
 const parsed=parseReviewBody(event.issue.body??'');
 if(!parsed||event.issue.title!=='Ověření rodokmenu: '+parsed.caseId)throw new Error('Invalid review form.');
 const c=reviewCases.find(c=>c.id===parsed.caseId&&c.version===parsed.version);
 if(!c)throw new Error('Review case changed or is no longer available. Open a new review from the current site.');
 const issue=event.issue.number!,reviewedAt=event.issue.created_at!;
 if(!Number.isSafeInteger(issue)||issue<=0||typeof reviewedAt!=='string'||!Number.isFinite(Date.parse(reviewedAt)))throw new Error('Invalid issue metadata.');
 if(ledger.decisions.some(d=>d.issue===issue))return;
 return {...parsed,issue,reviewer:reviewOwner,reviewedAt:new Date(reviewedAt).toISOString()};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const eventFile=process.env.GITHUB_EVENT_PATH;
 if(!eventFile)throw new Error('Review must run from an authenticated GitHub Actions issue event.');
 const ledgerPath=resolve('research/reviews.json');
 const ledger=JSON.parse(readFileSync(ledgerPath,'utf8')) as ReviewLedger;
 const event=JSON.parse(readFileSync(eventFile,'utf8')) as ReviewIssueEvent;
 const d=recordReview(event,ledger);
 if(d){
  ledger.decisions.push(d);
  writeFileSync(ledgerPath,JSON.stringify(ledger,null,2)+'\n');
  console.log('Recorded review '+d.caseId+' from issue #'+d.issue);
 }else console.log('Review already recorded.');
}
