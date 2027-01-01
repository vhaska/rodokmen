import {readFileSync,writeFileSync,renameSync,openSync,closeSync,unlinkSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {people,directRelationships,unions,sources} from '../src/data.ts';
import {webResearchNotes,webSources} from '../src/webEvidence.ts';
import {makeCases,selectBatch,uncovered,audit,stats,searchIndex,validateLedger,isDay} from './research-core.mjs';
const coverage=new URL('../research/coverage.json',import.meta.url),index=new URL('../research/indexes/records.json',import.meta.url);
const read=(url:URL)=>JSON.parse(readFileSync(url,'utf8'));
const args=process.argv.slice(2),cmd=args[0],option=(k:string)=>args[args.indexOf('--'+k)+1]&&args.includes('--'+k)?args[args.indexOf('--'+k)+1]:undefined;
const out=(x:unknown)=>console.log(JSON.stringify(x,null,2));
const fail=(msg:string)=>{throw new Error(msg)};
const today=option('date')??new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Prague'});
const {attempts}=read(coverage),{records}=read(index);
const errors=validateLedger(attempts,records);if(errors.length)fail(errors.join('\n'));
const data={people,relationships:directRelationships,unions,sources:webSources,notes:webResearchNotes};
const cases=()=>makeCases(data,attempts,today);
function record(url:URL,key:string){
 const path=option('file');if(!path)fail('Použij --file <JSON soubor s jednou položkou>');
 const entry=JSON.parse(readFileSync(path!,'utf8'));
 // Exclusive local lock, atomic rename, re-read inside lock.
 const lock=new URL(url.href+'.lock'),tmp=new URL(url.href+'.tmp-'+process.pid);
 const fd=openSync(lock,'wx');
 try{const state=read(url);const current=state[key];if(current.some((x:any)=>x.id===entry.id))fail('ID již existuje; neopakuj zápis');
  current.push(entry);const e=validateLedger(key==='attempts'?current:read(coverage).attempts,key==='records'?current:read(index).records);if(e.length)fail(e.join('\n'));
  writeFileSync(tmp,JSON.stringify(state,null,2)+'\n');renameSync(tmp,url);out({added:entry.id});
 }finally{if(existsSync(tmp))unlinkSync(tmp);closeSync(fd);unlinkSync(lock)}
}
switch(cmd){
 case 'plan':{if(!isDay(today))fail('Neplatné datum');const count=Number(option('limit')??6);if(!Number.isInteger(count)||count<1||count>100)fail('limit 1–100');const queue=cases();out({date:today,selected:selectBatch(queue.filter(c=>!c.blocked),count,attempts),blocked:queue.filter(c=>c.blocked).map(c=>c.id),open:queue.length});break}
 case 'stats':out(stats(data,attempts,records));break;
 case 'search':{const q=option('query');if(!q)fail('Použij --query "příjmení obec"');out(searchIndex(q,records,webSources));break}
 case 'coverage':{const id=option('case'),book=option('book'),from=Number(option('from')),to=Number(option('to'));if(!id||!book||!Number.isInteger(from)||!Number.isInteger(to)||from<1||to<from)fail('Použij --case ID --book ID --from N --to N');out({caseId:id,book,uncovered:uncovered(attempts,id,book,from,to),previous:attempts.filter(a=>a.caseId===id&&a.book===book)});break}
 case 'record':record(coverage,'attempts');break;
 case 'index':record(index,'records');break;
 case 'check':{
  const warnings=audit({people,relationships:directRelationships,unions,sources:webSources});
  out({ledger:'OK',warnings});if(warnings.some(w=>['missing-person','source'].includes(w.type)))process.exitCode=1;break}
 case 'guard':{const base=option('base');if(!base||!/^\w{40}$/.test(base))fail('Použij --base <SHA načteného main>');const head=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();const remote=execFileSync('git',['ls-remote','--exit-code','origin','refs/heads/main'],{encoding:'utf8'}).trim().split(/\s+/)[0];if(remote!==base||head!==base)fail('HEAD nebo remote main se změnil; načti novou revizi a přepočítej změny, nepoužívej force push.');out({base,head,remote});break}
 default:fail('plan | stats | search | coverage | record | index | check | guard');
}
