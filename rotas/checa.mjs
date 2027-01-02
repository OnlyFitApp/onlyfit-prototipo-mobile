/* Confere o mapa de toques: destino existe, rótulo está na tela de origem e quais telas se alcançam tocando.
   Uso: node rotas/checa.mjs [area] */
import fs from 'fs';
const src=f=>fs.readFileSync(f,'utf8');
const areas='meufit treino feed desafios mercado reembolso ofertas combo atendimento negocios conta'.split(' ');
globalThis.addEventListener=()=>{};globalThis.document={addEventListener}; // as telas ouvem eventos do navegador
const run=new Function('window',[src('auditoria/icones.js'),src('auditoria/loja.js'),src('auditoria/kit.js'),...areas.map(a=>src(`auditoria/areas/${a}.js`)),...['base',...areas].map(a=>src(`rotas/${a}.js`)),'return {OF,ROTAS}'].join('\n;\n'));
const {OF,ROTAS}=run({});
const html=new Map(),meta=new Map();
for(const a of OF.areas)for(const g of a.groups)for(const [id,t,,f] of g.s){const k=`${a.id}/${id}`;let h='';try{h=f()}catch(e){console.log('ERRO ao desenhar',k,e.message)}html.set(k,h);meta.set(k,t)}
const norm=t=>(t||'').replace(/\s+/g,' ').trim().toLowerCase();
const plain=h=>norm(h.replace(/<[^>]*?aria-label="([^"]*)"[^>]*>/g,' $1 ').replace(/<[^>]+>/g,' '));
const txt=new Map([...html].map(([k,h])=>[k,plain(h)]));
const tem=(k,l)=>txt.get(k).includes(l.endsWith('*')?l.slice(0,-1):l);
const app=src('app.html'),only=process.argv[2];
let bad=0;
for(const [de,m] of Object.entries(ROTAS))for(const [l,d] of Object.entries(m)){
  if(d&&d!=='<'&&!d.startsWith('@')&&!html.has(d)){console.log('destino não existe:',de,l,d);bad++}
  if(d.startsWith('@')){const n=d.split(':').slice(1).join(':');if(n&&!app.includes(`['${n}',`)){console.log('estado do app.html não existe:',de,l,d);bad++}}
  if(de.includes('/')){if(!html.has(de)){console.log('origem não existe:',de);bad++}else if(!tem(de,l)){console.log('rótulo não está na tela:',de,JSON.stringify(l));bad++}}
}
const vis=new Set(),fila=[];
const push=d=>{if(html.has(d)&&!vis.has(d)){vis.add(d);fila.push(d)}};
for(const [de,m] of Object.entries(ROTAS))if(de.startsWith('@'))Object.values(m).forEach(push);
while(fila.length){const k=fila.shift();for(const c of [k,k.split('/')[0],'*'])for(const [l,d] of Object.entries(ROTAS[c]||{}))if(tem(k,l))push(d)}
for(const a of OF.areas){if(only&&a.id!==only)continue;const all=[...html.keys()].filter(k=>k.startsWith(a.id+'/')),falta=all.filter(k=>!vis.has(k));console.log(`${a.id}: ${all.length-falta.length}/${all.length} alcançáveis tocando`);if(only)console.log('faltam:',falta.map(k=>k.split('/')[1]).join(' '))}
console.log('problemas:',bad);
