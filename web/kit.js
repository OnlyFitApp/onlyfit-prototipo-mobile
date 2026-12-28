/* Componentes da web (proposta). Uma função por componente; regras de uso em PADRAO.md e, ao vivo, na área "Padrão visual". */
const W=(()=>{
const areas=[],arr=x=>(Array.isArray(x)?x.flat(Infinity):[x]).filter(v=>v||v===0).join('');
const semIcone=new Set(),ic=n=>P[n]?I(n):(n&&semIcone.add(n),''),at=o=>o&&o.go?` data-go="${o.go}"`:'',IMG=n=>`url(../img/${n})`;
/* Pessoas, negócios e preços sempre inventados. */
const FOTO={'Marina Duarte':'corrida_female.webp','Rafael Moura':'corrida_male.webp','Bianca Torres':'forca_female.webp','Bruno Lima':'forca_male.webp','Carla Reis':'yoga_neutral.webp','Diego Ramos':'crossfit_male.webp','Paula Seixas':'pilates_neutral.webp','Studio Norte':'training.webp'};
const av=(n,s='')=>`<span class="av ${s}" role="img" aria-label="${n}"${FOTO[n]?` style="background-image:${IMG(FOTO[n])}"`:''}>${FOTO[n]?'':n.split(' ').map(w=>w[0]).slice(0,2).join('')}</span>`;
/* ---------- Ações. o: {p principal, q texto, d destrutiva, s pequena, full, dis, icon, go} ---------- */
const btn=(t,o={})=>`<button class="b ${['p','q','d','s','full'].filter(k=>o[k]).join(' ')}"${o.dis?' disabled':''}${at(o)}>${o.icon?ic(o.icon):''}${t}</button>`;
const ib=(i,label,o={})=>`<button class="ib ${o.f?'bg':''}" aria-label="${label}" title="${label}"${at(o)}>${ic(i)}</button>`;
const lk=(t,go)=>`<a class="lk" href="#"${go?` data-go="${go}"`:''}>${t}</a>`;
/* Botão de mais ações com menu. items: [[rótulo, ícone, destrutiva?, go?]] */
const more=(items,label='Mais ações',open=false)=>`<span style="position:relative;display:inline-grid"><button class="ib bg" aria-label="${label}" data-menu>${ic('more')}</button><span class="mn" ${open?'':'hidden'}>${items.map(([t,i,red,go])=>`<button class="${red?'red':''}"${go?` data-go="${go}"`:''}>${ic(i)}${t}</button>`).join('')}</span></span>`;
/* ---------- Menus ---------- */
const NAV=[['Feed','home','feed/feed'],['Explorar','compass','explorar/explorar'],['My Fit','pulse','myfit/myfit'],['Mercado','bag','mercado/mercado'],['Perfil','user','conta/perfil'],['Atualizações','bell','mensagens/notificacoes',3]];
const PRO=[['Negócios','build','negocio/negocios'],['Clientes','users','clientes/clientes'],['Rede de embaixadores','share','explorar/rede-embaixadores'],['Financeiro','rcpt','financeiro/financeiro'],['Perfil profissional','sett','conta/perfil-profissional']];
const BIZ=[['',[['Visão geral','grid','negocio/visao-geral'],['Clientes','users','negocio/clientes-negocio'],['Agenda','cal','negocio/agenda'],['Ofertas','ticket','ofertas/ofertas']]],['Vendas',[['Vendas','rcpt','negocio/vendas'],['Financeiro','card','financeiro/financeiro-negocio']]],['Biblioteca',[['Bibliotecas','box','bibliotecas/bibliotecas'],['Formulários','list','bibliotecas/formularios']]],['Configurações',[['Dados do negócio','build','negocio/dados'],['Equipe','userp','negocio/equipe'],['Integrações','plug','negocio/integracoes'],['WhatsApp','chat','negocio/whatsapp'],['Prazos e lembretes','clock','negocio/prazos']]]];
const na=(on,[t,i,go,n])=>`<a href="#" data-go="${go}" title="${t}" class="${on===t?'on':''}"${on===t?' aria-current="page"':''}>${ic(i)}<span>${t}</span>${n?`<span class="cnt">${n}</span>`:''}</a>`;
const LOGO=`<img src="../img/onlyfit-simbolo.svg" alt="">`;
const side=(on,biz)=>`<nav class="w-side" aria-label="Menu principal"><a class="w-logo" href="#" data-go="feed/feed">${LOGO}<span>OnlyFit</span></a>${biz?`<button class="w-switch" data-go="negocio/negocios" title="Trocar de negócio">${av('Studio Norte','s')}<span><b>Studio Norte</b><small>Trocar de negócio</small></span>${ic('right')}</button>${BIZ.map(([g,l])=>`${g?`<h4>${g}</h4>`:''}${l.map(n=>na(on,n)).join('')}`).join('')}<div class="end">${na('',['Área pessoal','left','feed/feed'])}</div>`:`${NAV.map(n=>na(on,n)).join('')}<h4>Profissional</h4>${PRO.map(n=>na(on,n)).join('')}<div class="end"><button class="sb" data-go="conta/configuracoes" title="Conta">${av('Marina Duarte','s')}<span>Marina Duarte</span></button></div>`}</nav>`;
const phone=(on,biz)=>[`<div class="w-top"><span class="w-logo">${biz?av('Studio Norte','s'):LOGO}<span>${biz?'Studio Norte':'OnlyFit'}</span></span>${biz?ib('menu','Menu do negócio',{go:'padrao/menu-negocio'}):ib('bell','Atualizações',{go:'mensagens/notificacoes'})+ib('menu','Menu',{go:'padrao/menu-celular'})}</div>`,`<nav class="w-tabbar" aria-label="Menu principal">${NAV.slice(0,5).map(([t,i,go])=>`<a href="#" data-go="${go}" class="${on===t?'on':''}">${ic(i)}${t}</a>`).join('')}</nav>`];
/* ---------- Telas-base ----------
   page: tela com menu. nav: item aceso; biz: menu do negócio; w: leitura | padrao | trabalho;
   crumbs: [[rótulo, go]] só a partir do segundo nível; aside: coluna direita fixa. */
const crumb=l=>l&&l.length?`<nav class="crumbs" aria-label="Você está em">${l.map(([t,go])=>`<a href="#"${go?` data-go="${go}"`:''}>${t}</a>${ic('right')}`).join('')}</nav>`:'';
const head=o=>o.title?`<header class="w-head"><div class="t"><h1>${o.title}</h1>${o.sub?`<p>${o.sub}</p>`:''}</div>${o.actions?`<div class="acts">${arr(o.actions)}</div>`:''}</header>`:'';
const cols=(main,aside,first)=>`<div class="cols"><div class="stack">${arr(main)}</div><aside class="${first?'first':''}">${arr(aside)}</aside></div>`;
const page=(o={})=>{const [t,b]=phone(o.nav,o.biz);return `<div class="w-app">${side(o.nav,o.biz)}<div>${t}<main class="w-main"><div class="w-in ${o.w||''}">${crumb(o.crumbs)}${o.head!==undefined?o.head:head(o)}${o.tabs||''}${o.aside?cols(o.body,o.aside,o.asideFirst):`<div class="stack">${arr(o.body)}</div>`}</div></main></div>${b}</div>${o.over||''}`};
/* flow: criação ou edição em passos, sem menu. steps: rótulos; step: índice; foot vai no topo à direita. */
const steps=(l,n)=>`<ol class="sp">${l.map((t,k)=>`<li class="${k<n?'dn':k===n?'on':''}"${k===n?' aria-current="step"':''}><i>${k<n?ic('check'):k+1}</i><span>${t}</span></li>`).join('')}</ol>`;
const flow=(o={})=>`<div class="fl"><header><div class="l">${ib('x','Sair',{go:o.exit})}<span>${o.title}</span></div>${o.steps?steps(o.steps,o.step||0):'<span class="no"></span>'}<div class="rr">${arr(o.actions)}</div></header><main class="${o.w||''}">${o.lead?`<div class="lead"><h1>${o.lead}</h1>${o.sub?`<p>${o.sub}</p>`:''}</div>`:''}${o.aside?cols(o.body,o.aside):`<div class="stack">${arr(o.body)}</div>`}</main></div>${o.over||''}`;
const pub=(o={})=>`<div class="pb"><header><a class="w-logo" href="#" data-go="entrada/login">${LOGO}<span>OnlyFit</span></a>${o.actions!==undefined?arr(o.actions):btn('Entrar',{q:1,go:'entrada/login'})+btn('Criar conta',{p:1,go:'entrada/cadastro'})}</header><main>${arr(o.body)}</main><footer><a href="#" data-go="publico/termos">Termos</a><a href="#" data-go="publico/privacidade">Privacidade</a><a href="#" data-go="publico/suporte">Suporte</a></footer></div>${o.over||''}`;
const auth=(o={})=>`<div class="au"><div class="fm"><div><a class="w-logo" href="#" data-go="entrada/login">${LOGO}<span>OnlyFit</span></a><div><h1>${o.title}</h1>${o.sub?`<p class="mute" style="margin-top:6px;font-size:15px">${o.sub}</p>`:''}</div>${arr(o.body)}</div></div><div class="side" style="background-image:${IMG(o.img||'running.jpg')}"></div></div>${o.over||''}`;
/* Mestre e detalhe (mensagens). open: no celular mostra o detalhe. */
const master=(list,detail,open)=>`<div class="md ${open?'open':''}"><div>${arr(list)}</div><div>${arr(detail)}</div></div>`;
/* Menu de seções ao lado do conteúdo. items: [rótulo, ícone, go, contador] ou texto (título de grupo). */
const snav=(items,on,body)=>`<div class="snav"><nav aria-label="Seções">${items.map(x=>typeof x==='string'?`<h4>${x}</h4>`:`<a href="#"${x[2]?` data-go="${x[2]}"`:''} class="${x[0]===on?'on':''}">${x[1]?ic(x[1]):''}<span>${x[0]}</span>${x[3]?`<span class="cnt">${x[3]}</span>`:''}</a>`).join('')}</nav><div class="stack">${arr(body)}</div></div>`;
/* ---------- Superfícies ---------- */
const card=(title,body,o={})=>`<section class="k ${o.flush?'flush':''}">${title?`<header><h2>${title}</h2>${o.right||''}</header>`:''}${arr(body)}</section>`;
const sec=(title,body,right='')=>`<section><div class="sech"><h2>${title}</h2>${right}</div>${arr(body)}</section>`;
/* Linha de lista. o: {s, v, icon, av, img, badge, right, go} */
const row=(t,o={})=>`<${o.go||o.link?'a href="#"':'div'} class="r ${o.img?'ph':''}"${at(o)}>${o.img?`<span class="im" style="background-image:${IMG(o.img)}"></span>`:o.av?av(o.av):o.icon?`<span class="ic">${ic(o.icon)}</span>`:''}<span class="x"><b>${t}</b>${o.s?`<small>${o.s}</small>`:''}${o.badge?`<span class="bm">${o.badge}</span>`:''}${o.v&&o.right?`<b class="bm num">${o.v}</b>`:''}</span>${o.badge||''}${o.v?`<span class="v num${o.right?' vr':''}">${o.v}</span>`:''}${o.right!==undefined?o.right:o.go||o.link?ic('right'):''}</${o.go||o.link?'a':'div'}>`;
const list=(...x)=>`<div class="k flush">${arr(x)}</div>`;
/* Cartão com imagem. o: {img, s, price, badge, ar proporção, go, foot} */
const tile=(t,o={})=>`<${o.foot?'div':'a href="#"'} class="kc"${at(o)}><div class="im" style="--ar:${o.ar||'1/1'};${o.img?`background-image:${IMG(o.img)}`:''}">${o.img?'':ic(o.icon||'photo')}${o.badge?`<span class="bd">${o.badge}</span>`:''}</div><div class="tx"><b>${t}</b>${o.s?`<small>${o.s}</small>`:''}${o.price?`<span class="pr num">${o.price}</span>`:''}${o.foot||''}</div></${o.foot?'div':'a'}>`;
const grid=(items,min=240,two)=>`<div class="grid ${two?'g2':''}" style="--min:${min}px">${arr(items)}</div>`;
const badge=(t,k='')=>`<span class="bd ${k}">${t}</span>`;
const note=(t,o={})=>`<div class="nt ${o.k||''}" role="${o.k==='er'?'alert':'status'}">${ic(o.icon||(o.k?'alert':'check'))}<span>${t}</span>${o.action||''}</div>`;
/* [[rótulo, valor, variação?, go?]] */
const stats=(l,on=-1)=>`<div class="st">${l.map(([t,v,d,go],n)=>`<${go?'button':'div'} class="${n===on?'on':''}"${go?` data-go="${go}"`:''}><small>${t}</small><b class="num">${v}</b>${d?` <i>${d}</i>`:''}</${go?'button':'div'}>`).join('')}</div>`;
const kv=l=>`<dl class="kv num">${l.map(([t,v,tot])=>`<div class="${tot?'tt':''}"><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
/* Tabela. cols: [rótulo ou {t, n:1 número}]; linhas: arrays; a primeira coluna identifica o item. */
const table=(cols,rows,o={})=>`<div class="k flush"><table class="tb"><thead><tr>${cols.map(c=>`<th class="${c.n?'n':''}">${c.t!==undefined?c.t:c}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr${o.go?` data-go="${o.go}" style="cursor:pointer"`:''}>${r.map((v,k)=>{const c=cols[k];return `<td class="${c.n?'n':''}" data-l="${k?(c.t!==undefined?c.t:c):''}">${v}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>`;
const who=(n,s='')=>`<span class="who">${av(n)}<span><b>${n}</b>${s?`<br><small>${s}</small>`:''}</span></span>`;
/* ---------- Navegar e filtrar ---------- */
const tabs=(l,on=0)=>`<nav class="tabs" role="tablist">${l.map((x,n)=>{const [t,go,c]=Array.isArray(x)?x:[x];return `<button role="tab" aria-selected="${n===on}" class="${n===on?'on':''}"${go?` data-go="${go}"`:''}>${t}${c?`<span class="cnt">${c}</span>`:''}</button>`}).join('')}</nav>`;
/* Seções da página em abas no topo: aceita a mesma lista do menu, [nome, ícone, destino, contagem]. Títulos de grupo ficam de fora. */
const secs=(items,on)=>{const l=items.filter(Array.isArray);return tabs(l.map(x=>[x[0],x[2],x[3]]),l.findIndex(x=>x[0]===on))};
/* Segundo nível, dentro de uma aba. Até quatro opções. */
const seg=(l,on=0)=>`<nav class="sg" role="tablist">${l.map(([t,go],n)=>`<button role="tab" aria-selected="${n===on}" class="${n===on?'on':''}"${go?` data-go="${go}"`:''}>${t}</button>`).join('')}</nav>`;
const chips=(l,on=0,one=true)=>`<div class="chips ${one?'one':''}" role="group">${l.map((t,n)=>`<button class="ch" aria-pressed="${n===on}">${t}</button>`).join('')}</div>`;
const search=(ph,v='')=>`<label class="sr-in">${ic('search')}<span class="sr">${ph}</span><input placeholder="${ph}" value="${v}"></label>`;
const bar=(...x)=>`<div class="fb">${arr(x)}</div>`;
const pick=(t)=>`<button class="ch" style="min-height:44px;border-radius:14px">${t}${I('right','dw')}</button>`;
/* ---------- Formulário. Campo sem marca é obrigatório; opt marca "opcional". ---------- */
const lab=(l,o)=>`<span>${l}${o.opt?' <em>(opcional)</em>':''}</span>`,end=o=>`${o.err?`<span class="e">${o.err}</span>`:o.hint?`<small>${o.hint}</small>`:''}`;
const field=(l,v='',o={})=>`<label class="f ${o.err?'er':''}">${lab(l,o)}${o.pre?`<span class="pre"><i>${o.pre}</i>`:''}<input type="${o.type||'text'}" value="${v}" placeholder="${o.ph||''}"${o.dis?' disabled':''}>${o.pre?'</span>':''}${end(o)}</label>`;
const area=(l,v='',o={})=>`<label class="f ${o.err?'er':''}">${lab(l,o)}<textarea placeholder="${o.ph||''}">${v}</textarea>${end(o)}</label>`;
const select=(l,v,o={})=>`<div class="f ${o.err?'er':''}">${lab(l,o)}<button class="sel"${at(o)}>${o.icon?ic(o.icon):''}<span>${v}</span>${I('right','dw')}</button>${end(o)}</div>`;
const two=(...x)=>`<div class="two">${arr(x)}</div>`;
/* Escolha única em cartões. l: [[título, detalhe, ícone, go]] */
const opts=(l,on=-1,min=200)=>`<div class="op" role="radiogroup" style="--min:${min}px">${l.map(([t,s,i,go],n)=>`<button class="o" role="radio" aria-checked="${n===on}"${go?` data-go="${go}"`:''}>${i?`<span class="ic">${ic(i)}</span>`:''}<span><b>${t}</b>${s?`<small>${s}</small>`:''}</span></button>`).join('')}</div>`;
const toggle=(t,on,s='')=>`<button class="sw" role="switch" aria-checked="${!!on}"><span><b>${t}</b>${s?`<small>${s}</small>`:''}</span><i></i></button>`;
const check=(t,on,s='')=>`<button class="ck" role="checkbox" aria-checked="${!!on}"><i>${ic('check')}</i><span>${t}${s?`<br><small>${s}</small>`:''}</span></button>`;
const upload=(t,s,i)=>`<button class="up">${ic(i||(/imagem|foto|capa|logo/i.test(t)?'photo':'plus'))}<b>${t}</b><span>${s||''}</span></button>`;
const form=(...x)=>`<div class="fs">${arr(x)}</div>`;
/* O que é opcional fica recolhido, com o valor atual à vista. */
const fold=(t,s,body,open)=>`<details class="ex"${open?' open':''}><summary><span><b>${t}</b><small>${s}</small></span>${ic('right')}</summary><div>${arr(body)}</div></details>`;
/* Uma única barra de salvar por tela; só aparece quando algo mudou. */
const save=(t='Alterações não salvas',o={})=>`<div class="sv" role="status"><span>${t}</span>${btn('Descartar',{})}${btn(o.ok||'Salvar',{p:1,go:o.go})}</div>`;
const preview=(label,body)=>`<div class="pv"><small>${label}</small>${arr(body)}</div>`;
/* Busca de pessoa: nome, usuário ou e-mail; a lista abre ao digitar. */
const people=(l='Pessoa',v='')=>`<div class="f">${lab(l,{})}${search('Nome, usuário ou e-mail',v)}${v?list(['Marina Duarte','Mariana Alves'].map(n=>row(n,{av:n,s:'@'+n.toLowerCase().replace(' ',''),link:1,right:''}))):''}</div>`;
/* ---------- Estados ---------- */
const empty=(t,s='',action='',icon='box')=>`<div class="k"><div class="em">${ic(icon)}<b>${t}</b>${s?`<span>${s}</span>`:''}${action?`<div class="acts">${arr(action)}</div>`:''}</div></div>`;
const error=(t='Não foi possível carregar',s='Confira a internet e tente de novo.')=>empty(t,s,btn('Tentar novamente',{}),'alert');
/* Carregando reserva o espaço do conteúdo. kind: list | grid | form */
const sk=(h,w='100%')=>`<span class="sk" style="height:${h}px;width:${w}"></span>`;
const loading=(kind='list')=>`<div role="progressbar" aria-label="Carregando">${kind==='grid'?grid(Array(8).fill(`<div class="stack sm">${sk(220)}${sk(18,'70%')}${sk(14,'45%')}</div>`)):`<div class="stack">${Array(kind==='form'?4:6).fill(sk(kind==='form'?74:64)).join('')}</div>`}</div>`;
const progress=(n,label='')=>`<div>${label?`<div style="display:flex;justify-content:space-between;margin-bottom:6px;font-weight:600;gap:12px"><span>${label}</span><span class="num">${n}%</span></div>`:''}<span class="pg" role="progressbar" aria-valuenow="${n}"><i style="width:${n}%"></i></span></div>`;
/* O que falta. l: [[rótulo, feito, go]] */
const checklist=l=>`<div class="lx">${l.map(([t,d,go])=>`<${go&&!d?'a href="#"':'div'} class="${d?'dn':''}"${go&&!d?` data-go="${go}"`:''}>${d?ic('check'):ic('circ')}<span>${t}</span>${go&&!d?ic('right'):''}</${go&&!d?'a':'div'}>`).join('')}</div>`;
/* ---------- Sobreposições: centro no computador, folha de baixo no celular ---------- */
const box=(cls,o)=>`<div class="ov ${cls}"><div role="dialog" aria-modal="true" aria-label="${o.title}" class="${o.wide?'wd':''}"><header><div><h2>${o.title}</h2>${o.text?`<p>${o.text}</p>`:''}</div>${ib('x','Fechar',{go:o.back||'<'})}</header>${arr(o.body)}${o.buttons?`<footer>${arr(o.buttons)}</footer>`:''}</div></div>`;
const modal=o=>box('',o),drawer=o=>box('dr',o);
const confirm=o=>modal({...o,buttons:[btn('Voltar',{go:'<'}),btn(o.ok,{d:o.del!==false,p:o.del===false,go:o.go})]});
const toast=(t,a='')=>`<div class="to" role="status"><span>${t}</span>${a?`<button class="lk">${a}</button>`:''}</div>`;
/* ---------- Calendário (mês e ano, "Hoje" fora do dia atual) e gráficos ---------- */
const cal=(label='Dezembro 2026',o={})=>`<div><div class="cm"><button class="m">${label}${I('right','dw')}</button>${o.off?btn('Hoje',{s:1}):''}${ib('left','Mês anterior')}${ib('right','Próximo mês')}</div><div class="cg">${['seg','ter','qua','qui','sex','sáb','dom'].map(d=>`<small>${d}</small>`).join('')}<span></span>${Array.from({length:31},(_,k)=>k+1).map(d=>`<button class="${d===27?'td':''} ${d===(o.on||27)?'on':''} ${(o.dots||[]).includes(d)?'dt':''}">${d}</button>`).join('')}</div></div>`;
let gid=0;
const line=(v,labels=[],o={})=>{const m=Math.max(...v,1),id='g'+gid++,X=k=>40+k*(700/(v.length-1)),Y=n=>180-n/m*150,p=v.map((n,k)=>`${k?'L':'M'}${X(k).toFixed(1)} ${Y(n).toFixed(1)}`).join('');return `<svg class="gr" viewBox="0 0 760 215" role="img" aria-label="${o.label||'Gráfico'}"><defs><linearGradient id="${id}" x1="0" x2="1"><stop stop-color="#2cb498"/><stop offset="1" stop-color="#4c89bc"/></linearGradient></defs>${[0,.5,1].map(q=>`<line x1="40" x2="740" y1="${180-q*150}" y2="${180-q*150}" stroke="var(--line)"/>`).join('')}<path d="${p}L740 180L40 180Z" fill="url(#${id})" opacity=".14"/><path d="${p}" fill="none" stroke="url(#${id})" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${labels.map((t,k)=>`<text x="${40+k*(700/Math.max(labels.length-1,1))}" y="206" text-anchor="${k===0?'start':k===labels.length-1?'end':'middle'}">${t}</text>`).join('')}</svg>`};
const bars=l=>{const m=Math.max(...l.map(x=>x[1]),1);return `<div class="bars">${l.map(([t,v,s])=>`<div>${s?`<b>${s}</b>`:''}<span class="bh"><i class="${v?'':'z'}" style="height:${v/m*100}%"></i></span>${t}</div>`).join('')}</div>`};
/* Conversa. l: [[texto, minha?]] */
const chat=(name,l,sub='')=>`${row(name,{av:name,s:sub,right:more([['Ver perfil','user'],['Denunciar','flag',1]])})}<div class="ms" style="border-top:1px solid var(--line)">${l.map(([t,me])=>me==='dia'?`<small>${t}</small>`:`<p class="${me?'me':''}">${t}</p>`).join('')}</div><div class="cp">${ib('clip','Anexar')}${search('Mensagem').replace(ic('search'),'')}${ib('send','Enviar',{f:1})}</div>`;
/* area({id,title,groups:[{g,s:[{id,t,rota,arq,hoje,fica,refs:[[app,url]],visto,h:()=>html}]}]}) */
const addArea=a=>areas.push(a);
return {areas,semIcone,NAV,PRO,area:addArea,arr,ic,IMG,av,btn,ib,lk,more,page,head,cols,flow,steps,pub,auth,master,snav,card,sec,row,list,tile,grid,badge,note,stats,kv,table,who,tabs,secs,seg,chips,search,bar,pick,field,textarea:area,select,two,opts,toggle,check,upload,form,fold,save,preview,people,empty,error,loading,progress,checklist,modal,drawer,confirm,toast,cal,line,bars,chat,BIZ};
})();
