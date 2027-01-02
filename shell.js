/* App único: o app.html (telas principais) e as telas aprovadas (auditoria/) ligados pelos toques. */
const $=id=>document.getElementById(id),fa=$('fa'),ft=$('ft');
const PENDENTE={atendimento:1};                                                    // áreas que o Daniel ainda não aprovou (ex.: {feed:1})
const PEND_APP={};                                  // áreas do app.html ligadas a elas
const TELAS=new Map();
for(const a of OF.areas)for(const g of a.groups)for(const [id,t,,,p] of g.s)TELAS.set(`${a.id}/${id}`,{a,g,t,p});
const norm=t=>(t||'').replace(/\s+/g,' ').trim().toLowerCase();
const APP=()=>fa.contentWindow.PROTO;
let tema='escuro',cur='@my',hist=[],ftReady=false;

/* ---------- ir ---------- */
const parse=d=>{const [k,...r]=d.slice(1).split(':'),n=r.length?r.join(':'):undefined;return {k,n:n===undefined?undefined:APP().JS[k].findIndex(j=>norm(j[0])===norm(n))}};
function show(d){
  if(d.startsWith('@')){
    if(d!=='@'&&d.length>1){const {k,n}=parse(d);APP().open(k,n<0?undefined:n)}
    ft.hidden=true;fa.hidden=false;
  }else{
    if(!TELAS.has(d))return;
    const url=`auditoria/index.html?tema=${tema}#${d}`;
    if(!ftReady){ft.src=url;ftReady=true}else ft.contentWindow.location.replace(new URL(url,location.href));
    fa.hidden=true;ft.hidden=false;
  }
  cur=d;$('st').hidden=true;where();history.replaceState(null,'','#'+d);
}
/* troca de aba entre telas aprovadas não empilha: o voltar sai da tela inteira */
function go(d,aba){if(d===''||d===cur)return;if(d==='<')return back();if(!(aba&&!d.startsWith('@')&&!cur.startsWith('@')))hist.push(cur.startsWith('@')?'@'+APP().area():cur);show(d)}
/* voltar da tela aprovada para o app.html não recarrega o estado dele */
function back(){const d=hist.pop();if(d===undefined)return show(cur.startsWith('@')?'@my':'@');show(d.startsWith('@')?'@':d)}
function where(){
  const s=TELAS.get(cur);
  if(s){$('where').innerHTML=`${s.a.title} · ${s.g.g} · <b>${s.t}</b>${PENDENTE[s.a.id]||s.p?'<span class="na">não aprovado</span>':''}`}
  else{const k=APP()?.area();$('where').innerHTML=k?`${APP().names[k]}${PEND_APP[k]?'<span class="na">não aprovado</span>':''}`:''}
  document.querySelectorAll('#list a').forEach(a=>a.classList.toggle('on',a.dataset.d===cur));
}

/* ---------- toques ---------- */
const TOQUE='button,a,label,[role=button],[role=tab],[role=radio],[role=switch],[role=checkbox],[data-a],.zr,.nitem,.nav span,.ntabs span,.scrim';
const rotulo=el=>norm(el.getAttribute('aria-label')||el.querySelector('b')?.textContent||el.textContent);
const acha=(m,l)=>{if(!m||!l)return;if(l in m)return m[l];for(const k in m)if(k.endsWith('*')&&l.startsWith(k.slice(0,-1)))return m[k]};
const ABAS={feed:'@my:Feed',explorar:'@exp','my fit':'@my:My Fit',mercado:'@merc',perfil:'@perf'};
function destino(el){
  const l=rotulo(el),tela=!cur.startsWith('@');
  const chaves=tela?[cur,cur.split('/')[0],'*']:['@'+APP().area()];
  for(const c of chaves){const d=acha(ROTAS[c],l);if(d!==undefined)return d}
  if(!tela)return;
  if(el.matches('.scrim'))return '<';
  if(el.matches('.nav span'))return ABAS[l];
  /* linha ou cartão com o mesmo nome de uma tela da área abre essa tela */
  if(el.matches('.zr,.nitem')&&!el.matches('[role=switch],[role=radio],[role=checkbox]'))
    for(const [k,s] of TELAS)if(k!==cur&&s.a.id===cur.split('/')[0]&&norm(s.t)===l)return k;
}
function ligar(frame){
  const doc=frame.contentDocument;if(!doc||doc.__ligado)return;doc.__ligado=1;
  doc.addEventListener('click',e=>{
    /* linha que é só <div> (ex.: relógio) também vale quando o mapa tem o texto dela */
    const el=e.target.closest(TOQUE)||e.target.closest('div:not(.screen,.app,.scroll)');if(!el)return;
    const d=destino(el);
    if(d===undefined){setTimeout(where);return}
    e.preventDefault();e.stopPropagation();go(d,el.matches('[role=tab]'));
  },true);
}

