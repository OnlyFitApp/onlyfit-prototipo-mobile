/* Confere as telas da web: desenha todas, valida destinos, campos da proposta e ícones. Uso: node web/checa.mjs */
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';
const d=path.dirname(new URL(import.meta.url).pathname),le=f=>fs.readFileSync(path.join(d,f),'utf8');
const c=vm.createContext({console});const roda=(f,n=f)=>vm.runInContext(le(f),c,{filename:n});
roda('../auditoria/icones.js');roda('kit.js');roda('areas/lista.js');
const erros=[],faltam=new Map(),ids=new Set(),telas=[];
for(const a of vm.runInContext('AREAS',c)){if(!fs.existsSync(path.join(d,`areas/${a}.js`))){erros.push(`área sem arquivo: ${a}`);continue}try{roda(`areas/${a}.js`)}catch(e){erros.push(`${a}: ${e.message}`)}}
const areas=vm.runInContext('W.areas',c),P=vm.runInContext('P',c);
for(const a of areas)for(const g of a.groups)for(const s of g.s){const k=`${a.id}/${s.id}`;if(ids.has(k))erros.push(`repetida: ${k}`);ids.add(k);telas.push([k,s,a])}
for(const [k,s,a] of telas){
  if(!s.fica)erros.push(`${k}: falta "fica"`);
  if(a.id!=='padrao'&&(!s.hoje||!s.arq||!s.rota))erros.push(`${k}: falta hoje, arq ou rota`);
  const antes=vm.runInContext('W.semIcone.size',c);let h='';try{h=s.h()}catch(e){erros.push(`${k}: ${e.message}`);continue}
  if(vm.runInContext('W.semIcone.size',c)>antes)erros.push(`${k}: ícone não existe: ${vm.runInContext('[...W.semIcone].pop()',c)}`);
  if(/undefined|\[object|NaN/.test(h))erros.push(`${k}: valor quebrado (${h.match(/.{30}(undefined|\[object|NaN).{20}/)?.[0]})`);
  for(const [,g] of h.matchAll(/data-go="([^"]*)"/g))if(g!=='<'&&!ids.has(g))faltam.set(g,(faltam.get(g)||new Set()).add(a.id));
  for(const [,i] of h.matchAll(/url\(\.\.\/img\/([^)]+)\)/g))if(!fs.existsSync(path.join(d,'../img',i)))erros.push(`${k}: imagem não existe: ${i}`);
}
for(const [g,l] of faltam)erros.push(`destino não existe: ${g} (em ${[...l].join(', ')})`);
const so=process.argv[2],ver=so?erros.filter(e=>e.startsWith(so)||e.includes(`(em ${so})`)||new RegExp(`\\(em .*\\b${so}\\b`).test(e)):erros;
console.log(ver.join('\n'));console.log(`${telas.length} telas, ${ver.length} erros`);process.exitCode=ver.length?1:0;
