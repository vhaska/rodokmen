import { readFileSync,writeFileSync,renameSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { findings } from '../src/archive/findings.ts';
import { applyFindings,type FindingBatch } from '../src/archive/intake.ts';
import { people,sources,unions,relationships } from '../src/data.ts';
const [path,flag]=process.argv.slice(2);
if(!path||!['--check','--apply'].includes(flag||'')){
 console.error('Použití: npm run intake -- <lokální-dávka.json> --check|--apply');
 process.exit(1);
}
const batch=JSON.parse(readFileSync(path,'utf8')) as FindingBatch;
const previous=findings.find(b=>b.id===batch.id);
if(previous){
 if(JSON.stringify(previous)!==JSON.stringify(batch))throw new Error('Dávka se stejným ID má jiný obsah');
 console.log('Dávka již zpracována: '+batch.id);process.exit(0);
}
applyFindings({people,sources,unions,relationships},[batch]);
console.log('Kontrola OK: '+batch.events.length+' událostí, '+batch.unions.length+' partnerství, '+batch.relationships.length+' rodičovských vazeb, '+batch.sources.length+' nových pramenů');
if(flag==='--apply'){
 const target=new URL('../src/archive/findings.ts',import.meta.url);
 const temp=new URL('../src/archive/findings.ts.tmp',import.meta.url);
 const backup=readFileSync(target,'utf8');
 writeFileSync(temp,"import type { FindingBatch } from './intake.ts';\n\n// Append-only reviewed findings. Use npm run intake.\nexport const findings: FindingBatch[] = "+JSON.stringify([...findings,batch],null,2)+";\n");
 renameSync(temp,target);
 try{execFileSync('npm',['run','archive'],{cwd:new URL('../',import.meta.url),stdio:'inherit'});}
 catch(error){writeFileSync(temp,backup);renameSync(temp,target);execFileSync('npm',['run','archive'],{cwd:new URL('../',import.meta.url),stdio:'inherit'});throw error;}
 console.log('Dávka přijata, výstupy přepočteny. Před publikací npm test && npm run build; zapiš historii a zkontroluj diff.');
}
