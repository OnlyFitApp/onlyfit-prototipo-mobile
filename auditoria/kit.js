/* Componentes das telas da auditoria visual. Mesmas classes e mesmo CSS do protótipo (proto.css). */
const OF=(()=>{
const areas=[];
const arr=x=>(Array.isArray(x)?x.flat(Infinity):[x]).filter(Boolean).join('');
const ic=(n,c)=>P[n]?I(n,c):'';

/* ---------- Estrutura ---------- */
/* Barra de topo. back=false tira o voltar. right: HTML (use iconBtn ou link). */
const bar=(title,{back=true,right=''}={})=>`<div class="kbar">${back?`<button aria-label="Voltar">${I('left')}</button>`:'<span style="width:12px"></span>'}<b>${title}</b>${right}</div>`;
const iconBtn=(icon,label)=>`<button aria-label="${label||icon}">${ic(icon)}</button>`;
const link=(t,red)=>`<button class="zw ${red?'red':''}" style="margin:0 10px 0 0">${t}</button>`;
/* Tela cheia: barra, corpo rolável, rodapé fixo e barra de abas opcional ('home','exp','my','merc','perf'). */
/* Padrão: tela que abre com a imagem que identifica algo leva essa imagem até o topo, de borda a borda,
   com voltar e ações sobre ela. Não vale para vídeo, corte, capa, arte e editores. */
const HERO=/^\s*<div style="margin:12px 16px 0;aspect-ratio:(\d+\/\d+);border-radius:\d+px;background:url\(([^)]*)\) center\/cover;display:grid;place-items:center;color:#fff"><\/div>/;
const topHero=(ratio,url,right)=>`<section data-zoom style="cursor:zoom-in;position:relative;aspect-ratio:${ratio==='3/4'||ratio==='1/1'?'1/1':'6/5'};flex:none;background:#0b0c0e url(${url}) center/cover"><span style="position:absolute;inset:0 0 auto;height:110px;background:linear-gradient(180deg,rgba(0,0,0,.5),rgba(0,0,0,0))"></span><button class="onimg" aria-label="Voltar" style="position:absolute;left:14px;top:52px">${I('left')}</button>${right?`<span class="hright" style="position:absolute;right:14px;top:52px;display:flex;gap:8px">${right}</span>`:''}</section>`;
const page=({title='',back=true,right='',top='',body,foot,nav,head}={})=>{
  let rest=arr(body),cls='';const m=head===undefined&&back&&!arr(top)&&!/Editor|Capa|capa|Cortar|Arte|Ajust|Configurar|Prévia|Enquadrar|Imagem|Estúdio|enquete|caixinha|Interação/.test(title)&&String(rest).match(HERO);
  if(m){head='';cls=' mh';rest=topHero(m[1],m[2],right)+String(rest).slice(m[0].length)}
  return `<div class="app kv zz${cls}">${head!==undefined?head:bar(title,{back,right})}${arr(top)}<div class="scroll">${rest}<div style="height:28px"></div></div>${foot?`<div class="qft" ${nav?'style="padding-bottom:10px"':''}>${arr(foot)}</div>`:''}${nav?navBar(nav):''}</div>${CHROME}`;};
const navBar=on=>`<div class="nav">${[['home','Feed','home'],['compass','Explorar','exp'],['pulse','My Fit','my'],['bag','Mercado','merc'],['user','Perfil','perf']].map(([i,l,k])=>`<span class="${k===on?'on':''}">${I(i)}${l}</span>`).join('')}</div>`;
/* Margem lateral padrão para conteúdo solto. */
const pad=(...x)=>`<div style="padding:0 16px;margin-top:14px">${arr(x)}</div>`;
const gap=(h=14)=>`<div style="height:${h}px"></div>`;

/* ---------- Ações ---------- */
/* Botão principal. o: {sec, del, dis, icon} */
const btn=(t,o={})=>`<button class="go ${o.sec?'sec2':''} ${o.del?'del':''}" ${o.dis?'disabled':''}>${o.icon?ic(o.icon):''}${t}</button>`;
const small=(t,o={})=>`<button class="fo" ${o.on!==undefined?`aria-pressed="${!!o.on}"`:''}>${t}</button>`;
const fab=(label='Criar')=>`<button class="fab" aria-label="${label}">${I('plus')}</button>`;

/* ---------- Campos ---------- */
const flds=(...x)=>`<div class="fld">${arr(x)}</div>`;
const field=(label,value='',{ph='',type='text',hint='',err=''}={})=>`<label>${label}<input type="${type}" value="${value}" placeholder="${ph}">${hint?`<small style="font-weight:500;color:var(--mute)">${hint}</small>`:''}${err?`<small style="font-weight:600;color:var(--red)">${err}</small>`:''}</label>`;
const area=(label,value='',{ph=''}={})=>`<label>${label}<textarea rows="4" placeholder="${ph}">${value}</textarea></label>`;
/* Escolha que abre folha (no lugar de lista suspensa ou calendário do sistema). */
const select=(label,value,{icon='right'}={})=>`<span class="lb">${label}<button class="zr" style="border-radius:14px;background:rgb(var(--w)/.07);min-height:50px;text-align:left"><span>${value}</span>${I(icon)}</button></span>`;
const search=(ph='Buscar',{value='',filter=false}={})=>`<div style="padding:4px 16px 8px"><div class="search">${I('search')}<input placeholder="${ph}" value="${value}">${value?`<button aria-label="Limpar">${I('x')}</button>`:''}${filter?`<button class="fbt" aria-label="Filtrar">${I('filter')}</button>`:''}</div></div>`;

/* ---------- Listas e cartões ---------- */
/* Linha. o: {s: subtítulo, v: valor à direita, icon, av: iniciais, img, red, chevron:false, tag} */
const row=(t,o={})=>`<button class="zr ${o.red?'red':''}" style="text-align:left">${o.img?`<em class="zimg" style="background:url(../img/${o.img}) center/cover"></em>`:o.av?`<span class="av">${o.av}</span>`:o.icon?`<em>${ic(o.icon)}</em>`:''}<span style="flex:1;min-width:0"><b>${t}</b>${o.s?`<small>${o.s}</small>`:''}</span>${o.v?`<u>${o.v}</u>`:''}${o.tag?`<span class="zt">${o.tag}</span>`:''}${o.right!==undefined?o.right:o.chevron===false?'':I('right')}</button>`;
const group=(title,rows,note='')=>`<section class="zg">${title?`<h2>${title}</h2>`:''}${note?`<p>${note}</p>`:''}<div class="zb">${arr(rows)}</div></section>`;
const toggle=(t,on,s='')=>`<button class="zr" role="switch" aria-checked="${!!on}" style="text-align:left"><span style="flex:1"><b>${t}</b>${s?`<small>${s}</small>`:''}</span><i class="ksw"></i></button>`;
const check=(t,on)=>`<button class="tgl" role="checkbox" aria-checked="${!!on}"><i>${I('check')}</i><span>${t}</span></button>`;
const checks=(...x)=>`<div style="padding:0 16px;margin-top:14px;display:grid;gap:4px">${arr(x)}</div>`;
/* Escolha única. list: [[título, detalhe]] */
const radios=(list,sel=0)=>`<div class="qops" role="radiogroup" style="padding:0 16px">${list.map(([t,s],n)=>`<button role="radio" aria-checked="${n===sel}" style="text-align:left"><span><b>${t}</b>${s?`<small>${s}</small>`:''}</span><i></i></button>`).join('')}</div>`;
const card=(...x)=>`<div class="cbx">${arr(x)}</div>`;
const h2=(t,right='')=>`<div class="cdh"><h2>${t}</h2>${right}</div>`;
const text=(t,{mute=true,center=false}={})=>`<p style="padding:0 16px;margin-top:12px;font-size:15px;line-height:1.5;${mute?'color:var(--mute);':''}${center?'text-align:center':''}">${t}</p>`;
const stat=(list)=>`<div class="cbx" style="display:grid;grid-template-columns:repeat(${list.length},1fr);text-align:center">${list.map(([v,l])=>`<div><b style="display:block;font:600 20px Sora,sans-serif">${v}</b><small style="color:var(--mute);font-size:12.5px">${l}</small></div>`).join('')}</div>`;
const progress=(pct,label='')=>`<div class="prog" style="padding:0 16px"><span class="bar"><i style="width:${pct}%"></i></span>${label}</div>`;
const media=(img,{ratio='16/9',radius=16,play=false}={})=>`<div style="margin:12px 16px 0;aspect-ratio:${ratio};border-radius:${radius}px;background:url(../img/${img}) center/cover;display:grid;place-items:center;color:#fff">${play?I('play'):''}</div>`;
/* Pinça só para ver: a mídia cresce por cima da tela e volta ao soltar. */
const pinca=(base,img,{top=30,escala=1.8,ratio='1/1'}={})=>`${base}<button aria-label="Soltar" style="position:absolute;inset:0;z-index:20;overflow:hidden;background:rgba(0,0,0,.66)"><i style="position:absolute;left:0;right:0;top:${top}%;aspect-ratio:${ratio};background:url(../img/${img}) 50% 12%/cover;transform:scale(${escala})"></i>${[[30,58],[66,40]].map(([x,y])=>`<i style="position:absolute;left:${x}%;top:${y}%;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.5);border:2px solid #fff"></i>`).join('')}</button>`;

/* ---------- Abas e filtros ---------- */
const tabs=(list,sel=0)=>`<div class="tabs" role="tablist" style="display:flex;overflow-x:auto;scrollbar-width:none;gap:24px;padding:0 16px;justify-content:${list.length>3?'flex-start':'space-around'}">${list.map((t,n)=>`<button role="tab" aria-selected="${n===sel}" style="white-space:nowrap;flex:none"><span>${t}</span></button>`).join('')}</div>`;
const chips=(list,sel=0)=>`<div class="filw" role="group" style="padding:0 16px">${list.map((t,n)=>`<button class="type" aria-pressed="${Array.isArray(sel)?sel.includes(n):n===sel}"><span>${t}</span></button>`).join('')}</div>`;

/* ---------- Estados ---------- */
const empty=(title,t='',action='')=>`<div class="empty"><b>${title}</b>${t}${action?`<button class="go sec2">${action}</button>`:''}</div>`;
const loading=(t='')=>`<div class="empty"><span class="kspin" role="progressbar" aria-label="Carregando"></span>${t?`<div style="margin-top:14px">${t}</div>`:''}</div>`;
const error=(title='Não foi possível carregar',t='Confira a internet e tente de novo.')=>empty(title,t,'Tentar novamente');

/* ---------- Sobreposições. Recebem a tela de fundo (base) ---------- */
/* Folha de baixo. */
const sheet=(base,{title='',text:t='',body='',buttons=''}={})=>`${base}<div class="scrim"></div><div class="sheet csh" role="dialog" style="max-height:calc(100% - 70px);overflow-y:auto"><div class="grab"></div>${title?`<h3>${title}</h3>`:''}${t?`<p>${t}</p>`:''}<div class="ksb">${arr(body)}</div>${buttons?`<div style="margin-top:16px">${arr(buttons)}</div>`:''}</div>`;
/* Menu de ações em folha. items: [[rótulo, ícone, perigoso]] */
const menu=(base,title,items)=>sheet(base,{title,body:`<div class="zb">${items.map(([t,i,red])=>row(t,{icon:i,red,chevron:false})).join('')}</div>`});
/* Confirmação. Ação destrutiva: folha com botão vermelho e Voltar, como no protótipo. */
const confirm=(base,{title,text:t,ok,del=true,cancel='Voltar'})=>sheet(base,{title,text:t,buttons:[btn(ok,{del}),btn(cancel,{sec:true})]});
/* Diálogo central, só para aviso curto. actions: [[rótulo, vermelho]] */
const dlg=(base,{title,text:t,actions=[['Entendi']]})=>`${base}<div class="scrim"></div><div class="dlg" role="alertdialog"><h3>${title}</h3><p>${t}</p><div style="display:flex;justify-content:flex-end;gap:6px;margin-top:8px">${actions.map(([l,red])=>`<button class="${red?'red':''}">${l}</button>`).join('')}</div></div>`;
const toast=(base,t)=>`${base}<div class="toast on" role="status">${t}</div>`;

/* Padrões aprovados pelo Daniel em 23/12/2026 (Gestão do negócio). */
const hero=(label,value,sub,extra='')=>`<div class="nhero"><div class="cbx"><span class="nmute">${label}</span><b class="nbig">${value}</b><span class="nmute">${sub||''}</span>${extra}</div></div>`;
const who=(av,name,sub)=>`<div class="nwho"><span class="av">${av}</span><b>${name}</b><span class="nmute">${sub||''}</span></div>`;
/* Item de lista em cartão. o: {av, tag, sub, actions:[[rótulo, 'ok'?]]} */
const item=(t,o={})=>`<div class="nitem"><div class="ntop">${o.av?`<span class="av">${o.av}</span>`:''}<b>${t}</b>${o.tag?`<span class="zt">${o.tag}</span>`:''}${o.actions?'':I('right')}</div>${o.sub?`<span class="nsub">${o.sub}</span>`:''}${o.actions?`<div class="nacts">${o.actions.map(([l,k])=>`<button class="${k||''}">${l}</button>`).join('')}</div>`:''}</div>`;
const items=(...x)=>`<div class="zb" style="margin:12px 16px 0">${arr(x)}</div>`;
const numbers=list=>`<div class="nstat">${list.map(([v,l])=>`<div><b>${v}</b><small>${l}</small></div>`).join('')}</div>`;
/* Filtro de situação em uma linha, com rolagem lateral. */
const chipsLine=(list,sel=0)=>chips(list,sel).replace('class="filw"','class="filw one"');

/* Topo padrão de TODO calendário: mês e ano (toque abre o mês), "Hoje" fora do dia atual, anterior e próximo.
   off: a seleção ou o mês à vista não é o de hoje. refresh: só nos calendários do My Fit. */
const calHead=(label,{off=false,open=true,unit='Mês',refresh=false}={})=>`<div class="cmo"><button class="m" aria-expanded="${open}">${label}${I('right')}</button>${off?'<button class="td">Hoje</button>':''}<button aria-label="${unit==='Mês'?'Mês anterior':'Semana anterior'}">${I('left')}</button><button aria-label="${unit==='Mês'?'Próximo mês':'Próxima semana'}">${I('right')}</button>${refresh?`<button class="rf" aria-label="Atualizar">${I('sync')}</button>`:''}</div>`;

/* Padrão de pagamento: uma folha só para tudo (compra, carrinho, clube, tokens e atraso).
   Nome e preço, Pix ou Cartão, um botão. Cartão salvo paga em um toque. Todo Pix tem QR Code e copia e cola. */
const PIXIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9 9-9 9-9-9z"/><path d="M7.5 7.5 12 12l4.5-4.5M7.5 16.5 12 12l4.5 4.5"/></svg>';
const PIX='00020126580014br.gov.bcb.pix0136exemplo-000000000000520400005303986540589.005802BR';
const pay=(base,{item='Plano de corrida 10 km',price='R$ 89,00',method='card',state='',action='',soCartao=false}={})=>{
  const head=`<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px"><span><span style="display:block;color:var(--mute);font-size:14px">${item}</span><b style="font:600 26px Sora,sans-serif">${price}</b></span><button aria-label="Fechar" style="width:44px;height:44px;flex:none;display:grid;place-items:center">${ic('x')}</button></div>`;
  const err=t=>`<div role="alert" style="display:flex;gap:10px;padding:12px 14px;border-radius:14px;background:rgba(255,143,130,.1);font-size:14px;line-height:1.45"><span style="color:var(--red)">${ic('alert')}</span><span style="flex:1">${t}</span></div>`;
  const wait=t=>`<div style="display:grid;place-items:center;gap:10px;min-height:220px;color:var(--mute);font-size:14px"><span class="kspin" role="progressbar" aria-label="Carregando"></span>${t}</div>`;
  const qr=`<div style="width:172px;height:172px;margin:0 auto;padding:13px;border-radius:16px;background:#fff" role="img" aria-label="QR Code Pix"><div style="height:100%;background:repeating-conic-gradient(#111 0 25%,#fff 0 50%) 0 0/18px 18px"></div></div>`;
  const code=`<button aria-label="Copiar código Pix" style="display:block;width:100%;text-align:left;padding:12px 14px;border-radius:14px;background:rgb(var(--w)/.07)"><small style="display:block;color:var(--mute);font-weight:600">Pix copia e cola</small><span style="display:block;margin-top:2px;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${PIX}</span></button>`;
  const form=flds(field('Número do cartão','',{ph:'1234 1234 1234 1234'}),`<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${field('Validade','',{ph:'MM/AA'})}${field('CVC','',{ph:'CVC'})}</div>`);
  const saved=`<div class="zb">${row('VISA •••• 4242',{icon:'card',s:'Vence 08/29',chevron:false,right:ic('check')})}${row('Usar outro cartão',{icon:'plus',chevron:false})}</div>`;
  const go=(label,o)=>btn(label,o);
  let body,buttons='';
  if(state==='loading')body=[head,wait('')];
  else if(state==='error')body=[head,err('Algo deu errado. Tente novamente.')],buttons=go('Tentar novamente',{sec:true,icon:'undo'});
  else if(state==='currency')body=[head,err('Venda indisponível nesta moeda no momento.')],buttons=go('Tentar novamente',{sec:true,icon:'undo'});
  else if(method==='free')body=[head],buttons=go(state==='confirming'?'Confirmando…':action,{icon:'check',dis:state==='confirming'});
  else{
    const on=method==='pix'?0:1;
    const both=(a,b)=>`<div data-pane="0"${on?' hidden':''}>${a}</div><div data-pane="1"${on?'':' hidden'}>${b}</div>`;
    const slider=`<div class="pseg" role="tablist" data-on="${on}"><i></i>${[[PIXIC,'Pix'],[ic('card'),'Cartão']].map(([i,t],n)=>`<button role="tab" aria-selected="${n===on}">${i}<span>${t}</span></button>`).join('')}</div>`;
    const pixPane=state==='generating'?wait('Gerando Pix…'):qr+code;
    const cardPane=(state==='failed'?err('Pagamento não confirmado. Confira o cartão.'):'')+(method==='saved'||state==='saved'?saved:form);
    body=soCartao?[head,cardPane]:[head,slider,both(pixPane,cardPane)];
    const pagar=go(state==='paying'?'Confirmando…':action||`Pagar ${price}`,{dis:state==='paying'});
    buttons=soCartao?pagar:both(state==='generating'?'':go(state==='copied'?'Código copiado':'Copiar código Pix',{icon:state==='copied'?'check':'copy'}),pagar);
  }
  return sheet(base,{body,buttons});
};

/* Seletor Pix/Cartão: tocar ou arrastar leva o destaque de um lado para o outro e troca o conteúdo. */
if(typeof document!=='undefined'){
  const pick=(seg,n)=>{const sh=seg.closest('.sheet');seg.dataset.on=n;seg.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-selected',i===n));sh.querySelectorAll('[data-pane]').forEach(p=>p.hidden=+p.dataset.pane!==n)};
  let x=null,from=null;
  document.addEventListener('pointerdown',e=>{from=e.target.closest('.pseg');x=e.clientX});
  document.addEventListener('pointerup',e=>{const seg=e.target.closest('.pseg')||from;from=null;if(!seg)return;const d=e.clientX-x,r=seg.getBoundingClientRect();pick(seg,Math.abs(d)>24?+(d>0):+(e.clientX>r.left+r.width/2))});
  document.addEventListener('keydown',e=>{const seg=e.target.closest&&e.target.closest('.pseg');if(seg&&/^Arrow(Left|Right)$/.test(e.key))pick(seg,+(e.key==='ArrowRight'))});
}

/* Padrão de busca de usuário: procura por nome, nome de usuário ou e-mail e filtra enquanto se digita;
   a lista abre logo abaixo e um toque escolhe. A lista mostra nome e @usuário, nunca o e-mail. */
const PEOPLE=[['Marina Duarte','marinaduarte','marina.duarte@exemplo.com'],['Mariana Alves','mari.alves','mariana@exemplo.com'],['Rafael Moura','rafaelmoura','rafael@exemplo.com'],['Bianca Torres','biancatorres','bianca.torres@exemplo.com'],['Bruno Lima','brunolima','bruno@exemplo.com'],['Diego Ramos','diegoramos','diego.ramos@exemplo.com'],['Paula Seixas','paulaseixas','paula@exemplo.com'],['Carla Reis','carlareis','carla@exemplo.com']];
const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const found=q=>{const k=norm(q.trim().replace(/^@/,''));return k?PEOPLE.filter(p=>p.some(v=>norm(v).includes(k))).slice(0,5):[]};
const options=q=>!q.trim()?'':found(q).map(([n,u])=>`<button type="button" role="option" data-name="${n}"><span class="av">${n.split(' ').map(w=>w[0]).join('')}</span><span><b>${n}</b><small>@${u}</small></span></button>`).join('')||'<p>Ninguém encontrado</p>';
const people=({value='',label=''}={})=>`<div class="upick">${label?`<span class="ulabel">${label}</span>`:''}<div class="search">${ic('search')}<input data-people aria-label="${label||'Buscar pessoa'}" autocomplete="off" placeholder="Nome, usuário ou e-mail" value="${value}"></div><div class="plist" role="listbox">${options(value)}</div></div>`;
if(typeof document!=='undefined'){
  document.addEventListener('input',e=>{if(e.target.matches('input[data-people]'))e.target.closest('.upick').querySelector('.plist').innerHTML=options(e.target.value)});
  document.addEventListener('click',e=>{const o=e.target.closest('.plist [data-name]');if(!o)return;const u=o.closest('.upick');u.querySelector('input').value=o.dataset.name;u.querySelector('.plist').innerHTML=''});
}

/* Foto de pessoa é quadrada, nunca em círculo. Em lista, preenche o canto do cartão. */
const FOTOS={MD:'corrida_female',RM:'corrida_male',BL:'forca_male',CR:'yoga_neutral',BP:'funcional_female',BT:'forca_female',CP:'funcional_male',DR:'crossfit_male',DS:'natacao_neutral',PS:'pilates_neutral',LP:'mobilidade_neutral',MA:'caminhada_neutral',VC:'geral_neutral',SN:'training'};
const fotos=()=>document.querySelectorAll('.av').forEach(a=>{
  const f=FOTOS[a.textContent.trim()];if(!f||a.children.length)return;
  const list=a.parentElement.matches('.zr,.plist>button')&&a===a.parentElement.firstElementChild;
  const card=a.parentElement.matches('.ntop')&&a===a.parentElement.firstElementChild&&a.closest('.nitem');
  const el=document.createElement(list?'em':'span');el.className=list?'zimg uimg':a.className+' uimg';
  if(!list&&a.getAttribute('style'))el.setAttribute('style',a.getAttribute('style'));
  el.style.backgroundImage=`url(../img/${f}.webp)`;el.style.backgroundSize='cover';el.style.backgroundPosition='center';
  el.setAttribute('role','img');el.setAttribute('aria-label','Foto');if(card)card.classList.add('hasph');a.replaceWith(el);
});
if(typeof document!=='undefined'&&typeof MutationObserver!=='undefined')new MutationObserver(fotos).observe(document.documentElement,{childList:true,subtree:true});

/* area({id,title,groups:[{g:'Jornada',s:[[id,'Título','arquivo.dart:linha',()=>html]]}]}) */
const addArea=a=>areas.push(a);
return {areas,pay,people,area:addArea,calHead,hero,who,item,items,numbers,chipsLine,bar,iconBtn,link,page,navBar,pad,gap,btn,small,fab,flds,field,area_:area,textarea:area,select,search,row,group,toggle,check,checks,radios,card,h2,text,stat,progress,media,pinca,tabs,chips,empty,loading,error,sheet,menu,confirm,dlg,toast,CHROME:()=>CHROME,icon:ic};
})();
