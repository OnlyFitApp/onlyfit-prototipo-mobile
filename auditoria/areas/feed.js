(()=>{
const {pad,gap,btn,flds,field,textarea,row,group,toggle,check,radios,card,text,stat,progress,media,tabs,chips,chipsLine,item,empty,loading,error,menu,confirm,toast,bar,icon,CHROME}=OF;
/* Ajustes locais sobre os componentes do kit. */
const up=icon('down').replace('<svg ','<svg style="rotate:180deg" ');
const card16=(...x)=>card(...x).replace('class="cbx"','class="cbx" style="margin:12px 16px 0"');
const options=(l,s)=>radios(l,s).replace('style="padding:0 16px"','style="padding:0"');
const centerChips=(l,s)=>chips(l,s).replace('style="padding:0 16px"','style="padding:0 16px;justify-content:center"');
const dot=on=>`<i style="width:24px;height:24px;flex:none;border-radius:50%;display:grid;place-items:center;border:2px solid ${on?'var(--g1)':'var(--star)'};${on?'background:var(--g1);color:#fff':''}">${on?icon('check'):''}</i>`;
/* O kit junta só um nível de lista; aqui as jornadas montam o corpo em níveis. */
/* Ícones do app que o kit ainda não tem. */
const lucide=d=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const thumbsDown=lucide('<path d="M17 14V2"/><path d="M9 18.120 10 14H4.170a2 2 0 0 1-1.920-2.560l2.330-8A2 2 0 0 1 6.500 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.760a2 2 0 0 0-1.790 1.110L12 22a3.130 3.130 0 0 1-3-3.880Z"/>');
const dashed=lucide('<circle cx="12" cy="12" r="10" stroke-dasharray="4.200 3.650"/>'), wide=lucide('<rect x="2" y="6" width="20" height="12" rx="2"/>');
const radio=lucide('<path d="M4.900 19.100C1 15.200 1 8.800 4.900 4.900M7.800 16.200c-2.300-2.300-2.300-6.100 0-8.500M16.200 7.800c2.300 2.300 2.300 6.100 0 8.500M19.100 4.900C23 8.800 23 15.100 19.100 19"/><circle cx="12" cy="12" r="2"/>');
/* Título da folha com o X de fechar à direita. */
const closable=t=>`<span style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span>${t}</span><button aria-label="Fechar" style="width:44px;height:44px;margin:-8px -10px -8px 0;display:grid;place-items:center">${icon('x')}</button></span>`;
const fail='Algo deu errado. Tente novamente.';
const deep=x=>[x].flat(9).filter(Boolean).join('');
const page=o=>OF.page({...o,body:deep(o.body)});
const sheet=(b,o={})=>OF.sheet(b,{...o,body:deep(o.body)});
const fields=(...x)=>pad(flds(...x));

/* ---------- Telas sobre foto ou vídeo ---------- */
const chrome=()=>CHROME().replace('class="status"','class="status" style="color:#fff"');
const glass='background:rgba(10,12,14,.55);backdrop-filter:blur(14px);color:#fff';
const round=(ic,label,size=44)=>`<button aria-label="${label}" style="width:${size}px;height:${size}px;flex:none;border-radius:50%;display:grid;place-items:center;${glass}">${icon(ic)||ic}</button>`;
const pill=(t,o={})=>`<button style="min-height:40px;padding:0 16px;border-radius:20px;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-weight:600;font-size:14px;${o.on?'background:linear-gradient(90deg,var(--g1),var(--g2));color:#fff':glass}">${o.icon?icon(o.icon):''}${t}</button>`;
/* Tela inteira sobre foto. top, mid e bottom são HTML. */
const shot=({img='running.jpg',top='',mid='',bottom='',veil=.28,solid='',nav=''}={})=>`<div class="app" style="padding-top:0;color:#fff;background:${solid||`linear-gradient(rgba(0,0,0,${veil}),rgba(0,0,0,${veil})),url(../img/${img}) center/cover #000`}"><div style="padding:58px 14px 0;display:flex;align-items:center;gap:10px;min-height:44px">${top}</div><div style="flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:12px 24px;text-align:center">${mid}</div><div style="padding:0 ${nav?70:14}px ${nav?16:30}px 14px;display:grid;gap:12px">${bottom}</div>${nav?OF.navBar(nav):''}</div>${chrome()}`;
const who=(name,sub='')=>`<div style="display:flex;align-items:center;gap:10px;text-align:left"><span style="width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.22);display:grid;place-items:center;font-weight:700">${name.split(' ').map(w=>w[0]).slice(0,2).join('')}</span><span><b style="display:block">${name}</b>${sub?`<small style="opacity:.75">${sub}</small>`:''}</span></div>`;
const rail=l=>`<div style="position:absolute;right:12px;bottom:130px;display:grid;gap:14px;justify-items:center">${l.map(([i,n])=>`<span style="display:grid;justify-items:center;gap:3px">${round(i,n||i)}${n&&/^\d/.test(n)?`<small>${n}</small>`:''}</span>`).join('')}</div>`;
const line=(pct,h=3)=>`<div style="height:${h}px;border-radius:${h}px;background:rgba(255,255,255,.28)"><i style="display:block;width:${pct}%;height:100%;border-radius:${h}px;background:#fff"></i></div>`;
const range=(pct,l='',r='')=>`<div style="padding:0 16px;margin-top:10px"><input type="range" value="${pct}" style="width:100%;accent-color:var(--g1)">${l||r?`<div style="display:flex;justify-content:space-between;font-size:13px;color:var(--mute)"><span>${l}</span><span>${r}</span></div>`:''}</div>`;
const caption=t=>`<p style="margin:0;font-size:14.5px;line-height:1.45;text-align:left">${t}</p>`;
const strip=(imgs,sel=0,h=56)=>`<div style="display:flex;gap:6px;justify-content:center">${imgs.map((i,n)=>`<em style="width:${Math.round(h*.72)}px;height:${h}px;border-radius:10px;background:url(../img/${i}) center/cover;border:2px solid ${n===sel?'var(--g1)':'transparent'}"></em>`).join('')}</div>`;
const frames=(sel=false)=>`<div style="margin:12px 16px 0;height:52px;border-radius:12px;overflow:hidden;display:grid;grid-template-columns:repeat(7,1fr);${sel?'border:3px solid var(--g1)':''}">${['running.jpg','hyrox.jpg','running.jpg','triathlon.jpg','running.jpg','hyrox.jpg','running.jpg'].map(i=>`<em style="background:url(../img/${i}) center/cover"></em>`).join('')}</div>`;
const thumb=(img,h=360,inner='')=>`<div style="margin:12px auto 0;height:${h}px;aspect-ratio:9/16;border-radius:18px;background:url(../img/${img}) center/cover;display:grid;place-items:center;color:#fff;position:relative;overflow:hidden">${inner}</div>`;
const spin=()=>`<span class="kspin" role="progressbar" aria-label="Carregando"></span>`;

/* ---------- Feed ---------- */
const modesBar=()=>`<span style="flex:1;display:flex;justify-content:center;gap:24px;font-size:16px;text-shadow:0 1px 6px rgba(0,0,0,.6)"><b style="flex:none">Feed</b><span style="opacity:.75;font-weight:500">Stories</span></span>`;
const head=()=>`<div class="kbar"><button aria-label="Filtrar por grupo de afinidade">${icon('filter')}</button>${modesBar().replace('text-shadow:0 1px 6px rgba(0,0,0,.6)','')}<button aria-label="Notificações">${icon('bell')}</button><button aria-label="Criar post">${icon('plus')}</button></div>`;
const post=(o={})=>shot({img:o.img||'running.jpg',veil:o.veil??.15,nav:o.nav,
  top:o.top??`${round('filter','Filtrar por grupo de afinidade',40)}${modesBar()}${round('bell','Notificações',40)}${round('plus','Criar post',40)}`,
  mid:(o.mid||'')+(o.norail?'':rail([['heart','128'],['chat','14'],['send'],['more']])),
  bottom:o.bottom??`${who('Marina Duarte','@marinaduarte · 2 h')}${caption('Treino longo de hoje no parque. 14 km em ritmo leve. <b>mais</b>')}`});
const base=()=>post();
/* Atalho do Explorar no alto da folha do filtro. */
const explorar=`<button class="fxp" style="position:relative;display:flex;align-items:center;gap:8px;width:100%;min-height:92px;padding:14px 14px 14px 18px;border-radius:18px;overflow:hidden;text-align:left"><span style="flex:1"><b style="display:block;font:600 18px/1.25 Sora,sans-serif">Explorar</b><small style="display:block;margin-top:3px;font-size:13px;line-height:1.35">Conteúdo, desafios, comunidades e pessoas</small></span><i style="flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center">${icon('arrow')}</i></button>`;
const filtro=body=>sheet(base(),{title:'Filtrar por grupo de afinidade',body:[explorar,body],buttons:btn('Aplicar (Tudo)')});
const story=(o={})=>post({img:o.img||'hyrox.jpg',mid:o.mid||'',norail:o.norail,
  top:`<div style="flex:1;display:grid;gap:10px">${line(45)}${who('Rafael Moura','21 h')}</div>`,
  bottom:o.bottom??`<div style="display:flex;justify-content:flex-end;gap:10px">${round('heart','Curtir')}${round('chat','Comentar')}${round('more','Opções')}</div>`});

/* Modo limpo, depois da pinça ou de Ocultar interface: igual no iPhone e no Android.
   O campo de comentário ocupa a faixa do menu escondido; sem comentários, a mídia desce até o fim. */
const limpo=(img,comenta=true)=>`<div class="app" style="padding:0;color:#fff;background:#000"><div style="flex:1;min-height:0;position:relative;background:url(../img/${img}) center/cover #000"><span style="position:absolute;right:12px;bottom:16px">${round('max','Mostrar controles')}</span></div>${comenta?`<div style="flex:none;padding:7px 12px 41px;background:#000"><button style="width:100%;height:44px;border-radius:22px;padding:0 16px;text-align:left;font-size:15px;background:#26282b;color:#b6babf">Adicionar comentário…</button></div>`:''}</div>${chrome()}`;

/* ---------- Comentários ---------- */
const comment=(name,user,when,body,likes,o={})=>`<div style="display:flex;gap:10px;${o.reply?'margin-left:44px':''}"><span class="av" style="width:${o.reply?28:34}px;height:${o.reply?28:34}px;background:rgb(var(--w)/.1);font-size:12px;font-weight:700">${name.split(' ').map(w=>w[0]).join('')}</span><div style="flex:1;min-width:0"><div style="display:flex;flex-wrap:wrap;gap:0 8px;align-items:center;font-size:12.5px;color:var(--mute)"><b style="font-size:14.5px;font-weight:600;color:var(--ink)">${name}</b><span>@${user}</span><span>${when}</span>${o.edited?'<span>editado</span>':''}</div><p style="margin:2px 0 4px;font-size:15px;color:var(--ink)">${body}</p><div style="display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12.5px;font-weight:600;color:var(--mute);align-items:center"><button style="display:inline-flex;gap:5px;align-items:center;min-height:30px${o.liked?';color:var(--red)':''}" aria-label="${o.liked?'Remover curtida do comentário':'Curtir comentário'}">${o.liked?icon('heart').replace('<svg ','<svg style="fill:currentColor" '):icon('heart')}${likes||''}</button><button aria-label="Não gostei do comentário">${thumbsDown}</button><button>Responder</button>${o.mine?'<button>Editar</button><button class="red" style="color:var(--red)">Excluir</button>':'<button>Denunciar</button>'}</div></div></div>`;
const composer=(o={})=>`${o.banner?`<div style="display:flex;align-items:center;justify-content:space-between;font-size:13.5px;color:var(--mute);margin-top:6px"><span>${o.banner}</span><button aria-label="Cancelar">${icon('x')}</button></div>`:''}${o.err?`<small style="color:var(--red);font-weight:600">${o.err}</small>`:''}<div style="display:flex;gap:8px;align-items:center"><div class="search"><input placeholder="${o.ph||'Escreva um comentário...'}" value="${o.value||''}"></div>${round(o.check?'check':'send',o.check?'Salvar edição':'Enviar comentário').replace(glass,'background:rgb(var(--w)/.07);color:var(--ink)')}</div>`;
const list=()=>[comment('Rafael Moura','rafamoura','1 h','Que ritmo bom! Qual foi o percurso?',3),comment('Marina Duarte','marinaduarte','48 min','Volta completa no parque, duas vezes.',1,{reply:true,mine:true}),comment('Bruno Teles','brunoteles','20 min','Partiu junto no próximo sábado.',0,{edited:true})].join('');
const comments=(inner,foot=composer(),title='Comentários (3)')=>sheet(base(),{title:closable(title),body:[`<div style="display:grid;gap:16px">${inner}</div>`,foot]});

/* ---------- Câmera ---------- */
const railCam=(labels=false,extra={})=>`<div style="position:absolute;right:12px;top:118px;display:grid;gap:12px;justify-items:end">${[['cam','Virar câmera'],['zap','Flash'],['clock',extra.timer||'Temporizador'],['timer',extra.dur||'Duração'],['grid',extra.filter||'Filtro'],[labels?up:'down','']].map(([i,l])=>`<span style="display:flex;align-items:center;gap:8px">${labels&&l?`<small style="font-weight:600;text-shadow:0 1px 4px rgba(0,0,0,.6)">${l}</small>`:''}${round(i,l||'Recolher')}</span>`).join('')}</div>`;
const shutter=(rec=false)=>`<button aria-label="${rec?'Parar gravação':'Tirar foto'}" style="width:${rec?64:76}px;height:${rec?64:76}px;border-radius:50%;border:4px solid ${rec?'#ff2d55':'#fff'};display:grid;place-items:center"><i style="width:${rec?26:60}px;height:${rec?26:60}px;border-radius:${rec?7:30}px;background:${rec?'#ff2d55':'#fff'}"></i></button>`;
const shutterRow=(rec)=>`<div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center">${round('dimg','Abrir galeria',48)}${shutter(rec)}<span></span></div>`;
const cam=(o={})=>shot({img:o.img||'bodybuilding.jpg',veil:o.veil??.15,solid:o.solid,top:`${round('x','Fechar',40)}<span style="flex:1"></span>${o.badge||''}`,mid:(o.mid||'')+(o.rail??railCam()),bottom:o.bottom??`${shutterRow()}`});
const draft=(img,time,days,sel)=>`<div class="nitem"><div class="ntop"><em style="width:52px;height:70px;border-radius:12px;flex:none;background:url(../img/${img}) center/cover;display:grid;place-items:end center;color:#fff;font-size:12px;font-style:normal">${time}</em><b>${days}</b>${sel===undefined?'':dot(sel)}</div>${sel===undefined?`<div class="nacts"><button>${icon('pen')}Continuar editando</button><button aria-label="Excluir rascunho" style="flex:none;width:48px;color:var(--red)">${icon('trash')}</button></div>`:''}</div>`;
const drafts=(o={})=>sheet(cam(),{title:'Rascunhos',text:'Salvos com privacidade neste aparelho por 7 dias.',body:[`<div style="display:flex;justify-content:flex-end"><button class="zw">${o.sel?'Cancelar':'Selecionar'}</button></div>`,zb(draft('bodybuilding.jpg','0:24','Disponível por mais 6 dias',o.sel?true:undefined),draft('hyrox.jpg','0:11','Disponível por mais 2 dias',o.sel?false:undefined))],buttons:o.sel?btn('Excluir 1 rascunho',{del:true,icon:'trash'}):'<button class="zw red" style="margin:0 auto;display:flex">Excluir todos</button>'});

/* ---------- Edição de mídia ---------- */
const editor=()=>shot({img:'bodybuilding.jpg',top:`${round('left','Voltar',40)}<span style="flex:1"></span>${pill('Avançar',{on:true})}`,bottom:`<div style="display:flex;justify-content:space-around;font-size:12px">${[['list','Quadro'],['pen','Texto'],['users','Menção'],['dimg','Imagem'],['link','Link'],['sqr','Cortar']].map(([i,l])=>`<span style="display:grid;justify-items:center;gap:4px">${round(i,l)}${l}</span>`).join('')}</div>`});
const textEd=()=>shot({img:'bodybuilding.jpg',veil:.55,top:`${round('x','Fechar',40)}<span style="flex:1"></span>${pill('Concluir',{on:true})}`,mid:'<b style="font:700 30px Sora,sans-serif">Dia de perna</b>'});
const trim=(o={})=>page({title:'Cortar vídeo',body:[thumb('running.jpg',330),`<div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px;margin-top:14px"><span><small style="color:var(--mute);display:block">Início</small><b>00:02</b></span><button aria-label="Reproduzir trecho" style="width:52px;height:52px;border-radius:50%;background:rgb(var(--w)/.1);display:grid;place-items:center">${icon('play')}</button><span style="text-align:right"><small style="color:var(--mute);display:block">Fim</small><b>00:42</b></span></div>`,frames(true),`<div style="display:flex;justify-content:space-between;padding:8px 20px 0;font-size:13px;color:var(--mute);font-variant-numeric:tabular-nums"><span>0:02</span><span>0:40</span></div>`,text('A publicação aceita trechos de até 01:00.',{center:true}),o.err?text(`<span style="color:var(--red)">${o.err}</span>`,{center:true}):''],foot:btn(o.saving?'Cortando…':'Concluir corte',{icon:'check',dis:o.saving})});
const size='Tamanho recomendado: 1080 × 1920 px (9:16)';
const coverPick=(gallery)=>page({title:'Escolher capa',body:[thumb(gallery?'hyrox.jpg':'running.jpg',300),`<div style="margin-top:12px;text-align:center;font-weight:600;font-size:14px">Escolha a primeira mídia</div>`,gap(8),strip(['running.jpg','hyrox.jpg','triathlon.jpg']),text(size,{center:true}),centerChips(['Do vídeo','Da galeria'],gallery?1:0),gallery?text('Esta foto será usada como capa.',{center:true}):[text('Arraste para escolher o melhor momento',{center:true}),frames(),range(35)]],foot:btn('Avançar',{icon:'arrow'})});
const crop=(o={})=>page({title:'Ajustar capa',body:[`<div style="margin:12px 16px 0;aspect-ratio:3/4;border-radius:18px;background:url(../img/hyrox.jpg) center/cover;box-shadow:inset 0 0 0 2px rgb(var(--w)/.35)"></div>`,text(`${icon('move')} Mova e aproxime a imagem para definir o enquadramento.`,{center:true})],foot:btn(o.label||'Salvar')});
const tagSheet=(body,q='')=>sheet(editor(),{title:'Marcar pessoas',body:[OF.people({value:q}),body]});
const zb=(...r)=>`<div class="zb">${r.join('')}</div>`;
const destRow=(t,img,s,on)=>row(t,{s,chevron:false,...(on?{right:icon('check')}:{})}).replace('style="text-align:left">',`style="text-align:left"><em style="width:42px;height:42px;border-radius:10px;background:url(../img/${img}) center/cover"></em>`);
const dest=(body,o={})=>sheet(editor(),{title:o.title||'Escolher oferta',body:[`<div class="search">${icon('search')}<input placeholder="Buscar pelo nome" value="${o.q||''}"></div>`,body]});

/* ---------- Link ---------- */
const linkSheet=(body,o={})=>sheet(editor(),{title:`<span style="display:flex;align-items:center;gap:6px"><button aria-label="Voltar" style="width:44px;height:44px;margin:-8px 0 -8px -12px;display:grid;place-items:center">${icon('left')}</button><span>Link externo</span></span>`,body,buttons:o.buttons||''});
const linkPrev=`<div style="display:flex;justify-content:center"><span style="padding:10px 18px;border-radius:22px;background:linear-gradient(90deg,var(--g1),var(--g2));color:#fff;font-weight:700">Abrir link</span></div>`;
const linkForm=(extra,o={})=>linkSheet([flds(field('Endereço do link',o.url??'https://exemplo.org/estudo-hidratacao',{ph:'https://',err:o.err})),`<div style="display:flex;gap:18px">${o.err?`<button class="zw">${icon('shield')}Verificar link</button>`:''}<button class="zw">${icon('glob')}Domínios permitidos</button></div>`,extra,flds(field('Texto do botão','',{ph:'Abrir link'})),zb(row('Estilo',{v:'Padrão'})),linkPrev],{buttons:btn('Concluir')});
const verified=`<div style="display:flex;gap:8px;align-items:center;font-size:14px">${icon('check')}<span>Link verificado</span></div>`;

/* ---------- Publicar ---------- */
const tabBar=sel=>`<div role="tablist" style="margin:8px 16px 0;min-height:52px;display:flex;border:1px solid rgb(var(--w)/.16);border-radius:26px">${[['Feed',icon('dimg')],['Story',dashed],['My Fit',wide],['Lives',radio]].map(([t,i],n)=>`<button role="tab" aria-selected="${n===sel}" style="flex:1;display:flex;align-items:center;justify-content:center;gap:7px;border-radius:26px;font-size:14px;font-weight:700;border:1.5px solid transparent;${n===sel?'color:var(--ink);background:linear-gradient(var(--card2),var(--card2)) padding-box,linear-gradient(90deg,var(--g1),var(--g2)) border-box':'color:var(--mute)'}"><i style="display:grid;width:18px;height:18px">${i}</i><span>${t}</span></button>`).join('')}</div>`;
const compose=(o={})=>page({title:'Estúdio de postagem',top:o.top||'',body:[tabBar(0),`<div style="display:flex;justify-content:center;margin-top:14px"><button class="zw">${icon('pulse')}Atividade</button></div>`,card16(`<div style="display:flex;gap:12px"><em style="width:92px;height:120px;border-radius:12px;flex:none;background:url(../img/running.jpg) center/cover"></em><div style="flex:1;min-width:0">${flds(textarea('','Treino longo de hoje no parque.',{ph:'Adicione sua legenda...'})).replace('class="fld"','class="fld" style="padding:0;margin:0"')}</div></div>`),o.extra||''],foot:btn('Publicar')});
const audience=(o={})=>[gap(),chips(['Público','Clube'],o.club?1:0),o.club?[`<div style="padding:0 16px;margin-top:14px;font-weight:600">Duração da prévia</div>`,chips(['5 s','10 s','15 s'],0),o.two?chips(['Clube Studio Norte','Clube Marina Duarte'],0):'',text('Só assinantes veem. Quem não assina vê a imagem borrada e a legenda.')]:''];
const banner=(t,actions,busy)=>`<div class="cbx" style="margin:8px 16px 0"><div style="display:flex;align-items:center;gap:12px">${busy?spin():''}<b style="flex:1">${t}</b></div>${actions?`<div style="display:flex;justify-content:flex-end;gap:16px;margin-top:10px">${actions.map(a=>`<button class="zw">${a}</button>`).join('')}</div>`:''}</div>`;
const feedWith=b=>page({head:head(),top:b,body:[media('hyrox.jpg',{ratio:'4/5'})],nav:'home'});

/* ---------- Atividade ---------- */
const actTabs=gap(8)+chipsLine(['Recentes','Anteriores'],0);
const act=body=>page({title:'Escolha uma atividade',body});
const acts=()=>act([actTabs,group('',[row('Corrida no parque',{s:'21 de dez. · 48 min · 8200 m',icon:'pulse'}),row('Força: inferiores',{s:'20 de dez. · 55 min',icon:'dumb'}),row('Pedal matinal',{s:'18 de dez. · 70 min · 24000 m',icon:'bike'})])]);
const art=(panel,sel=0,o={})=>page({head:bar('Atividade',{right:`<button class="zw" style="width:auto;display:inline-flex;flex-direction:row;white-space:nowrap;margin-right:12px">${icon('down')}Salvar</button>`}),body:[thumb('triathlon.jpg',o.h||280,`<button aria-label="Prévia em tela cheia" style="position:absolute;top:8px;right:8px;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;${glass}">${icon('pinch')}</button>${o.over||`<div style="position:absolute;left:10px;right:10px;bottom:10px;text-align:left;text-shadow:0 1px 6px rgba(0,0,0,.7)"><b style="font:700 22px Sora,sans-serif">8,2 km</b><div style="font-size:11.5px;line-height:1.35">48 min · Corrida no parque</div></div>`}`),tabs(['Modelo','Ajustes','Fundo','Destaques'].slice(0,o.picks?4:3),sel),panel,o.err?text('<span style="color:var(--red)">Não foi possível preparar a atividade. Tente outro arquivo ou treino.</span>',{center:true}):''],foot:`<div style="display:grid;gap:8px">${btn('Compartilhar',{sec:true,icon:'share'})}<div style="display:flex;gap:8px;align-items:center"><button aria-label="Remover atividade" style="width:50px;height:50px;border-radius:25px;background:rgb(var(--w)/.07);display:grid;place-items:center;flex:none;color:var(--red)">${icon('trash')}</button><div style="flex:1">${btn('Usar no Estúdio')}</div></div></div>`});
const swatches=`<div style="display:flex;gap:12px;justify-content:center;margin-top:12px">${[['Original','linear-gradient(90deg,var(--g1),var(--g2))'],['Branco','#fff'],['Preto','#000']].map(([l,c],n)=>`<button aria-label="${l}" aria-pressed="${n===0}" style="width:34px;height:34px;border-radius:50%;background:${c};border:2px solid ${n===0?'var(--ink)':'var(--star)'}"></button>`).join('')}</div>`;

/* ---------- Curso ---------- */
const offer='Corrida do zero aos 10 km';
const cList=body=>page({title:'Montar conteúdo',body});
const courses=()=>cList([group('',[row('Novo curso',{icon:'plus'})]),group('Cursos disponíveis',[item(offer,{tag:'Publicado'})]),...[['Mobilidade para quem senta muito','Rascunho'],['Força básica em casa','Arquivado']].map(([n,tag])=>pad(zb(item(n,{tag}))))]);
const nameDlg=(bg,title,label,value,err)=>sheet(bg,{title,body:flds(field(label,value,{err})),buttons:[btn('Salvar'),btn('Cancelar',{sec:true})]});
const areaTabs=sel=>tabs(['Aulas','Apresentação','Revisão'],sel);
const editorC=(sel,body,o={})=>page({title:offer,body:[o.busy?progress(60):'',areaTabs(sel),o.dirty?`<div style="text-align:center;margin-top:12px"><button class="zw">Apresentação com alterações não salvas</button></div>`:'',body],foot:o.foot});
const lessonRow=(t,s,i)=>`<div class="zr" style="text-align:left"><em>${icon(i)}</em><span style="flex:1"><b>${t}</b><small>${s}</small></span><button aria-label="Menu">${icon('more')}</button></div>`;
const module=(t,n,ls)=>`<section class="zg"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px"><h2 style="margin:0">${t} <small style="color:var(--mute);font-weight:500">${n}</small></h2><button aria-label="Menu">${icon('more')}</button></div><div class="zb">${ls.join('')}${row('Adicionar aula',{icon:'plus',chevron:false})}</div></section>`;
const lessons=()=>editorC(0,[module('Semana 1','2 aulas',[lessonRow('Como começar','Vídeo vertical · 1 pergunta','vid'),lessonRow('Aquecimento','Áudio','flame')]),module('Semana 2','1 aula',[lessonRow('Planilha de ritmo','Documento','file')]),pad(btn('Novo módulo',{sec:true,icon:'plus'}))]);
const present=(o={})=>editorC(1,[o.cover??`${media('running.jpg')}${pad(btn('Trocar capa',{sec:true}))}${text('JPG, PNG ou WebP de até 30 MB. O tamanho é ajustado automaticamente.')}${text('A capa é salva assim que você toca em Salvar capa.')}`,fields(field('Nome do curso',offer),textarea('Descrição curta','Saia do sofá e complete seus primeiros 10 km.')),group('',[toggle('Sequência obrigatória',true),toggle('Comentários',true),toggle('Incluído no Clube',false)]),o.dirty?pad(btn('Salvar alterações')):''],{dirty:o.dirty});
const review=(ready)=>editorC(2,[text('Saia do sofá e complete seus primeiros 10 km.',{mute:false}),group('',[row(ready?'Pronto para publicar':'Falta completar',{s:'Rascunho',icon:ready?'check':'clock',chevron:false}),...(ready?[]:[row('Pelo menos uma aula',{icon:'alert'}),row('Módulo sem aulas: Semana 3',{icon:'alert'}),row('Aula sem conteúdo: Alongamento',{icon:'alert'})])]),stat([['42','alunos'],['11','concluíram']]).replace('class="cbx" style="','class="cbx" style="margin:12px 16px 0;'),group('Avaliações das aulas',[row('Como começar',{s:'4,8/5 · 12 avaliações',icon:'flame',chevron:false}),row('Aquecimento',{s:'4,6/5 · 9 avaliações',icon:'flame',chevron:false})])],{foot:btn('Publicar',{icon:'send',dis:!ready})});
const stepBar=(n)=>`<div style="padding:0 20px;margin-top:8px"><div style="display:flex;gap:5px">${[0,1,2,3].map(i=>`<i style="flex:1;height:4px;border-radius:2px;background:${i<=n?'linear-gradient(90deg,var(--g1),var(--g2))':'rgb(var(--w)/.12)'}"></i>`).join('')}</div><small style="display:block;margin-top:8px;color:var(--mute)">${['Aula','Mídia','Complementos','Revisão'][n]} · ${n+1} de 4</small></div>`;
const lesson=(n,body,title='Nova aula')=>page({title,body:[stepBar(n),body],foot:`<div style="display:flex;gap:8px">${n?`<div style="flex:33">${btn('Voltar',{sec:true})}</div>`:''}<div style="flex:67">${btn(n===3?'Salvar aula':'Continuar')}</div></div>`});
const formats=sel=>`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 16px">${[['Vertical','9:16',20,34],['Horizontal','16:9',46,26]].map(([l,r,w,h],n)=>`<button role="radio" aria-checked="${n===sel}" style="display:grid;justify-items:center;gap:6px;padding:14px;border-radius:18px;background:var(--card);border:2px solid ${n===sel?'var(--g1)':'var(--line)'}"><i style="width:${w}px;height:${h}px;border:2px solid var(--ink);border-radius:5px"></i><b>${l}</b><small style="color:var(--mute)">${r}</small></button>`).join('')}</div>`;
const sec=t=>`<div style="padding:0 16px;margin:22px 0 10px;font:600 16.5px Sora,sans-serif">${t}</div>`;
const material=(t,s,dl)=>`<div class="zr" style="text-align:left"><em>${icon('clip')}</em><span style="flex:1"><b>${t}</b><small>${s}</small></span><button aria-label="Remover ${t}">${icon('trash')}</button></div>${dl?row(`Download · ${dl}`,{icon:'down'}):''}`;
const mediaStep=(o={})=>lesson(1,[sec('Formato do vídeo'),formats(0),o.same?text(`${icon('check')} Mesmo formato da aula anterior`):'',sec('Vídeo'),o.video?`${thumb('running.jpg',260,pill(o.sending?spin():'Trocar vídeo'))}<div style="display:flex;justify-content:center;align-items:center;gap:10px;margin-top:8px;color:var(--mute);font-size:13.5px">como-comecar.mp4 · 2:14<button aria-label="Remover como-comecar.mp4">${icon('trash')}</button></div>`:`<button aria-label="Enviar vídeo" style="display:grid;place-content:center;justify-items:center;gap:8px;margin:0 auto;height:260px;aspect-ratio:9/16;border-radius:18px;border:2px dashed var(--star);font-weight:600">${o.sending?spin():up+'Enviar vídeo'}</button>`,sec('Materiais da aula'),pad(zb(o.video?material('Planilha de ritmo','planilha-ritmo.pdf','Imediatamente'):'',row('Enviar arquivo',{icon:'plus',chevron:false})))]);
const step0=(o={})=>lesson(0,fields(field('Nome da aula',o.name??'Como começar',{err:o.err}),textarea('Resumo','O que você precisa antes do primeiro treino.').replace('rows="4"','rows="2"'),textarea('Texto da aula','Escolha um tênis confortável e comece devagar.')),o.title);
const step2=(o={})=>lesson(2,group('Da plataforma',[...(o.none?[]:[`<div class="zr" style="text-align:left"><em>${icon('dumb')}</em><span style="flex:1"><b>Força: inferiores</b><small>Treino</small></span><button aria-label="Remover">${icon('trash')}</button></div>`]),row('Treino',{icon:'plus',chevron:false}),row('Programa de treinos',{icon:'plus',chevron:false}),row('Protocolo',{icon:'plus',chevron:false}),row('Dieta',{icon:'plus',chevron:false}),row('Exercício',{icon:'plus',chevron:false})]));
const settings=()=>group('Ajustes da aula',[row('Liberar após',{v:'Na hora'}),row('Pré-requisito',{v:'Nenhum'}),row('Comentários',{v:'Como no curso'}),toggle('Transcrição',true)]);
const quizHead=(on)=>group('Quiz',on?[toggle('Obrigatório para concluir',true)]:[]);
const step3=()=>lesson(3,[card16('<b style="font:600 18px Sora,sans-serif">Como começar</b><p style="margin:8px 0 0">O que você precisa antes do primeiro treino.</p><p style="margin:8px 0 0;color:var(--mute)">Escolha um tênis confortável e comece devagar.</p>'),group('',[row('Planilha de ritmo',{s:'planilha-ritmo.pdf',icon:'file',chevron:false}),row('Força: inferiores',{s:'Treino',icon:'dumb',chevron:false}),toggle('Aula de amostra',false),toggle('Conta para a conclusão',true)]),group('Quiz',[row('Nova pergunta',{icon:'plus',chevron:false})]),settings()]);
const quiz=()=>lesson(3,[quizHead(true),`<div style="padding:0 16px;margin-top:14px;font-weight:600">Nota mínima: 70%</div>`,range(70),`<div class="cbx" style="margin:12px 16px 0"><div style="display:flex;justify-content:space-between;align-items:center"><b>Pergunta 1</b><button aria-label="Remover">${icon('trash')}</button></div></div>`,fields(field('Pergunta','Qual é o ritmo do primeiro treino?')),`<div style="padding:0 16px">${['Leve','Máximo','Tiro'].map((t,n)=>`<div style="display:flex;align-items:flex-end;gap:10px;margin-top:12px"><i role="radio" aria-checked="${n===0}" style="margin-bottom:14px;width:22px;height:22px;border-radius:50%;flex:none;border:${n===0?'7px solid var(--g1)':'2px solid var(--star)'}"></i><div style="flex:1">${flds(field(`Opção ${n+1}`,t))}</div>${`<button aria-label="Remover" style="min-width:32px;height:50px">${icon('x')}</button>`}</div>`).join('')}<button class="zw" style="margin-top:12px">${icon('plus')}Nova opção</button></div>`,fields(field('Explicação','Começar leve ajuda a completar o treino.')),pad(btn('Nova pergunta',{sec:true,icon:'plus'}))]);
const picker=body=>sheet(step2(),{title:'Treino',body:[`<div class="search">${icon('search')}<input placeholder="Buscar"></div>`,body]});
const dlSheet=(o={})=>sheet(mediaStep({video:true}),{title:'planilha-ritmo.pdf',body:[zb(toggle('Permitir download',o.allow!==false)),o.allow===false?'':options([['Imediatamente'],['Após um prazo']],o.sched?1:0),o.sched?flds(field('Prazo em dias',o.err?'0':'7',{type:'number',hint:'O prazo começa quando a pessoa ganha acesso.',err:o.err})):'',o.need?text('Este formato precisa de download para ser aberto.'):''],buttons:btn('Salvar')});
const sendToast=t=>toast(mediaStep(),t);

const optsMine=['Ocultar interface|eye','Alterar texto|pen','Alterar capa|dimg','Desativar comentários|chat','Excluir publicação|trash|1'];
const act2=l=>l.map(s=>{const [t,i,r]=s.split('|');return[t,i,!!r]});
const likeRow=(n,s,av)=>row(n,{s,av});
const shareRow=(n,u,av,on)=>row(n,{s:'@'+u,av,right:`<i style="width:24px;height:24px;border-radius:50%;display:grid;place-items:center;border:2px solid ${on?'var(--g1)':'var(--star)'};${on?'background:var(--g1);color:#fff':''}">${on?icon('check'):''}</i>`});
const share=(body,o={})=>sheet(base(),{title:'Compartilhar',body:[`<div style="display:flex;gap:8px"><div style="flex:1;min-width:0">${OF.people({value:o.q||''})}</div>${`<button aria-label="Compartilhar fora do OnlyFit" style="width:48px;height:48px;flex:none;border-radius:12px;background:rgb(var(--w)/.07);display:grid;place-items:center">${icon('ext')}</button>`}</div>`,body],buttons:btn(o.n?`Enviar (${o.n})`:'Enviar',{dis:!o.n})});
const likes=(body)=>sheet(base(),{title:'128 curtidas',body});
const videoCover=(o={})=>page({title:'Alterar capa',body:[thumb(o.gallery?'hyrox.jpg':'running.jpg',300),centerChips(['Vídeo 1','Vídeo 2'],0),centerChips(['Do vídeo','Da galeria'],o.gallery?1:0),text(size,{center:true}),o.gallery?'':[`<div style="padding:0 16px;margin-top:14px;display:flex;justify-content:space-between;font-weight:600"><span>Escolha o momento</span><span>3.2 s</span></div>`,range(30)],o.err?text(`<span style="color:var(--red)">${o.err}</span>`,{center:true}):''],foot:btn(o.saving?'Salvando…':'Salvar capa',{icon:'check',dis:o.saving})});

OF.area({id:'feed',title:'Feed, Estúdio e criação de curso',groups:[
{g:'Feed e Stories',s:[
 ['feed-vazio','Feed vazio sem filtro','feed_screen.dart:1321',()=>page({head:head(),body:empty('Nada por aqui ainda','Descubra profissionais e conteúdos.','Explorar'),nav:'home'})],
 ['feed-carregando','Feed carregando','feed_states.dart:7',()=>`<div class="app" style="padding-top:0;background:var(--card)"><div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;gap:12px;padding:0 14px 70px"><div style="display:flex;align-items:center;gap:12px"><i style="width:48px;height:48px;border-radius:50%;background:rgb(var(--w)/.1)"></i><i style="width:160px;height:16px;border-radius:8px;background:rgb(var(--w)/.1)"></i></div><i style="height:12px;border-radius:6px;background:rgb(var(--w)/.1)"></i><i style="width:210px;height:12px;border-radius:6px;background:rgb(var(--w)/.1)"></i></div></div>${CHROME()}`],
 ['feed-erro','Feed com erro','feed_states.dart:59',()=>page({head:head(),body:error('Algo deu errado. Tente novamente.',''),nav:'home'})],
 ['filtro-carregando','Filtro de grupos carregando','affinity_filter_sheet.dart:143',()=>filtro(loading())],
 ['filtro-erro','Filtro de grupos com falha','affinity_filter_sheet.dart:143',()=>filtro('<div style="text-align:center"><button class="zw">Tentar carregar novamente</button></div>')],
 ['publicacao-aberta','Publicação aberta pelas notificações','feed_screen.dart:847',()=>post({top:`${round('left','Voltar às notificações',40)}<span style="flex:1"></span>`})],
 ['aviso-publicacao-indisponivel','Aviso: publicação indisponível','feed_screen.dart:249',()=>toast(base(),'Esta publicação não está mais disponível. Ela pode ter sido excluída ou você não tem permissão para vê-la.')],
 ['aviso-story-indisponivel','Aviso: story indisponível','feed_screen.dart:249',()=>toast(story(),'Este story não está mais disponível.')],
 ['perfil-feed-vazio','Feed do perfil: publicação indisponível','profile_feed_screen.dart:357',()=>page({title:'',body:empty('Publicação indisponível','Este conteúdo pode ter sido removido pelo profissional.')})],
 ['perfil-feed-erro','Feed do perfil: erro','profile_feed_screen.dart:357',()=>page({title:'',body:error('Algo deu errado. Tente novamente.','')})],
 ['perfil-feed','Feed do perfil (voltar ao perfil)','profile_feed_screen.dart:341',()=>post({nav:'perf',top:`${round('left','Voltar ao perfil',40)}<span style="flex:1"></span>`})],
 ['explorar-feed','Post aberto pelo Explorar','explore_feed_screen.dart:341',()=>post({nav:'exp',top:`${round('left','Voltar ao Explorar',40)}<span style="flex:1"></span>`})],
 ['clube-post-entrar','Post do Clube bloqueado: entrar','club_locked_post.dart:155',()=>post({veil:.68,norail:true,mid:`<span style="color:#f0c67c">${icon('crown')}</span><b style="font:600 19px Sora,sans-serif">Conteúdo exclusivo do Clube</b>${pill('Entrar para o Clube ›',{on:true,icon:'crown'})}`})],
 ['clube-post-ver','Post do Clube bloqueado: ver o Clube','club_locked_post.dart:140',()=>post({veil:.68,norail:true,mid:`<span style="color:#f0c67c">${icon('crown')}</span><b style="font:600 19px Sora,sans-serif">Conteúdo exclusivo do Clube</b>${pill('Ver o Clube',{on:true})}`})],
 ['clube-story','Story do Clube bloqueado','club_locked_story.dart:17',()=>story({norail:true,mid:`<span style="position:relative;width:96px;height:96px;border-radius:50%;border:3px solid #f0c67c;display:grid;place-items:center">${icon('user')}<i style="position:absolute;right:0;bottom:0;width:32px;height:32px;border-radius:50%;background:#000;display:grid;place-items:center">${icon('lock')}</i></span><b style="font:600 19px Sora,sans-serif">Exclusivo do Clube de Rafael</b><small>@rafamoura</small>`,bottom:''})],
 ['oferta-faixa','Faixa de oferta no post','feed_post_card.dart:1640',()=>post({bottom:`${who('Marina Duarte','@marinaduarte · 2 h')}${caption('Treino longo de hoje no parque.')}<div style="display:flex;align-items:center;gap:10px;padding:8px;border-radius:14px;text-align:left;${glass};border:1px solid rgba(44,180,152,.55)"><em style="width:34px;height:34px;border-radius:7px;background:url(../img/running.jpg) center/cover;flex:none"></em><span style="flex:1"><b style="display:block;font-size:14px">${offer}</b><small style="opacity:.7">Curso · R$ 89,00</small></span><button aria-label="Fechar oferta">${icon('x')}</button></div>`})],
 ['oferta-rapida','Oferta rápida: ver oferta e comprar','media_link_actions.dart:101',()=>sheet(base(),{body:[media('running.jpg').replace('margin:12px 16px 0;',''),`<small style="color:var(--mute)">Curso · Studio Norte</small><b style="font:600 20px Sora,sans-serif">${offer}</b><b style="font-size:18px">R$ 89,00</b><p style="margin:0">Oito semanas para completar seus primeiros 10 km.</p>`],buttons:btn('Ver oferta e comprar')})],
 ['oferta-fisica','Oferta rápida: produto físico','media_link_actions.dart:161',()=>sheet(base(),{title:'Garrafa térmica Studio Norte',buttons:btn('Ver oferta e comprar')})],
 ['oferta-indisponivel','Oferta rápida indisponível','media_link_actions.dart:143',()=>sheet(base(),{body:empty('Esta oferta não está disponível agora.')})],
 ['estudo-ia','A IA descomplicou este artigo','media_link_actions.dart:316',()=>sheet(base(),{title:`<span style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span>A IA descomplicou este artigo</span><button aria-label="Fechar">${icon('x')}</button></span>`,body:['<b>Hidratação e desempenho em corridas longas</b>',`<small style="color:var(--mute)">${icon('file')} Revista de Ciência do Esporte</small>`,'<small style="color:var(--mute)">Baseada apenas no resumo do artigo, não na análise do texto completo.</small>','<p style="margin:0">Beber água aos poucos durante o treino ajudou os corredores a manter o ritmo nas partes finais.</p>'],buttons:btn('Ler artigo original no Revista de Ciência do Esporte',{sec:true,icon:'ext'}).replace('<button ','<button style="padding:10px 18px;line-height:1.35" ')})],
 ['estudo-indisponivel','Explicação do estudo indisponível','media_link_actions.dart:379',()=>sheet(base(),{title:'A IA descomplicou este artigo',body:empty('A explicação não está disponível agora.','','Tentar novamente'),buttons:btn('Ler artigo original',{sec:true,icon:'ext'})})],
 ['aviso-link','Aviso: não foi possível abrir o link','media_link_actions.dart:77',()=>toast(base(),'Não foi possível abrir o link.')],
 ['tela-cheia','Vídeo em tela cheia','fullscreen_media.dart:296',()=>shot({img:'triathlon.jpg',top:`${round('x','Sair da tela cheia')}<span style="flex:1"></span>${round('vol','Desativar som')}`,bottom:line(35)})],
 ['tela-cheia-erro','Tela cheia: erro no vídeo','fullscreen_media.dart:572',()=>shot({solid:'#000',top:round('x','Sair da tela cheia'),mid:`${icon('vid')}${pill('Tentar novamente',{icon:'undo'})}`})],
 ['zoom-pinca','Depois da pinça','clean_mode_comment_bar.dart',()=>limpo('corrida_female.webp')],
 ['interface-oculta','Interface oculta','clean_mode_comment_bar.dart',()=>limpo('bodybuilding.jpg')],
 ['interface-oculta-sem-comentarios','Interface oculta: comentários desativados','feed_post_card.dart',()=>limpo('corrida_female.webp',false)],
 ['player-carregando','Player carregando','feed_video_player.dart:870',()=>post({mid:spin()})],
 ['player-erro','Player: erro','feed_video_player.dart:904',()=>post({mid:`${icon('vid')}${pill('Tentar novamente',{icon:'undo'})}`})],
 ['player-repetir','Player: repetir','feed_video_player.dart:836',()=>post({mid:pill('Repetir',{icon:'undo'})})],
 ['player-progresso','Player: barra de progresso','feed_video_player.dart:934',()=>post({bottom:`${who('Marina Duarte','@marinaduarte · 2 h')}${line(42,7)}`})],
 ['legenda-recolhida','Legenda recolhida','post_caption.dart:84',()=>post({bottom:`${who('Marina Duarte','@marinaduarte · 2 h')}${caption('Treino longo de hoje no parque. 14 km em ritmo leve, com hidratação a cada… <b>mais</b>')}`})],
 ['legenda-expandida','Legenda expandida','post_caption.dart:146',()=>post({veil:.5,bottom:`${who('Marina Duarte','@marinaduarte · 2 h')}${caption('Treino longo de hoje no parque. 14 km em ritmo leve, com hidratação a cada 3 km. No fim, dez minutos de mobilidade para soltar o quadril. Próximo sábado tem mais. <b>menos</b>')}`})],
 ['publicacao-excluida','Publicação excluída','feed_post_card.dart:1704',()=>shot({solid:'#000',mid:`${icon('trash')}<span style="opacity:.6">Publicação excluída</span>`})],
 ['story-excluido','Story excluído','story_group_card.dart:1419',()=>shot({solid:'#000',mid:`${icon('trash')}<span style="opacity:.6">Story excluído</span>`})],
 ['story-pausado','Story pausado','story_group_card.dart:914',()=>story({mid:round('play','Story pausado',72)})],
 ['story-erro-midia','Story: erro de mídia','story_group_card.dart:839',()=>story({img:'hyrox.jpg',mid:`${icon('dimg')}${pill('Tentar novamente',{icon:'undo'})}`})],
]},
{g:'Comentários, curtidas e envio',s:[
 ['comentarios','Comentários','comments_sheet.dart:428',()=>comments(list())],
 ['comentarios-vazio','Comentários vazio','comments_sheet.dart:546',()=>comments(empty('Seja a primeira pessoa a comentar.'),composer(),'Comentários')],
 ['comentarios-carregando','Comentários carregando','comments_sheet.dart:537',()=>comments(loading(),composer(),'Comentários')],
 ['comentarios-erro','Comentários com erro','comments_sheet.dart:541',()=>comments(empty('Não foi possível carregar os comentários.','','Tentar novamente'),composer(),'Comentários')],
 ['comentarios-indisponivel','Comentário não está mais disponível','comments_sheet.dart:569',()=>comments(`<small style="color:var(--mute)">Este comentário não está mais disponível.</small>${list()}`)],
 ['comentario-responder','Responder comentário','comments_sheet.dart:459',()=>comments(list(),composer({banner:'Respondendo a @rafamoura',ph:'Responder a @rafamoura...'}))],
 ['comentario-editar','Editar comentário','comments_sheet.dart:465',()=>comments(list(),composer({banner:'Editando comentário',value:'Volta completa no parque, duas vezes.',check:true}))],
 ['comentario-enviar-erro','Comentários: falha ao enviar','comments_sheet.dart:369',()=>comments(list(),composer({value:'Boa!',err:'Não foi possível enviar. Tente novamente.'}))],
 ['comentario-curtido','Comentários: curtir e avaliar','comments_sheet.dart:863',()=>comments(comment('Rafael Moura','rafamoura','1 h','Que ritmo bom! Qual foi o percurso?',4,{liked:true}))],
 ['comentario-denuncia-enviada','Aviso: denúncia de comentário enviada','comments_sheet.dart:723',()=>toast(comments(list()),'Denúncia enviada para análise.')],
 ['comentario-excluir','Excluir comentário','comments_sheet.dart:247',()=>confirm(comments(list()),{title:'Excluir comentário',text:'Excluir este comentário?',ok:'Excluir',cancel:'Cancelar'})],
 ['comentario-excluir-respostas','Excluir comentário com respostas','comments_sheet.dart:242',()=>confirm(comments(list()),{title:'Excluir comentário',text:'Excluir este comentário e as 2 respostas?',ok:'Excluir',cancel:'Cancelar'})],
 ['curtidas','Curtidas','post_likes_sheet.dart:17',()=>likes([zb(likeRow('Rafael Moura','@rafamoura','RM'),likeRow('Studio Norte','','SN'),likeRow('Bruno Teles','@brunoteles','BT')),'<div style="text-align:center"><button class="zw">Ver mais</button></div>'])],
 ['curtidas-vazio','Curtidas vazio','post_likes_sheet.dart:127',()=>sheet(base(),{title:'0 curtidas',body:empty('Ainda não há curtidas nesta publicação.')})],
 ['curtidas-carregando','Curtidas carregando','post_likes_sheet.dart:98',()=>sheet(base(),{body:loading()})],
 ['curtidas-erro','Curtidas com erro','post_likes_sheet.dart:99',()=>sheet(base(),{body:btn('Tentar novamente',{sec:true,icon:'undo'})})],
 ['compartilhar','Compartilhar publicação','post_share_sheet.dart:31',()=>share([zb(shareRow('Rafael Moura','rafamoura','RM',true),shareRow('Bruno Teles','brunoteles','BT',true),shareRow('Lia Prado','liaprado','LP')),'<div style="text-align:center"><button class="zw">Carregar mais</button></div>'],{n:2})],
 ['compartilhar-carregando','Compartilhar: carregando','post_share_sheet.dart:322',()=>share(loading())],
 ['compartilhar-erro','Compartilhar: erro','post_share_sheet.dart:323',()=>share(empty('Não foi possível carregar as contas seguidas.','','Tentar novamente'))],
 ['compartilhar-sem-seguidos','Compartilhar: nenhuma conta seguida','post_share_sheet.dart:335',()=>share(empty('Nenhuma conta seguida.'))],
 ['compartilhar-sem-resultado','Compartilhar: busca sem resultado','post_share_sheet.dart:338',()=>share(empty('Nenhuma conta seguida encontrada.'),{q:'zeca'})],
 ['compartilhar-letra','Compartilhar: digite mais uma letra','post_share_sheet.dart:332',()=>share(empty('Digite mais uma letra.'),{q:'z'})],
]},
{g:'Opções, denúncia e avisos',s:[
 ['post-opcoes','Opções da minha publicação','feed_post_card.dart:482',()=>menu(base(),'Opções da publicação',act2(optsMine))],
 ['post-opcoes-outro','Opções de publicação de outra pessoa','feed_post_card.dart:573',()=>menu(base(),'Opções da publicação',act2(['Ocultar interface|eye','Denunciar publicação|flag|1','Bloquear @marinaduarte|userx|1']))],
 ['post-bloquear','Bloquear (publicação)','feed_post_card.dart:627',()=>confirm(base(),{title:'Bloquear @marinaduarte?',text:'Vocês deixarão de se seguir e o conteúdo dessa pessoa não aparecerá para você.',ok:'Bloquear',cancel:'Cancelar'})],
 ['post-alterar-texto','Alterar texto da publicação','feed_post_card.dart:1610',()=>sheet(base(),{title:'Alterar texto',text:'Atualize a legenda exibida na sua publicação.',body:flds(textarea('','Treino longo de hoje no parque.',{ph:'Escreva uma legenda'})),buttons:[btn('Salvar'),btn('Cancelar',{sec:true})]})],
 ['post-excluir','Excluir publicação','feed_post_card.dart:698',()=>confirm(base(),{title:'Excluir publicação?',text:'Essa ação é permanente e também remove curtidas e comentários vinculados.',ok:'Excluir',cancel:'Cancelar'})],
 ['post-capa','Alterar capa de vídeo publicado','post_video_cover_editor_screen.dart:86',()=>videoCover()],
 ['post-capa-galeria','Alterar capa: da galeria','post_video_cover_editor_screen.dart:423',()=>videoCover({gallery:true})],
 ['post-capa-erro','Alterar capa: falha','post_video_cover_editor_screen.dart:466',()=>videoCover({err:'Não foi possível alterar a capa agora.'})],
 ['story-opcoes','Opções do meu story','story_group_card.dart:445',()=>menu(story(),'Opções do story',act2(['Alterar texto|pen','Desativar comentários|chat','Tornar um feed|vid','Excluir publicação|trash|1']))],
 ['story-opcoes-outro','Denunciar story (opções)','story_group_card.dart:520',()=>menu(story(),'',act2(['Denunciar story|flag|1','Bloquear @rafamoura|userx|1']))],
 ['story-bloquear','Bloquear (story)','story_group_card.dart:563',()=>confirm(story(),{title:'Bloquear @rafamoura?',text:'Vocês deixarão de se seguir e o conteúdo dessa pessoa não aparecerá para você.',ok:'Bloquear',cancel:'Cancelar'})],
 ['story-alterar-texto','Alterar texto do story','story_group_card.dart:1336',()=>sheet(story(),{title:'Alterar texto',body:flds(textarea('','Aquecendo!',{ph:'Escreva um texto'})),buttons:[btn('Salvar'),btn('Cancelar',{sec:true})]})],
 ['story-excluir','Excluir story','story_group_card.dart:637',()=>confirm(story(),{title:'Excluir story?',text:'Essa ação é permanente e remove este story da sequência.',ok:'Excluir',cancel:'Cancelar'})],
 ['aviso-curtir','Aviso: não foi possível curtir','feed_post_card.dart:412',()=>toast(base(),'Não foi possível curtir agora.')],
 ['aviso-seguir','Aviso: não foi possível seguir','feed_post_card.dart:412',()=>toast(base(),'Não foi possível seguir agora.')],
 ['aviso-enviado','Aviso: enviado no OnlyFit','feed_post_card.dart:467',()=>toast(base(),'Enviado no OnlyFit')],
 ['aviso-compartilhada','Aviso: publicação compartilhada','feed_post_card.dart:468',()=>toast(base(),'Publicação compartilhada')],
 ['aviso-denuncia','Aviso: denúncia enviada','feed_post_card.dart:622',()=>toast(base(),'Denúncia enviada. Obrigado por ajudar a comunidade.')],
 ['aviso-capa','Aviso: capa atualizada','feed_post_card.dart:688',()=>toast(base(),'Capa atualizada.')],
 ['aviso-falha','Aviso: não foi possível concluir','story_group_card.dart:708',()=>toast(story(),'Não foi possível concluir. Tente novamente.')],
 ['aviso-story-estudio','Aviso: story não abre no estúdio','story_group_card.dart:605',()=>toast(story(),'Não foi possível abrir este story no estúdio.')],
]},
{g:'Criar: entrada e câmera',s:[
 ['criar-menu','Menu do +','feed_screen.dart:786',()=>menu(base(),'',act2(['Criar post|dimg','Compartilhar atividade|pulse']))],
 ['camera-controles','Câmera: controles e temporizador','camera_side_rail.dart:81',()=>cam({rail:railCam(true)})],
 ['camera-temporizador','Câmera: temporizador escolhido','camera_side_rail.dart:80',()=>cam({rail:railCam(true,{timer:'Temporizador · 3s'})})],
 ['camera-duracao','Câmera: duração escolhida','camera_side_rail.dart:89',()=>cam({rail:railCam(true,{dur:'Duração · 15s'})})],
 ['camera-contagem','Câmera: contagem regressiva','camera_countdown_overlay.dart:29',()=>cam({veil:.35,rail:'',mid:'<b style="font:800 96px Sora,sans-serif">3</b>',bottom:`${shutterRow()}`})],
 ['camera-gravando','Câmera: gravando','camera_recording_controls.dart:72',()=>cam({rail:'',badge:'<span style="display:inline-block;padding:6px 14px;border-radius:16px;background:#ff2d55;color:#fff;font-weight:700">0:08 / 0:15</span>',bottom:`<div style="display:flex;justify-content:center">${shutter(true)}</div>`})],
 ['camera-filtros','Câmera: filtros','camera_filter_tray.dart:11',()=>cam({rail:railCam(true),bottom:`<div style="border-radius:18px;padding:12px;${glass}"><div style="display:flex;justify-content:space-between;align-items:center"><b>Filtros</b><button style="font-weight:600">Limpar</button></div><div style="display:flex;gap:8px;justify-content:space-between;margin-top:10px">${['Original','P&B','Vívido','Quente','Frio'].map((f,n)=>`<span style="display:grid;justify-items:center;gap:4px;font-size:12px"><em style="width:48px;height:48px;border-radius:50%;background:url(../img/bodybuilding.jpg) center/cover;border:2px solid ${n===0?'var(--g1)':'transparent'};filter:${['none','grayscale(1)','saturate(1.8)','sepia(.5)','hue-rotate(25deg)'][n]}"></em>${f}</span>`).join('')}</div></div>${shutterRow()}`})],
 ['camera-com-rascunhos','Câmera: atalho de rascunhos','camera_drafts_sheet.dart:44',()=>cam({bottom:`<div style="display:flex;justify-content:center">${pill('Rascunhos (2)',{icon:'vid'})}</div>${shutterRow()}`})],
 ['rascunhos','Rascunhos','camera_drafts_sheet.dart:74',()=>drafts()],
 ['rascunhos-selecionar','Rascunhos: selecionar','camera_drafts_sheet.dart:248',()=>drafts({sel:true})],
 ['rascunho-excluir','Excluir rascunho','camera_drafts_sheet.dart:107',()=>confirm(drafts(),{title:'Excluir rascunho?',text:'Este vídeo será excluído permanentemente deste aparelho.',ok:'Excluir',cancel:'Cancelar'})],
 ['rascunho-excluir-erro','Aviso: não foi possível excluir o rascunho','camera_drafts_sheet.dart:140',()=>toast(drafts(),'Não foi possível excluir o rascunho. Tente novamente.')],
 ['camera-abrindo','Câmera abrindo','studio_camera_screen.dart:1790',()=>cam({solid:'#111214',rail:'',mid:spin()})],
 ['camera-indisponivel','Câmera indisponível','studio_camera_screen.dart:2016',()=>cam({solid:'#111214',rail:'',mid:`${icon('cam')}<span style="opacity:.75">Câmera indisponível.</span>${pill('Tentar novamente',{on:true})}`})],
 ['camera-sem-permissao','Câmera sem permissão','studio_camera_screen.dart:2016',()=>cam({solid:'#111214',rail:'',mid:`${icon('cam')}<span style="opacity:.75">O acesso à câmera está desativado. Libere a permissão nos ajustes do aparelho.</span>${pill('Tentar novamente',{on:true})}`})],
 ['camera-preparando-video','Câmera: protegendo o vídeo','studio_camera_screen.dart:2089',()=>cam({veil:.65,rail:'',mid:`${spin()}<b>Protegendo seu vídeo…</b>`,bottom:''})],
 ['camera-preparando-foto','Câmera: preparando a foto','studio_camera_screen.dart:2096',()=>cam({veil:.65,rail:'',mid:`${spin()}<b>Preparando…</b>`,bottom:''})],
 ['video-nao-verificado','Não foi possível verificar o vídeo','studio_camera_screen.dart:1501',()=>sheet(cam(),{title:'Não foi possível verificar o vídeo',text:'A duração deste arquivo não pôde ser lida com segurança. Escolha outro vídeo.',buttons:btn('OK')})],
 ['video-longo-camera','Vídeo maior que o limite (câmera)','studio_camera_screen.dart:1518',()=>sheet(cam(),{title:'Vídeo maior que 1 minuto',text:'Escolha um trecho de até 1 minuto antes de publicar.',buttons:[btn('Editar vídeo',{icon:'pen'}),btn('Escolher outro',{sec:true})]})],
 ['story-publico','Público do story','studio_camera_screen.dart:1685',()=>menu(cam(),'',act2(['Todos|glob','Só assinantes do Clube|crown']))],
 ['story-publicando','Publicando o story','studio_camera_screen.dart:2242',()=>cam({veil:.7,rail:'',mid:spin(),bottom:''})],
 ['story-falhou','Não foi possível publicar o story','studio_camera_screen.dart:2256',()=>cam({veil:.75,rail:'',mid:'<b style="font:600 19px Sora,sans-serif">Não foi possível publicar o story</b><span style="opacity:.75">Não foi possível enviar a mídia. Verifique a conexão e tente de novo.</span>',bottom:`<div style="--btn:#111417">${btn('Tentar de novo')}</div><div style="display:flex;justify-content:center">${pill('Descartar')}</div>`})],
]},
{g:'Criar: edição da mídia',s:[
 ['texto-descartar','Descartar alterações do texto','media_text_editor_screen.dart:490',()=>confirm(textEd(),{title:'Descartar as alterações?',text:'',ok:'Descartar',cancel:'Continuar'})],
 ['enquadramento','Preencher tela ou mídia inteira','studio_media_editor_screen.dart:894',()=>sheet(editor(),{body:zb(row('Preencher tela',{icon:'dimg',right:icon('check')}),row('Mídia inteira',{icon:'sqr',chevron:false}))})],
 ['volume','Volume (áudio original)','studio_media_editor_screen.dart:346',()=>sheet(editor(),{body:zb(toggle('Áudio original',true,'O vídeo é publicado com o som original.'))})],
 ['volume-sem-som','Volume: sem áudio original','studio_media_editor_screen.dart:362',()=>sheet(editor(),{body:zb(toggle('Áudio original',false,'O vídeo é publicado sem o som original.'))})],
 ['cortar-video','Cortar vídeo','studio_video_trim_screen.dart:380',()=>trim()],
 ['cortar-video-cortando','Cortar vídeo: cortando','studio_video_trim_screen.dart:522',()=>trim({saving:true})],
 ['cortar-video-erro','Cortar vídeo: falha','studio_video_trim_screen.dart:498',()=>trim({err:'Não foi possível cortar o vídeo. Tente novamente.'})],
 ['capa-video','Escolher capa do vídeo','studio_cover_screen.dart:290',()=>coverPick()],
 ['capa-galeria','Escolher capa da galeria','studio_cover_screen.dart:404',()=>coverPick(true)],
 ['capa-ajustar','Ajustar capa','studio_cover_image_crop_screen.dart:332',()=>crop()],
 ['capa-conclua','Conclua a capa','studio_cover_image_crop_screen.dart:206',()=>sheet(crop({label:'Usar capa'}),{title:'Conclua a capa',text:'Para concluir, toque em "Usar capa".',buttons:[btn('Continuar editando'),btn('Descartar alterações',{del:true})]})],
 ['marcar-pessoas','Marcar pessoas','user_tag_picker.dart:59',()=>tagSheet(zb(row('Rafael Moura',{s:'@rafamoura',av:'RM',right:icon('check')}),row('Rafaela Dias',{s:'@rafadias',av:'RD',chevron:false})),'rafa')],
 ['marcar-vazio','Marcar pessoas: ninguém encontrado','user_tag_picker.dart:187',()=>tagSheet(empty('Ninguém encontrado.'),'zeca')],
 ['marcar-erro','Marcar pessoas: erro','user_tag_picker.dart:177',()=>tagSheet(empty('Não foi possível buscar agora.','','Tentar de novo'),'rafa')],
 ['link-escolher','Escolher oferta','post_link_destination_picker.dart:22',()=>dest(zb(row('Sem oferta',{icon:'x',chevron:false}),destRow(offer,'running.jpg','Studio Norte',true),destRow('Consultoria de corrida','triathlon.jpg','Studio Norte')))],
 ['link-escolher-desafio','Escolher desafio','post_link_destination_picker.dart:42',()=>dest(zb(destRow('30 dias em movimento','hyrox.jpg','Studio Norte'),destRow('Desafio dos 100 km','running.jpg','Studio Norte')),{title:'Escolher desafio'})],
 ['link-escolher-comunidade','Escolher comunidade','post_link_destination_picker.dart:42',()=>dest(zb(destRow('Corredores da manhã','triathlon.jpg','Studio Norte')),{title:'Escolher comunidade'})],
 ['link-escolher-vazio','Escolher oferta: vazio','post_link_destination_picker.dart:126',()=>dest(empty('Não há ofertas que você possa divulgar.'))],
 ['link-escolher-busca-vazia','Escolher oferta: busca sem resultado','post_link_destination_picker.dart:127',()=>dest(empty('Nada encontrado para essa busca.'),{q:'yoga'})],
 ['link-escolher-erro','Escolher oferta: erro','post_link_destination_picker.dart:136',()=>dest(empty('Não foi possível carregar a lista agora.','','Tentar novamente'))],
 ['link-verificar','Link: verificar','link_composer_sheet.dart:680',()=>linkForm('',{err:'Não foi possível verificar o link.'})],
 ['link-verificado','Link verificado: explicar o estudo','link_composer_sheet.dart:754',()=>linkForm(`${verified}${btn('Explicar o estudo com IA',{sec:true,icon:'flame'})}`)],
 ['link-estudo-revisar','Link: revisar explicação','link_composer_sheet.dart:773',()=>linkForm(`${verified}<b>Hidratação e desempenho em corridas longas</b><small style="color:var(--mute)">Baseada apenas no resumo do artigo, não na análise do texto completo.</small>${flds(textarea('Revise a explicação','Beber água aos poucos durante o treino ajudou a manter o ritmo.'))}${btn('Aprovar explicação')}<div style="text-align:center"><button class="zw red">Descartar explicação</button></div>`)],
 ['link-estudo-aprovado','Link: explicação aprovada','link_composer_sheet.dart:816',()=>linkForm(`${verified}<div style="display:flex;gap:8px;align-items:center;font-size:14px">${icon('check')}<span>Explicação aprovada</span></div><div style="display:flex;gap:18px"><button class="zw">Editar explicação</button><button class="zw red">Descartar explicação</button></div>`)],
]},
{g:'Publicar',s:[
 ['aba-story','Aba Story','studio_tabs.dart:557',()=>page({title:'Estúdio de postagem',body:[tabBar(1),thumb('hyrox.jpg',426)],foot:btn('Publicar')})],
 ['aba-lives','Aba Lives bloqueada','studio_tabs.dart:587',()=>page({title:'Estúdio de postagem',body:[tabBar(3),'<div style="opacity:.5">',card16(`<div style="display:flex;gap:10px;align-items:center">${icon('lock')}<b style="flex:1">Lives bloqueadas</b><span style="padding:4px 9px;border-radius:12px;background:rgb(var(--w)/.1);font-size:11.5px;font-weight:700;color:var(--mute)">Em breve</span></div>`),group('',[row('Começar agora',{icon:'pulse',chevron:false}),row('Agendar',{icon:'cal',chevron:false})]),group('Estatísticas',['Lives','Tempo no ar','Pico / média de espectadores','Comentários'].map(t=>row(t,{right:icon('minus'),chevron:false}))),'</div>']})],
 ['publico','Público da publicação','studio_compose_screen.dart:708',()=>compose({extra:audience()})],
 ['publico-clube','Público Clube e duração da prévia','studio_compose_screen.dart:746',()=>compose({extra:audience({club:true,two:true})})],
 ['video-longo-publicar','Vídeo maior que o limite (publicar)','studio_compose_screen.dart:394',()=>sheet(compose(),{title:'Vídeo maior que 1 minuto',text:'Escolha um trecho de até 1 minuto antes de publicar.',buttons:[btn('Editar vídeo',{icon:'pen'}),btn('Agora não',{sec:true})]})],
 ['aviso-previa','Aviso: escolha a prévia','studio_compose_screen.dart:198',()=>toast(compose({extra:audience({club:true})}),'Escolha 5, 10 ou 15 segundos para a prévia.')],
 ['aviso-capa-myfit','Aviso: capa do My Fit','studio_compose_screen.dart:207',()=>toast(compose(),'Adicione a capa para publicar no My Fit, ou desligue o destaque.')],
 ['aviso-duracao','Aviso: duração não verificada','studio_compose_screen.dart:384',()=>toast(compose(),'Não foi possível verificar a duração deste vídeo. Escolha o arquivo novamente.')],
 ['aviso-publicar-erro','Aviso: erro ao publicar','studio_compose_screen.dart:196',()=>`<div class="app" style="display:grid;place-content:center;justify-items:center;gap:16px;padding:24px;text-align:center;background:var(--page)"><p style="margin:0;max-width:360px">Não foi possível publicar agora. Tente novamente.</p><div>${btn('Tentar novamente').replace('<button ','<button style="width:auto;padding:0 28px" ')}</div></div>${CHROME()}`],
 ['faixa-nao-confirmada','Publicação não confirmada','publication_status_banner.dart:204',()=>feedWith(banner('Publicação não confirmada.',['Descartar','Tentar de novo']))],
 ['faixa-resposta-pendente','Publicado, resposta pendente','publication_status_banner.dart:198',()=>feedWith(banner('Publicado · Resposta pendente',['Concluir resposta']))],
 ['faixa-cancelando','Publicação cancelando','publication_status_banner.dart:200',()=>feedWith(banner('Cancelando…',null,true))],
 ['faixa-recuperada-falhou','Publicação recuperada que falhou','publication_status_banner.dart:208',()=>feedWith(banner('Não foi possível publicar.',['Descartar','Tentar de novo']))],
]},
{g:'Compartilhar atividade',s:[
 ['atividade-lista','Escolha uma atividade','activity_studio.dart:94',()=>acts()],
 ['atividade-vazio','Atividades: vazio','activity_studio.dart:117',()=>act([actTabs,empty('Nenhuma atividade nos últimos 14 dias.')])],
 ['atividade-carregando','Atividades: carregando','activity_studio.dart:99',()=>act(loading())],
 ['atividade-erro','Atividades: erro','activity_studio.dart:102',()=>act(empty('Não foi possível preparar a atividade','','Tentar novamente'))],
 ['arte-modelo','Arte da atividade','activity_studio.dart:487',()=>art(`${gap(10)}${chipsLine(['Essencial','Desempenho','Percurso','Orbital','Conquista'],0)}${swatches}`)],
 ['arte-percurso','Arte: percurso e ruas','assets/activity_studio',()=>art(`${gap(10)}${chipsLine(['Essencial','Desempenho','Percurso','Orbital','Conquista'],2)}${swatches}${group('',[toggle('Animação',false),toggle('Mostrar ruas',true,'Ao ativar, a região do mapa será consultada no OpenFreeMap.')])}${text('O trajeto pode revelar locais que você frequenta. Confira antes de compartilhar.')}`,0,{h:230})],
 ['arte-ajustes','Arte: ajustes','assets/activity_studio',()=>art(`<div style="display:grid;grid-template-columns:repeat(3,44px);gap:8px;justify-content:center;margin-top:12px">${[2,'',3,'',1,'',4,'',5].map(n=>n?`<button aria-pressed="${n===1}" style="display:grid;place-items:center;text-align:center;width:44px;height:44px;border-radius:12px;background:${n===1?'linear-gradient(90deg,var(--g1),var(--g2))':'rgb(var(--w)/.08)'};color:${n===1?'#fff':'var(--ink)'};font-weight:700">${n}</button>`:'<span></span>').join('')}</div>${text('<b>Posição 1</b> · Centro',{center:true})}<div style="display:flex;justify-content:space-between;padding:0 16px;margin-top:8px;font-weight:600"><span>Tamanho</span><span>92%</span></div>${range(55)}`,1,{h:230})],
 ['arte-fundo','Arte: fundo','assets/activity_studio',()=>art(group('',[row('Automático',{icon:'flame',right:icon('check')}),row('Galeria',{icon:'dimg'}),row('Câmera',{icon:'cam'})]),2)],
 ['arte-destaques','Arte: destaques','assets/activity_studio',()=>art(`${text('<b>Escolher destaques</b> · 2 / 3',{mute:false})}${group('',[row('Agachamento',{s:'80 kg × 8',right:dot(true)}),row('Levantamento terra',{s:'90 kg × 5',right:dot(true)}),row('Leg press',{s:'180 kg × 10',right:dot(false)}),toggle('Incluir todas as cargas no carrossel',false)])}`,3,{picks:true,h:220})],
 ['arte-preparando','Arte: preparando','assets/activity_studio',()=>art('',0,{over:`<div style="position:absolute;inset:0;background:rgba(0,0,0,.72);display:grid;place-content:center;justify-items:center;gap:12px">${spin()}<span>Preparando…</span>${pill('Cancelar')}</div>`})],
 ['arte-salva','Aviso: mídia salva na galeria','activity_studio.dart:468',()=>toast(art(''),'Mídia salva na galeria')],
 ['arte-erro','Arte: falha','activity_studio.dart:487',()=>page({title:'Atividade',body:empty('Não foi possível preparar a atividade','','Tentar novamente')})],
 ['arte-foto-video','Folha Foto ou Vídeo','activity_studio.dart:283',()=>menu(art(''),'',act2(['Foto|dimg','Vídeo|vid']))],
]},
{g:'Instagram',s:[
 ['instagram-carregando','Instagram: carregando publicações','instagram_connection_screen.dart:633',()=>sheet(page({title:'Instagram',body:''}),{title:'Escolha a publicação',body:loading()})],
 ['instagram-erro','Instagram: erro','instagram_connection_screen.dart:634',()=>sheet(page({title:'Instagram',body:''}),{title:'Escolha a publicação',body:empty('Não foi possível falar com o Instagram. Tente novamente.','','Tentar novamente')})],
 ['instagram-vazio','Instagram: nenhuma publicação','instagram_connection_screen.dart:638',()=>sheet(page({title:'Instagram',body:''}),{title:'Escolha a publicação',body:empty('Nenhuma publicação ainda.')})],
]},
{g:'Montar curso',s:[
 ['cursos-lista','Montar conteúdo','course_studio_screen.dart:51',()=>courses()],
 ['cursos-vazio','Montar conteúdo: vazio','course_studio_screen.dart:114',()=>cList(empty('Nenhum curso nesta oferta','Crie o curso desta oferta para adicionar módulos, aulas e materiais de apoio.','Criar curso'))],
 ['cursos-oferta','Curso já ligado à oferta','course_studio_screen.dart:104',()=>cList(group('',[row(offer,{s:'Editar conteúdo',icon:'file'})]))],
 ['cursos-carregando','Montar conteúdo: carregando','course_studio_screen.dart:74',()=>cList(loading())],
 ['cursos-erro','Montar conteúdo: erro','course_studio_screen.dart:77',()=>cList(empty(fail,'','Tentar novamente'))],
 ['curso-novo','Novo curso','course_studio_screen.dart:313',()=>nameDlg(courses(),'Novo curso','Nome do curso','')],
 ['curso-novo-invalido','Novo curso: título inválido','course_studio_screen.dart:277',()=>nameDlg(courses(),'Novo curso','Nome do curso','Oi','Revise os títulos: mínimo de 3 letras')],
 ['modulo-novo','Novo módulo','course_studio_screen.dart:631',()=>nameDlg(lessons(),'Novo módulo','Nome do módulo','')],
 ['modulo-renomear','Renomear módulo','course_studio_screen.dart:646',()=>nameDlg(lessons(),'Nome do módulo','Nome do módulo','Semana 1')],
 ['curso-aulas','Editor: Aulas','course_studio_screen.dart:995',()=>lessons()],
 ['modulo-menu','Menu do módulo','course_studio_screen.dart:1020',()=>menu(lessons(),'Semana 1',act2(['Renomear módulo|pen','Remover|trash|1']))],
 ['aula-menu','Menu da aula (subir, descer, remover)','course_studio_screen.dart:1070',()=>menu(lessons(),'Aquecimento',act2(['Subir|up','Descer|down','Remover|trash|1'])).replace(icon('up'),up)],
 ['modulo-remover','Remover módulo','course_studio_screen.dart:655',()=>confirm(lessons(),{title:'Remover este módulo e as aulas dele?',text:'',ok:'Remover',cancel:'Cancelar'})],
 ['aula-remover','Remover aula','course_studio_screen.dart:816',()=>confirm(lessons(),{title:'Remover esta aula?',text:'',ok:'Remover',cancel:'Cancelar'})],
 ['curso-apresentacao','Editor: Apresentação','course_studio_screen.dart:836',()=>present()],
 ['curso-apresentacao-alterada','Editor: Apresentação com alterações','course_studio_screen.dart:882',()=>present({dirty:true})],
 ['curso-salvo','Aviso: alterações salvas','course_studio_screen.dart:564',()=>toast(present(),'Alterações salvas')],
 ['curso-capa-vazia','Editor: capa do curso','course_cover_section.dart:11',()=>present({cover:`<div style="margin:12px 16px 0;aspect-ratio:16/9;border-radius:16px;border:2px dashed var(--star);display:grid;place-items:center;color:var(--mute)">${icon('dimg')}</div>${pad(btn('Adicionar capa',{sec:true,icon:'plus'}))}${text('JPG, PNG ou WebP de até 30 MB. O tamanho é ajustado automaticamente.')}${text('A capa é salva assim que você toca em Salvar capa.')}`})],
 ['curso-capa-oferta','Editor: usar a capa da oferta','course_cover_section.dart:57',()=>present({cover:`${media('running.jpg')}${group('',[toggle('Usar a capa da oferta',true)])}${text('Ainda não está salva no curso. Toque em Salvar capa.')}${pad(btn('Salvar capa'))}`})],
 ['curso-revisao-falta','Editor: Revisão, falta completar','course_studio_screen.dart:899',()=>review(false)],
 ['curso-revisao-pronto','Editor: Revisão, pronto para publicar','course_studio_screen.dart:949',()=>review(true)],
 ['curso-vincular-oferta','Vincular curso à oferta','course_offer_step.dart:31',()=>editorC(2,[card16('<p style="margin:0 0 12px">O curso ainda não está ligado à oferta.</p>',btn('Vincular à oferta',{sec:true}))])],
 ['curso-vincular-falhou','Vincular à oferta: falha','course_offer_step.dart:34',()=>editorC(2,[card16('<p style="margin:0 0 12px;color:var(--red)">Não foi possível ligar o curso à oferta. Tente novamente.</p>',btn('Vincular à oferta',{sec:true}))])],
 ['curso-voltar-oferta','Curso publicado: voltar para a oferta','course_offer_step.dart:39',()=>editorC(2,[card16('<p style="margin:0 0 12px">Curso publicado. Falta publicar a oferta.</p>',btn('Voltar para a oferta',{sec:true}))])],
 ['curso-descartar','Descartar alterações não salvas','course_editor_navigation.dart:52',()=>sheet(present({dirty:true}),{title:'Descartar alterações não salvas?',text:'Somente as alterações ainda não salvas serão descartadas.',buttons:[btn('Descartar alterações',{del:true}),btn('Continuar editando',{sec:true})]})],
]},
{g:'Montar aula',s:[
 ['aula-nova','Nova aula: Aula','course_lesson_editor.dart:536',()=>step0()],
 ['aula-editar','Editar aula','course_lesson_editor.dart:497',()=>step0({title:'Editar aula'})],
 ['aula-midia','Aula: Mídia','course_lesson_media.dart:95',()=>mediaStep({same:true})],
 ['aula-midia-enviando','Aula: enviando o vídeo','course_lesson_media.dart:250',()=>mediaStep({sending:true})],
 ['aula-midia-video','Aula: vídeo enviado e materiais','course_lesson_media.dart:265',()=>mediaStep({video:true})],
 ['aula-complementos','Aula: Complementos','course_lesson_editor.dart:561',()=>step2()],
 ['aula-revisao','Aula: Revisão','course_lesson_editor.dart:455',()=>step3()],
 ['aula-ajustes','Aula: ajustes','course_lesson_editor.dart:633',()=>lesson(3,settings())],
 ['aula-liberar','Ajuste: liberar após','course_lesson_editor.dart:639',()=>sheet(step3(),{title:'Liberar após',body:options([['Na hora'],['1 dia'],['3 dias'],['7 dias'],['14 dias'],['21 dias'],['30 dias'],['60 dias'],['90 dias']],0)})],
 ['aula-prerequisito','Ajuste: pré-requisito','course_lesson_editor.dart:667',()=>sheet(step3(),{title:'Pré-requisito',body:options([['Nenhum'],['Aquecimento'],['Planilha de ritmo']],0)})],
 ['aula-comentarios','Ajuste: comentários','course_lesson_editor.dart:686',()=>sheet(step3(),{title:'Comentários',body:options([['Como no curso'],['Ligados'],['Desligados']],0)})],
 ['aula-material-tipo','Adicionar material','course_lesson_editor.dart:316',()=>sheet(mediaStep(),{title:'Enviar arquivo',body:zb(...[['Arquivo','clip'],['PDF','file'],['Imagem','dimg'],['Áudio','vol'],['Link','ext']].map(([t,i])=>row(t,{icon:i,chevron:false,s:t==='Arquivo'?'Formatos aceitos: PDF, XLSX, CSV, DOCX, TXT, PPTX. Até 100 MB por arquivo.':''})))})],
 ['aula-material-link','Link do material','course_lesson_editor.dart:267',()=>sheet(mediaStep(),{title:'Link',body:flds(field('Endereço (https://)','',{type:'url'}),field('Nome do link','')),buttons:[btn('Salvar'),btn('Cancelar',{sec:true})]})],
 ['aula-escolher','Escolher item da plataforma','course_lesson_editor.dart:765',()=>picker(zb(row('Força: inferiores',{chevron:false}),row('Força: superiores',{chevron:false}),row('Corrida intervalada',{chevron:false})))],
 ['aula-escolher-carregando','Escolher item: carregando','course_lesson_editor.dart:813',()=>picker(loading())],
 ['aula-escolher-vazio','Escolher item: vazio','course_lesson_editor.dart:817',()=>picker(empty('Nada para escolher'))],
 ['aula-escolher-erro','Escolher item: erro','course_lesson_editor.dart:830',()=>picker(empty(fail,'','Tentar novamente'))],
 ['aula-quiz','Quiz e perguntas','course_lesson_editor.dart:858',()=>quiz()],
 ['material-download','Permitir download do material','material_download_settings.dart:93',()=>dlSheet()],
 ['material-download-prazo','Download após um prazo','material_download_settings.dart:163',()=>dlSheet({sched:true})],
 ['material-download-prazo-invalido','Download: prazo inválido','material_download_settings.dart:176',()=>dlSheet({sched:true,err:'Informe um número de 1 a 3650.'})],
 ['material-leitura','Download desligado (só leitura)','material_download_settings.dart:183',()=>dlSheet({allow:false,need:true})],
 ['envio-erro-rede','Envio: falha de conexão','course_lesson_files.dart:170',()=>sendToast('Não foi possível enviar o arquivo. Verifique sua conexão e tente novamente.')],
 ['envio-erro','Envio: falha','course_lesson_files.dart:171',()=>sendToast('Não foi possível enviar o arquivo')],
 ['envio-formato','Envio: formato não aceito','course_lesson_files.dart:191',()=>sendToast('Este formato não é aceito aqui. Formatos aceitos: MP4, WebM, MOV.')],
 ['envio-grande','Envio: arquivo grande demais','course_lesson_files.dart:194',()=>sendToast('O arquivo é grande demais. O limite é 2 GB.')],
 ['envio-vazio','Envio: arquivo vazio','course_lesson_files.dart:152',()=>sendToast('O arquivo está vazio.')],
 ['envio-recusado','Envio: arquivo recusado','course_lesson_files.dart:179',()=>sendToast('O arquivo foi recusado na conferência. Confira se ele abre normalmente e se a extensão corresponde ao conteúdo.')],
]},
]});
})();