/* ---------- índice ---------- */
/* páginas próprias (web, página de venda e players), fora do telefone */
const AVULSAS=[
  ['mercado-ofertas.html#desafio/start','Mercado · Venda de desafio'],
  ['mercado-ofertas.html#coproducao/start','Ofertas · Coprodução'],
  ['mercado-ofertas.html#treino/start','Entrega · Treino'],
  ['mercado-ofertas.html#programa/start','Entrega · Programa de treino'],
  ['curso.html','Assistir a um curso (app)'],['curso-web.html','Assistir a um curso (web)'],['venda-video.html','Página de venda em vídeo'],['venda-modelos.html','Modelos da página de venda'],['venda-email.html','E-mail de compra'],['reembolso-emails.html','E-mails de desistência e contestação'],['links.html','Estúdio: adicionar link'],['fotos-do-app.html','Fotos do app sem degradê'],['convite-equipe-web.html','Convite para a equipe (web)'],['ofertas-em-nome-cockpit.html','Cockpit: ofertas em nome do usuário']];
const linha=(d,t,na)=>`<a href="#${d}" data-d="${d}">${t}${na?'<span class="na">não aprovado</span>':''}</a>`;
function indice(q=''){
  q=norm(q);
  const bloco=(titulo,na,grupos)=>{let n=0;const h=grupos.map(([g,l])=>{const v=l.filter(([,t])=>!q||norm(`${titulo} ${g} ${t}`).includes(q));n+=v.length;return v.length?`${g?`<h2>${g}</h2>`:''}${v.map(([d,t,p])=>linha(d,t,p)).join('')}`:''}).join('');return n?`<details${q?' open':''}><summary>${titulo} (${n})${na?'<span class="na">não aprovado</span>':''}</summary>${h}</details>`:''};
  const app=Object.entries(APP().JS).map(([k,l])=>[APP().names[k],l.map((j,n)=>[`@${k}:${j[0]}`,j[0],PEND_APP[k]||j[2]])]);
  $('list').innerHTML=bloco('Telas principais do app',0,app)+OF.areas.map(a=>bloco(a.title,PENDENTE[a.id],a.groups.map(g=>[g.g,g.s.map(([id,t,,,p])=>[`${a.id}/${id}`,t,p])]))).join('');
  const av=AVULSAS.filter(([,t])=>!q||norm('páginas web '+t).includes(q));
  if(av.length)$('list').innerHTML+=`<details${q?' open':''}><summary>Web e páginas avulsas (${av.length})</summary>${av.map(([h,t])=>`<a href="${h}" target="_blank">${t}</a>`).join('')}</details>`;
  where();
}
$('list').onclick=e=>{const a=e.target.closest('a');if(!a||!a.dataset.d)return;e.preventDefault();document.body.classList.remove('idx');hist.push(cur);show(a.dataset.d)};
$('q').oninput=e=>indice(e.target.value);
$('open').onclick=()=>{document.body.classList.toggle('idx');$('q').focus()};
$('x').onclick=()=>document.body.classList.remove('idx');
$('back').onclick=back;
/* Estados: as outras telas da mesma jornada, ou os botões da área no app.html */
$('states').onclick=()=>{
  const st=$('st');if(!st.hidden){st.hidden=true;return}
  const s=TELAS.get(cur),k=APP().area();
  st.innerHTML=s?s.g.s.map(([id,t,,,p])=>linha(`${s.a.id}/${id}`,t,p)).join(''):APP().JS[k].map(j=>linha(`@${k}:${j[0]}`,j[0],j[2])).join('');
  st.hidden=false;where();
};
$('st').onclick=e=>{const a=e.target.closest('a');if(a){e.preventDefault();hist.push(cur);show(a.dataset.d)}};
$('theme').onclick=()=>{
  tema=tema==='escuro'?'claro':'escuro';$('theme').textContent=tema==='escuro'?'Claro':'Escuro';
  APP().theme(tema);ft.contentDocument?.body?.classList.replace(tema==='escuro'?'claro':'escuro',tema);
};
/* o telefone encolhe para caber na janela */
const caber=()=>{const b=$('box'),p=$('phone'),z=Math.min(1,(b.clientHeight-4)/866,(b.clientWidth-4)/412);p.style.transform=`scale(${z})`;p.style.margin=`${866*(z-1)/2}px ${412*(z-1)/2}px`};
addEventListener('resize',caber);caber();
ft.addEventListener('load',()=>ligar(ft));
function inicio(){
  ligar(fa);indice();
  const d=decodeURIComponent(location.hash.slice(1));
  if(d&&d!=='@my')show(d);else where();
}
if(fa.contentWindow.PROTO&&fa.contentDocument.readyState==='complete')inicio();else fa.addEventListener('load',inicio,{once:true});
addEventListener('hashchange',()=>{const d=decodeURIComponent(location.hash.slice(1));if(d&&d!==cur){hist.push(cur);show(d)}});
