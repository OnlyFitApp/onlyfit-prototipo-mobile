(()=>{
const {group,row,btn,confirm,menu,toast,field,textarea,select,search,toggle,check,checks,radios,h2,text,progress,media,tabs,chips,empty,loading,error,gap,link,iconBtn,icon,hero,item,items,numbers,CHROME}=OF;
/* aceita listas dentro de listas no corpo; os campos têm margem lateral na tela e nenhuma a mais na folha */
const flat=x=>[x].flat(Infinity);
const page=(o={})=>OF.page({...o,body:flat(o.body),top:flat(o.top||''),...(o.foot?{foot:flat(o.foot)}:{})});
const PF=' style="padding:0 16px"';
const flds=(...x)=>`<div class="pfl" style="padding:0 16px;margin-top:14px">${OF.flds(...x)}</div>`;
const sheet=(base,o)=>OF.sheet(base,{...o,body:flat(o.body||'').map(h=>h.split('<div class="pfl" style="padding:0 16px;margin-top:14px">').join('<div class="pfl" style="margin:0 -16px">').split('style="padding:0 16px').join('style="padding:0')),buttons:o.buttons?flat(o.buttons):''});

/* ---------- auxiliares ---------- */
/* cartão e números alinhados à margem de 16 das listas; botões soltos com respiro entre si */
const card=(...x)=>`<div class="cbx" style="margin:12px 16px 0">${x.flat().join('')}</div>`;
const stat=list=>OF.stat(list).replace('style="','style="margin:12px 16px 0;');
const pad=(...x)=>`<div style="padding:0 16px;margin-top:14px;display:grid;gap:10px">${x.flat(Infinity).join('')}</div>`;
const ib=(i,label)=>`<button aria-label="${label}" style="flex:none;width:40px;height:40px;display:grid;place-items:center">${icon(i)}</button>`;
/* filtros em uma linha; quando o escolhido está no fim, a linha abre pelo fim para ele aparecer */
const linha=(list,sel=0)=>sel<3?OF.chipsLine(list,sel):OF.chipsLine([...list].reverse(),list.length-1-sel).replace('style="padding:0 16px"','style="padding:0 16px;direction:rtl"');
/* cartão de lista com texto inteiro e ações embaixo */
const bloco=(t,{sub='',acts=[],top=''}={})=>`<div class="nitem">${top?`<span class="nsub" style="margin:0 0 2px">${top}</span>`:''}<div class="ntop"><b>${t}</b></div>${sub?`<span class="nsub">${sub}</span>`:''}${acts.length?`<div class="nacts">${acts.map(([l,k])=>`<button class="${k||''}">${l}</button>`).join('')}</div>`:''}</div>`;
/* colocação: posição, pessoa e pontuação */
const rank=list=>list.map(([pos,av,n,v,s])=>`<div class="zr"${n==='Você'?' style="background:rgb(var(--w)/.06)"':''}><b style="flex:none;width:20px;font:600 16px Sora,sans-serif;text-align:center">${pos}</b><span class="av">${av}</span><span style="flex:1;min-width:0"><b>${n}</b>${s?`<small>${s}</small>`:''}</span><u style="flex:none;text-decoration:none;font-weight:700">${v}</u></div>`);
const more=iconBtn('vdots','Mais ações');
const zb=(...x)=>`<div class="zb">${x.flat().join('')}</div>`;
const note=t=>text(t,{center:true});
const err=t=>`<p style="padding:0 16px;margin-top:12px;font-size:14px;color:var(--red)">${t}</p>`;
const wiz=(title,step,total,body,foot=btn('Continuar'))=>page({title,top:`<div class="wzp"><div>${Array.from({length:total},(_,n)=>`<i class="${n<=step?'on':''}"></i>`).join('')}</div></div>`,body,foot});
const cen=(...x)=>`<div style="display:grid;justify-items:center;gap:10px;text-align:center;padding:28px 24px">${x.join('')}</div>`;
const bigIc=n=>`<span style="width:72px;height:72px;border-radius:36px;display:grid;place-items:center;background:rgb(var(--w)/.07);color:var(--on)">${icon(n)}</span>`;
const h3=t=>`<b style="font:600 21px/1.25 Sora,sans-serif;letter-spacing:-.02em">${t}</b>`;
const mute=t=>`<span style="color:var(--mute);font-size:14.5px;line-height:1.5">${t}</span>`;
const dark=(body,{bottom=''}={})=>`<div class="app kv zz" style="background:#000;color:#fff">${body}${bottom}</div>${CHROME().replace('class="status"','class="status" style="color:#fff"')}`;
const calendar=(sel=12,month='Janeiro 2027')=>`${OF.calHead(month,{off:true})}<div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;gap:4px 0;font-size:14px">${['D','S','T','Q','Q','S','S'].map(d=>`<span style="color:var(--mute);font-size:12px">${d}</span>`).join('')}${'<span></span>'.repeat(5)}${Array.from({length:31},(_,n)=>`<button aria-pressed="${n+1===sel}" style="display:grid;place-items:center;justify-self:center;width:38px;height:38px;border-radius:19px;${n+1===sel?'background:linear-gradient(110deg,var(--g1),var(--g2));color:#fff;font-weight:700':''}">${n+1}</button>`).join('')}</div>`;

/* ---------- Desafios ---------- */
const listaTop=sel=>tabs(['Participando','Criados por você','Descobrir'],sel);
const lista=(sel,body)=>page({title:'Desafios',top:[listaTop(sel),search('Buscar desafio',{filter:true})],body,nav:'exp'});

const dTop=(sel=0)=>`${media('hyrox.jpg',{ratio:'16/7'})}<div style="padding:12px 16px 0"><b style="font:600 20px Sora,sans-serif">30 dias em movimento</b><p style="color:var(--mute);font-size:13.5px">por Marina Duarte · 24 participantes · Dia 12 de 30</p></div>${tabs(['Mural','Ranking','Regras'],sel)}`;
const det=({sel=0,body=group('',[row('Rafael Moura',{av:'RM',s:'Corrida · hoje 07:12',v:'1 check-in',chevron:false}),row('Bianca Prado',{av:'BP',s:'Força · ontem 19:40',v:'1 check-in',chevron:false})]),foot=btn('Fazer check-in',{icon:'cam'}),top=''}={})=>page({title:'Desafio',right:more,body:[top,dTop(sel),body],foot});

const fase=(label)=>pad(`<div style="display:flex;align-items:center;gap:8px;padding:10px 14px;border-radius:14px;border:1px solid var(--on);background:rgb(var(--w)/.04)">${icon('clock')}<span style="flex:1"><b style="display:block">Resultado provisório</b><small class="nmute">41:12:08</small></span>${label}</div>`);
const badge=t=>`<span class="zt wait">${t}</span>`;
const provis=r=>det({sel:1,foot:'',top:fase(r),body:group('',rank([['1','RM','Rafael Moura','18 check-ins'],['2','MD','Marina Duarte','16 check-ins'],['3','BP','Bianca Prado','15 check-ins']]))});

const entrada=(t,o={},n='')=>det({foot:`${n?`<p style="text-align:center;font-size:13px;color:var(--mute)">${n}</p>`:''}${btn(t,o)}`,body:text('Treine pelo menos 30 minutos por dia e registre no desafio.')});

const workouts=body=>sheet(det(),{title:'Meus treinos no desafio',body});
const aba=(sel,body)=>page({title:'Desafio',right:more,body:[tabs(['Mural','Ranking','Regras'],sel),body],foot:btn('Fazer check-in',{icon:'cam'})});
const duvidas=body=>aba(2,[group('Como se ganha',[row('1 ponto por check-in',{chevron:false})]),h2('Dúvidas e orientações'),body]);
const qcard=(q,a,reply)=>items(bloco(q,{sub:a,acts:reply?[['Responder']]:[]}));

/* ---------- check-in ---------- */
const checkinPost=(extra='',o={})=>page({title:'30 dias em movimento',right:more,body:[media('hyrox.jpg',{ratio:'1/1',radius:0}).replace('<div ','<button aria-label="Pinça na foto" ').replace('margin:12px 16px 0','width:100%').replace('</div>','</button>'),group('',[row('Bianca Prado',{av:'BP',s:'Hoje · 07:12',chevron:false})]),pad('<b style="font:600 20px Sora,sans-serif">Treino de força</b><p>Perna e core.</p>'),stat([['48 min','Duração'],['320','kcal']]),extra,h2('Respostas'),empty('Nenhuma resposta ainda','')],...o});

/* ---------- criar desafio ---------- */
const periodo=()=>wiz('Período e regras',2,5,[flds(select('Início','12/01/2027',{icon:'cal'}),select('Término','10/02/2027',{icon:'cal'}),select('Horário de início','06:00',{icon:'clock'}),select('Horário de encerramento','23:59',{icon:'clock'})),group('',[toggle('Permitir check-in manual',true)])]);
const classif=body=>wiz('Classificação',3,5,[radios([['Sem vencedores (cada um por si)'],['Com vencedores']],1),flds(field('Vencedores','3',{type:'number'})),text('1: destaque do campeão. De 2 a 5: pódio. Mais de 5: lista dos vencedores.'),body]);
const premios=(withImg)=>classif([group('',[toggle('Configurar prêmios por colocação',true)]),flds(textarea('Prêmio do 1º lugar','Um mês de aulas no Studio Norte')),withImg?media('challenges.webp',{ratio:'1/1'}):'',pad(`<small style="color:var(--mute)">Tamanho recomendado: 1080 × 1080 (1:1)</small>${btn('Escolher imagem do prêmio',{sec:true,icon:'photo'})}`),flds(textarea('Prêmio do 2º lugar','Camiseta do desafio'),textarea('Prêmio do 3º lugar','Garrafa térmica'),textarea('Regra de desempate para a premiação','Vence quem tiver mais dias ativos.')),checks(check('Sou responsável por entregar os prêmios conforme descrito.',false))]);

/* ---------- pontuação diária ---------- */
const diaria=()=>wiz('Como se ganha',1,5,[group('',[toggle('Pontuação diária',true,'Você pode testar as regras com seus próprios dados antes de publicar.')]),flds(field('Limite diário de pontos (opcional)','10',{type:'number'})),group('',[row('Água',{s:'≥ 2.000 ml → 2 pontos<br>Registro manual',right:icon('trash')}),row('Sono',{s:'≥ 420 min → 3 pontos<br>Apple Saúde · Health Connect',right:icon('trash')})]),pad(btn('Adicionar regra diária',{sec:true,icon:'plus'}))]);
const regra=(body)=>sheet(diaria(),{title:'Regra diária',body,buttons:[btn('Salvar'),btn('Cancelar',{sec:true})]});
const origens=checks(check('Registro manual',true),check('Apple Saúde',true),check('Health Connect',false));
const painel=body=>sheet(det({foot:btn('Pontuação diária',{sec:true,icon:'list'})}),{title:'Pontuação diária',body});
const regrasDia=zb(row('Água',{s:'≥ 2.000 ml → 2 pontos<br>Registro manual',chevron:false}),row('Sono',{s:'≥ 420 min → 3 pontos<br>Apple Saúde',chevron:false}));

/* ---------- corrida ao vivo ---------- */
const raceBar=(t,status='')=>`<div class="kbar"><button aria-label="Voltar ao desafio">${I('left')}</button><b>${t}</b><small style="margin-left:auto;padding-right:12px;color:var(--on);font-weight:700">${status}</small></div>`;
const race=(t,body,{status='',foot}={})=>page({head:raceBar(t,status),body,foot});
const sky=(eyebrow,big,cap)=>pad(`<div style="border-radius:19px;padding:18px;min-height:188px;display:flex;flex-direction:column;justify-content:flex-end;color:#fff;background:linear-gradient(0deg,rgba(5,16,19,.88),transparent 85%),url(../img/hyrox.jpg) center/cover"><span style="font:700 11px Manrope,sans-serif;letter-spacing:1.4px;text-transform:uppercase;color:#89f3e7">${eyebrow}</span><b style="font:600 30px Sora,sans-serif">${big}</b><span style="font-size:13px">${cap}</span></div>`);
const atletas=(st)=>zb(row('Você',{av:'VC',v:st[0],chevron:false}),row('Rafael Moura',{av:'RM',v:st[1],chevron:false}),row('Bianca Prado',{av:'BP',v:st[2],chevron:false}));
const sala=()=>[sky('30 dias em movimento','5 km','sábado, 16 de janeiro · 07:00'),h2('Na largada','<small>3 atletas</small>'),pad(atletas(['Pronto','Pronto','Aguardando']))];
const gate=(status,label,extra='')=>race('Competição ao vivo',[sky('Competição ao vivo','5 km','16 jan · 07:00'),gap(24),pad(btn(label,{dis:status}),extra,btn('Só assistir →',{sec:true}))]);
const lanes=()=>[['1','RM','Rafael Moura','2,31 km',78],['2','VC','Você','2,18 km',68],['3','BP','Bianca Prado','1,94 km',55]].map(([p,a,n,d,x])=>`<div style="display:flex;align-items:center;gap:10px;padding:14px 16px;${n==='Você'?'color:var(--on);background:rgb(var(--w)/.05)':''}"><b style="width:18px">${p}</b><div style="flex:1"><div style="display:flex;justify-content:space-between;font-size:13px"><span>${n}</span><small>${d}</small></div><div style="position:relative;height:34px;border-bottom:2px solid var(--line)"><span class="av" style="background-color:rgb(var(--w)/.08);position:absolute;bottom:3px;left:${x}%;width:26px;height:26px;font-size:10px">${a}</span></div></div></div>`).join('');
const andamento=(msg='',foot=btn('Sair da corrida',{sec:true}),status='Ao vivo')=>race('Corrida ao vivo',[msg?err(msg):'',pad('<div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font:600 42px Sora,sans-serif">2,18 km</b><span style="color:var(--on);font-weight:700">−130 m</span></div>'),stat([['2,18','Distância (km)'],['11:42','Tempo'],['05:22','Ritmo / km']]),progress(44),pad('<small style="color:var(--mute)">Prova de 5 km · 2,82 km</small>'),h2('Pelotão','<small>Distância ao líder</small>'),lanes()],{status,foot});
const fim=(extra='')=>race('Resultado',[pad('<small style="color:var(--mute)">Corrida de sábado · 5 km</small><h2 style="font:600 24px Sora,sans-serif">Resultado</h2>'),`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;align-items:end;padding:18px 16px;text-align:center">${[['RM','Rafael Moura','1º','26:04',92],['VC','Você','2º','27:31',72],['BP','Bianca Prado','3º','29:12',60]].sort((a,b)=>[2,1,3].indexOf(parseInt(a[2]))-[2,1,3].indexOf(parseInt(b[2]))).map(([a,n,p,t,h])=>`<div style="display:grid;justify-items:center;gap:6px"><span class="av" style="background-color:rgb(var(--w)/.08)">${a}</span><small>${n}</small><div style="width:100%;min-height:${h}px;border-radius:12px 12px 0 0;background:rgb(var(--w)/.07);padding-top:8px"><b style="font-family:Sora,sans-serif">${p}</b><br><small>${t}</small></div></div>`).join('')}</div>`,extra],{foot:[btn('Compartilhar resultado'),btn('Rever a disputa',{sec:true})]});
const evento=(st,cta)=>det({body:items(bloco('Competição ao vivo · 5 km',{top:`<b style="color:var(--on)">${st}</b>`,sub:'16 de jan. de 2027 · 07:00',acts:[[cta,'ok']]}))});

/* ---------- comunidades ---------- */
const comuTop=(sel=0)=>`${media('communities.webp',{ratio:'16/7'})}<div style="padding:12px 16px 0"><b style="font:600 20px Sora,sans-serif">Corre Junto Zona Sul</b><p style="color:var(--mute);font-size:13.5px">por Marina Duarte · 86 membros</p></div>${sel===null?'':tabs(['Mural','Agenda','Mídias'],sel)}`;
const comu=({sel=0,body=group('',[row('Marina Duarte',{av:'MD',s:'Sábado tem longão no parque.',chevron:false})]),head=true,foot}={})=>page({title:'Comunidade',right:more,body:[head?comuTop(sel):'',body],foot});
const acervo=(body,sel=0)=>page({title:'Acervo',right:more,body:[tabs(['Biblioteca','Vídeos e imagens'],sel),body]});
const libTop=[pad(btn('Material',{sec:true,icon:'file'})),gap(8),search('Buscar na biblioteca',{filter:true}),chips(['Todos','Documentos','Áudios'],0)];
const arquivo=(t,s,i='file')=>pad(`<div class="zb" style="padding:14px 16px"><div style="display:flex;gap:12px;align-items:center">${icon(i)}<span style="flex:1"><b style="display:block">${t}</b><small style="color:var(--mute)">${s}</small></span>${more}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">${btn('Abrir',{sec:true,icon:'ext'})}${btn('Baixar',{sec:true,icon:'down'})}</div></div>`);
const arquivos=()=>acervo([libTop,arquivo('Planilha de treino 10 km','PDF · 1,2 MB'),arquivo('Aquecimento guiado','Áudio · 3,4 MB','vol')]);
const mais=()=>menu(comu(),'',[['Acervo','box'],['Membros','users'],['Regras','file'],['Notificações','bell'],['Configurar comunidade','sett'],['Sair da comunidade','out',true],['Excluir comunidade','trash',true]]);
const naoMembro=(cta,o={},preview=true)=>comu({sel:null,body:[text('Grupo de corrida para quem treina cedo na zona sul.',{mute:false}),preview?group('',[row('Marina Duarte',{av:'MD',s:'Longão de sábado: saímos às 7h do portão 3.',chevron:false})]):'',group('Regras',[row('Respeite o ritmo de cada pessoa.',{chevron:false})])],foot:cta?btn(cta,o):''});
const presenca=body=>sheet(comu({sel:1}),{title:'Quem esteve presente',body});
const membros=(body)=>page({title:'Membros',body});
const pessoas=group('Administração',[row('Marina Duarte',{av:'MD',s:'Criou a comunidade',chevron:false})]);
const topico=()=>page({title:'Publicação',right:more,body:[group('',[row('Marina Duarte',{av:'MD',s:'Longão de sábado às 7h.',chevron:false})]),h2('Respostas'),group('',[row('Rafael Moura',{av:'RM',s:'Vou!',chevron:false})])]});
const acesso=(sel,body)=>wiz('Acesso',1,4,[radios([['Gratuita'],['Paga']],sel),body]);
const durChips=linha(['30 dias','90 dias','180 dias','365 dias'],0);
const radioH=(t,list,sel)=>[h2(t),radios(list,sel)];

/* ---------- Clube ---------- */
const clubHead=(seal=true)=>group('',[row('Clube Studio Norte',{av:'SN',s:'Rafael Moura'+(seal?'<br><span style="color:var(--on);font-weight:700">Você é Membro desde março de 2026</span>':''),chevron:false})]);
const clubTabs=sel=>linha(['Início','Conteúdo','Biblioteca','Comunidade','Assistente','Lives'],sel);
const clube=(sel,body,{top='',foot}={})=>page({title:'Clube',body:[clubHead(),top,gap(8),clubTabs(sel),body],foot});
const posts=()=>group('Últimos posts exclusivos',[row('Mobilidade antes do agachamento',{img:'bodybuilding.jpg',s:'há 2 dias'}),row('Cardápio de pré-treino',{img:'nutrition-editorial.jpg',s:'há 5 dias'})]);
const inicio=(top='')=>clube(0,[group('',[row('Conteúdo',{icon:'grid'}),row('Biblioteca',{icon:'box'}),row('Comunidade',{icon:'users'})]),posts()],{top});
const banner=(i,t,s,action='')=>pad(`<div style="display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border-radius:14px;background:var(--card);border:1px solid var(--line)">${icon(i)}<span style="flex:1"><b style="display:block">${t}</b><small style="color:var(--mute)">${s}</small>${action?`<span style="display:block;margin-top:8px">${action}</span>`:''}</span></div>`);
const faq=['Conteúdo exclusivo','Biblioteca','Comunidade de assinantes'];
const compra=({expanded=false,cta=btn('Assinar Clube'),price='R$ 39,90/mês',extra=''}={})=>sheet(page({title:'Feed',body:media('bodybuilding.jpg',{ratio:'3/4'})}),{body:[group('',[row('Clube Studio Norte',{icon:'crown',s:'Rafael Moura',chevron:false})]),`<p>Treino guiado e bastidores toda semana.</p>`,zb(faq.map(b=>row(b,{icon:'check',chevron:false}))),expanded?'<p>Aulas novas às segundas e quintas, com acompanhamento na comunidade.</p><p style="color:var(--mute)">Pelos Pagamentos, no seu perfil.</p>':link('Ver detalhes'),extra],buttons:[price?`<p style="text-align:center;font-weight:700;margin-bottom:8px">${price}</p>`:'',cta]});
const compraIos=()=>compra({price:'',cta:LOJA.botoes({apple:'R$ 47,90',outro:'R$ 39,90',per:1}),extra:`<p style="color:var(--mute);font-size:13px">Renova todo mês até ser cancelada. Pela App Store, cancele em Ajustes, no seu nome, em Assinaturas. No cartão, cancele em Minhas compras. Termos de Uso (EULA) · Política de Privacidade</p>`});
const banca=sel=>linha(['Cursos e ebooks','Treinos','Programas','Protocolos','Dietas'],sel);
const notice='Respostas geradas por IA com o material do Clube. Não substituem orientação profissional.';
const chat=(body,{left='Restam 18 de 20',dis=false,errt=''}={})=>page({title:'Clube',body:[clubTabs(4),pad(`<p style="display:flex;gap:8px;font-size:13px;color:var(--mute)">${icon('zap')}<span>${notice}</span></p><div style="display:flex;align-items:center"><b style="flex:1;color:var(--mute);font-size:13.5px">${left}</b>${ib('eye','Ver o que a IA lê')}${ib('hist','Histórico')}${ib('pen','Nova conversa')}</div>`),body],foot:`${errt?err(errt):''}<div class="search" style="${dis?'opacity:.5':''}"><input placeholder="Pergunte ao assistente" ${dis?'disabled':''}><button aria-label="Enviar" style="flex:none;width:40px;height:40px;display:grid;place-items:center">${icon('send')}</button></div>`});
const bub=(t,me)=>`<div style="margin:10px 16px 0;${me?'margin-left:56px;background:rgb(var(--w)/.1)':'margin-right:32px;background:var(--card)'};padding:12px 14px;border-radius:18px;font-size:15px;line-height:1.5">${t}</div>`;
const conversa=()=>chat([bub('Como aqueço antes do agachamento?',true),bub(`Comece com mobilidade de quadril e tornozelo por 5 minutos [1].<p style="font-size:12.5px;color:var(--mute);margin-top:8px">[1] Curso Base de Força · aula 2</p><div style="text-align:right">${ib('flag','Denunciar resposta')}</div>`)]);
const story=(body)=>dark(`<div style="flex:1;position:relative;background:linear-gradient(0deg,rgba(0,0,0,.6),transparent 55%),url(../img/bodybuilding.jpg) center/cover;display:flex;flex-direction:column;justify-content:flex-end;padding:16px 16px 40px">${body}</div>`);
const caixa=(t,body)=>`<div style="background:rgba(0,0,0,.6);border-radius:18px;padding:16px;display:grid;gap:10px;text-align:center"><b>${t}</b>${body}</div>`;
const opc=(t,p,mine)=>`<div style="display:flex;justify-content:space-between;padding:12px 14px;border-radius:14px;background:linear-gradient(90deg,rgba(76,137,188,.55) ${p}%,rgba(255,255,255,.14) ${p}%)"><span>${t}${mine?' ✓':''}</span><b>${p}%</b></div>`;

const painelClube=({status='Publicado',acao=['Pausar novas assinaturas','pause']}={})=>page({title:'Studio Norte',body:[h2('Clube',`<span class="zt ${status==='Publicado'?'ok':'wait'}">${status}</span>`),hero('Receita do mês','R$ 1.675,80','Clube Studio Norte',numbers([['42','Assinantes'],['2','Em atraso'],['18','Posts exclusivos']])),group('',[row('Editar Clube',{icon:'pen'}),row('Biblioteca',{icon:'box'}),row('Assistente',{icon:'zap'}),row('Comunidade',{icon:'users'}),row('Assinantes',{icon:'userp'}),row('Ver como assinante',{icon:'badge'}),row('Ver como visitante',{icon:'eye'}),row(acao[0],{icon:acao[1],chevron:false}),row('Arquivar Clube',{icon:'arch',red:true,chevron:false})])]});
const assist=(body,sources)=>page({title:'Assistente',body:[body||'',group('',[toggle('Assistente ligado',!body)]),flds(textarea('Tom de voz','Direto e acolhedor'),textarea('Assuntos que não responde','Dieta restritiva, medicamentos')),pad(btn('Salvar')),h2('Fontes',ib('plus','Adicionar fonte')),sources,pad(btn('Testar o Assistente',{sec:true})),group('Perguntas mais feitas',[row('Como aqueço antes do agachamento?',{s:'12 vezes',chevron:false})])]});
const fontes=group('',[row('Curso Base de Força',{icon:'box',s:'Pronta',right:icon('vdots')}),row('guia-aquecimento.pdf',{icon:'file',s:'Processando',right:icon('vdots')}),row('Regras do estúdio',{icon:'pen',s:'Falhou',right:icon('vdots')})]);
const editorInt=(poll)=>sheet(page({title:'Novo story',body:media('bodybuilding.jpg',{ratio:'3/4'})}),{body:poll?flds(field('Pergunta da enquete','Qual treino amanhã?'),field('Opção 1','Força'),field('Opção 2','Corrida'),btn('Adicionar opção',{sec:true,icon:'plus'})):flds(field('O que você quer perguntar?','Qual a sua maior dúvida de treino?')),buttons:btn('Concluir')});

/* ---------- Planos ---------- */
const perfilBase=()=>page({title:'Perfil',body:group('',[row('Marina Duarte',{av:'MD',s:'@marinaduarte'})]),nav:'perf'});
const planos=body=>sheet(perfilBase(),{title:'Planos Premium',body});
const meuPlano=body=>page({title:'Meu plano',body});
const planCard=(estado,cls,titulo,sub,cta)=>pad(`<div class="zb" style="padding:16px;display:grid;gap:6px"><div style="display:flex;justify-content:space-between"><small style="color:var(--mute)">Plano</small>${estado?`<span class="zt ${cls}">${estado}</span>`:''}</div><b style="font:600 22px Sora,sans-serif">${titulo}</b>${sub?`<small style="color:var(--mute)">${sub}</small>`:''}${cta?btn(cta):''}</div>`);
const acoes=group('',[row('Benefícios',{icon:'zap'}),row('Trocar de plano',{icon:'rep'}),row('Comprar tokens adicionais',{icon:'plus'}),row('Comprovantes e condições',{icon:'file'})]);
const tok=body=>sheet(meuPlano(planCard('Ativo','ok','Premium mensal','Renova em 12/01/2027 · R$ 29,90','')),{title:'Tokens adicionais',body});

OF.area({id:'desafios',title:'Desafios, comunidades e clube',groups:[
{g:'Desafios · lista',s:[
 ['des-criados-vazio','Criados por você: vazio','challenges/challenges_screen.dart:24',()=>lista(1,empty('Você ainda não criou desafios','Crie um desafio para convidar pessoas a treinar com você.','Criar desafio'))],
 ['des-carregando','Lista: carregando','challenges/challenges_screen.dart:24',()=>lista(0,loading())],
 ['des-erro','Lista: erro','challenges/challenges_screen.dart:24',()=>lista(0,error())],
]},
{g:'Desafios · detalhe e resultado',s:[
 ['des-campeao','Ranking com campeão único','challenges/challenge_detail_screen.dart:2180',()=>det({sel:1,body:[cen(`<span style="position:relative;display:grid;place-items:center;width:82px;height:82px;border-radius:41px;border:2.5px solid var(--on)"><span class="av" style="position:static;width:70px;height:70px;font-size:22px">RM</span></span>`,h3('Rafael Moura'),mute('18 check-ins')),group('',rank([['2','MD','Marina Duarte','16 check-ins'],['3','BP','Bianca Prado','15 check-ins']]))]})],
 ['des-provisorio-contestar','Resultado provisório: contestar','challenges/challenge_detail_screen.dart:1310',()=>provis(link('Contestar'))],
 ['des-contestacao-analise','Contestação em análise','challenges/challenge_detail_screen.dart:1310',()=>provis(badge('Em análise'))],
 ['des-contestacao-analisada','Contestação analisada','challenges/challenge_detail_screen.dart:1310',()=>provis('<span class="zt ok">Analisada</span>')],
 ['des-contestar-folha','Folha Contestar resultado','challenges/challenge_detail_screen.dart:786',()=>sheet(provis(link('Contestar')),{title:'Contestar resultado',body:flds(textarea('','',{ph:'Conte o que não está certo'})),buttons:btn('Enviar contestação')})],
 ['des-contestacao-enviada','Contestação enviada','challenges/challenge_detail_screen.dart:825',()=>toast(provis(badge('Em análise')),'Contestação enviada para análise')],
 ['des-menu-sair','Menu do participante','challenges/challenge_detail_screen.dart:905',()=>menu(det(),'Opções do desafio',[['Sair do desafio','out',true]])],
 ['des-sair-confirmar','Confirmar saída','challenges/challenge_detail_screen.dart:896',()=>confirm(det(),{title:'Sair do desafio?',text:'',ok:'Sair do desafio'})],
 ['des-menu-encerrar','Menu: Encerrar agora','challenges/challenge_detail_screen.dart:849',()=>menu(det(),'Opções do desafio',[['Editar desafio','pen'],['Encerrar agora','flag'],['Cancelar desafio','x',true]])],
 ['des-encerrar-confirmar','Confirmar encerrar agora','challenges/challenge_detail_screen.dart:852',()=>confirm(det(),{title:'Encerrar o desafio agora?',text:'O resultado fica provisório por 48 h.',ok:'Encerrar agora'})],
 ['des-menu-excluir','Menu: ninguém entrou','challenges/challenge_detail_screen.dart:861',()=>menu(det(),'Opções do desafio',[['Editar desafio','pen'],['Excluir desafio<small style="display:block;color:var(--mute)">Ninguém entrou ainda</small>','trash',true]])],
 ['des-excluir-confirmar','Confirmar exclusão','challenges/challenge_detail_screen.dart:866',()=>confirm(det(),{title:'Excluir o desafio?',text:'O desafio some de vez. Não dá para desfazer.',ok:'Excluir desafio'})],
 ['des-lotado','Entrada: desafio lotado','challenges/challenge_detail_screen.dart:2474',()=>entrada('Desafio lotado',{dis:true})],
 ['des-limite-hoje','Limite de hoje atingido','challenges/challenge_detail_screen.dart:2465',()=>entrada('Limite de hoje atingido',{dis:true})],
 ['des-assinar','Entrada: assinar para participar','challenges/challenge_detail_screen.dart:2455',()=>entrada('Assinar para participar',{icon:'crown'})],
 ['des-nascimento','Folha data de nascimento','challenges/challenge_birth_date_sheet.dart:14',()=>sheet(entrada('Participar'),{title:'Informe sua data de nascimento',text:'Desafios são só para maiores de 18 anos.',body:flds(select('Data de nascimento','12/04/1994',{icon:'cal'}),'<small style="color:var(--mute)">Confira antes de salvar: depois a data não pode ser alterada.</small>'),buttons:btn('Salvar e participar')})],
 ['des-treinos','Meus treinos no desafio','challenges/challenge_workout_shares.dart:14',()=>workouts([zb(row('Corrida',{icon:'pulse',s:'12 jan · 5,20 km',right:ib('share','Compartilhar no mural')}),row('Ciclismo',{icon:'pulse',s:'10 jan · Este treino não tem distância medida suficiente para pontuar por distância.',right:''})).replace('<button class="zr ','<div class="zr ').replace('</button></button>','</button></div>'),btn('Ver mais',{sec:true})])],
 ['des-treinos-vazio','Meus treinos: vazio','challenges/challenge_workout_shares.dart:111',()=>workouts(text('Nenhum treino disponível neste período.'))],
 ['des-treinos-erro','Meus treinos: erro','challenges/challenge_workout_shares.dart:141',()=>workouts(error('Não foi possível carregar',''))],
 ['des-duvidas','Dúvidas e orientações','challenges/challenge_questions.dart:17',()=>duvidas([qcard('Caminhada conta?','Sim, a partir de 30 minutos.'),qcard('Vale treino na academia do prédio?','Aguardando resposta',true),pad(btn('Ver mais perguntas',{sec:true}),btn('Fazer uma pergunta',{sec:true}))])],
 ['des-duvidas-vazio','Dúvidas: vazio','challenges/challenge_questions.dart:120',()=>duvidas([text('Ainda não há perguntas.'),pad(btn('Fazer uma pergunta',{sec:true}))])],
 ['des-duvidas-carregando','Dúvidas: carregando','challenges/challenge_questions.dart:118',()=>duvidas(loading('Carregando perguntas…'))],
 ['des-duvidas-erro','Dúvidas: erro','challenges/challenge_questions.dart:115',()=>duvidas([err('Não foi possível concluir. Tente novamente.'),pad(btn('Tentar novamente',{sec:true}))])],
 ['des-perguntar','Fazer uma pergunta','challenges/challenge_questions.dart:164',()=>duvidas([flds(textarea('Sua pergunta','')),pad(btn('Enviar pergunta'))])],
 ['des-responder','Responder pergunta','challenges/challenge_questions.dart:177',()=>duvidas([qcard('Vale treino na academia do prédio?','Aguardando resposta'),flds(textarea('Sua resposta','')),pad(btn('Publicar resposta'))])],
 ['des-premiacao','Premiação aberta','challenges/challenge_prizes.dart:15',()=>aba(2,[group('',[row('Ver premiação',{right:icon('down')})]),items(bloco('Prêmio do 1º lugar',{sub:'Um mês de aulas no Studio Norte'+media('challenges.webp',{ratio:'16/9'}).replace('margin:12px 16px 0','margin:10px 0 0;display:block')}),bloco('Empate no 2º lugar',{sub:'Camiseta do desafio'}),bloco('Regra de desempate para a premiação',{sub:'Vence quem tiver mais dias ativos.'}))])],
 ['des-hist-atualizando','Aviso: atualizando atividades','challenges/challenge_detail_screen.dart:298',()=>det({top:note('Atualizando atividades…')})],
 ['des-hist-permissao','Aviso: permissões de saúde','challenges/challenge_detail_screen.dart:300',()=>det({top:note('As permissões de saúde do aparelho limitam o histórico disponível.')})],
 ['des-hist-parcial','Aviso: histórico parcial','challenges/challenge_detail_screen.dart:302',()=>det({top:note('Parte do histórico pode ainda estar pendente. Confira a integração em Configurações.')})],
 ['des-nao-encontrado','Desafio não encontrado','challenges/challenge_detail_screen.dart:2546',()=>page({title:'Desafio',body:empty('Desafio não encontrado','')})],
 ['des-abrir-erro','Erro ao abrir o desafio','challenges/challenge_detail_screen.dart:2592',()=>page({title:'Desafio',body:error()})],
 ['des-admin-remover','Confirmar tirar da administração','challenges/challenge_participants_screen.dart:190',()=>sheet(page({title:'Participantes',body:group('Administração',[row('Rafael Moura',{av:'RM',s:'Administrador'})])}),{title:'Rafael Moura',text:'Deixa de administrar e continua como membro.',buttons:btn('Tirar da administração')})],
]},
{g:'Desafios · check-in e recados',s:[
 ['chk-registros-erro','Check-in: registros não carregaram','challenges/challenge_record_views.dart:275',()=>page({title:'Novo check-in',body:[err('Não foi possível carregar os registros.'),pad(btn('Tentar novamente',{sec:true}))],foot:btn('Fazer check-in',{dis:true})})],
 ['chk-validar','Check-in aguardando validação','challenges/challenge_checkin_topic_screen.dart:205',()=>checkinPost(pad('<span class="zt wait">Aguardando validação</span>'),{foot:`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${btn('Recusar',{sec:true})}${btn('Validar')}</div>`})],
 ['chk-pinca','Check-in: pinça na foto ou no vídeo','core/widgets/pinch_preview.dart',()=>OF.pinca(checkinPost(),'hyrox.jpg',{top:24})],
 ['chk-validar-mural','Mural: validar ou recusar','challenges/challenge_wall.dart:384',()=>det({body:items(item('Bianca Prado',{av:'BP',sub:'Treino de força · Aguardando validação',actions:[['Recusar'],['Validar','ok']]}))})],
 ['chk-denunciar','Denunciar','challenges/challenge_checkin_topic_screen.dart:175 · communities/community_detail_screen.dart:1346',()=>sheet(checkinPost(),{title:'Denunciar',body:flds(textarea('','',{ph:'Conte o motivo'})),buttons:[btn('Enviar'),btn('Cancelar',{sec:true})]})],
 ['chk-denuncia-enviada','Denúncia enviada','challenges/challenge_checkin_topic_screen.dart:184',()=>toast(checkinPost(),'Denúncia enviada')],
 ['rec-indisponivel','Recado indisponível','challenges/challenge_stories_ui.dart:545',()=>toast(det(),'Não foi possível abrir este conteúdo.')],
 ['rec-ja-vista','Comemoração já vista','challenges/challenge_stories_ui.dart:545',()=>toast(det({sel:1}),'Você já viu esta comemoração.')],
 ['rec-removida','Comemoração removida','challenges/challenge_stories_ui.dart:608',()=>toast(det({sel:1}),'Comemoração removida.')],
 ['chk-contou-em','Contou em (detalhe da atividade)','challenges/activity_counted_in.dart:25',()=>page({title:'Corrida',body:[stat([['5,20 km','Distância'],['28:40','Tempo']]),group('Contou em',[row('30 dias em movimento',{icon:'badge',s:'<span class="zt ok">1 check-in</span>'})]),group('',[row('Desafio do bairro',{icon:'heart',s:'Mesma atividade · já contada',chevron:false})])]})],
]},
{g:'Desafios · criar e pontuação diária',s:[
 ['cri-premios','Classificação: premiação','challenges/challenge_form_screen.dart:1498',()=>premios(false)],
 ['cri-premios-imagem','Premiação com imagem','challenges/challenge_form_screen.dart:1520',()=>premios(true)],
 ['cri-checkin-manual','Permitir check-in manual','challenges/challenge_form_screen.dart:1328',periodo],
 ['cri-distancia','Exigir distância medida','challenges/challenge_form_screen.dart:1561',()=>classif(group('',[toggle('Exigir distância medida',true,'Só distâncias medidas contam para distância, ritmo e velocidade.')]))],
 ['dia-editor','Regras de pontuação diária','challenges/challenge_daily_editor.dart:17',diaria],
 ['dia-regra-meta','Regra diária: meta','challenges/challenge_daily_editor.dart:136',()=>regra([flds(select('Métrica','Água')),origens,flds(select('Regra diária','Pontos por meta'),select('Comparação','Pelo menos'),field('Valor de referência (ml)','2000',{type:'number'}),field('Pontos','2',{type:'number'}))])],
 ['dia-regra-faixas','Regra diária: faixas','challenges/challenge_daily_editor.dart:295',()=>regra([flds(select('Métrica','Sono')),origens,flds(select('Regra diária','Faixas de pontuação'),field('Valor de referência (min)','360',{type:'number'}),field('Pontos','1',{type:'number'}),btn('Remover',{sec:true}),field('Valor de referência (min)','420',{type:'number'}),field('Pontos','3',{type:'number'}),btn('Remover',{sec:true}),btn('Adicionar faixa',{sec:true,icon:'plus'}),'<small style="color:var(--red)">Confira as fontes e informe metas e pontos válidos. As faixas devem crescer em valor e pontos.</small>')])],
 ['dia-painel-autorizar','Pontuação diária: sem autorização','challenges/challenge_daily_panel.dart:51',()=>painel([regrasDia,btn('Autorizar o cálculo de pontos',{sec:true})])],
 ['dia-painel-resultado','Pontuação diária: resultado','challenges/challenge_daily_panel.dart:305',()=>painel([regrasDia,zb(row('Dia da pontuação',{s:'12/01/2027',right:icon('cal')})),btn('Atualizar meus pontos'),'<div style="text-align:center"><b class="nbig">5 pontos</b></div>',zb(row('Água',{s:'Pontuado',v:'2 pontos',chevron:false}),row('Sono',{s:'Limite diário atingido',v:'3 pontos',chevron:false}),row('Tempo de tela',{s:'Meta não atingida',v:'0 pontos',chevron:false})),btn('Retirar autorização',{sec:true})])],
 ['dia-revogar','Retirar autorização','challenges/challenge_daily_panel.dart:152',()=>confirm(det(),{title:'Retirar autorização',text:'Sua autorização e os resultados calculados a partir dela serão retirados deste desafio.',ok:'Retirar autorização'})],
 ['dia-publicar','Publicar pontuação diária','challenges/challenge_daily_panel.dart:227',()=>confirm(det(),{title:'Publicar desafio',text:'Publique as regras diárias para abrir a participação neste desafio.',ok:'Publicar desafio',del:false,cancel:'Cancelar'})],
 ['dia-consentimento','Autorizar o cálculo de pontos','challenges/challenge_daily_bindings.dart:27',()=>sheet(det(),{title:'Autorizar o cálculo de pontos',text:'A OnlyFit usa as atividades escolhidas para calcular seus pontos. O desafio recebe a pontuação. Você pode retirar a autorização.',body:[zb(row('Água',{s:'Registro manual',chevron:false})),flds(select('Água','Beber água · Rotina da manhã'))],buttons:btn('Autorizar e continuar')})],
 ['dia-sem-protocolo','Autorização: sem protocolo compatível','challenges/challenge_daily_bindings.dart:194',()=>sheet(det(),{title:'Autorizar o cálculo de pontos',text:'A OnlyFit usa as atividades escolhidas para calcular seus pontos. O desafio recebe a pontuação. Você pode retirar a autorização.',body:zb(row('Água',{s:'Aplique um protocolo compatível ao calendário do MyFit para usar esta regra.',chevron:false})),buttons:btn('Autorizar e continuar',{dis:true})})],
]},
{g:'Corrida ao vivo',s:[
 ['cor-criar','Criar competição ao vivo','challenges/live_race.dart:969',()=>det({body:pad(btn('Criar competição ao vivo',{sec:true,icon:'plus'}))})],
 ['cor-agendada','Competição agendada','challenges/live_race.dart:983',()=>evento('Agendado','Ver competição')],
 ['cor-ao-vivo','Competição ao vivo no desafio','challenges/live_race.dart:992',()=>evento('Ao vivo','Ver competição')],
 ['cor-encerrada-cartao','Competição encerrada no desafio','challenges/live_race.dart:989',()=>evento('Encerrado','Ver resultado')],
 ['cor-data','Agendar largada: data','challenges/live_race.dart:532',()=>sheet(det(),{title:'Data',body:calendar(16),buttons:btn('Continuar')})],
 ['cor-hora','Agendar largada: hora','challenges/live_race.dart:540',()=>sheet(det(),{title:'Hora',body:`<div style="display:flex;justify-content:center;gap:10px;font:600 44px Sora,sans-serif;padding:12px 0"><span style="padding:8px 18px;border-radius:16px;background:rgb(var(--w)/.07)">07</span>:<span style="padding:8px 18px;border-radius:16px;background:rgb(var(--w)/.07)">00</span></div>`,buttons:btn('Continuar')})],
 ['cor-distancia','Escolha a distância','challenges/live_race.dart:560',()=>sheet(det(),{title:'Escolha a distância',text:'Competição ao vivo · 16 jan · 07:00',body:zb(['5 km','10 km','21 km','42 km'].map(t=>row(t)))})],
 ['cor-data-invalida','Data fora do desafio','challenges/live_race.dart:532',()=>toast(det(),'Escolha uma data futura dentro do desafio.')],
 ['cor-entrar','Entrar na corrida','challenges/live_race.dart:693',()=>gate(false,'Participar da corrida')],
 ['cor-verificando','Verificando localização','challenges/live_race.dart:760',()=>gate(true,'Verificando localização…')],
 ['cor-entrar-erro','Sem localização precisa','challenges/live_race.dart:763',()=>gate(false,'Verificar novamente','<p style="color:var(--red);text-align:center;font-size:14px;margin-bottom:8px">Permita a localização precisa nos ajustes do celular.</p>'+btn('Abrir ajustes do celular',{sec:true}))],
 ['cor-gps-permissao','Ativar o GPS','challenges/live_race.dart:208',()=>sheet(gate(false,'Participar da corrida'),{title:'Ative o GPS do celular para participar.',buttons:[btn('Abrir ajustes do celular'),btn('Cancelar',{sec:true})]})],
 ['cor-sala','Sala de largada','challenges/live_race.dart:1122',()=>race('Sala de largada',sala(),{foot:btn('Sair da corrida',{sec:true})})],
 ['cor-sala-admin','Sala de largada: organizador','challenges/live_race.dart:852',()=>race('Sala de largada',sala(),{foot:[btn('Dar largada'),btn('Sair da corrida',{sec:true})]})],
 ['cor-sala-bloqueada','Largada ainda indisponível','challenges/live_race.dart:824',()=>race('Sala de largada',sala(),{foot:['<p style="text-align:center;font-size:13px;color:var(--mute)">Largada disponível a partir de 16 de jan. 07:00</p>',btn('Dar largada',{dis:true})]})],
 ['cor-espectador','Modo espectador','challenges/live_race.dart:778',()=>race('Sala de largada',[note('Modo espectador'),...sala()])],
 ['cor-confirmar-largada','Confirmar largada','challenges/live_race.dart:859',()=>confirm(race('Sala de largada',sala()),{title:'Iniciar contagem de 10 segundos?',text:'',ok:'Confirmar',del:false,cancel:'Cancelar'})],
 ['cor-contagem','Contagem de largada','challenges/live_race.dart:1146',()=>race('Largada',cen('<b style="font:600 18px Sora,sans-serif;margin-top:40px">Corrida · 5 km</b>','<div style="width:200px;height:200px;border-radius:50%;border:8px solid var(--g1);display:grid;place-items:center;font:600 84px Sora,sans-serif">7</div>',mute('Prepare-se')))],
 ['cor-andamento','Corrida em andamento','challenges/live_race.dart:49',()=>andamento()],
 ['cor-gps-interrompido','Corrida: GPS interrompido','challenges/live_race.dart:239',()=>andamento('GPS interrompido. Reconecte para continuar.',[btn('Reconectar GPS'),btn('Sair da corrida',{sec:true})])],
 ['cor-gps-desligado','Corrida: GPS desligado','challenges/live_race.dart:269',()=>andamento('GPS desligado. Reative a localização para continuar.',[btn('Reconectar GPS'),btn('Sair da corrida',{sec:true})])],
 ['cor-sinal','Corrida: aguardando sinal','challenges/live_race.dart:175',()=>andamento('Aguardando sinal preciso')],
 ['cor-sair','Sair da corrida','challenges/live_race.dart:901',()=>confirm(andamento(),{title:'Sair da corrida?',text:'Após a largada, sair encerra sua participação.',ok:'Confirmar',cancel:'Cancelar'})],
 ['cor-encerrar','Encerrar para todos','challenges/live_race.dart:865',()=>confirm(andamento('',btn('Encerrar prova',{del:true})),{title:'Encerrar para todos?',text:'',ok:'Confirmar',cancel:'Cancelar'})],
 ['cor-resultado','Resultado da prova','challenges/live_race.dart:484',()=>fim()],
 ['cor-salva','Corrida salva no MyFit','challenges/live_race.dart:491',()=>toast(fim(),'Corrida salva no MyFit')],
]},
{g:'Comunidades · lista, página e acervo',s:[
 ['com-criadas-vazio','Criadas por você: vazio','communities/communities_screen.dart:20',()=>page({title:'Comunidades',top:[tabs(['Participando','Criadas por você','Descobrir'],1),search('Buscar comunidade',{filter:true})],body:empty('Você ainda não criou comunidades','Crie uma comunidade para reunir quem treina como você.','Nova comunidade'),nav:'exp'})],
 ['com-acervo','Acervo: biblioteca','communities/community_library_tab.dart:43',arquivos],
 ['com-acervo-midia','Acervo: vídeos e imagens','communities/community_library_tab.dart:274',()=>acervo([pad(btn('Material',{sec:true,icon:'file'})),media('hyrox.jpg'),group('',[row('Técnica de passada',{s:'Vídeo · 4 respostas',right:icon('vdots')})]),pad(`<div style="display:flex;align-items:center">${ib('heart','Curtir')}<small>12</small>${ib('chat','4 respostas')}<small style="flex:1">4</small>${ib('down','Baixar')}</div>`)],1)],
 ['com-acervo-menu','Acervo: ações do material','communities/community_library_tab.dart:334',()=>menu(arquivos(),'Planilha de treino 10 km',[['Excluir','trash',true],['Denunciar','flag']])],
 ['com-acervo-vazio','Acervo vazio','communities/community_library_tab.dart:128',()=>page({title:'Acervo',body:empty('O acervo ainda está vazio.','')})],
 ['com-midia-vazio','Acervo: sem vídeos ou imagens','communities/community_library_tab.dart:163',()=>acervo(empty('Nenhum vídeo ou imagem ainda.',''),1)],
 ['com-arquivos-vazio','Acervo: sem arquivos','communities/community_library_tab.dart:195',()=>acervo([libTop,empty('Nenhum arquivo ainda.','')])],
 ['com-acervo-sem-resultado','Acervo: busca sem resultado','communities/community_library_tab.dart:241',()=>acervo([search('Buscar na biblioteca',{value:'maratona',filter:true}),empty('Nada encontrado.','')])],
 ['com-regras','Aba Regras','communities/community_detail_screen.dart:276',()=>page({title:'Regras',body:text('Respeite o ritmo de cada pessoa. Sem propaganda. Treinos em grupo saem no horário marcado.',{mute:false})})],
 ['com-mais-acoes','Menu Mais ações','communities/community_detail_screen.dart:713',mais],
 ['com-notificacoes','Notificações da comunidade','communities/community_notification_sheet.dart:13',()=>sheet(comu(),{title:'Notificações',body:zb(row('Tudo',{icon:'bell',s:'Avisos no celular e no sino.',right:icon('check')}),row('Só importantes',{icon:'bell',s:'No celular, só respostas, comentários e lembretes.',chevron:false}),row('Silenciada',{icon:'volx',s:'Nada no celular nem no sino. Cancelamento de evento continua avisando.',chevron:false}))})],
 ['com-sair','Sair da comunidade','communities/community_detail_screen.dart:775',()=>confirm(comu(),{title:'Sair da comunidade?',text:'',ok:'Confirmar',cancel:'Cancelar'})],
 ['com-excluir-publicacao','Excluir publicação','communities/community_detail_screen.dart:555',()=>confirm(comu(),{title:'Excluir esta publicação?',text:'',ok:'Confirmar',cancel:'Cancelar'})],
 ['com-remover-publicacao','Remover publicação do mural','communities/community_detail_screen.dart:555',()=>confirm(comu(),{title:'Remover esta publicação do mural?',text:'',ok:'Confirmar',cancel:'Cancelar'})],
 ['com-cancelar-evento','Cancelar evento','communities/community_topic_screen.dart:236',()=>confirm(topico(),{title:'Cancelar este evento?',text:'',ok:'Cancelar evento'})],
 ['com-excluir','Excluir comunidade','communities/community_delete_dialog.dart:7',()=>confirm(comu(),{title:'Excluir comunidade?',text:'Esta ação encerrará a comunidade e removerá o acesso dos participantes. Não será possível desfazê-la.',ok:'Excluir comunidade',cancel:'Cancelar'})],
 ['com-presenca','Quem esteve presente','communities/community_detail_screen.dart:1267',()=>presenca(checks(check('Rafael Moura',true),check('Bianca Prado',false),check('Diego Sales',false)))],
 ['com-presenca-bloqueada','Presença antes do evento','communities/community_detail_screen.dart:1288',()=>presenca(['<p>A presença pode ser marcada a partir do início do evento.</p>',zb(row('Rafael Moura',{av:'RM',chevron:false}),row('Bianca Prado',{av:'BP',chevron:false}))])],
 ['com-presenca-vazio','Presença: ninguém confirmou','communities/community_detail_screen.dart:1299',()=>presenca(empty('Ninguém confirmou presença ainda.',''))],
 ['com-visitante-entrar','Visitante: entrar','communities/community_detail_screen.dart:1081',()=>naoMembro('Entrar')],
 ['com-visitante-solicitar','Visitante: solicitar entrada','communities/community_detail_screen.dart:1129',()=>naoMembro('Solicitar entrada')],
 ['com-visitante-enviada','Visitante: solicitação enviada','communities/community_detail_screen.dart:1120',()=>naoMembro('Solicitação enviada',{dis:true})],
 ['com-visitante-paga','Visitante: comunidade paga','communities/community_detail_screen.dart:1125',()=>naoMembro('Entrar · R$ 24,90/mês')],
 ['com-visitante-renovar','Visitante: renovar acesso','communities/community_detail_screen.dart:1124',()=>naoMembro('Renovar acesso')],
 ['com-visitante-clube','Visitante: assinar Clube','communities/community_detail_screen.dart:1121',()=>naoMembro('Assinar Clube',{icon:'crown'})],
 ['com-visitante-convite','Visitante: só por convite','communities/community_detail_screen.dart:1128',()=>naoMembro('Somente por convite',{dis:true},false)],
 ['com-visitante-pausada','Visitante: entradas pausadas','communities/community_detail_screen.dart:1136',()=>naoMembro('Entradas pausadas',{dis:true},false)],
 ['com-somente-leitura','Aviso: somente leitura','communities/community_read_only_notice.dart:9',()=>comu({body:[banner('lock','Novas publicações estão desativadas nesta comunidade.',''),group('',[row('Marina Duarte',{av:'MD',s:'Até o próximo treino!',chevron:false})])]})],
 ['com-nao-encontrada','Comunidade não encontrada','communities/community_section_states.dart:7',()=>page({title:'Comunidade',body:empty('Comunidade não encontrada','')})],
 ['com-secao-erro','Seção com erro','communities/community_section_states.dart:30',()=>comu({body:error()})],
 ['com-pedidos','Membros: pedidos de entrada','communities/community_members.dart:65',()=>membros([h2('2 pedidos de entrada'),items(['Diego Sales','Carla Nunes'].map(n=>item(n,{av:n.split(' ').map(w=>w[0]).join(''),actions:[['Recusar'],['Aprovar','ok']]}))),pessoas])],
 ['com-ranking','Membros: mais ativos','communities/community_members.dart:292',()=>membros([card('<b>Você · Nível 3</b>',progress(64).replace('padding:0 16px','padding:8px 0'),'<small style="color:var(--mute)">320 de 500 pontos para o nível 4</small>'),h2('Mais ativos em janeiro','<small>pontos</small>'),group('',rank([['1','RM','Rafael Moura','210','Nível 5'],['2','MD','Marina Duarte','180','Nível 4'],['3','VC','Você','140','Nível 3']])),pessoas])],
 ['com-ranking-vazio','Membros: ranking vazio','communities/community_members.dart:330',()=>membros([h2('Mais ativos em janeiro','<small>pontos</small>'),empty('Ninguém pontuou este mês ainda.',''),pessoas])],
 ['com-remover-membro','Remover membro','communities/community_members.dart:201',()=>confirm(membros(pessoas),{title:'Remover Diego Sales da comunidade?',text:'',ok:'Remover membro',cancel:'Cancelar'})],
]},
{g:'Comunidades · publicações e criação',s:[
 ['com-material-cartao','Cartão de material','communities/community_post_views.dart:668',()=>comu({body:[group('',[row('Marina Duarte',{av:'MD',s:'Planilha da semana.',chevron:false})]),group('',[row('Planilha de treino 10 km',{icon:'file',s:'1,2 MB',right:icon('down')})])]})],
 ['com-atividade-indisponivel','Atividade indisponível','communities/community_post_views.dart:743',()=>comu({body:[group('',[row('Rafael Moura',{av:'RM',s:'Treino de hoje.',chevron:false})]),group('',[row('Atividade indisponível',{icon:'pulse',chevron:false})])]})],
 ['com-publicar-material','Publicar material','communities/community_composer.dart:388',()=>page({title:'Publicar no mural',body:[linha(['Texto ou foto','Enquete','Treino','Evento','Material'],4),flds(field('Título do material',''),textarea('Descrição (opcional)',''),btn('Escolher arquivo',{sec:true,icon:'clip'}))],foot:btn('Publicar',{dis:true})})],
 ['com-publicar-material-arquivo','Publicar material com arquivo','communities/community_composer.dart:408',()=>page({title:'Publicar no mural',body:[linha(['Texto ou foto','Enquete','Treino','Evento','Material'],4),flds(field('Título do material','Planilha de treino 10 km'),textarea('Descrição (opcional)','Quatro semanas.'),btn('planilha-10km.pdf',{sec:true,icon:'rep'}))],foot:btn('Publicar')})],
 ['com-foto-cheia','Foto em tela cheia','communities/community_post_media.dart:232',()=>dark(`<div style="height:100px;display:flex;align-items:flex-end;padding:0 16px"><button aria-label="Fechar" style="color:#fff;width:44px;height:44px">${I('x')}</button></div><div style="flex:1;background:url(../img/hyrox.jpg) center/contain no-repeat"></div>`)],
 ['com-video-cheio','Vídeo em tela cheia','communities/community_post_media.dart:112',()=>dark(`<div style="height:100px;display:flex;align-items:flex-end;padding:0 16px"><button aria-label="Fechar" style="color:#fff;width:44px;height:44px">${I('x')}</button></div><div style="flex:1;background:url(../img/hyrox.jpg) center/contain no-repeat"></div>`,{bottom:'<div style="height:60px;padding:0 20px"><div style="height:3px;background:rgba(255,255,255,.3)"><i style="display:block;width:35%;height:100%;background:#fff"></i></div></div>'})],
 ['com-acesso-gratis','Nova comunidade: acesso gratuito','communities/community_form_screen.dart:483',()=>acesso(0,[])],
 ['com-acesso-mensal','Nova comunidade: paga mensal','communities/community_form_screen.dart:450',()=>acesso(1,[chips(['Mensal','Compra única'],0),flds(field('Preço','R$ 24,90',{hint:'/mês'}),select('Negócio','Studio Norte'))])],
 ['com-acesso-unica','Nova comunidade: compra única','communities/community_form_screen.dart:467',()=>acesso(1,[chips(['Mensal','Compra única'],1),flds(field('Preço','R$ 99,00'),select('Negócio','Studio Norte')),h2('Acesso por'),durChips])],
 ['com-participacao','Nova comunidade: participação','communities/community_form_screen.dart:551',()=>wiz('Participação',2,4,[radioH('Entrada',[['Aberta'],['Com aprovação'],['Por convite']],0),group('',[toggle('Aparece no Explorar',true)]),radioH('Quem publica no mural',[['Todos os membros'],['Só a equipe']],0),h2('Espaços'),chips(['#Treinos ✕','#Dúvidas ✕'],[]),flds(field('Novo espaço',''),textarea('Regras da comunidade (opcional)',''))])],
 ['com-revisao','Nova comunidade: revisão','communities/community_form_screen.dart:887',()=>wiz('Revisão',3,4,[media('communities.webp'),group('',[row('Preço',{v:'R$ 24,90 / mês',chevron:false}),row('Entrada',{v:'Aberta',chevron:false}),row('No Explorar',{v:'Sim',chevron:false}),row('Quem publica',{v:'Todos os membros',chevron:false}),row('Espaços',{v:'#Treinos #Dúvidas',chevron:false})]),text('Depois de publicada, a comunidade não muda de paga para gratuita.')],btn('Publicar comunidade'))],
 ['com-editar-pausar','Editar: pausar e excluir','communities/community_form_screen.dart:528',()=>page({title:'Editar comunidade',body:[radioH('Entrada',[['Aberta'],['Com aprovação'],['Por convite']],0),group('',[toggle('Aparece no Explorar',true),toggle('Pausar novas entradas',false)]),text('Excluir tira a comunidade de todas as listas e encerra o acesso de todos. Os registros ficam guardados para auditoria.'),pad(btn('Excluir comunidade',{del:true}))],foot:btn('Salvar')})],
]},
{g:'Clube · assinante e visitante',s:[
 ['clu-ver-visitante','Faixa: visualizando como visitante','club/club_screen.dart:101',()=>page({title:'Clube',body:[banner('eye','Visualizando como visitante',''),clubHead(false),group('O que você recebe',[row('Conteúdo exclusivo',{icon:'grid',chevron:false}),row('Biblioteca',{icon:'box',chevron:false})])],foot:btn('Assinar · R$ 39,90/mês',{dis:true})})],
 ['clu-ver-assinante','Faixa: visualizando como assinante','club/club_screen.dart:101',()=>inicio(banner('eye','Visualizando como assinante',''))],
 ['clu-indisponivel','Clube indisponível','club/club_screen.dart:56',()=>page({title:'Clube',body:empty('Este Clube não está disponível.','')})],
 ['clu-erro','Clube: erro ao abrir','club/club_screen.dart:47',()=>page({title:'Clube',body:error()})],
 ['clu-compra','Compra rápida','club/club_quick_buy_sheet.dart:80',()=>compra()],
 ['clu-compra-detalhes','Compra rápida: detalhes','club/club_quick_buy_sheet.dart:424',()=>compra({expanded:true})],
 ['clu-compra-pagamento','Compra rápida: pagamento','club/club_quick_buy_sheet.dart:492',()=>OF.pay(page({title:'Feed',body:media('bodybuilding.jpg',{ratio:'3/4'})}),{item:'Clube Studio Norte · mensal',price:'R$ 39,90',method:'saved',action:'Assinar por R$ 39,90'})],
 ['clu-compra-erro','Compra rápida: erro','club/club_quick_buy_sheet.dart:437',()=>compra({extra:'<p style="color:var(--red)">Algo deu errado. Tente novamente.</p>'+btn('Tentar novamente',{sec:true}),cta:btn('Assinar Clube',{dis:true})})],
 ['clu-compra-iphone','iPhone: App Store e cartão','club/club_quick_buy_sheet.dart:492',()=>compraIos(),1],
 ['clu-compra-iphone-aviso','iPhone: aviso da Apple','club/club_quick_buy_sheet.dart:492',()=>compraIos()+LOJA.aviso(),1],
 ['clu-compra-iphone-cartao','iPhone: pagamento com cartão','club/club_quick_buy_sheet.dart:492',()=>OF.pay(page({title:'Feed',body:media('bodybuilding.jpg',{ratio:'3/4'})}),{item:'Clube Studio Norte · mensal',price:'R$ 39,90',method:'saved',action:'Assinar por R$ 39,90',soCartao:true}),1],
 ['clu-compra-confirmando','Confirmando acesso','club/club_quick_buy_sheet.dart:319',()=>sheet(page({title:'Feed',body:media('bodybuilding.jpg',{ratio:'3/4'})}),{body:loading('Confirmando acesso…')})],
 ['clu-boas-vindas','Boas-vindas ao Clube','club/club_welcome_screen.dart:13',()=>page({title:'',body:cen(bigIc('crown'),h3('Bem-vindo ao Clube Studio Norte')),foot:[btn('Ver o conteúdo',{icon:'grid'}),btn('Abrir a comunidade',{sec:true,icon:'users'}),btn('Abrir a biblioteca',{sec:true,icon:'box'})]})],
 ['clu-inicio','Área do assinante: Início','club/club_member_area.dart:291',()=>inicio()],
 ['clu-conteudo','Área do assinante: Conteúdo','club/club_member_area.dart:365',()=>clube(1,group('',[row('Mobilidade antes do agachamento',{img:'bodybuilding.jpg',s:'Vídeo · há 2 dias'}),row('Cardápio de pré-treino',{img:'nutrition-editorial.jpg',s:'há 5 dias'}),row('Protocolo da semana',{img:'protocol-editorial.jpg',s:'há 1 semana'})]))],
 ['clu-conteudo-vazio','Conteúdo vazio','club/club_member_area.dart:388',()=>clube(1,empty('Nenhum post exclusivo ainda',''))],
 ['clu-comunidade','Área do assinante: Comunidade','club/club_member_area.dart:460',()=>clube(3,[group('',[row('Comunidade Studio Norte',{icon:'users',s:'58 membros',chevron:false})]),pad(btn('Abrir comunidade'))])],
 ['clu-comunidade-removido','Comunidade: removido','club/club_member_area.dart:542',()=>clube(3,text('Removido da comunidade'))],
 ['clu-comunidade-entrar','Comunidade: entrar de novo','club/club_member_area.dart:552',()=>clube(3,[group('',[row('Comunidade Studio Norte',{icon:'users',s:'58 membros',chevron:false})]),pad(btn('Entrar de novo'))])],
 ['clu-lives','Lives em breve','club/club_member_area.dart:166',()=>clube(5,group('',[row('Lives',{icon:'vid',tag:'Em breve',chevron:false})]))],
 ['clu-pagamento-pendente','Pagamento pendente','club/club_member_area.dart:180',()=>inicio(banner('alert','Pagamento pendente','Acesso até 20 de jan. de 2027',link('Atualizar pagamento')))],
 ['clu-encerrado','Clube encerrado','club/club_member_area.dart:235',()=>inicio(banner('arch','Clube encerrado','Você mantém o acesso até 31 de jan. de 2027<br>Cancele nos ajustes da loja para não renovar.'))],
 ['clu-biblioteca','Biblioteca do assinante','club/club_library.dart:296',()=>clube(2,[group('',[row('Base de Força',{img:'bodybuilding.jpg',s:'Curso'}),row('Guia de nutrição',{img:'nutrition-editorial.jpg',s:'Ebook'})]),items(item('Treino de pernas',{sub:'Treino',actions:[['Adicionar ao Meu Fit','ok']]}),item('Rotina da manhã',{sub:'Protocolo',actions:[['Abrir no Meu Fit']]}),bloco('Plano de 8 semanas',{sub:'Programa · Indisponível'}))])],
 ['clu-biblioteca-adicionado','Adicionado ao Meu Fit','club/club_library.dart:317',()=>toast(clube(2,items(item('Treino de pernas',{sub:'Treino',actions:[['Abrir no Meu Fit']]}))),'Adicionado ao Meu Fit')],
 ['clu-assistente-aviso','Assistente: aviso inicial','club/club_assistant_chat.dart:467',()=>page({title:'Clube',body:[clubTabs(4),cen(bigIc('zap'),h3('Assistente do Studio Norte'),mute(notice))],foot:btn('Entendi e quero continuar')})],
 ['clu-assistente','Assistente: conversa','club/club_assistant_chat.dart:65',conversa],
 ['clu-assistente-limite','Assistente: limite do dia','club/club_assistant_chat.dart:328',()=>chat(bub('Quantas séries no supino?',true)+bub('Três séries de 8 a 12 repetições.'),{left:'Restam 0 de 20',dis:true})],
 ['clu-denunciar-resposta','Denunciar resposta','club/club_assistant_chat.dart:658',()=>sheet(conversa(),{title:'Denunciar resposta',body:[radios([['Resposta errada'],['Pode causar dano'],['Ofensiva'],['Outro motivo']],0),flds(textarea('Detalhes (opcional)',''))],buttons:btn('Enviar denúncia')})],
 ['clu-historico','Histórico do assistente','club/club_assistant_chat.dart:757',()=>sheet(conversa(),{title:'Histórico',body:zb(row('Como aqueço antes do agachamento?',{icon:'chat',right:icon('right')}),row('Quantas séries no supino?',{icon:'chat'}))})],
 ['clu-historico-vazio','Histórico vazio','club/club_assistant_chat.dart:818',()=>sheet(conversa(),{title:'Histórico',body:empty('Nenhuma conversa ainda','')})],
 ['clu-story-enquete','Story: enquete','club/club_interactions.dart:209',()=>story(caixa('Qual treino amanhã?',opc('Força',64,true)+opc('Corrida',36)+'<small>25 votos</small>'))],
 ['clu-story-caixinha','Story: caixinha','club/club_interactions.dart:318',()=>story(caixa('Qual a sua maior dúvida de treino?','<div style="color:var(--ink)">'+btn('Perguntar')+'</div>'))],
 ['clu-story-perguntar','Folha Perguntar','club/club_interactions.dart:411',()=>sheet(story(''),{title:'Qual a sua maior dúvida de treino?',body:flds(textarea('','',{ph:'Escreva sua pergunta'})),buttons:btn('Enviar')})],
 ['clu-meus-encerrado','Meus Clubes: encerrado pelo dono','club/my_clubs_screen.dart:59',()=>page({title:'Meus Clubes',body:group('',[row('Clube Studio Norte',{icon:'crown',s:'Clube encerrado<br>Você mantém o acesso até 31/01/2027<br>Cancele nos ajustes da loja para não renovar.'})])})],
]},
{g:'Clube · dono',s:[
 ['dono-sem-clube','Negócio sem Clube','club/club_workspace_card.dart:124',()=>page({title:'Studio Norte',body:[group('Seu Clube',[row('Conteúdo exclusivo e comunidade para quem assina todo mês.',{icon:'crown',chevron:false})]),pad(btn('Criar Clube',{icon:'crown'}))]})],
 ['dono-rascunho','Clube em rascunho','club/club_workspace_card.dart:306',()=>painelClube({status:'Rascunho',acao:['Publicar Clube','crown']})],
 ['dono-pausado','Clube pausado','club/club_workspace_card.dart:299',()=>painelClube({status:'Pausado',acao:['Retomar novas assinaturas','play']})],
 ['dono-arquivar','Arquivar o Clube','club/club_workspace_card.dart:41',()=>confirm(painelClube(),{title:'Arquivar o Clube?',text:'Ninguém novo assina. Quem já assina mantém o acesso até o fim do período pago.',ok:'Arquivar Clube',cancel:'Cancelar'})],
 ['dono-basico','Criar Clube: Básico','club/club_creation_screen.dart:370',()=>wiz('Básico',0,4,[flds(field('Nome do Clube','Clube Studio Norte')),pad(`<button class="ndcap">${icon('photo')}Capa</button>`),flds(field('Frase de chamada','Treino guiado e bastidores toda semana.'),field('Preço mensal','39,90',{hint:'R$ · BRL'}),field('Selo do assinante','Membro'))])],
 ['dono-beneficios','Criar Clube: Benefícios','club/club_creation_screen.dart:438',()=>wiz('Benefícios',1,4,[group('',[row('Conteúdo exclusivo',{icon:'grid',right:icon('check')}),toggle('Comunidade de assinantes',true)]),flds(field('Nome da comunidade de assinantes','',{ph:'Comunidade Clube Studio Norte'})),group('',[row('Lives · em breve',{icon:'vid',chevron:false})])])],
 ['dono-biblioteca-passo','Criar Clube: Biblioteca','club/club_creation_screen.dart:314',()=>wiz('Biblioteca',2,4,[banca(0),group('',[toggle('Base de Força',true),toggle('Guia de nutrição',false)])])],
 ['dono-revisao','Criar Clube: Revisão','club/club_creation_screen.dart:479',()=>wiz('Revisão',3,4,[h2('Básico',link('Editar')),group('',[row('Clube Studio Norte',{av:'SN',s:'Treino guiado e bastidores toda semana.<br>R$ 39,90/mês',chevron:false})]),h2('Benefícios',link('Editar')),group('',[row('Conteúdo exclusivo',{icon:'grid',chevron:false}),row('Comunidade de assinantes',{icon:'users',chevron:false})])],btn('Publicar Clube'))],
 ['dono-publicado','Clube publicado','club/club_creation_screen.dart:632',()=>page({back:false,title:'',right:iconBtn('x','Fechar'),body:cen(bigIc('crown'),h3('Clube publicado'),mute('Clube Studio Norte')),foot:[btn('Fazer o primeiro post exclusivo'),btn('Compartilhar meu Clube',{sec:true,icon:'share'})]})],
 ['dono-biblioteca','Gerir biblioteca do Clube','club/club_library.dart:152',()=>page({title:'Biblioteca',body:[banca(0),group('',[toggle('Base de Força',true),toggle('Guia de nutrição',true),toggle('Corrida para iniciantes',false)])]})],
 ['dono-biblioteca-vazia','Seletor sem produtos','club/club_library.dart:249',()=>page({title:'Biblioteca',body:[banca(2),empty('Nenhum produto publicado','')]})],
 ['dono-assistente','Assistente: configuração','club/club_assistant_manage_screen.dart:32',()=>assist('',fontes)],
 ['dono-assistente-vazio','Assistente sem fontes','club/club_assistant_manage_screen.dart:362',()=>assist('',text('Nenhuma fonte ainda'))],
 ['dono-assistente-fonte-menu','Ações da fonte','club/club_assistant_manage_screen.dart:543',()=>menu(assist('',fontes),'guia-aquecimento.pdf',[['Reprocessar','sync'],['Remover','trash',true]])],
 ['dono-termo','Assistente: condições','club/club_assistant_manage_screen.dart:413',()=>assist(card(`<b>${icon('shield')} Condições dos Assistentes de IA para Profissionais</b><div>${link('Ler o termo completo')}</div>`,check('Como Profissional, li e aceito as condições dos Assistentes de IA (Termo de Uso, Parte IV).',false),btn('Aceitar e continuar',{dis:true})),fontes)],
 ['dono-fonte-adicionar','Adicionar fonte','club/club_assistant_manage_screen.dart:134',()=>menu(assist('',fontes),'Adicionar fonte',[['Curso ou ebook da Biblioteca','box'],['Arquivo PDF, DOCX ou TXT','up'],['Texto livre','pen']])],
 ['dono-fonte-curso','Escolher curso ou ebook','club/club_assistant_manage_screen.dart:557',()=>sheet(assist('',fontes),{title:'Curso ou ebook da Biblioteca',body:zb(row('Base de Força',{icon:'box'}),row('Guia de nutrição',{icon:'file'}))})],
 ['dono-fonte-curso-vazio','Sem curso ou ebook','club/club_assistant_manage_screen.dart:581',()=>sheet(assist('',fontes),{title:'Curso ou ebook da Biblioteca',body:empty('Nenhum curso ou ebook disponível','')})],
 ['dono-fonte-texto','Fonte: texto livre','club/club_assistant_manage_screen.dart:603',()=>sheet(assist('',fontes),{title:'Texto livre',body:flds(field('Título',''),textarea('Conteúdo','')),buttons:[btn('Adicionar'),btn('Cancelar',{sec:true})]})],
 ['dono-fonte-remover','Remover fonte','club/club_assistant_manage_screen.dart:224',()=>confirm(assist('',fontes),{title:'Remover esta fonte?',text:'Se for a última fonte pronta, o Assistente será desligado.',ok:'Remover',cancel:'Cancelar'})],
 ['dono-assistente-testar','Testar o Assistente','club/club_assistant_manage_screen.dart:662',()=>page({title:'Testar o Assistente',body:[pad(`<p style="display:flex;gap:8px;font-size:13px;color:var(--mute)">${icon('zap')}<span>${notice}</span></p><div style="display:flex;justify-content:flex-end">${ib('eye','Ver o que a IA lê')}${ib('hist','Histórico')}${ib('pen','Nova conversa')}</div>`),bub('Como aqueço antes do agachamento?',true),bub('Comece com mobilidade de quadril e tornozelo por 5 minutos [1].')],foot:`<div class="search"><input placeholder="Pergunte ao assistente"><button aria-label="Enviar" style="flex:none;width:40px;height:40px;display:grid;place-items:center">${icon('send')}</button></div>`})],
 ['dono-assinantes','Assinantes','club/club_subscribers_screen.dart:14',()=>page({title:'Assinantes',body:group('',[row('Marina Duarte',{av:'MD',s:'Desde 3 de mar. de 2026'}),row('Diego Sales',{av:'DS',s:'Desde 18 de jun. de 2026'})])})],
 ['dono-assinantes-vazio','Assinantes: vazio','club/club_subscribers_screen.dart:37',()=>page({title:'Assinantes',body:empty('Nenhum assinante ainda','')})],
 ['dono-studio-interacao','Story: Caixinha ou Enquete','club/club_interactions.dart:465',()=>page({title:'Novo story',body:[media('bodybuilding.jpg',{ratio:'3/4'}),`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:14px 16px">${btn('Caixinha',{sec:true,icon:'chat'})}${btn('Enquete',{sec:true,icon:'list'})}</div>`]})],
 ['dono-studio-escolhida','Story: interação escolhida','club/club_interactions.dart:502',()=>page({title:'Novo story',body:[media('bodybuilding.jpg',{ratio:'3/4'}),group('',[`<div class="zr">${icon('list')}<span style="flex:1"><b>Qual treino amanhã?</b></span>${ib('pen','Editar')}${ib('x','Remover')}</div>`])]})],
 ['dono-editor-enquete','Editor de enquete','club/club_interactions.dart:556',()=>editorInt(true)],
 ['dono-editor-caixinha','Editor de caixinha','club/club_interactions.dart:600',()=>editorInt(false)],
 ['dono-perguntas','Perguntas da caixinha','club/club_interactions.dart:663',()=>page({title:'Perguntas',body:items(bloco('Posso treinar em jejum?',{top:'Marina Duarte',acts:[[icon('send')+'Responder','ok']]}),bloco('Qual o melhor horário?',{top:'Diego Sales',sub:'Respondida em um story',acts:[['Desfazer']]}))})],
 ['dono-perguntas-vazio','Perguntas: vazio','club/club_interactions.dart:688',()=>page({title:'Perguntas',body:empty('Nenhuma pergunta ainda','')})],
 ['dono-desempenho','Desempenho do post exclusivo','club/club_post_insights.dart:28',()=>page({title:'Publicação',body:[`<div style="margin:12px 16px 0;aspect-ratio:3/4;border-radius:16px;background:url(../img/bodybuilding.jpg) center/cover;position:relative"><div style="position:absolute;left:12px;bottom:12px;display:flex;gap:14px;padding:7px 12px;border-radius:99px;background:rgba(0,0,0,.6);color:#fff;font-weight:700;font-size:14px">${[['eye','Visualizações',320],['out','Cliques em Assinar',24],['userp','Novas assinaturas',5]].map(([i,l,v])=>`<span aria-label="${l}: ${v}" title="${l}" style="display:flex;gap:4px;align-items:center">${icon(i)}${v}</span>`).join('')}</div></div>`]})],
]},
{g:'Planos Premium',s:[
 ['pla-carregando','Planos: carregando','premium/plans_sheet.dart:606',()=>planos(loading())],
 ['pla-erro','Planos: erro','premium/plans_sheet.dart:590',()=>planos(error('Não foi possível carregar os planos.',''))],
 ['pla-vazio','Planos: nenhum à venda','premium/plans_sheet.dart:615',()=>planos(empty('Nenhum plano à venda agora.',''))],
 ['pla-empresa','Empresa não compra no app','premium/plans_sheet.dart:37',()=>toast(perfilBase(),'Compras de empresas ainda não estão disponíveis no app')],
 ['pla-aguardando','Aguardando confirmação','premium/plans_sheet.dart:656',()=>sheet(perfilBase(),{body:cen(bigIc('clock'),mute('Pagamento recebido. A assinatura será confirmada em instantes.')),buttons:btn('Fechar')})],
 ['pla-confirmar-troca','Confirmar troca','premium/plans_sheet.dart:395',()=>sheet(perfilBase(),{title:'Trocar de plano',body:['<div style="text-align:center"><span class="nmute">A pagar agora</span><b class="nbig">R$ 284,05</b></div>',zb(row('Plano',{v:'Premium anual',chevron:false}),row('Preço do novo plano',{v:'R$ 299,00',chevron:false}),row('Crédito do período não usado',{v:'R$ 14,95',chevron:false}),row('Novo período até',{v:'12/01/2028',chevron:false}))],text:'',buttons:['<p style="margin-bottom:10px;font-size:13px;color:var(--mute)">O plano atual termina quando o pagamento for confirmado, sem reembolso: o período não usado vira crédito.</p>',btn('Confirmar troca'),btn('Voltar',{sec:true})]})],
 ['pla-sem-plano','Meu plano: sem plano','premium/my_plan_parts.dart:148',()=>meuPlano(planCard('','','Sem plano','','Ver os planos'))],
 ['pla-pendente','Meu plano: pagamento pendente','premium/my_plan_parts.dart:136',()=>meuPlano([planCard('Pagamento pendente','bad','Premium mensal','Regularize até 20/01/2027','Regularizar pagamento'),acoes])],
 ['pla-cancelado','Meu plano: cancelado','premium/my_plan_parts.dart:138',()=>meuPlano([planCard('Cancelado','wait','Premium mensal','Acesso até 12/01/2027',''),acoes])],
 ['pla-meu-carregando','Meu plano: carregando','premium/my_plan_parts.dart:84',()=>meuPlano(loading())],
 ['pla-meu-erro','Meu plano: erro','premium/my_plan_parts.dart:84',()=>meuPlano(error('Não foi possível carregar os planos.',''))],
 ['pla-beneficios','Folha Benefícios','premium/my_plan_parts.dart:337',()=>sheet(meuPlano([planCard('Ativo','ok','Premium mensal','Renova em 12/01/2027 · R$ 29,90',''),acoes]),{title:'Benefícios',text:'Premium',body:[zb(['Treinos próprios','Protocolos próprios','Criação de desafios','Criação de comunidades'].map(t=>row(t,{icon:'check',chevron:false}))),'<p style="font-size:12px;color:var(--mute)">Cancelar a renovação mantém o acesso até o fim do período pago. O reembolso integral, em até 7 dias da compra, encerra o plano na hora.</p>']})],
 ['tok-sem-plano','Tokens: sem plano','premium/premium_tokens_sheet.dart:127',()=>tok(['<p>As ações da IA fazem parte de um plano OnlyFit.</p>',btn('Ver os planos')])],
 ['tok-plano-sem','Tokens: plano não aceita','premium/premium_tokens_sheet.dart:127',()=>tok(['<p>Seu plano não aceita tokens adicionais.</p>',btn('Ver os planos')])],
 ['tok-sem-pacote','Tokens: nenhum pacote','premium/premium_tokens_sheet.dart:139',()=>tok(text('Nenhum pacote disponível agora.'))],
 ['tok-erro','Tokens: erro','premium/premium_tokens_sheet.dart:108',()=>tok([text('Não foi possível carregar os planos.'),btn('Tentar novamente',{sec:true})])],
 ['tok-cartao-pix','Tokens: comprar','premium/premium_tokens_sheet.dart:199',()=>tok(['<p>38.400 disponíveis</p>',radios([['50.000 tokens','R$ 14,90'],['150.000 tokens','R$ 34,90']],0),'<p style="font-size:13px;color:var(--mute)">Usados depois da franquia do mês.</p>',btn('Comprar por R$ 14,90')])],
]},
]});
})();
