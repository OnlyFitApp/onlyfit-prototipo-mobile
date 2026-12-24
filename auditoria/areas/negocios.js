/* Área "Gestão do negócio": telas que o app tem e o protótipo ainda não tinha. */
(()=>{
const {btn,menu,confirm,toast,field,textarea,select,search,toggle,check,checks,radios,h2,text,stat,progress,chips,tabs,empty,loading,error,iconBtn,link,small,icon}=OF;
/* Linha com botão à direita vira <div>: botão dentro de botão quebra a linha em duas. */
const row=(t,o={})=>{const h=OF.row(t,o);return String(o.right||'').includes('<button')?h.replace(/^<button class="zr/,'<div class="zr').replace(/<\/button>$/,'</div>'):h};
/* Achata listas aninhadas antes de entregar ao kit. */
const flat=x=>Array.isArray(x)?x.map(flat).join(''):(x||'');
/* Na tela cheia os campos ganham a margem lateral; na folha e no cartão a margem já existe. */
const page=o=>OF.page({...o,body:flat(o.body).replaceAll('<div class="nfl">','<div class="nfl" style="padding:0 16px">'),foot:flat(o.foot)});
const flush=h=>flat(h).replaceAll('padding:0 16px','padding:0').replaceAll('<div class="cdh">','<div class="cdh" style="padding-left:0;padding-right:0">').replaceAll('<div class="fld">','<div class="fld" style="padding-left:0;padding-right:0">');
const sheet=(b,o={})=>OF.sheet(b,{...o,body:flush(o.body),buttons:flat(o.buttons)});
const group=(t,rows,note)=>OF.group(t,flat(rows),note);
const card=(...x)=>OF.card(flush(x));
const flds=(...x)=>`<div class="nfl">${OF.flds(flat(x))}</div>`;
const pad=(...x)=>OF.pad(flat(x));

/* ---------- Peças da área ---------- */
const B='lib/src/features/business/';
const A='lib/src/features/affiliates/';
const BP='lib/src/features/business_plan/';
const tag=(t,red)=>`<span class="zt" style="${red?'color:var(--red)':''}">${t}</span>`;
const zb=h=>`<div class="zb">${h}</div>`;
const spin='<span class="kspin" role="progressbar" aria-label="Carregando"></span>';
/* Escolha em folha (no lugar de lista suspensa). */
const pick=(base,title,list,sel=0)=>sheet(base,{title,body:zb(list.map((t,n)=>row(t,{chevron:false,right:n===sel?icon('check'):''})).join(''))});
/* Calendário e relógio em folha. */
const cal=(base,sel=24,title='Selecione a data')=>sheet(base,{title,body:`<div style="display:flex;justify-content:space-between;align-items:center;padding:0 4px 8px"><button aria-label="Mês anterior">${icon('left')}</button><b>Dezembro 2026</b><button aria-label="Próximo mês">${icon('right')}</button></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center;font-size:14px">${'DSTQQSS'.split('').map(d=>`<small style="color:var(--mute);font-weight:700">${d}</small>`).join('')}<span></span><span></span>${Array.from({length:31},(_,i)=>`<button aria-pressed="${i+1===sel}" style="height:40px;border-radius:20px;text-align:center;${i+1===sel?'background:var(--g1);color:#04201b;font-weight:700':''}">${i+1}</button>`).join('')}</div>`,buttons:btn('Confirmar')});
const clock=base=>sheet(base,{title:'Definir horário',body:flds(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">${field('Hora','09')}${field('Minuto','00')}</div>`),buttons:`<div style="display:flex;justify-content:flex-end;align-items:center;gap:12px">${link('Cancelar')}<button class="go" style="width:auto;margin:0;padding:0 22px">Confirmar</button></div>`});
const retry=(t='Tentar novamente')=>pad(btn(t,{sec:true}));
const warn=t=>text(`<span style="color:var(--red)">${t}</span>`,{mute:false});
const photo=(h=120)=>`<div style="height:${h}px;border-radius:14px;background:rgb(var(--w)/.07);display:grid;place-items:center;color:var(--mute)">${icon('photo')}</div>`;
const addBtn=l=>iconBtn('plus',l);

/* ---------- Negócios e espaço do negócio ---------- */
const mine=body=>page({title:'Meus negócios',body:[tabs(['Próprios','De terceiros']),body]});
const newBiz=(o={})=>page({title:'Novo negócio',body:[
 h2('Dados do negócio'),
 group('',[row(o.logo?'logo-studio.png':'Adicionar logo *',{s:'JPG, PNG ou WebP · até 5 MB<br>Recomendado: 1080 × 1080 (1:1)',icon:'cam',chevron:false})]),
 flds(field('Nome do negócio *',o.name??'Studio Norte',{err:o.nameErr}),textarea('Descrição','Treino de força e acompanhamento nutricional.'),field('Site','https://studionorte.exemplo',{ph:'https://'}),'<span class="lb">País do negócio</span>'),
 chips(['🇧🇷  Brasil','🇵🇹  Portugal','🇺🇸  Estados Unidos'],0),text('Você vende em BRL'),
 h2('Dados da empresa'),
 flds(select('Nicho de mercado','Treinamento',{icon:'down'})),
 o.legalFail?[warn('Contrato indisponível. Tente novamente.'),retry()]:[group('',[row('Ler contrato em PDF',{icon:'file',chevron:false})]),checks(check('Li e aceito o contrato de negócios.',!o.unchecked))],
 o.err?warn(o.err):'',
 o.doc?pad(btn('Cadastrar',{sec:true})):''
],foot:btn(o.saving?'Criando…':'Criar negócio',{dis:o.saving||o.legalFail||o.unchecked})});
const editBiz=(o={})=>page({title:'Editar negócio',body:o.loading?loading():[
 `<div style="display:grid;justify-items:center;gap:10px;margin-top:16px"><span class="av" style="width:84px;height:84px;font-size:26px">SN</span>${small('Alterar imagem do negócio')}</div>`,
 flds(field('Nome *','Studio Norte'),textarea('Descrição','Treino de força e acompanhamento nutricional.'),field('Site','https://studionorte.exemplo',{ph:'https://'}),'<span class="lb">País do negócio</span>'),
 chips(['🇧🇷  Brasil','🇵🇹  Portugal','🇺🇸  Estados Unidos'],0),text('Você vende em BRL'),
 h2('Empresa'),flds(select('Nicho de mercado','Treinamento',{icon:'down'})),
 o.err?warn(o.err):''
],foot:o.loading?'':btn(o.saving?'Salvando…':'Salvar',{dis:o.saving})});
/* Cabeçalho da seção Ofertas: título e as duas ações na mesma linha, acima da lista. */
const offersHead=()=>h2('Ofertas',`<span style="display:flex;gap:8px;align-items:center"><button style="display:flex;gap:6px;align-items:center;min-height:44px;padding:0 6px;font-weight:600;color:var(--mute)">${icon('list')}Categorias</button><button class="go" style="display:flex;width:auto;margin:0;min-height:44px;padding:0 14px;border-radius:12px">${icon('plus')}Nova oferta</button></span>`);
const space=({top='',team=''}={})=>page({title:'',right:iconBtn('pen','Editar negócio')+iconBtn('more','Opções do negócio'),body:[
 `<div class="ncapa"><div><b>Studio Norte</b><span>Profissional independente</span></div></div>`,
 top,
 group('Seu Clube',[pad(text('Conteúdo exclusivo e comunidade para quem assina todo mês.'),btn('Criar Clube',{icon:'crown'})),OF.gap(14)]),
 group('Gestão',[['Clientes','users'],['Agenda','cal'],['Formulário de acompanhamento','file'],['Financeiro','card'],['Cupons da oferta','ticket'],['Integrações','plug'],['Ferramentas do Business','gem'],['Biblioteca de treinos','dumb'],['Biblioteca de protocolos','list']].map(([t,i])=>row(t,{icon:i}))),
 team,
 offersHead(),
 group('',[row('Consultoria de força',{s:'Consultoria · Recorrente · mensal',icon:'dumb',tag:'Ativa',chevron:false})])
]});
const lifeQ=(title,t,ok,del=false)=>confirm(space(),{title,text:t,ok,del,cancel:'Cancelar'});
const actCard=({title,i='store',details=true,action,note,err,edit=true})=>space({top:[
 group('',[row(title,{icon:i,chevron:false})]),
 details?group('',[row('Site',{s:'studionorte.exemplo',chevron:false}),row('Nicho de mercado',{s:'Treinamento',chevron:false}),row('Descrição',{s:'Treino de força e acompanhamento nutricional.',chevron:false})]):'',
 note?text(note):'',err?warn(err):'',
 action?pad(btn(action)):'',
 edit?pad(btn('Editar negócio',{sec:true,icon:'pen'})):''].join('')});

/* ---------- Equipe ---------- */
const team=()=>space({team:group('Equipe',[row('Marina Duarte',{av:'MD',s:'Dono'}),row('Rafael Moura',{av:'RM',s:'Editor'}),row('Convidar para a equipe',{icon:'userp'}),row('Histórico da equipe',{icon:'hist'})],'Perfil pessoal do proprietário')});
const invite=()=>sheet(team(),{title:'Convidar para a equipe',body:[text('Studio Norte'),flds(field('Usuário convidado','',{ph:'Nome ou usuário'})),radios([['Administrador'],['Editor'],['Apoio']],2),group('Perfil de @marinaduarte',[toggle('Publicar',false),toggle('Comentários',false),toggle('Direct',false)])],buttons:[btn('Enviar convite'),btn('Cancelar',{sec:true})]});
const member=(o={})=>sheet(team(),{title:'Rafael Moura',body:[
 radios([['Administrador'],['Editor'],['Apoio']],1),
 group('Perfil de @marinaduarte',[toggle('Publicar',true),toggle('Comentários',true),toggle('Direct',false)]),
 o.err?warn('Não foi possível entrar agora.'):''],buttons:[btn('Salvar',{dis:o.saving}),btn('Remover da equipe',{del:true})]});
const history=body=>page({title:'Histórico da equipe',body});
const banner=()=>`<div style="display:flex;align-items:center;gap:8px;padding:8px 8px 8px 16px;background:var(--g1);color:#04201b;font-weight:700;font-size:14px">${icon('sync')}<span style="flex:1">@marinaduarte · você é Rafael Moura</span><button style="min-height:36px;padding:0 12px;font-weight:700">Sair</button></div>`;

/* ---------- Área profissional ---------- */
/* Cartão com o número principal da tela. */
const hero=(label,value,sub,extra='')=>`<div class="nhero"><div class="cbx"><span class="nmute">${label}</span><b class="nbig">${value}</b><span class="nmute">${sub}</span>${extra}</div></div>`;
const chart=()=>`<svg viewBox="0 0 300 112" width="100%" role="img" aria-label="Receita bruta">${[1,37,74,111].map(y=>`<path d="M0 ${y}H300" stroke="rgb(var(--w)/.12)"/>`).join('')}<polyline points="0,96 45,90 90,74 135,78 180,66 225,60 300,48" fill="none" stroke="var(--mute)" stroke-width="2"/><polyline points="0,90 45,80 90,84 135,58 180,64 225,38 300,22" fill="none" stroke="var(--g1)" stroke-width="3"/></svg><div class="nmute" style="display:flex;justify-content:space-between;font-size:12px"><span>01/12</span><span>09/12</span><span>16/12</span><span>24/12</span></div>`;
/* Ícones de tema: sol no escuro, lua no claro (o app mostra o tema para o qual troca). */
const svg=d=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const briefcase=svg('<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>');
const sunMoon=`<span class="nsun">${svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>')}</span><span class="nmoon">${svg('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>')}</span>`;
/* Cabeçalho e barra de abas do painel. */
const panel=(sel,body)=>page({head:`<div class="kbar"><button aria-label="Voltar">${icon('left')}</button><b style="display:flex;align-items:center;gap:4px">Studio Norte ${svg('<path d="m6 9 6 6 6-6"/>')}</b><button aria-label="Área profissional">${briefcase}</button><button aria-label="Trocar tema">${sunMoon}</button><button aria-label="Perfil"><span class="av" style="width:32px;height:32px;font-size:12px">SN</span></button></div>`,body,foot:`<div class="ntabs">${[['home','Início'],['users','Clientes'],['cal','Agenda'],['list','Biblioteca'],['more','Mais']].map(([i,t],n)=>`<span class="${n===sel?'on':''}">${icon(i)}${t}</span>`).join('')}</div>`});
const periods=(sel=0)=>chips(['Dezembro','Últimos 7 dias','Últimos 30 dias'],sel);
const overview=(o={})=>panel(0,[
 h2('Visão geral'),
 periods(o.range||0),
 o.loading?loading():o.err?[error('Não foi possível carregar',''),OF.gap(8)]:[
  o.noFin?[warn('Receita indisponível para este período.'),retry(),OF.gap(14)]:hero('Receita bruta','R$ 8.420,00','+12,4% · Período anterior',chart()),
  stat(o.noFin?[['42','Clientes ativos'],['7','Leads'],['31','Assinaturas ativas']]:[['42','Clientes ativos'],['38<small style="display:block;font:500 12.5px Manrope,sans-serif;color:var(--mute)">+3</small>','Vendas']])
 ],
 group('Alertas',[row('Enviar ajuste de treino',{s:'Ana Beltrão · 22 de dez.',icon:'clock'}),row('Primeiros contatos pendentes',{v:'3',icon:'alert'})]),
 group('Agenda de hoje',[row('Revisar treino',{s:'Caio Prado · 24 de dez.',icon:'cal'}),row('Agenda',{icon:'cal'})])
]);
const who2=(n,av,s)=>row(n,{av,s});
const clients=(o={})=>panel(1,[
 tabs(['Clientes','Leads'],o.leads?1:0),
 o.leads?group('',[row('Contatos',{icon:'badge'})]):'',
 group('',[row('Todas as ofertas',{icon:'store',right:icon('down')})]),
 o.leads?'':`<div class="cbx" style="margin-top:12px;display:grid;grid-template-columns:repeat(3,1fr);text-align:center">${[['4','Retornos'],['2','Entregas'],['3','Contatos']].map(([v,l])=>`<button><b style="display:block;font:600 20px Sora,sans-serif">${v}</b><small style="color:var(--mute);font-size:12.5px">${l}</small></button>`).join('')}</div>`,
 OF.gap(12),search('Buscar cliente'),
 group('',o.leads?[who2('Bianca Torres','BT','@biancatorres'),who2('Diego Ramos','DR','@diegoramos')]:[who2('Caio Prado','CP','Consultoria de força'),who2('Ana Beltrão','AB','Consultoria de corrida')])
]);
const ficha=()=>panel(1,[
 `<div style="display:flex;align-items:center;gap:12px;padding:8px 16px 0"><button aria-label="Voltar">${icon('left')}</button><span class="av">CP</span><span style="flex:1"><b style="display:block;font:600 20px Sora,sans-serif">Caio Prado</b><small class="nmute">Consultoria de força</small></span></div>`,
 card('<small style="display:block;font-weight:700;color:var(--g1)">Próxima ação</small><b style="display:block;margin:6px 0 4px">Revisar treino</b>',`<button class="go">Acompanhamento ${icon('arrow')}</button>`),
 group('',[row('Formulários',{icon:'file'}),row('Respostas aos formulários',{icon:'check'}),row('Fotos de progresso',{icon:'photo'}),row('Relatórios de evolução',{icon:'file'}),row('Agenda',{icon:'cal'}),row('Planos de ação',{icon:'pin'}),row('Revisões',{s:'Consultoria de força',icon:'list'}),row('Contrato e prazos',{icon:'cal'}),row('Notas internas',{s:'Visíveis à equipe autorizada',icon:'pen'})]),
 group('Cliente',[row('Consultoria de força',{icon:'bag',chevron:false})])
]);
const agendaRows=()=>[group('',[row('Revisões',{icon:'cal'})]),group('',[row('Ligar para Caio Prado',{av:'CP',s:'Caio Prado<br>quinta-feira, 24 de dezembro de 2026'})])];
const more=()=>panel(4,group('Mais',[row('Ofertas',{icon:'store'}),row('Vendas',{icon:'rcpt'}),row('Financeiro',{icon:'card'}),row('Configurações',{icon:'sett'}),row('Prazos e lembretes',{icon:'clock'})]));
const library=()=>panel(3,group('Biblioteca',[row('Biblioteca de treinos',{icon:'dumb'}),row('Formulário de acompanhamento',{icon:'file'})]));
const tasks=()=>page({title:'Agenda',right:addBtn('Adicionar tarefa'),body:agendaRows()});
const taskForm=(o={})=>sheet(tasks(),{title:'Adicionar tarefa',body:[flds(field('Título',o.empty?'':'Ligar para Caio Prado'),textarea('Detalhes',o.empty?'':'Combinar o próximo ciclo.')),group('',[row('Prazo',{s:o.empty?'':'24/12/2026 09:00',icon:'cal',right:icon(o.empty?'right':'x')})]),o.err?warn('Tentar novamente'):''],buttons:btn('Salvar',{dis:o.empty})});

/* ---------- Contatos ---------- */
const contactsBar=iconBtn('arch','Arquivados')+iconBtn('up','Importar planilha')+addBtn('Novo contato');
const contacts=(body,title='Contatos',right=contactsBar)=>page({title,right,body:[search('Buscar contato'),body]});
const contactRows=()=>group('',[row('Bianca Torres',{s:'bianca.torres@exemplo.com',av:'BT'}),row('Diego Ramos',{s:'diego.ramos@exemplo.com',av:'DR'})]);
const contactList=()=>contacts(contactRows());
const newContact=f=>sheet(contactList(),{title:'Novo contato',body:flds(field('Nome',f?'Bianca Torres':''),field('E-mail',f?'bianca.torres@exemplo.com':'',{type:'email'}),field('Origem',f?'Instagram':'')),buttons:btn('Salvar',{dis:!f})});
const importPrev=(o={})=>page({title:'Conferência',body:[
 group('',[row('Oferta vinculada',{s:o.offer?'Consultoria de força':'Importar apenas contatos',icon:'ext'})]),
 o.offer?text('A proposta aguarda a contratação do cliente para liberar o acesso.'):'',
 o.loading?progress(45):'',
 o.fail?group('',[row('Tentar novamente',{icon:'undo'})]):'',
 o.done?text('Importados 2 · Duplicados 1',{mute:false}):text('Prontos 2'),
 group('',[row('Bianca Torres',{s:'bianca.torres@exemplo.com',v:o.done?'Importados':'Prontos',av:'BT',chevron:false}),row('Diego Ramos',{s:'diego.ramos@exemplo.com',v:o.done?'Importados':'Prontos',av:'DR',chevron:false}),row('Elisa Nunes',{s:'elisa@exemplo.com<br>Já existe um contato com este e-mail.',av:'EN',chevron:false}),o.done?'':row('Fábio',{s:'Corrigir contato',av:'F'})])
],foot:btn(o.done?'Confirmar':'Importar planilha',{dis:o.loading||o.fail})});
const detail=(o={})=>page({title:o.loading||o.err?'Bianca Torres':'',right:iconBtn('arch','Arquivar'),body:[
 o.loading||o.err?[text('bianca.torres@exemplo.com<br>Instagram'),o.loading?loading():retry()]:[
  `<div class="nwho"><span class="av">BT</span><b>Bianca Torres</b><span class="nmute">Proposta enviada · Prioridade alta</span></div>`,
  group('Próximo contato',[row('28/12/2026 · 10:00',{icon:'cal',chevron:false})]),
  pad(btn('Atualizar contato')),
  o.converted?group('',[row('Contato vinculado ao cliente',{icon:'check',chevron:false}),row('Nova negociação',{icon:'plus'})]):o.buy?group('',[row('Confirmar conversão',{s:'Compra confirmada',icon:'check'})]):'',
  group('',[row('bianca.torres@exemplo.com',{s:'E-mail',chevron:false}),row('Instagram',{s:'Origem',chevron:false})]),
  group('',[row('Compartilhar oferta',{icon:'share'}),row('Histórico comercial',{icon:'hist',right:icon(o.open?'up':'down')}),o.open?row('Proposta enviada',{s:'20/12/2026 · 14:30',chevron:false})+row('Contato feito',{s:'18/12/2026 · 09:10',chevron:false})+row('Novo contato',{s:'15/12/2026 · 11:00',chevron:false}):''])
 ]]});
const followForm=(o={})=>sheet(detail(),{title:'Atualizar contato',body:[
 flds(select('Etapa',o.proposal?'Proposta enviada':'Contato feito',{icon:'down'})),
 group('',[row('Próximo contato',{s:'28/12/2026 · 10:00',icon:'cal',right:icon('x')}),toggle('Prioridade alta',true)]),
 flds(select('Responsável','Rafael Moura',{icon:'down'}),select('Oferta vinculada',o.proposal?'Nenhum':'Consultoria de força',{icon:'down'})),
 o.proposal?text('Selecione uma oferta para a proposta.'):'',
 o.conflict?warn('O contato foi alterado. Atualize antes de salvar novamente.'):''],
 buttons:btn(o.conflict?'Atualizar informações':'Salvar',{dis:o.proposal})});
const archive=(restore,open)=>sheet(restore?contacts(contactRows(),'Arquivados',iconBtn('users','Ativos')):detail(),{title:restore?'Restaurar':'Arquivar',body:[
 text('<b style="color:var(--ink)">Bianca Torres</b><br>bianca.torres@exemplo.com'),
 restore?group('',[row('Histórico comercial',{icon:'hist',right:icon(open?'up':'down')}),open?row('Arquivado',{s:'10/12/2026 · 16:00 · Sem resposta',chevron:false})+row('Restaurado',{s:'12/12/2026 · 09:00',chevron:false}):'']):'',
 flds(field('Motivo','',{hint:'Opcional'}))],buttons:btn(restore?'Restaurar':'Arquivar')});

/* ---------- Formulários ---------- */
const forms=(body,right=addBtn('Criar'))=>page({title:'Formulários',right,body});
const formRows=()=>group('',[row('Anamnese inicial',{icon:'file'}),row('Check-in semanal',{icon:'file'})]);
const sendList=()=>forms([group('',[row('Envios recorrentes',{icon:'undo'})]),formRows()],'');
const formSend=(o={})=>sheet(sendList(),{title:'Anamnese inicial',body:[flds(field('Prazo para responder (horas)','48',{type:'number',hint:'Padrão do negócio'})),o.fail?retry():''],buttons:[btn('Enviar'),btn('Programar envio recorrente',{sec:true})]});
const formEditor=(o={})=>page({title:'Formulários',right:o.saved?link('Publicar'):'',body:[
 flds(field('Título',o.empty?'':'Check-in semanal'),textarea('Instruções',o.empty?'':'Responda até domingo.')),
 o.empty?flds(select('Finalidade','Anamnese',{icon:'down'})):group('Acompanhamento',[row('Como foi sua semana?',{s:'Texto livre',right:icon('trash')}),row('Seguiu a dieta?',{s:'Sim ou não',right:icon('trash')})]),
 pad(btn('Nova pergunta',{sec:true,icon:'plus'})),
 o.check?[flds(field('Intervalo (dias)','7',{type:'number'})),group('',[toggle('Fotos solicitadas',true)]),flds(field('Quantidade mínima','2',{type:'number'}),textarea('Instruções','Fotos de frente e de lado, com a mesma luz.'))]:'',
 group('',[toggle('Permitir anexos',!!o.check,o.check?'Até 5 arquivos PDF ou imagens · 15 MB cada':'')])
],foot:btn('Salvar rascunho',{dis:o.empty})});
const qTypes=['Texto','Texto livre','Sim ou não','Escolha única','Múltipla escolha','Escala','Escolher data','Número','Avaliação por item'];
const question=(type,o={})=>sheet(formEditor({check:true}),{body:[flds(select('Tipo',type,{icon:'down'}),field('Pergunta',o.empty?'':'Como foi sua semana?'),o.options?textarea('Opções','Ótima\nBoa\nDifícil'):'',o.scale?field('Mínimo','1',{type:'number'})+field('Máximo','10',{type:'number'}):''),group('',[toggle('Resposta obrigatória',true)])],buttons:btn('Concluir',{dis:o.empty})});
const responses=body=>page({title:'Respostas aos formulários',body});
const answered=()=>row('Como foi sua semana?',{s:'Ótima, treinei quatro vezes.',chevron:false})+row('Seguiu a dieta?',{s:'Sim',chevron:false})+row('Peso de hoje',{s:'68,4',chevron:false})+row('Observações',{s:'Sem resposta',chevron:false});
const respDetail=(o={})=>page({title:'Check-in semanal',body:o.loading?loading():o.err?retry():[
 o.rev?group('',[row('Abrir revisão',{icon:'list'})]):'',
 group('',[answered()]),
 o.photos?group('Fotos de progresso',[row('Frente',{icon:'cam',right:icon('up')}),pad(photo(260)),row('Lado esquerdo',{icon:'cam',right:icon('down')})]):'',
 o.att?group('Anexos',[row('exame-dezembro.pdf',{icon:'clip'}),row('refeicao.jpg',{icon:'clip'})]):'',
 o.feedback?group('Devolutiva',[pad(text('Boa semana. Aumente a carga no agachamento.',{mute:false})),row('Devolutiva lida',{s:'22/12/2026',icon:'check',chevron:false})]):'',
 o.send?flds(textarea('Devolutiva','Boa semana. Aumente a carga no agachamento.',{ph:'Devolutiva'})):''
],foot:o.review?btn('Revisar'):o.send?btn('Enviar devolutiva'):''});
const compare=(o={})=>page({title:'Check-in semanal',body:[
 group('',[row('Comparar respostas',{icon:'hist',right:icon(o.closed?'down':'up')})]),
 o.closed?'':o.loading?loading():o.fail?group('',[row('Tentar novamente',{icon:'undo'})]):o.none?text('Ainda não há respostas anteriores para este formulário.'):[
  group('',[row('Resposta anterior',{s:'15/12/2026',icon:'cal'}),row('Carregar mais',{icon:'down',chevron:false})]),
  o.incompat?text('Não há respostas comparáveis para este contrato.'):[
   group('',[row('Peso de hoje',{s:'69,1 → 68,4',chevron:false}),row('Como foi sua semana?',{s:'<b>Antes</b> Difícil, faltei duas vezes.<br><b>Depois</b> Ótima, treinei quatro vezes.',chevron:false}),row('Frente',{icon:'cam',right:icon(o.photo?'up':'down')})]),
   o.photo?pad(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:center;font-size:13px"><div><b>Antes</b>${photo(220)}<small style="color:var(--mute)">15/12/2026</small></div><div><b>Depois</b>${photo(220)}<small style="color:var(--mute)">22/12/2026</small></div></div>`):''
  ]]]});
const schedules=body=>page({title:'Envios recorrentes',body});
const schedRows=()=>group('',[row('Check-in semanal',{s:'Intervalo (dias) · 7',icon:'undo',right:icon('trash')})]);
const schedEdit=(o={})=>page({title:'Programar envio recorrente',body:[h2('Check-in semanal'),group('',[row('Primeiro envio',{s:'28/12/2026 · 08:00',icon:'cal'})]),flds(field('Intervalo (dias)','7',{type:'number'}),field('Prazo para responder (horas)','48',{type:'number',hint:o.fail?'':'Padrão do negócio'})),o.fail?error('Não foi possível consultar ou salvar o prazo.',''):''],foot:btn('Salvar alterações',{dis:o.fail})});
const deadline=(o={})=>page({title:'Prazo de resposta',body:[h2('Consultoria de força'),o.lock?empty('Não foi possível consultar ou salvar o prazo.'):o.loading?loading():o.err?error('Não foi possível consultar ou salvar o prazo.',''):[
 flds(field('Prazo para responder (horas)','48',{type:'number',hint:'Definido no contrato'})),
 pad(btn('Restaurar prazo herdado',{sec:true})),
 o.conflict?[warn('O prazo mudou. Atualize antes de salvar.'),retry()]:''
]],foot:o.lock||o.loading||o.err?'':btn('Salvar',{dis:o.conflict})});

/* ---------- Planos de ação e revisões ---------- */
const plans=(body,foot=btn('Novo plano de ação'))=>page({title:'Planos de ação',body,foot});
const planRows=()=>group('',[row('Voltar a correr 5 km',{s:'Correr 5 km sem parar, três vezes por semana.',icon:'file'}),row('Dormir 7 horas',{s:'Deitar até 23h em cinco noites.',icon:'file'})]);
const planDetail=(o={})=>page({title:'Voltar a correr 5 km',body:[
 group('Meta',[pad(text('Correr 5 km sem parar, três vezes por semana.',{mute:false})),row('5 km',{chevron:false,icon:'pulse'})]),
 group('Diagnóstico',[pad(text('Retorno após pausa de seis meses.',{mute:false}))]),
 group('',[row('Prazo',{s:'28/02/2027',icon:'cal',chevron:false}),o.shared?row('Revisões do plano',{icon:'hist'}):'']),
 o.err?warn('Não foi possível concluir. Tente novamente.'):''
],foot:o.shared?'':btn('Compartilhar')});
const planForm=(o={})=>page({title:'Novo plano de ação',body:[flds(field('Título',o.empty?'':'Voltar a correr 5 km'),textarea('Diagnóstico',o.empty?'':'Retorno após pausa de seis meses.'),textarea('Meta',o.empty?'':'Correr 5 km sem parar.'),field('Valor da meta',o.empty?'':'5',{type:'number'}),field('Unidade',o.empty?'':'km')),group('',[row('Prazo',{s:o.empty?'':'28/02/2027',icon:'cal',right:icon(o.empty?'right':'x')})]),o.err?warn('Informe a unidade e um valor com até quatro casas decimais.'):''],foot:btn('Salvar alterações',{dis:o.empty})});
const planRev=(body,foot=btn('Registrar revisão'))=>page({title:'Revisões do plano',body,foot});
const planRevForm=(o={})=>page({title:'Registrar revisão',body:[flds(field('Progresso observado',o.err?'abc':'3',{hint:'Opcional'}),textarea('Evidência do progresso','Correu 3 km contínuos no dia 20/12.'),textarea('Próxima ação','Adicionar um treino de ritmo.')),o.err?warn('Valor inválido'):''],foot:btn('Salvar')});
const revs=(body,sel=0)=>page({title:'Revisões',body:[h2('Consultoria de força'),chips(['Em aberto','Concluídas'],sel),body],foot:btn('Abrir revisão')});
const late='<span class="nlate">Atrasada</span>';
const revRows=done=>group('',done?[row('Treino',{s:'18/12/2026',icon:'dumb',tag:'Concluídas'})]:[row('Treino',{s:'20/12/2026',icon:'dumb',tag:late}),row('Dieta',{s:'27/12/2026',icon:'apple',tag:'Em andamento'}),row('Protocolo',{s:'30/12/2026',icon:'list',tag:'Em aberto'})]);
const revDayRows=()=>group('',[row('Caio Prado',{s:'Treino · Consultoria de força · 24/12/2026',av:'C',tag:late}),row('Ana Beltrão',{s:'Dieta · Consultoria de força · 24/12/2026',av:'A',tag:'Em andamento'}),row('Bianca Torres',{s:'Protocolo · Plano de 8 semanas · 24/12/2026',av:'B',tag:'Em aberto'})]);
const revDetail=(o={})=>page({title:'Treino',body:o.lock?empty('Não foi possível carregar ou salvar a revisão.'):[
 group('',[row('Caio Prado',{s:o.done?'Concluídas · 18/12/2026':'Em andamento · 27/12/2026',av:'CP',chevron:false}),row('Formulário de acompanhamento',{icon:'file'}),o.done?'':row('Responsável',{s:'Eu',icon:'user'})]),
 h2('Histórico'),
 o.loading?loading():o.err?error('Não foi possível carregar ou salvar a revisão.',''):group('',[o.done?row('Concluídas',{s:'18/12/2026',chevron:false}):'',row('Responsável atribuído',{s:'15/12/2026',chevron:false}),row('Abrir revisão',{s:'14/12/2026',chevron:false})])
],foot:o.lock?'':btn(o.done?'Reabrir pedido':'Entregar revisão')});
const revOpen=(o={})=>page({title:'Abrir revisão',body:[group('',[row('Check-in semanal',{icon:'file',chevron:false}),row('Treino',{icon:'dumb',right:icon('check')}),row('Dieta',{icon:'apple',chevron:false}),row('Protocolo',{icon:'list',chevron:false}),row('Prazo',{s:'27/12/2026 · 18:00',icon:'cal'})]),o.fail?warn('Não foi possível carregar ou salvar a revisão.'):''],foot:btn('Abrir revisão')});
const revAgenda=body=>page({title:'Revisões',body:[group('',[row('quinta-feira, 24 de dezembro de 2026',{icon:'cal'})]),body]});
const reopen=(o={})=>page({title:'Reabrir pedido',body:[flds(textarea('Motivo da reabertura',o.empty?'':'Aluno pediu troca de dois exercícios.')),o.fail?warn('Não foi possível carregar ou salvar a revisão.'):''],foot:btn('Reabrir pedido',{dis:o.empty})});

/* ---------- Contrato ---------- */
const contract=(o={})=>page({title:'Contrato e prazos',body:o.loading?loading():o.err?retry():[
 h2('Consultoria de força'),
 group('',[o.overdue?row('Pagamento pendente',{s:'Pagamento em atraso. O acesso será retomado quando o pagamento for confirmado.',icon:'alert',red:true,chevron:false}):'',row('Data de início',{s:'01/10/2026',icon:'cal',chevron:false}),o.ended?row('Encerrado em',{s:'20/12/2026',icon:'cal',chevron:false}):'']),
 o.ended?'':group('Pausa no acompanhamento',[row(o.paused?'Acompanhamento pausado':'Acompanhamento ativo',{s:o.paused?'Pausar até 10/01/2027 · Viagem':'',icon:o.paused?'pause':'check'}),row('Histórico',{icon:'hist',right:icon(o.hist?'up':'down')}),o.hist?row('Acompanhamento pausado',{s:'01/11/2026',chevron:false})+row('Acompanhamento ativo',{s:'15/11/2026',chevron:false}):'']),
 o.overdue||o.ended?'':group('',[o.renew?row('Proposta de renovação',{s:o.renew,icon:'undo',chevron:false}):'',!o.renew||o.declined?row('Propor renovação',{icon:'plus'}):'']),
 group('',[row('Prazo de resposta',{icon:'clock'}),row('Parcelas externas',{icon:'rcpt'})])
]});
const pauseNote='Durante a pausa, os formulários recorrentes e os novos planos de ação ficam suspensos. O acesso do aluno e a cobrança continuam.';
const pause=(resume,o={})=>page({title:resume?'Retomar acompanhamento':'Pausar acompanhamento',body:[text(pauseNote),resume?'':group('',[row('Pausar até',{s:'10/01/2027',icon:'cal'})]),flds(field('Motivo',o.empty?'':resume?'Voltou da viagem':'Viagem')),o.err?warn('Não foi possível concluir. Tente novamente.'):''],foot:btn('Confirmar',{dis:o.empty})});
const instNote='Registre parcelas combinadas fora da OnlyFit. Esta ação não cobra o aluno nem movimenta saldo.';
const inst=(body,foot=btn('Registrar parcela'))=>page({title:'Parcelas externas',body:[text(instNote),body],foot});
const instRows=()=>group('',[row('Parcela 1 de 3',{s:'05/11/2026 · Recebida',v:'R$ 189,00'}),row('Parcela 2 de 3',{s:'05/12/2026 · Pendente',v:'R$ 189,00'}),row('Parcela 0',{s:'05/10/2026 · Registro revertido',v:'R$ 50,00'})]);
const instDetail=(st,o={})=>page({title:'Parcela 2 de 3',body:o.err?retry():[
 h2('R$ 189,00'),group('',[row('Vencimento',{s:'05/12/2026',icon:'cal',chevron:false}),row(st==='p'?'Pendente':st==='s'?'Recebida':'Registro revertido',{icon:'rcpt',chevron:false})]),
 group('',[row('Histórico',{icon:'hist',right:icon(o.open?'up':'down')}),o.open?row('Recebida',{s:'06/12/2026 · Pix direto',chevron:false})+row('Pendente',{s:'05/11/2026',chevron:false}):''])
],foot:o.err||st==='r'?'':btn(st==='p'?'Registrar recebimento':'Reverter registro')});
const instForm=(mode,o={})=>page({title:mode==='n'?'Registrar parcela':mode==='s'?'Registrar recebimento':'Reverter registro',body:[text(instNote),mode==='n'?[flds(field('Referência','Parcela 3 de 3'),field('Valor','R$ 189,00')),group('',[row('Vencimento',{s:'05/01/2027',icon:'cal'})])]:flds(field('Motivo',mode==='s'?'Pix recebido':'Lançado por engano')),o.err?warn('Não foi possível concluir. Tente novamente.'):''],foot:btn('Confirmar')});
const renew=(o={})=>page({title:'Propor renovação',body:[text('O aluno recebe a proposta e pode revisar as condições antes de contratar.'),flds(textarea('Nota para o aluno','Vamos seguir com o ciclo de força?')),text('Opcional'),o.err?warn('A renovação está indisponível ou já existe uma proposta em aberto.'):''],foot:btn('Confirmar')});

/* ---------- Notas, fotos e prazos ---------- */
const notes=(body,right=addBtn('Adicionar nota'))=>page({title:'Notas internas',right,body:[text('Visíveis à equipe autorizada'),body]});
const noteRows=()=>group('',[row('Prefere treinar cedo.',{s:'Rafael Moura · 20/12/2026',chevron:false}),row('Atenção ao ombro direito nos exercícios acima da cabeça.',{s:'Marina Duarte · 12/12/2026',chevron:false})]);
const noteForm=fail=>sheet(notes(noteRows()),{title:'Adicionar nota',body:[flds(textarea('Nota',fail?'Prefere treinar cedo.':'')),fail?warn('Tentar novamente'):''],buttons:btn('Salvar',{dis:!fail})});
const photos=(body,sel=0)=>page({title:'Fotos de progresso',body:[chips(['Frente','Costas','Lado esquerdo','Lado direito'],sel),body]});
const workflow=(o={})=>page({title:'Prazos e lembretes',body:o.loading?loading():o.err?retry():o.deny?text('Sem acesso',{center:true}):[
 text('Defina prazos de 1 a 720 horas para novos acompanhamentos. Deixe em branco para não definir um padrão.'),
 flds(field('Prazo de contato (horas)','24',{type:'number'}),field('Prazo de resposta (horas)','48',{type:'number'}),field('Enviar lembrete após (horas)','12',{type:'number'})),
 o.invalid?warn('Valor inválido'):'',o.stale?retry():''
],foot:o.loading||o.err||o.deny||o.read?'':btn('Salvar alterações',{dis:o.stale})});

/* ---------- Atendimento do time ---------- */
const tagChip=t=>`<span class="zt" style="display:inline-flex;align-items:center;gap:6px">${t}<button aria-label="Remover ${t}">${icon('x')}</button></span>`;
const student=()=>page({title:'Caio',body:[
 text('Consultoria de força · Studio Norte'),
 h2('Etiquetas'),
 pad(`<div style="display:flex;gap:8px;flex-wrap:wrap">${tagChip('Iniciante')}${tagChip('Ombro')}</div>`),
 flds(field('Etiqueta','')),
 group('Treino',[row('24 de dez. · Força A',{chevron:false}),row('Adicionar treino',{icon:'plus'}),row('Programa',{icon:'cal'})]),
 group('Dieta',[row('Dieta de manutenção',{chevron:false}),row('Editar',{icon:'plus'})]),
 group('Protocolo',[row('Prescrever protocolo',{icon:'list'}),row('Editar',{icon:'plus'})]),
 group('Saúde',[row('Anamnese inicial',{icon:'heart'})])
]});
const activate=(title,t)=>confirm(student(),{title,text:t,ok:'Confirmar',del:false,cancel:'Cancelar'});
const offerMgmt=body=>page({title:'Consultoria de força',body});
const deliveryTeam=()=>offerMgmt(group('Time de entrega',[row('Rafael Moura',{av:'RM',s:'Treino: Editar · Saúde: Ver'}),row('Paula Seixas',{av:'PS',s:'Dieta: Editar',tag:'Convidado'}),row('Convidar para atender',{icon:'userp'})]));
const seg=(label,sel,opts=['Sem acesso','Ver','Editar'])=>h2(label)+chips(opts,sel);
const grid=(edit,o={})=>sheet(deliveryTeam(),{title:edit?'Rafael Moura':'Convidar para atender',body:[edit?'':flds(field('Usuário convidado','',{ph:'@usuario'})),seg('Treino',2),seg('Dieta',0),seg('Protocolo',1),seg('Saúde',1,['Sem acesso','Ver']),o.err?warn('Saúde só pode ser vista.'):''],buttons:edit?[btn('Salvar'),btn('Remover do time',{del:true})]:btn('Convidar para atender')});

/* ---------- Vendas e pedidos ---------- */
const situacoes=['Todas','Pendente','Confirmado','Falhou','Cancelado','Estornado'];
const periodRow=on=>on?group('',[row('01/12/2026 – 23/12/2026',{icon:'cal',right:icon('x')})]):group('',[row('Período',{icon:'cal'})]);
/* Busca e situação em um toque. Oferta, tipo e período ficam no botão de filtro da barra. */
const filterBtn=on=>`<button class="fbt" aria-label="Filtrar" style="position:relative">${icon('filter')}${on?'<u>1</u>':''}</button>`;
const filters=o=>[search('Buscar pedido, comprador ou produto',{value:o.q||''}),chips(situacoes,o.status||0).replace('class="filw"','class="filw one"'),o.period?periodRow(true):''];
const orderList=[['Consultoria de força','Caio Prado','Confirmado','R$ 189,00'],['Kit elásticos','Ana Beltrão','Pendente','R$ 79,90'],['Plano de 8 semanas','Diego Ramos','Estornado','R$ 120,00']];
const sales=(o={})=>page({title:'Vendas',right:filterBtn(o.period),body:[filters(o),o.loading?loading():o.err?[text('Não foi possível carregar os dados.',{center:true}),retry()]:o.none?empty('Nenhum pedido encontrado.'):[hero('Líquido · BRL','R$ 3.021,00','Créditos R$ 3.210,00 · Débitos R$ 189,00'),group('Pedidos',orderList.filter(p=>!o.status||p[2]===situacoes[o.status]).map(([t,c,st,v])=>row(t,{s:`${c} · ${st}`,v}))),o.more?retry('Carregar mais'):'']]});
const salesFilters=(o={})=>sheet(sales(),{title:'Filtrar',body:[flds(select('Oferta','Todas as ofertas',{icon:'down'}),select('Tipo de oferta','Todas',{icon:'down'})),periodRow(o.period)]});
const delivery=(o={})=>sheet(sales(),{title:'Detalhes do pedido',body:o.loading?loading():o.err?text('Não foi possível carregar os dados.'):[
 h2(o.phys?'Kit elásticos':'Consultoria de força'),
 group('',[row('Pagamento',{v:o.phys?'R$ 79,90':'R$ 189,00',s:o.test?'Compra de teste':'Confirmado',chevron:false}),row('Acesso',{v:o.inactive?'Inativo':'Ativo',chevron:false})]),
 group('Entrega',o.phys?[row('Expedição',{s:'BR123456789XX',v:'Enviado',chevron:false}),row('Expedição',{icon:'box'})]:o.none?[pad(text('Este pedido não inclui conteúdo complementar.'))]:[row('Arquivo',{s:'apostila-forca.pdf',v:'Disponível no Only Play',chevron:false}),row('Treino',{s:'Força A',v:'Entregue',chevron:false}),row('Dieta',{s:'Dieta de manutenção',v:'Pendente de entrega',chevron:false}),row(o.sending?'Carregando':'Reprocessar',{icon:'undo',chevron:false})]),
 o.recovered?text('Conteúdo recuperado.',{mute:false}):'',o.failed?warn('Não foi possível recuperar o conteúdo.'):''
],buttons:o.err?btn('Tentar novamente'):''});
const orders=body=>page({title:'Pedidos',body});
const ship=(o={})=>page({title:'Expedição',body:o.lock?empty('Não foi possível abrir a expedição.'):o.loading?loading():o.err?error('Não foi possível abrir a expedição.',''):[
 h2('Kit elásticos'),
 group('',[row(o.pick?'Retirada':'Envio',{s:o.state||'Pago',icon:o.pick?'loc':'box',chevron:false}),o.code?row('Código de rastreio',{s:'BR123456789XX',icon:'file',chevron:false}):'',o.pick?row('Local de retirada',{s:'Recepção do Studio Norte, das 8h às 18h.',icon:'loc',chevron:false}):row('Endereço de entrega',{s:'Rua das Flores, 100 · Centro · Curitiba/PR · 80000-000',icon:'loc',chevron:false})]),
 o.typing?flds(field('Código de rastreio','BR123456789XX')):'',
 o.failed?warn('Não foi possível atualizar o pedido. Confira o estado e tente novamente.'):''
],foot:o.action?btn(o.action):''});

/* ---------- Ativação profissional ---------- */
const profile=()=>page({title:'Perfil profissional',body:group('',[row('Perfil profissional',{icon:'badge'})])});
const cpf=(o={})=>sheet(profile(),{body:flds(field(o.nif?'NIF':'CPF',o.value||'',{ph:o.nif?'000 000 000':'000.000.000-00',err:o.err})),buttons:btn('Salvar',{dis:!o.value})});
const steps=n=>`<div style="display:flex;gap:5px;padding:6px 16px 0">${Array.from({length:6},(_,i)=>`<i style="flex:1;height:4px;border-radius:2px;background:${i<=n?'var(--g1)':'rgb(var(--w)/.12)'}"></i>`).join('')}</div>`;
const wiz=(n,title,body,o={})=>page({title:'Ativar perfil profissional',top:steps(n),body:[h2(title),body,o.err?warn('Não foi possível concluir a ativação.'):''],foot:btn(n===5?'Concluir':'Continuar',{dis:o.dis})});
const verticals=()=>chips(['Educação Física','Nutrição','Fisioterapia','Medicina','Psicologia','Treinador'],0);
const countries=c=>[pad(`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">${['🇧🇷','🇵🇹','🇺🇸','🇪🇸','🇦🇷','🇲🇽','🇬🇧','🇫🇷','🇩🇪','🇮🇹','🇨🇦','🇦🇴'].map((f,i)=>`<button aria-pressed="${i===c}" style="height:60px;border-radius:14px;font-size:28px;background:rgb(var(--w)/.07);border:1.5px solid ${i===c?'var(--g1)':'transparent'}">${f}</button>`).join('')}</div>`),flds(select('País',['Brasil','Portugal','Estados Unidos','Espanha'][c],{icon:'down'})),c>1?text('O modo profissional está disponível no Brasil e em Portugal por enquanto.'):''];
const person=(n,av,s,sel)=>row(n,{av,s,chevron:false,right:sel?icon('check'):''});

/* ---------- Produtos e importação ---------- */
const offer=body=>page({title:'Loja Studio Norte',body});
const prodRows=()=>group('',[row('Kit elásticos',{v:'R$ 79,90',img:'diet.webp'}),row('Garrafa térmica',{v:'R$ 59,00',img:'communities.webp'})]);
const editor=(s,o={})=>page({title:'Editar produto',right:iconBtn('more','Mais ações'),body:o.loading?loading():o.fail?[empty('Não foi possível carregar o produto.'),retry()]:[chips(['Produto','Galeria','Entrega'],s),
 s===0?flds(field('Nome',o.invalid?'K':'Kit elásticos'),field('Resumo','Três intensidades'),textarea('Descrição','Elásticos para treino em casa.'),field('Preço (R$)',o.invalid?'':'79,90'),select('Categoria','Acessórios',{icon:'down'})):'',
 s===1?[o.empty?'':[0,1].map(i=>card(photo(160),`<div style="display:flex;gap:8px;justify-content:flex-end;align-items:center;margin-top:8px">${small('Capa',{on:i===0})}${iconBtn(i?'up':'down',i?'Mover para cima':'Mover para baixo')}${iconBtn('trash','Remover')}</div>`)).join(''),pad(btn('Adicionar foto',{sec:true,icon:'cam'}))]:'',
 s===2?[group('',[toggle('Envio',!o.none)]),o.none?'':[flds(field('Frete (R$)','19,90'),field('Frete grátis a partir de (R$)','250,00'),field('Prazo em dias','7',{type:'number'})),group('',[row('PR',{v:'R$ 12,00',right:iconBtn('trash','Remover')}),row('SP',{v:'R$ 18,00',right:iconBtn('trash','Remover')}),row('Adicionar estado',{icon:'plus',chevron:false})])],group('',[toggle('Retirada',!o.none)]),o.none?'':flds(field('Local de retirada','Recepção do Studio Norte')),flds(field('Quantidade máxima por pedido','3',{type:'number'}))]:'',
 o.err?warn(o.err):'',o.biz?pad(btn('Gerenciar negócio',{sec:true})):'',o.busy?progress(60):''
],foot:o.loading||o.fail?'':o.verify?btn('Verificar alteração'):s<2?btn('Continuar'):[btn(o.verifyPub?'Verificar publicação':'Colocar à venda',{dis:o.busy}),btn('Salvar rascunho',{sec:true})]});
const rateDlg=(o={})=>sheet(editor(2),{title:'Frete por estado',body:flds(select('Estado',o.err?'Selecione':'SC',{icon:'down'}),field('Frete (R$)',o.err?'':'15,00',{err:o.err?'Preencha este campo':''})),buttons:[btn('Salvar produto'),btn('Cancelar',{sec:true})]});
const life=(title,ok,del=true)=>confirm(editor(0),{title,text:'',ok,del,cancel:'Cancelar'});
const importCard=(o={})=>[text('<b style="color:var(--g1)">OnlyFit Business</b>',{mute:false}),h2('Importar conteúdo de um arquivo'),text('Transforme um PDF ou Excel em um conteúdo para usar no My Fit.'),pad(btn('Converter com IA',{sec:true,icon:'right',dis:o.busy||o.jobs})),o.jobs?[['dieta-caio.xlsx','Na fila','file'],['treino-12-semanas.pdf','Preparando rascunho','file'],['protocolo.pdf','Falha na conversão','alert'],['forca-iniciante.pdf','Pronto para revisar','file']].map(([t,st,i])=>group('',[row(t,{s:st,icon:i,red:i==='alert',chevron:false}),pad(st==='Pronto para revisar'?btn('Revisar conteúdo'):'',btn('Descartar rascunho',{sec:true})),OF.gap(14)])):'',o.busy?progress(50):'',o.fail?warn('Não foi possível concluir. Confira os dados e tente novamente.'):'',o.saved?text('Conteúdo salvo na biblioteca.',{mute:false}):''];
const lib=o=>page({title:'Biblioteca de treinos',body:importCard(o)});
const source=(o={})=>sheet(lib(),{title:'Converter com IA',text:'Vamos processar o arquivo para preparar um rascunho. Use um material que você pode compartilhar e confira os dados antes de salvar.',body:[flds(o.offer?select('Arquivo de origem','apostila-forca.pdf',{icon:'down'}):`<span class="lb">Arquivo de origem${btn(o.file?'forca-iniciante.pdf':'Arquivo de origem',{sec:true,icon:'clip'})}</span>`,select('Tipo de conteúdo','Programa de treino',{icon:'down'})),o.err?warn('Escolha um PDF ou XLSX de até 8 MB.'):''],buttons:[btn('Converter com IA',{dis:!o.file&&!o.offer}),btn('Cancelar',{sec:true})]});
const src=t=>text(t);
const review=(title,fields,o={})=>page({title:'Revisar conteúdo',body:[
 text('Rascunho gerado com IA'),
 flds(field('Título',title),textarea('Orientações','Aumentar a carga a cada duas semanas.'),o.training?select('Modalidade','Musculação',{icon:'down'}):'',o.program?field('Duração em semanas','8',{type:'number'}):''),
 o.warn?[h2('Pontos para conferir'),text('Página 3: carga do supino ilegível.')]:'',
 fields,
 o.days?text('Defina o dia da semana de cada treino para que o programa possa entrar no calendário.'):'',
 checks(check('Conferi o original e revisei os campos e as pendências.',!o.unchecked)),
 o.err?warn('Não foi possível concluir. Confira os dados e tente novamente.'):'',o.busy?progress(70):''
],foot:btn(o.link?'Salvar e incluir na oferta':'Salvar na biblioteca',{dis:o.unchecked||o.busy||o.days})});
const fold=(t,s,open,body='')=>group('',[row(t,{s,right:icon(open?'up':'down')})])+(open?body:'');
const stageF=()=>src('Página 2')+flds(field('Etapa','Agachamento livre'),select('Ação','Atividade',{icon:'down'}),select('Meta da etapa','Repetições',{icon:'down'}),field('Quantidade','10',{type:'number'}),select('Unidade','Repetições',{icon:'down'}),field('Intensidade','RPE 7'),field('Repetições','10'),field('Séries','4',{type:'number'}),field('Descanso em segundos','90',{type:'number'}),field('Orientações',''))+pad(btn('Remover etapa',{sec:true,icon:'trash'}));

/* ---------- Integrações (Bling) ---------- */
const hub=(o={})=>page({title:'Integrações',body:group('',[row('Bling',{s:o.s,icon:'plug',right:o.spin?spin:undefined}),o.err?row('Tentar novamente',{icon:'undo',chevron:false}):''])});
const conn=(o={})=>[group('',[row('Bling',{s:o.s||'Conectado',icon:'plug',chevron:false}),o.company===false?'':row('Studio Norte Comércio Ltda.',{s:'Atualizado em 23/12/2026 09:14',icon:'store',chevron:false})]),o.syncErr?warn('Não foi possível atualizar o catálogo. Tente novamente.'):'',o.connect?pad(btn(o.connect)):'',o.connected===false?'':pad(btn(o.updating||'Atualizar catálogo',{sec:true,icon:'undo',dis:!!o.updating})),o.disc===false?'':pad(btn('Desconectar',{sec:true}))].join('');
const catItem=(n,sku,price,stock,o={})=>card(row(n,{s:`${sku}<br>${price} · ${stock}${o.bad?`<br><span style="color:var(--red)">${o.bad}</span>`:''}`,chevron:false,right:`<i role="checkbox" aria-label="Selecionar ${n}" aria-checked="${!!o.sel}" style="width:22px;height:22px;border-radius:6px;border:2px solid var(--line);display:grid;place-items:center;flex:none;${o.sel?'background:var(--g1);color:#04201b':''}">${o.sel?icon('check'):''}</i>`}),o.bad?'':small(o.has?'Editar produto':'Criar produto'));
const catalog=()=>catItem('Kit elásticos','KIT-01','R$ 79,90','Estoque: 24 un',{sel:true,has:true})+catItem('Garrafa térmica','GAR-02','R$ 59,00','Estoque: 8 un')+catItem('Luva de treino','LUV-03','R$ 45,00','Estoque não informado',{bad:'Indisponível no Bling'});
const erp=(body,o={})=>page({title:'Bling',right:iconBtn('undo','Tentar novamente'),body,foot:o.foot});
const erpFull=(cat,o={})=>erp([conn(o),h2('Catálogo do Bling'),search('Buscar produto ou SKU',{value:o.q||''}),text('Catálogo privado. Produtos não publicados.'),cat],o);
const commerce=(s,o={})=>page({title:'Vendas no Bling',body:[chips(['Canal de venda','Pedido','Recebimento'],s),o.busy?progress(50):'',
 o.noopt?'':s===0?flds(select('Canal de venda','Loja própria',{icon:'down'})):s===1?[flds(select('Pedido reservado','Em aberto',{icon:'down'}),select('Pedido pago','Atendido',{icon:'down'}),select('Pedido cancelado','Cancelado',{icon:'down'})),checks(check('Ativei a reserva de estoque no Bling',true))]:[flds(select('Recebimento','Conta principal',{icon:'down'})),checks(check('Configurei o recebimento à vista no Bling',true)),group('',[toggle('Vendas integradas',!!o.on)])],
 o.err?[warn(o.err),pad(btn(o.reconnect?'Reconectar':'Tentar novamente',{sec:true}))]:'',o.on?pad(btn('Desativar vendas',{del:true})):''
],foot:o.noopt?'':btn(s<2?'Continuar':'Salvar configuração',{dis:o.busy})});

/* ---------- Cupons e complementos ---------- */
const coupons=body=>page({title:'Cupons da oferta',right:iconBtn('plus','Novo cupom'),body:[text('Descontos que você divulga para as suas ofertas. Não ligam a venda a nenhum afiliado; o cupom do afiliado fica em Afiliados, dentro de cada produto.'),body]});
const coupon=(code,off,use,state)=>`<button class="nitem"><span class="ntop"><b>${code}</b><span class="zt">${state}</span>${icon('right')}</span><span class="nsub">${off}<br>${use}</span></button>`;
const couponRows=()=>group('',[coupon('VERAO20','20% de desconto · Todas as ofertas','12 de 100 usos','Ativo'),coupon('BEMVINDO','R$ 30,00 de desconto · 1 oferta','1 uso','Agendado'),coupon('OUTUBRO','10% de desconto · 2 ofertas','40 de 40 usos','Esgotado'),coupon('PRIMEIRO','15% de desconto · 1 oferta','3 usos','Expirado'),coupon('TESTE','5% de desconto · 1 oferta','0 usos','Desativado')]);
const lbl=t=>`<span class="lb">${t}</span>`;
const cform=(o={})=>sheet(coupons(couponRows()),{title:'Novo cupom',body:[
 flds(field('Código',o.issues?'':'VERAO20',{err:o.issues?'Valor inválido':''})),
 chips(['Percentual','Valor fixo'],o.fixed?1:0),
 flds(field('Valor',o.fixed?'30,00':o.issues?'':'20',{err:o.issues?'Valor inválido':''}),o.fixed?lbl('Moeda do valor fixo'):''),
 o.fixed?chips(['BRL','EUR','USD'],0):'',
 flds(select('Início','23/12/2026 · 09:00',{icon:'cal'}),select('Fim','31/01/2027 · 23:59',{icon:'cal'}),field('Limite de usos','100',{type:'number'}),field('Usos por pessoa','1',{type:'number'})),
 group('',[toggle('Todas as ofertas',!o.some)]),
 o.some?checks(check('Consultoria de força',true),check('Plano de 8 semanas',false)):'',
 group('',[toggle('Valer nas compras pelas lojas',false)]),
 o.recur?[chips(['Só a primeira','Por meses','Enquanto durar'],1),flds(field('Meses','3',{type:'number'}))]:'',
 group('',[toggle('Ativo',true)]),
 o.err?warn('Não foi possível concluir. Tente novamente.'):''],buttons:btn('Criar cupom')});
const money=(t,v,b)=>row(b?`<b>${t}</b>`:t,{v,chevron:false});
const sim=(o={})=>[h2('Simular'),flds(select('Oferta','Consultoria de força',{icon:'down'})),chips(['Cartão','Pix'],0),o.loading?loading():o.fail?text('Não foi possível simular.'):group('',[money('Preço','R$ 189,00'),money('Desconto','R$ 37,80'),money('Cliente paga','R$ 151,20',true),money('Você receberia sem cupom','R$ 164,43'),money('Você recebe com cupom','R$ 131,54',true)])];
const cedit=(o={})=>sheet(coupons(couponRows()),{title:'VERAO20',body:[
 text('20% de desconto',{mute:false}),
 flds(select('Início','01/12/2026 · 09:00',{icon:'cal'}),select('Fim','31/01/2027 · 23:59',{icon:'cal'}),field('Limite de usos','100'),field('Usos por pessoa','1')),
 group('',[toggle('Todas as ofertas',true),toggle('Valer nas compras pelas lojas',false),toggle('Ativo',true)]),
 o.ufail?text('Não foi possível carregar.'):group('',[money('Confirmados','12'),money('Pendentes','2'),money('Restantes','86'),money('Compradores','12'),money('Desconto dado','R$ 453,60')]),
 sim(o)],buttons:btn('Salvar')});
const offerPage=()=>offerMgmt(group('',[row('Cupons da oferta',{icon:'ticket'}),row('Complementos',{icon:'plus'}),row('Afiliados',{icon:'users'})]));
const extraRule=(n,s,o={})=>card(row(n,{s:`${s}${o.ch?'<br>Cartão: Você recebe R$ 41,20<br>Pix: Você recebe R$ 43,00':''}`,chevron:false,right:`<span role="switch" aria-checked="${!o.off}" aria-label="Ativo"><i class="ksw"></i></span>`}),o.order?`<div style="display:flex;justify-content:flex-end;gap:4px">${iconBtn('up','Subir')}${iconBtn('down','Descer')}</div>`:'');
const extras=(o={})=>page({title:'Complementos',body:o.loading?loading():o.fail?[empty('Não foi possível carregar.'),retry('Tentar de novo')]:[
 text('Ativos no máximo: 2 order bumps e 1 upsell.'),text('No app, o extra é oferecido depois da primeira compra.'),o.err?warn('Não foi possível concluir. Tente novamente.'):'',
 h2('Order bumps',iconBtn('plus','Adicionar')),
 o.none?text('Nenhum ainda'):[extraRule('Plano de 8 semanas','20% de desconto',{order:true,ch:true}),extraRule('Kit elásticos','Sem desconto',{order:true})],
 h2('Upsell',iconBtn('plus','Adicionar')),
 o.none?text('Nenhum ainda'):extraRule('Consultoria de força',o.unav?'Indisponível agora':'R$ 30,00 de desconto',{off:o.unav})
]});
const ruleSheet=(up,o={})=>sheet(extras(),{title:up?'Novo upsell':'Novo order bump',body:[
 o.loading?loading():o.none?text('Nenhuma oferta elegível'):radios([['Plano de 8 semanas','R$ 120,00'],['Kit elásticos','R$ 79,90'],['Protocolo de sono','R$ 49,00']],o.issue?-1:0),
 o.issue?warn('Escolha uma oferta'):'',
 chips(['Sem desconto','Percentual','Valor fixo'],o.disc?1:0),o.disc?flds(field('Valor',o.issue?'120':'20',{err:o.issue?'Valor inválido':''})):''],buttons:btn('Salvar',{dis:o.loading||o.none})});

/* ---------- Afiliados (dono) ---------- */
const program=(o={})=>page({title:'Afiliados',body:o.loading?loading():[
 group('',[toggle('Programa de afiliados',!o.off)]),
 o.off?'':[
  o.conf?group('',[row('Afiliados',{icon:'users'}),row('Resultados',{icon:'pulse'})]):'',
  h2('Comissão'),chips(['% da sua parte','Valor fixo'],o.fixed?1:0),flds(field('Valor da comissão',o.fixed?'400,00':'30',{err:o.issues?'Até R$ 189,00':''})),
  h2('Atribuição'),flds(field('Janela em dias','30',{type:'number'})),chips(['Primeiro clique','Último clique'],1),
  h2('Renovações'),chips(['Só a primeira','Por meses','Enquanto durar'],1),flds(field('Meses','6',{type:'number'})),
  h2('Carência em dias'),flds(field('Carência em dias','30',{type:'number'})),
  h2('Cupom do afiliado'),text('Pertence a cada afiliação, não ao produto. Pode só identificar quem indicou ou também dar desconto; a comissão da venda vai para o afiliado do cupom.'),chips(['Sem cupom','Só identifica o afiliado','Desconto e comissão ao afiliado'],o.coupon?2:0),
  o.coupon?[chips(['Desconto em %','Desconto fixo'],0),flds(field('Valor do desconto','10')),group('',[toggle('Valer nas compras pelas lojas',false)]),chips(['Só a primeira','Por meses','Enquanto durar'],1),flds(field('Meses','3',{type:'number'}))]:'',
  group('Vitrine',[toggle('Aprovação automática',false),toggle('Mostrar na vitrine',true)]),
  h2('Materiais de divulgação'),flds(textarea('Materiais de divulgação','https://studionorte.exemplo/materiais')),
  o.conf?goalsSec():''],
 o.err?warn('Não foi possível concluir. Tente novamente.'):''
],foot:o.loading?'':btn('Salvar')});
const goalsSec=()=>h2('Metas e bônus',iconBtn('plus','Nova meta'))+group('',[row('Meta de verão',{s:'10 vendas: bônus de 5%'}),row('Meta antiga',{s:'5 vendas: bônus de R$ 50,00',tag:'Suspenso'})]);
const affChips=sel=>chips(['Todos','Pedidos','Ativos','Suspensos','Encerrados'],sel);
const affRow=(n,h,st,s,o={})=>{const blocked=st.startsWith('Bloqueado');return `<div class="nitem"><div class="ntop"><span class="av">${n.split(' ').map(x=>x[0]).join('')}</span><span style="flex:1;min-width:0"><b style="display:block">${n}</b><span class="nsub" style="margin:0">@${h} · ${s}${o.custom?'<br>40% por venda':''}${blocked?`<br><span class="nlate">${st}</span>`:''}</span></span>${blocked?'':`<span class="zt">${st}</span>`}</div>${o.req?'<div class="nacts"><button class="ok">Aprovar</button><button>Recusar</button></div>':''}</div>`};
const members=(o={})=>page({title:'Afiliados',body:[affChips(o.sel||0),o.req?pad(btn('Aprovar todos',{icon:'check'})):'',o.loading?loading():o.fail?error('Não foi possível carregar.',''):o.none?empty('Nenhum afiliado'):o.req?group('',[affRow('Paula Seixas','paulaseixas','Pedido','Nenhuma venda',{req:true}),affRow('Igor Lins','igorlins','Pedido','Nenhuma venda',{req:true})]):[group('',[affRow('Lia Fontes','liafontes','Ativo','8 vendas',{custom:true}),affRow('Paula Seixas','paulaseixas','Pedido','Nenhuma venda',{req:true}),affRow('Otto Vidal','ottovidal','Suspenso','1 venda'),affRow('Nina Paz','ninapaz','Bloqueado pela OnlyFit','2 vendas')]),o.more?retry('Ver mais'):'']]});
const actions=(title,list)=>sheet(members(),{title,body:zb(list.map(([t,i,red])=>row(t,{icon:i,red,chevron:false})).join(''))});
const excep=(o={})=>sheet(members(),{title:'Comissão própria',body:[chips(['% da sua parte','Valor fixo'],o.fixed?1:0),flds(field('Valor da comissão',o.fixed?'250,00':'40',{err:o.issue?'Até R$ 189,00':'',hint:o.fixed?'R$':'%'}))],buttons:[btn('Salvar'),o.custom?btn('Voltar ao padrão',{sec:true}):'']});
const stats=(o={})=>page({title:'Resultados',body:[chips(['7 dias','30 dias','90 dias'],1),o.loading?loading():o.fail?[empty('Não foi possível carregar.'),retry()]:[
 stat([['412','Cliques'],['18','Vendas']]),stat([['4,37%','Conversão'],['6','Afiliados ativos']]),
 stat([['R$ 420','Em carência'],['R$ 310','Disponível'],['R$ 1.280','Pago']]),
 group('Ranking',[row('1 · Lia Fontes',{s:'8 vendas',v:'R$ 453,60',chevron:false}),row('2 · Otto Vidal',{s:'1 venda',v:'R$ 56,70',chevron:false})]),
 group('Rastreamento',[row('Instagram',{s:'212 cliques · 9 vendas',chevron:false}),row('WhatsApp',{s:'140 cliques · 7 vendas',chevron:false})])]]});
const goal=(edit,o={})=>sheet(program({conf:true}),{title:edit?'Meta de verão':'Nova meta',body:[flds(field('Nome da meta',edit?'Meta de verão':''),field('Vendas aprovadas',edit?'10':'',{type:'number'})),chips(['% da sua parte','Valor fixo'],0),flds(field('Valor do bônus',o.issue?'120':edit?'5':'',{hint:'%',err:o.issue?'Valor inválido':''})),group('',[toggle('Meta ativa',true)])],buttons:[btn('Salvar'),edit?btn('Remover',{del:true}):'']});

/* ---------- Ferramentas do Business ---------- */
const lock=()=>`<div class="empty"><b>Ferramenta do OnlyFit Business.</b><button class="go sec2">Ver os planos</button></div>`;
const tool=(title,body,o={})=>page({title,right:o.right||'',body,foot:o.foot});
const toolErr=()=>[empty('Não foi possível concluir. Tente novamente.'),retry()];
const tools=()=>page({title:'Ferramentas do Business',body:group('',[row('IA profissional',{icon:'zap'}),row('Automações',{icon:'send'}),row('WhatsApp do negócio',{icon:'chat'}),row('Anúncios no descanso',{icon:'mega'}),row('Relatórios de evolução',{icon:'file'})])});
const lim=(t,v,pct,s='Renova em 01/01/2027')=>pad(`<div style="display:flex;justify-content:space-between;font-size:14px;font-weight:600"><span>${t}</span><span>${v}</span></div>${pct===null?'':`<div class="prog" style="margin-top:6px"><span class="bar"><i style="width:${pct}%"></i></span></div>`}<small style="color:var(--mute)">${s}</small>`);
const ring=p=>`<span aria-label="${p}% da IA do mês usada" style="width:28px;height:28px;border-radius:50%;margin-right:10px;background:radial-gradient(var(--page) 55%,transparent 57%),conic-gradient(var(--g1) ${p}%,rgb(var(--w)/.12) 0)"></span>`;
const composer=()=>`<div style="display:flex;gap:8px;align-items:center"><input placeholder="Pergunte sobre seus alunos" style="flex:1;min-width:0;height:50px;padding:0 16px;border:0;border-radius:25px;background:rgb(var(--w)/.07);color:var(--ink);font:inherit"><button aria-label="Enviar" style="width:50px;height:50px;border-radius:25px;display:grid;place-items:center;flex:none;background:var(--g1);color:#04201b">${icon('send')}</button></div>`;
const bubble=t=>`<div style="margin:12px 16px 12px 64px;padding:12px 14px;border-radius:18px 18px 4px 18px;background:rgb(var(--w)/.1);font-size:15px">${t}</div>`;
const facts=()=>group('Observado na plataforma',[['Treinos concluídos','9'],['Dias ativos','11'],['Minutos de treino','486'],['Agendados realizados','9 de 12'],['Treinos por semana','2,3'],['Último treino','21/12/2026']].map(([t,v])=>money(t,v)));
const suggestion=()=>group('Sugestão da IA',[pad(text('Caio faltou nas quintas. Vale mover o treino de pernas para sexta.',{mute:false}))]);
const diff=(a,b)=>`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;font-size:13px"><div style="padding:8px;border-radius:10px;background:rgb(var(--w)/.05);color:var(--mute)"><b>Antes</b><br>${a}</div><div style="padding:8px;border-radius:10px;background:rgb(var(--w)/.1)"><b>Depois</b><br>${b}</div></div>`;
const change=(sel,title,sub,a,b)=>`${sel?check(title,true):`<b>${title}</b>`}<small style="display:block;color:var(--mute)">${sub}</small>${diff(a,b)}`;
const proposal=st=>st==='cancel'?text('Proposta cancelada.'):[h2('Caio Prado'),card(change(st==='pending','Substituir exercício','Treino de pernas','Leg press · 4 séries','Agachamento búlgaro · 3 séries'),st==='applied'?`<div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">${tag('Aplicado')}${small('Desfazer')}</div>`:st==='undone'?tag('Desfeito'):st==='refused'?tag('Não aplicado',true)+warn('O item mudou desde a proposta.'):''),
 st==='pending'?card(change(true,'Substituir item da dieta','Almoço','Arroz branco · 150 g','Arroz integral · 150 g'))+pad(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${btn('Cancelar',{sec:true})}${btn('Confirmar (2)')}</div>`):''].join('');
const ai=(body,o={})=>tool('IA profissional',body,{right:ring(o.p||38),foot:o.locked?'':composer()});
const nsw=on=>`<span role="switch" aria-checked="${on}" aria-label="Ativa"><i class="ksw" style="display:block"></i></span>`;
const autoCard=(n,ch,o={})=>`<div class="zb" style="margin:12px 16px 0"><div class="nitem"><div class="ntop"><b>${n}</b>${o.busy?spin:nsw(!o.state)}</div><span class="nsub">${ch}${o.state?` · <span style="${o.red?'color:var(--red)':''}">${o.state}</span>`:''}<br>24 enviadas · 1 falhas · 3 agendadas</span><div class="nacts wrap"><button>${icon('pen')}Editar</button><button>${icon('hist')}Histórico</button><button>Desativar</button></div></div></div>`;
const models=()=>group('Modelos',[row('Aluno sem treinar',{s:'Chama o aluno depois de alguns dias sem treino.',icon:'dumb'}),row('Formulário não respondido',{s:'Lembra o aluno de enviar o formulário.',icon:'file'})]);
const autos=body=>tool('Automações',body,{right:iconBtn('hist','Histórico')});
const autosBase=()=>autos([h2('Suas automações'),autoCard('Aluno sem treinar','WhatsApp'),models()]);
const autoEdit=(o={})=>sheet(autosBase(),{title:o.title||'Aluno sem treinar',body:[o.chan?chips(['Direct','WhatsApp'],0):'',flds(textarea('Mensagem',o.empty?'':'Oi {nome}, sentimos sua falta no treino.')),chips(['{nome}','{negocio}','{dias}'],-1),flds(field(o.hours?'Horas sem resposta':'Dias sem treinar',o.hours?'48':'5',{type:'number',hint:o.hours?'1 a 720':'1 a 90'}),field('Atraso (minutos)','0',{type:'number'})),h2('Horário de envio'),pad(`<div style="display:grid;grid-template-columns:1fr 1fr ${o.win?'auto':''};gap:8px;align-items:center">${btn(o.win?'08:00':'Início',{sec:true,icon:'clock'})}${btn(o.win?'20:00':'Fim',{sec:true,icon:'clock'})}${o.win?iconBtn('x','Limpar'):''}</div>`),o.err?warn('Revise o texto e os valores.'):''],buttons:btn(o.edit?'Salvar':'Ativar automação',{dis:o.empty})});
const hist=(o={})=>sheet(autosBase(),{title:'Histórico',body:o.loading?loading():o.none?text('Nenhum envio ainda.'):group('',[row('Caio Prado',{s:'23/12/2026 09:00 · WhatsApp',v:'Enviada',chevron:false}),row('Ana Beltrão',{s:'24/12/2026 09:00 · Direct',v:'Agendada',chevron:false}),row('Diego Ramos',{s:'20/12/2026 · WhatsApp<br><span style="color:var(--red)">WhatsApp desconectado.</span>',v:'Falhou',chevron:false}),row('Elisa Nunes',{s:'19/12/2026 · Direct<br>Fora do horário de envio.',v:'Não enviada',chevron:false})])});
const wa=body=>tool('WhatsApp do negócio',body);
const waStatus=(st,o={})=>group('WhatsApp do negócio',[row(st,{icon:'chat',chevron:false}),o.phone?row('+55 41 90000-0000',{icon:'mob',chevron:false}):'',o.since?money('Desde','12/12/2026'):''])+(o.paused?warn('Envios por WhatsApp pausados até reconectar.'):'')+(st==='Conectado'?pad(btn('Desconectar',{sec:true})):'');
const waConnect=(pair,o={})=>[chips(['QR code','Código'],pair?1:0),pair?flds(field('Número do WhatsApp','+55 41 90000-0000',{type:'tel'})):'',pad(btn(o.re?'Reconectar':'Conectar'))].join('');
const qr=()=>`<svg viewBox="0 0 21 21" width="210" style="display:block;margin:8px auto;background:#fff;padding:10px;border-radius:12px" role="img" aria-label="QR code"><path fill="#000" d="${Array.from({length:441},(_,i)=>{const x=i%21,y=i/21|0;const eye=(x<7||x>13)&&y<7||x<7&&y>13;const dx=x>13?x-14:x,dy=y>13?y-14:y;const on=eye?(dx===0||dx===6||dy===0||dy===6||(dx>1&&dx<5&&dy>1&&dy<5)):(x*7+y*13+x*y)%5<2;return on?`M${x} ${y}h1v1h-1z`:''}).join('')}"/></svg>`;
const pairing=o=>card(o.qr?qr():'<p style="text-align:center;font:700 30px Sora,sans-serif;letter-spacing:.14em;padding:14px">ABCD-1234</p>',`<div style="display:flex;justify-content:center;align-items:center;gap:10px;padding:8px">${spin}<span>Conectando</span>${iconBtn('undo','Tentar novamente')}</div>`);
const reports=body=>tool('Relatórios de evolução',body);
const studentsRows=()=>group('',[row('Caio Prado',{s:'9 treinos · 11 dias ativos em 30 dias',av:'CP'}),row('Ana Beltrão',{s:'14 treinos · 18 dias ativos em 30 dias',av:'AB'})]);
const repSheet=(o={})=>sheet(reports(studentsRows()),{title:'Caio Prado',text:'Relatórios de evolução',body:[chips(['30 dias','90 dias','180 dias'],0),pad(btn('Gerar PDF',{dis:o.gen,icon:'file'})),o.gen?loading():'',o.err?warn('Período inválido.'):'',o.loading?loading():o.none?'':group('',[row('23/11/2026 a 22/12/2026',{chevron:false,right:iconBtn('eye','Ver')+(o.busy?spin:iconBtn('send','Compartilhar com o aluno'))}),row('24/10/2026 a 22/11/2026',{s:'Compartilhado em 24/11/2026',chevron:false,right:iconBtn('eye','Ver')+iconBtn('send','Compartilhar com o aluno')})])]});
const tile=(img,sel)=>`<button aria-pressed="${!!sel}" aria-label="Post" style="aspect-ratio:1;border-radius:10px;background:url(../img/${img}) center/cover;border:3px solid ${sel?'var(--g1)':'transparent'}"></button>`;
const inspire=(o={})=>tool('Conteúdos que inspiram',[
 h2('Vagas do mês'),card(lim('Vagas do mês',o.unl?'4':o.full?'5 de 5':'2 de 5',o.unl?null:o.full?100:40,''),money('Franquia renova em','01/01/2027')),
 o.err2?warn('Limite do plano atingido.'):'',
 o.none?'':group('Incluídos',[row('Treino de ombro sem dor',{img:'communities.webp',chevron:false,right:iconBtn('trash','Remover')}),row('Post',{s:'Já exibido',img:'challenges.webp',chevron:false})]),
 h2('Seus posts'),
 o.noposts?text('Nenhum post publicado.'):pad(`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${tile('diet.webp',o.sel)}${tile('bodybuilding.jpg')}${tile('hyrox.jpg')}${tile('nutrition-editorial.jpg')}${tile('protocol-editorial.jpg')}</div>`)
],{foot:o.sel?btn('Incluir nos conteúdos que inspiram',{dis:o.full}):''});
const myBiz=(o={})=>tool('Meu plano',[group('',[row('OnlyFit Business',{s:'Plano ativo',icon:'crown',chevron:false})]),
 o.off?[text('Modo profissional desligado: as ferramentas do Business estão pausadas.'),pad(btn('Ativar conta profissional'))]:'',
 h2('Ferramentas este mês'),card(lim('Automações ativas','2 de 5',40),lim('Mensagens automáticas','120 de 500',24),lim('Conteúdos que inspiram','2 de 5',40),lim('Campanhas ativas','1 de 3',33),lim('Exibições de anúncios','1.840 de 5000',37)),
 group('',[row('Meus negócios',{icon:'store'}),row('Conteúdos que inspiram',{icon:'zap'}),row('Declaração nutricional',{icon:'apple'})])]);
const nutri=(o={})=>tool('Declaração nutricional',[
 o.unavailable?text('O termo ainda não está disponível. Tente mais tarde.'):'',
 o.declared?[group('Registro declarado',[row('CRN-8 · 12345',{s:o.revoked?'Revogada':'Vigente',icon:'badge',chevron:false}),money('Declarado em','10/12/2026'),money('Versão do termo','2')]),o.revoked?text('Registro não localizado no conselho.'):'',o.unavailable?'':pad(btn('Atualizar registro',{sec:true}))]:'',
 o.form?[flds(field('Conselho (ex.: CRN)',o.empty?'':'CRN'),field('Região',o.empty?'':'8'),field('Número do registro',o.empty?'':'12345')),h2('Termo de responsabilidade'),text('Declaro ser profissional legalmente habilitado para prescrição nutricional, com o registro informado ativo, e assumo a responsabilidade pelas orientações nutricionais que aprovar para meus alunos. A OnlyFit pode revisar esta declaração.'),checks(check('Li e aceito o termo',!o.empty)),pad(btn('Declarar',{dis:o.empty})),o.fail?warn('Não foi possível concluir. Tente novamente.'):'']:''
]);
const campaign=(n,o={})=>`<div class="zb" style="margin:12px 16px 0"><div class="nitem"><div class="ntop"><b>${n}</b>${o.ended?tag('Encerrada'):o.busy?spin:nsw(!o.state)}</div>${o.state?`<span class="nsub" style="${o.red?'color:var(--red)':''}">${o.state}</span>`:''}<div class="nstat">${[['1.840','Exibições'],['96','Cliques'],['4','Vendas']].map(([v,l])=>`<span><b>${v}</b><small>${l}</small></span>`).join('')}</div>${o.ended?'':'<div class="nacts"><button>Encerrar</button></div>'}</div></div>`;
const ads=(body,o={})=>tool('Anúncios no descanso',body,{foot:btn('Nova campanha',{dis:o.busy,icon:'plus'})});
const offers=(o={})=>sheet(ads(campaign('Consultoria de força')),{title:'Escolha a oferta',body:o.loading?loading():o.none?text('Nenhuma oferta publicada disponível.'):group('',[row('Plano de 8 semanas',{s:'R$ 120,00',icon:'bag'}),row('Protocolo de sono',{s:'R$ 49,00',icon:'bag'})])});
const rest=()=>page({title:'Descanso',body:[`<div style="text-align:center;padding:30px 0"><b style="font:700 64px Sora,sans-serif">01:12</b></div>`,card(`<button style="display:flex;gap:12px;align-items:center;width:100%;text-align:left"><em style="width:64px;height:64px;border-radius:12px;flex:none;background:url(../img/protocol-editorial.jpg) center/cover"></em><span style="flex:1;min-width:0"><small style="display:block;font-weight:700;font-size:11px;letter-spacing:.06em;color:var(--mute)">PATROCINADO</small><b style="display:block">Consultoria de força</b><small style="color:var(--mute)">Studio Norte · R$ 189,00</small></span>${icon('right')}</button>`)]});

/* ---------- Registro ---------- */
/* ---------- Proposta (24/12/2026): Ofertas direto no menu de baixo. Aguarda aprovação do Daniel. ---------- */
const navP=(on,support)=>`<div class="ntabs" style="${support?'grid-template-columns:repeat(3,1fr)':''}">${[['home','Início'],...(support?[]:[['users','Clientes'],['cal','Agenda']]),['store','Ofertas'],['more','Mais']].map(([i,t])=>`<span class="${t===on?'on':''}">${icon(i)}${t}</span>`).join('')}</div>`;
const panelP=(on,body,support)=>{const h=panel(0,body),cut=h.lastIndexOf('<div class="ntabs">'),end=h.indexOf('</div>',h.lastIndexOf('</span>'))+6;return h.slice(0,cut)+navP(on,support)+h.slice(end)};
const offerRows=()=>group('',[row('Consultoria de força',{s:'Consultoria · Recorrente · mensal',icon:'dumb',tag:'Ativa',chevron:false}),row('Programa de 12 semanas',{s:'Programa · Pagamento único',icon:'list',tag:'Ativa',chevron:false}),row('Plano de corrida',{s:'Programa · Pagamento único',icon:'file',tag:'Pausada',chevron:false})]);
const clube=()=>group('Seu Clube',[text('Conteúdo exclusivo e comunidade para quem assina todo mês.'),pad(btn('Criar Clube',{icon:'crown',sec:true})),OF.gap(14)]);
/* No menu, o título fica numa linha e as ações na outra: "Nova oferta" não quebra. */
const offersHeadP=()=>offersHead().replace('class="cdh"','class="cdh" style="flex-wrap:wrap;gap:8px"').replace('gap:8px;align-items:center"','gap:8px;align-items:center;white-space:nowrap;margin-left:auto"');
const propOffers=(o={})=>panelP('Ofertas',o.support?[h2('Ofertas'),offerRows()]:[offersHeadP(),o.none?empty('Nenhuma oferta'):offerRows(),clube()],o.support);
const rows=list=>list.map(([t,i])=>row(t,{icon:i}));
const propMore=()=>panelP('Mais',[
 group('Vendas',rows([['Vendas','rcpt'],['Financeiro','card'],['Cupons da oferta','ticket']])),
 group('Biblioteca',rows([['Biblioteca de treinos','dumb'],['Biblioteca de protocolos','list'],['Formulário de acompanhamento','file']])),
 group('Configurações do negócio',rows([['Dados do negócio','store'],['Equipe','users'],['Integrações','plug'],['Ferramentas do Business','gem'],['Prazos e lembretes','clock']]))
]);
const propData=()=>{const h=editBiz();return h.replace('</b></div>',`</b>${iconBtn('more','Opções do negócio')}</div>`)};
const propTeam=()=>page({title:'Equipe',body:group('',[row('Marina Duarte',{av:'MD',s:'Dono'}),row('Rafael Moura',{av:'RM',s:'Editor'}),row('Convidar para a equipe',{icon:'userp'}),row('Histórico da equipe',{icon:'hist'})],'Perfil pessoal do proprietário')});
const propDraft=()=>panelP('Início',[h2('Visão geral'),group('',[row('Negócio em rascunho',{icon:'store',chevron:false})]),pad(btn('Publicar negócio')),OF.gap(14),periods(0),hero('Receita bruta','R$ 0,00','Período anterior')]);

const S=(id,t,s,f)=>[id,t,s,f];
const bs=B+'business_screens.dart';
const lm=B+'business_lifecycle_menu.dart';
const ac=B+'business_activation_card.dart';
const rd=B+'business_profile_redirect_screen.dart';
const tm=B+'business_team.dart';
const ws=B+'professional_workspace_screen.dart';
const tk=B+'professional_tasks_screen.dart';
const ct=B+'professional_contacts_screen.dart';
const fu=B+'professional_contact_follow_up.dart';
const cv=B+'professional_contact_conversion.dart';
const fm=B+'professional_forms_screen.dart';
const cp=B+'professional_form_comparison.dart';
const fs_=B+'professional_form_schedules.dart';
const qd=B+'professional_questionnaire_deadline.dart';
const ap=B+'professional_action_plans_screen.dart';
const ar=B+'professional_action_plan_reviews.dart';
const rv=B+'professional_revisions_screen.dart';
const co=B+'professional_contract_screen.dart';
const ei=B+'professional_external_installments.dart';
const rp=B+'professional_renewal_proposal.dart';
const nt=B+'professional_client_notes_screen.dart';
const ph=B+'professional_client_photos_screen.dart';
const wf=B+'professional_workflow_settings_screen.dart';
const dv=B+'delivery_team.dart';
const sl=B+'professional_sales_screen.dart';
const or=B+'business_orders_screen.dart';
const ff=B+'professional_order_fulfillment_screen.dart';
const rq=B+'professional_activation_requirements.dart';
const wz=B+'professional_activation_wizard.dart';
const sw=B+'professional_settings_widgets.dart';
const pc=B+'business_product_catalog.dart';
const pe=B+'business_product_editor.dart';
const ic_=B+'business_content_import_card.dart';
const ir=B+'business_content_import_review.dart';
const eh=B+'integrations/business_erp_hub.dart';
const es=B+'integrations/business_erp_screen.dart';
const ew=B+'integrations/erp_catalog_widgets.dart';
const ec=B+'integrations/erp_commerce_settings.dart';
const cs=B+'conversion/coupons_screen.dart';
const ch=B+'conversion/coupon_sheet.dart';
const cw=B+'conversion/conversion_widgets.dart';
const xs=B+'conversion/extras_screen.dart';
const xr=B+'conversion/extra_rule_sheet.dart';
const pg=A+'affiliate_program_screen.dart';
const mb=A+'affiliate_members_screen.dart';
const st_=A+'affiliate_stats_screen.dart';
const gl=A+'affiliate_goals_section.dart';
const bw=BP+'business_plan_widgets.dart';
const ia=BP+'business_assistant_screen.dart';
const au=BP+'business_automations_screen.dart';
const wp=BP+'business_whatsapp_screen.dart';
const er=BP+'evolution_reports_screen.dart';
const ip=BP+'inspiring_posts_screen.dart';
const nd=BP+'nutrition_declaration_screen.dart';
const ra=BP+'rest_ad_campaigns_screen.dart';

OF.area({id:'negocios',title:'Gestão do negócio',groups:[{g:'Proposta: Ofertas no menu (aguarda aprovação)',s:[
 S('prop-ofertas','Proposta 1: Ofertas no menu de baixo',B+'professional_workspace_screen.dart:91',()=>propOffers()),
 S('prop-mais','Proposta 2: Mais com configurações do negócio',B+'professional_workspace_screen.dart:207',propMore),
 S('prop-dados','Proposta 3: Dados do negócio',B+'business_screens.dart:682',propData),
 S('prop-equipe','Proposta 4: Equipe',B+'business_screens.dart:1016',propTeam),
 S('prop-rascunho','Proposta 5: negócio ainda não publicado',B+'business_activation_card.dart:69',propDraft),
 S('prop-ofertas-vazio','Proposta: sem ofertas',B+'business_screens.dart:1307',()=>propOffers({none:true})),
 S('prop-apoio','Proposta: papel Apoio',B+'professional_workspace_screen.dart:91',()=>propOffers({support:true})),
]},

{g:'Negócios e espaço do negócio',s:[
 S('neg-carregando','Meus negócios: carregando',bs+':210',()=>mine(loading())),
 S('neg-erro','Meus negócios: erro ao carregar',bs+':212',()=>mine(error('Não foi possível carregar seus negócios.',''))),
 S('neg-vazio','Meus negócios: nenhum negócio',bs+':220',()=>mine([empty('Nenhum negócio ainda'),pad(btn('Novo negócio',{icon:'plus'}))])),
 S('neg-indisponivel','Meus negócios: criação indisponível',bs+':224',()=>mine(empty('Cadastro de negócio indisponível para esta conta.'))),
 S('neg-permissao-erro','Meus negócios: erro de permissão',bs+':238',()=>mine([group('Seus negócios',[row('Studio Norte',{s:'Publicado',av:'SN'})]),retry()])),
 S('novo-negocio','Novo negócio',bs+':317',()=>newBiz()),
 S('novo-negocio-vazio','Novo negócio: sem aceite',bs+':622',()=>newBiz({name:'',unchecked:true})),
 S('novo-negocio-erros','Novo negócio: campos com erro',bs+':569',()=>newBiz({name:'St',nameErr:'Informe pelo menos 3 caracteres.',err:'Escolha a imagem do negócio.'})),
 S('novo-negocio-documento','Novo negócio: falta o CPF',bs+':654',()=>newBiz({logo:true,doc:true,err:'Para criar o negócio, cadastre seu CPF. Ele fica salvo na sua conta e não é pedido de novo.'})),
 S('novo-negocio-contrato','Novo negócio: contrato indisponível',bs+':466',()=>newBiz({legalFail:true})),
 S('novo-negocio-criando','Novo negócio: criando',bs+':672',()=>newBiz({logo:true,saving:true})),
 S('novo-negocio-nicho','Nicho de mercado (escolha)',bs+':2723',()=>pick(newBiz(),'Nicho de mercado',['Treinamento','Nutrição','Saúde','Moda fitness','Suplementos'])),
 S('pais-negocio','País do negócio travado na empresa',B+'business_country_field.dart:23',()=>page({title:'Novo negócio',body:[flds(select('País do negócio','🇵🇹  Portugal',{icon:'lock'})),text('Você vende em EUR')],foot:btn('Criar negócio')})),
 S('editar-negocio','Editar negócio',bs+':682',()=>editBiz()),
 S('editar-negocio-carregando','Editar negócio: carregando',bs+':789',()=>editBiz({loading:true})),
 S('editar-negocio-salvando','Editar negócio: salvando',bs+':915',()=>editBiz({saving:true})),
 S('editar-negocio-erro','Editar negócio: erro ao salvar',bs+':910',()=>editBiz({err:'Este site já tem cadastro no OnlyFit.'})),
 S('opcoes-negocio','Opções do negócio',lm+':51',()=>menu(space(),'Opções do negócio',[['Pausar negócio','pause'],['Arquivar negócio','arch'],['Excluir negócio','trash',true]])),
 S('opcoes-negocio-arquivado','Opções do negócio arquivado',lm+':31',()=>menu(space(),'Opções do negócio',[['Restaurar negócio','undo'],['Excluir negócio','trash',true]])),
 S('pausar-negocio','Pausar negócio',lm+':71',()=>lifeQ('Pausar negócio','Pausar este negócio e retirar suas ofertas de venda?','Pausar negócio')),
 S('arquivar-negocio','Arquivar negócio',lm+':72',()=>lifeQ('Arquivar negócio','Arquivar este negócio? Você poderá restaurá-lo depois.','Arquivar negócio')),
 S('restaurar-negocio','Restaurar negócio',lm+':73',()=>lifeQ('Restaurar negócio','Restaurar este negócio como pausado? Você poderá publicá-lo depois.','Restaurar negócio')),
 S('excluir-negocio','Excluir negócio',lm+':74',()=>lifeQ('Excluir negócio?','Você deseja excluir este negócio? Esta ação não poderá ser desfeita.','Excluir negócio',true)),
 S('negocio-atualizado','Negócio atualizado (aviso)',lm+':87',()=>toast(space(),'Negócio atualizado.')),
 S('espaco-carregando','Espaço do negócio: carregando',bs+':2620',()=>page({title:'Negócio',body:loading()})),
 S('espaco-erro','Espaço do negócio: erro ao abrir',bs+':2652',()=>page({title:'Negócio',body:[empty('Não foi possível abrir o negócio.'),pad(btn('Voltar aos negócios',{sec:true}))]})),
 S('publicacao-rascunho','Publicação: rascunho',ac+':70',()=>actCard({title:'Negócio em rascunho',action:'Publicar negócio'})),
 S('publicacao-verificado','Publicação: verificado, pronto',ac+':69',()=>actCard({title:'Verificado · pronto para publicar',action:'Publicar negócio'})),
 S('publicacao-pausado','Publicação: pausado',ac+':72',()=>actCard({title:'Pausada',action:'Reativar negócio',i:'pause'})),
 S('publicacao-publicado','Publicação: ativa',ac+':71',()=>actCard({title:'Ativa',i:'check'})),
 S('publicacao-arquivado','Publicação: arquivado',ac+':73',()=>actCard({title:'Negócio arquivado',i:'arch',edit:false})),
 S('publicacao-suspenso','Publicação: suspenso',ac+':74',()=>actCard({title:'Suspenso',i:'alert',edit:false})),
 S('publicacao-nao-dono','Publicação: só o proprietário',ac+':97',()=>actCard({title:'Negócio em rascunho',note:'Publicação disponível para o proprietário',edit:false,details:false})),
 S('publicacao-erro','Publicação: erro ao publicar',ac+':145',()=>actCard({title:'Negócio em rascunho',action:'Publicar negócio',err:'Não foi possível concluir. Verifique os dados e tente novamente.'})),
 S('perfil-negocio-carregando','Perfil do negócio: carregando',rd+':75',()=>page({title:'Perfil',body:loading()})),
 S('perfil-negocio-erro','Perfil do negócio: erro',rd+':77',()=>page({title:'Perfil',body:retry()})),
 S('perfil-negocio-indisponivel','Perfil do negócio: não disponível',rd+':93',()=>page({title:'Perfil',body:[empty('Este perfil não está disponível.'),pad(btn('Voltar ao início'))]})),
]},
{g:'Equipe do negócio',s:[
 S('convidar-equipe','Convidar para a equipe',bs+':2027',invite),
 S('membro','Membro da equipe',tm+':194',()=>member()),
 S('membro-salvando','Membro da equipe: salvando',tm+':247',()=>member({saving:true})),
 S('membro-erro','Membro da equipe: erro',tm+':294',()=>member({err:true})),
 S('historico-equipe','Histórico da equipe',tm+':333',()=>history(group('',[row('Rafael Moura · Publicou um post',{s:'“Treino de hoje no Studio”<br>23/12/2026 09:14',chevron:false}),row('Rafael Moura · Enviou uma mensagem',{s:'22/12/2026 18:02',chevron:false}),row('Paula Seixas · Mudou as chaves do perfil',{s:'20/12/2026 10:30',chevron:false}),row('Paula Seixas · Entrou como o dono',{s:'20/12/2026 10:12',chevron:false})]))),
 S('historico-carregando','Histórico da equipe: carregando',tm+':390',()=>history(loading())),
 S('historico-erro','Histórico da equipe: erro',tm+':393',()=>history([empty('Não foi possível entrar agora.'),retry()])),
 S('historico-vazio','Histórico da equipe: vazio',tm+':396',()=>history(empty('Nada por aqui ainda.'))),
 S('faixa-dono','Faixa: agindo como o dono',B+'acting_as_owner.dart:80',()=>page({head:banner()+OF.bar('Perfil',{back:false}),body:group('',[row('Marina Duarte',{av:'MD',s:'@marinaduarte',chevron:false})]),nav:'perf'})),
 S('acesso-encerrado','Aviso de acesso encerrado',B+'acting_as_owner.dart:176',()=>toast(page({title:'Perfil',body:group('',[row('Rafael Moura',{av:'RM',s:'@rafaelmoura',chevron:false})]),nav:'perf'}),'Acesso ao perfil de @marinaduarte encerrado')),
]},
{g:'Área profissional',s:[
 S('trocar-area','Trocar área pessoal/profissional',ws+':335',()=>sheet(overview(),{body:zb(row('Área pessoal',{icon:'user',chevron:false})+row('Área profissional',{icon:'store',chevron:false,right:icon('check')}))})),
 S('visao-geral','Início do dono: visão geral',ws+':634',()=>overview()),
 S('visao-geral-periodo','Visão geral: últimos 7 dias',ws+':527',()=>overview({range:1})),
 S('visao-geral-carregando','Visão geral: carregando',ws+':706',()=>overview({loading:true})),
 S('visao-geral-erro','Visão geral: erro',ws+':707',()=>overview({err:true})),
 S('visao-geral-sem-receita','Visão geral: receita indisponível',ws+':752',()=>overview({noFin:true})),
 S('painel-clientes','Painel: clientes',B+'professional_clients_screen.dart:97',()=>clients()),
 S('painel-leads','Painel: leads',B+'professional_clients_screen.dart:216',()=>clients({leads:true})),
 S('painel-ofertas','Painel: filtro de ofertas',B+'professional_clients_screen.dart:121',()=>pick(clients(),'Ofertas',['Todas as ofertas','Consultoria de força','Consultoria de corrida'])),
 S('painel-ficha','Painel: ficha do cliente',B+'professional_clients_screen.dart:438',ficha),
 S('painel-agenda','Painel: agenda',tk+':230',()=>panel(2,agendaRows())),
 S('painel-biblioteca','Painel: biblioteca',ws+':200',library),
 S('painel-mais','Painel: mais',ws+':215',more),
 S('tarefa-nova','Adicionar tarefa',tk+':366',()=>taskForm({empty:true})),
 S('tarefa-preenchida','Adicionar tarefa: preenchida',tk+':488',()=>taskForm()),
 S('tarefa-data','Adicionar tarefa: data',tk+':408',()=>cal(taskForm())),
 S('tarefa-hora','Adicionar tarefa: hora',tk+':415',()=>clock(taskForm())),
 S('tarefa-erro','Adicionar tarefa: erro',tk+':508',()=>taskForm({err:true})),
]},
{g:'Contatos',s:[
 S('contatos','Contatos',ct+':126',contactList),
 S('contatos-carregando','Contatos: carregando',ct+':357',()=>contacts(loading())),
 S('contatos-vazio','Contatos: nenhum resultado',ct+':393',()=>contacts(text('Nenhum resultado',{center:true}))),
 S('contatos-erro','Contatos: erro',ct+':361',()=>contacts(retry())),
 S('contatos-sem-acesso','Contatos: sem acesso',ct+':359',()=>contacts(text('Sem acesso',{center:true}))),
 S('contatos-arquivados','Contatos arquivados',ct+':309',()=>contacts([group('',[row('Gustavo Leme',{s:'gustavo.leme@exemplo.com',av:'GL'})]),retry('Carregar mais')],'Arquivados',iconBtn('users','Ativos'))),
 S('contato-novo','Novo contato',ct+':407',()=>newContact(false)),
 S('contato-novo-preenchido','Novo contato: preenchido',ct+':471',()=>newContact(true)),
 S('contato-duplicado','Novo contato: e-mail já existe',ct+':190',()=>toast(contactList(),'Já existe um contato com este e-mail.')),
 S('importar-conferencia','Importar planilha: conferência',ct+':488',()=>importPrev()),
 S('importar-oferta','Importar planilha: oferta vinculada',ct+':616',()=>pick(importPrev(),'Oferta vinculada',['Importar apenas contatos','Consultoria de força','Consultoria de corrida'])),
 S('importar-proposta','Importar planilha: com oferta',ct+':662',()=>importPrev({offer:true})),
 S('importar-progresso','Importar planilha: progresso',ct+':670',()=>importPrev({loading:true})),
 S('importar-falha','Importar planilha: falha',ct+':671',()=>importPrev({fail:true})),
 S('importar-concluido','Importar planilha: concluída',ct+':677',()=>importPrev({done:true})),
 S('importar-planilha-invalida','Importar planilha: arquivo inválido',ct+':278',()=>toast(contactList(),'Use uma planilha CSV ou XLSX com as colunas Nome e E-mail, até 200 contatos.')),
 S('contato-detalhe','Detalhe do contato',fu+':226',()=>detail()),
 S('contato-detalhe-historico','Contato: histórico comercial',fu+':343',()=>detail({open:true})),
 S('contato-detalhe-compra','Contato: compra confirmada',cv+':129',()=>detail({buy:true})),
 S('contato-detalhe-cliente','Contato: vinculado ao cliente',cv+':138',()=>detail({converted:true})),
 S('contato-detalhe-carregando','Contato: carregando',fu+':275',()=>detail({loading:true})),
 S('contato-detalhe-erro','Contato: erro',fu+':277',()=>detail({err:true})),
 S('contato-atualizar','Atualizar contato',fu+':358',()=>followForm()),
 S('contato-etapa','Atualizar contato: etapa',fu+':491',()=>pick(followForm(),'Etapa',['Novo contato','Contato feito','Proposta enviada','Encerrado'],1)),
 S('contato-data','Atualizar contato: data',fu+':398',()=>cal(followForm(),28)),
 S('contato-hora','Atualizar contato: hora',fu+':405',()=>clock(followForm())),
 S('contato-proposta-sem-oferta','Atualizar contato: proposta sem oferta',fu+':550',()=>followForm({proposal:true})),
 S('contato-conflito','Atualizar contato: alterado em outro lugar',fu+':440',()=>followForm({conflict:true})),
 S('contato-arquivar','Arquivar contato',fu+':94',()=>archive(false,false)),
 S('contato-restaurar','Restaurar contato com histórico',fu+':145',()=>archive(true,true)),
 S('confirmar-conversao','Confirmar conversão',cv+':81',()=>sheet(detail({buy:true}),{title:'Compra confirmada',text:'Vincule este contato ao cliente que concluiu a compra.',buttons:btn('Confirmar conversão')})),
 S('nova-negociacao','Nova negociação',cv+':26',()=>sheet(detail({converted:true}),{title:'Nova negociação',text:'Inicie uma nova negociação com este contato. O vínculo com o cliente e a compra anterior ficam no histórico.',buttons:[btn('Confirmar'),btn('Cancelar',{sec:true})]})),
]},
{g:'Formulários',s:[
 S('formularios','Formulários',fm+':78',()=>forms([formRows(),retry('Carregar mais')])),
 S('formularios-enviar-lista','Formulários para enviar',fm+':216',sendList),
 S('formularios-carregando','Formulários: carregando',fm+':241',()=>forms(loading())),
 S('formularios-vazio','Formulários: vazio',fm+':252',()=>forms(empty('Nenhum formulário nesta lista.'))),
 S('formularios-erro','Formulários: erro',fm+':242',()=>forms(retry())),
 S('formulario-enviar','Enviar formulário',fm+':262',()=>formSend()),
 S('formulario-enviar-erro','Enviar formulário: erro no prazo',fm+':315',()=>formSend({fail:true})),
 S('formulario-novo','Novo formulário',fm+':347',()=>formEditor({empty:true})),
 S('formulario-editar','Editar formulário: anamnese',fm+':603',()=>formEditor({saved:true})),
 S('formulario-editar-check','Editar formulário: acompanhamento',fm+':629',()=>formEditor({check:true,saved:true})),
 S('formulario-finalidade','Formulário: finalidade',fm+':583',()=>pick(formEditor({empty:true}),'Finalidade',['Anamnese','Acompanhamento'])),
 S('pergunta-nova','Nova pergunta',fm+':710',()=>question('Texto',{empty:true})),
 S('pergunta-tipo','Nova pergunta: tipo',fm+':809',()=>pick(question('Texto',{empty:true}),'Tipo',qTypes)),
 S('pergunta-opcoes','Editar pergunta: opções',fm+':826',()=>question('Escolha única',{options:true})),
 S('pergunta-escala','Editar pergunta: escala',fm+':833',()=>question('Escala',{scale:true})),
 S('respostas','Respostas aos formulários',fm+':868',()=>responses([group('',[row('Check-in semanal',{s:'22/12/2026',icon:'file'}),row('Anamnese inicial',{s:'01/10/2026',icon:'file'})]),retry('Carregar mais')])),
 S('respostas-carregando','Respostas: carregando',fm+':927',()=>responses(loading())),
 S('respostas-erro','Respostas: erro',fm+':928',()=>responses(retry())),
 S('respostas-vazio','Respostas: vazio',fm+':938',()=>responses(empty('Nenhum formulário nesta lista.'))),
 S('resposta','Resposta do formulário',fm+':959',()=>respDetail({review:true,rev:true})),
 S('resposta-carregando','Resposta: carregando',fm+':1165',()=>respDetail({loading:true})),
 S('resposta-erro','Resposta: erro',fm+':1167',()=>respDetail({err:true})),
 S('resposta-anexos','Resposta: anexos',fm+':1207',()=>respDetail({att:true})),
 S('resposta-anexo-erro','Resposta: erro ao abrir anexo',fm+':1102',()=>toast(respDetail({att:true}),'Não foi possível abrir o anexo. Tente novamente.')),
 S('resposta-fotos','Resposta: fotos enviadas',fm+':1264',()=>respDetail({photos:true})),
 S('devolutiva-escrever','Devolutiva: escrever',fm+':1246',()=>respDetail({send:true})),
 S('devolutiva-confirmar','Devolutiva: confirmar envio',fm+':997',()=>confirm(respDetail({send:true}),{title:'Enviar devolutiva',text:'O aluno poderá ler sua devolutiva. Depois de enviar, você não poderá editá-la.',ok:'Enviar devolutiva',del:false,cancel:'Cancelar'})),
 S('devolutiva-enviada','Devolutiva enviada e lida',fm+':1226',()=>respDetail({feedback:true})),
 S('comparar-fechado','Comparar respostas: fechado',cp+':42',()=>compare({closed:true})),
 S('comparar','Comparar respostas',cp+':141',()=>compare()),
 S('comparar-anterior','Comparar: resposta anterior',cp+':76',()=>pick(compare(),'Resposta anterior',['15/12/2026','08/12/2026','01/12/2026'])),
 S('comparar-fotos','Comparar: fotos',cp+':193',()=>compare({photo:true})),
 S('comparar-sem-anterior','Comparar: sem respostas anteriores',cp+':167',()=>compare({none:true})),
 S('comparar-incompativel','Comparar: não comparáveis',cp+':173',()=>compare({incompat:true})),
 S('comparar-carregando','Comparar: carregando',cp+':148',()=>compare({loading:true})),
 S('comparar-erro','Comparar: erro',cp+':150',()=>compare({fail:true})),
 S('recorrentes','Envios recorrentes',fs_+':16',()=>schedules(schedRows())),
 S('recorrentes-vazio','Envios recorrentes: vazio',fs_+':70',()=>schedules(empty('Nenhum conteúdo encontrado'))),
 S('recorrentes-carregando','Envios recorrentes: carregando',fs_+':64',()=>schedules(loading())),
 S('recorrentes-erro','Envios recorrentes: erro',fs_+':65',()=>schedules(retry())),
 S('recorrencia-cancelar','Cancelar recorrência',fs_+':36',()=>confirm(schedules(schedRows()),{title:'Cancelar recorrência',text:'',ok:'Cancelar recorrência'})),
 S('recorrencia-programar','Programar envio recorrente',fs_+':94',()=>schedEdit()),
 S('recorrencia-data','Envio recorrente: data',fs_+':134',()=>cal(schedEdit(),28)),
 S('recorrencia-hora','Envio recorrente: hora',fs_+':139',()=>clock(schedEdit())),
 S('recorrencia-erro','Envio recorrente: erro no prazo',fs_+':242',()=>schedEdit({fail:true})),
 S('prazo-resposta','Prazo de resposta',qd+':58',()=>deadline()),
 S('prazo-resposta-carregando','Prazo de resposta: carregando',qd+':174',()=>deadline({loading:true})),
 S('prazo-resposta-erro','Prazo de resposta: erro',qd+':177',()=>deadline({err:true})),
 S('prazo-resposta-conflito','Prazo de resposta: mudou',qd+':200',()=>deadline({conflict:true})),
 S('prazo-resposta-sem-acesso','Prazo de resposta: sem acesso',qd+':173',()=>deadline({lock:true})),
]},
{g:'Planos de ação',s:[
 S('planos','Planos de ação',ap+':57',()=>plans(planRows())),
 S('planos-vazio','Planos de ação: vazio',ap+':107',()=>plans(empty('Nenhum conteúdo encontrado'))),
 S('planos-carregando','Planos de ação: carregando',ap+':101',()=>plans(loading())),
 S('planos-erro','Planos de ação: erro',ap+':102',()=>plans(retry())),
 S('plano','Plano de ação',ap+':125',()=>planDetail()),
 S('plano-compartilhar','Compartilhar plano',ap+':148',()=>confirm(planDetail(),{title:'Compartilhar',text:'O aluno poderá consultar este plano no acompanhamento.',ok:'Compartilhar',del:false,cancel:'Cancelar'})),
 S('plano-compartilhado','Plano compartilhado',ap+':206',()=>planDetail({shared:true})),
 S('plano-erro','Plano: erro ao compartilhar',ap+':222',()=>planDetail({err:true})),
 S('plano-novo','Novo plano de ação',ap+':228',()=>planForm({empty:true})),
 S('plano-novo-preenchido','Novo plano: preenchido',ap+':369',()=>planForm()),
 S('plano-data','Novo plano: prazo',ap+':262',()=>cal(planForm(),28)),
 S('plano-novo-erro','Novo plano: valor inválido',ap+':282',()=>planForm({err:true})),
 S('plano-revisoes','Revisões do plano',ar+':14',()=>planRev(group('',[row('20/12/2026',{s:'Correu 3 km contínuos.<br>Progresso 3 km',chevron:false}),row('06/12/2026',{s:'Correu 2 km contínuos.<br>Progresso 2 km',chevron:false})]))),
 S('plano-revisoes-vazio','Revisões do plano: vazio',ar+':44',()=>planRev(empty('Nenhum conteúdo encontrado'))),
 S('plano-revisoes-carregando','Revisões do plano: carregando',ar+':38',()=>planRev(loading(),'')),
 S('plano-revisoes-erro','Revisões do plano: erro',ar+':39',()=>planRev(retry(),'')),
 S('plano-revisao-nova','Registrar revisão',ar+':66',()=>planRevForm()),
 S('plano-revisao-erro','Registrar revisão: valor inválido',ar+':101',()=>planRevForm({err:true})),
]},
{g:'Revisões',s:[
 S('revisoes','Revisões: em aberto',rv+':69',()=>revs(revRows())),
 S('revisoes-concluidas','Revisões: concluídas',rv+':145',()=>revs(revRows(true),1)),
 S('revisoes-vazio','Revisões: vazio',rv+':162',()=>revs(empty('Nenhuma revisão neste estado'))),
 S('revisoes-carregando','Revisões: carregando',rv+':151',()=>revs(loading())),
 S('revisoes-erro','Revisões: erro',rv+':153',()=>revs(error('Não foi possível carregar ou salvar a revisão.',''))),
 S('revisao','Detalhe da revisão',rv+':193',()=>revDetail()),
 S('revisao-concluida','Revisão concluída',rv+':393',()=>revDetail({done:true})),
 S('revisao-carregando','Revisão: carregando histórico',rv+':438',()=>revDetail({loading:true})),
 S('revisao-erro','Revisão: erro no histórico',rv+':440',()=>revDetail({err:true})),
 S('revisao-sem-acesso','Revisão: sem acesso',rv+':378',()=>revDetail({lock:true})),
 S('revisao-responsavel','Revisão: responsável',rv+':310',()=>pick(revDetail(),'Responsável',['Eu','Rafael Moura','Paula Seixas'])),
 S('revisao-entregar','Entregar revisão: escolher conteúdo',rv+':245',()=>pick(revDetail(),'Treino',['Força A/B · 8 semanas','Pernas e glúteos','Retorno progressivo'],-1)),
 S('revisao-entregar-vazio','Entregar revisão: nada na biblioteca',rv+':248',()=>sheet(revDetail(),{body:text('Nenhum conteúdo encontrado',{center:true})})),
 S('revisao-entregar-data','Entregar revisão: data',rv+':264',()=>cal(revDetail(),28,'Escolher data')),
 S('revisao-falha','Revisão: falha ao salvar',rv+':368',()=>toast(revDetail(),'Não foi possível carregar ou salvar a revisão.')),
 S('revisao-abrir','Abrir revisão',rv+':469',()=>revOpen()),
 S('revisao-abrir-data','Abrir revisão: prazo',rv+':569',()=>cal(revOpen(),27)),
 S('revisao-abrir-hora','Abrir revisão: hora',rv+':574',()=>clock(revOpen())),
 S('revisao-abrir-erro','Abrir revisão: erro',rv+':581',()=>revOpen({fail:true})),
 S('revisoes-agenda','Agenda de revisões por dia',rv+':606',()=>revAgenda([revDayRows(),retry('Carregar mais')])),
 S('revisoes-agenda-dia','Agenda de revisões: escolher dia',rv+':648',()=>cal(revAgenda(revDayRows()))),
 S('revisoes-agenda-vazio','Agenda de revisões: vazio',rv+':675',()=>revAgenda(empty('Nenhuma revisão neste estado'))),
 S('revisoes-agenda-carregando','Agenda de revisões: carregando',rv+':667',()=>revAgenda(loading())),
 S('revisoes-agenda-erro','Agenda de revisões: erro',rv+':668',()=>revAgenda(error('Não foi possível carregar ou salvar a revisão.',''))),
 S('revisao-reabrir','Reabrir pedido',rv+':718',()=>reopen()),
 S('revisao-reabrir-vazio','Reabrir pedido: sem motivo',rv+':786',()=>reopen({empty:true})),
 S('revisao-reabrir-erro','Reabrir pedido: erro',rv+':792',()=>reopen({fail:true})),
]},
{g:'Contrato, parcelas e renovação',s:[
 S('contrato','Contrato e prazos',co+':45',()=>contract()),
 S('contrato-atraso','Contrato: pagamento pendente',co+':87',()=>contract({overdue:true})),
 S('contrato-encerrado','Contrato encerrado',co+':96',()=>contract({ended:true})),
 S('contrato-carregando','Contrato: carregando',co+':76',()=>contract({loading:true})),
 S('contrato-erro','Contrato: erro',co+':77',()=>contract({err:true})),
 S('pausa-secao','Contrato: acompanhamento pausado',co+':144',()=>contract({paused:true,hist:true})),
 S('pausar','Pausar acompanhamento',co+':215',()=>pause(false,{empty:true})),
 S('pausar-data','Pausar acompanhamento: data',co+':248',()=>cal(pause(false),10)),
 S('pausar-erro','Pausar acompanhamento: erro',co+':332',()=>pause(false,{err:true})),
 S('retomar','Retomar acompanhamento',co+':290',()=>pause(true)),
 S('parcelas','Parcelas externas',ei+':19',()=>inst(instRows())),
 S('parcelas-vazio','Parcelas externas: vazio',ei+':54',()=>inst(empty('Nenhum conteúdo encontrado'))),
 S('parcelas-carregando','Parcelas externas: carregando',ei+':48',()=>inst(loading())),
 S('parcelas-erro','Parcelas externas: erro',ei+':49',()=>inst(retry(),'')),
 S('parcela-pendente','Parcela pendente',ei+':82',()=>instDetail('p')),
 S('parcela-recebida','Parcela recebida com histórico',ei+':142',()=>instDetail('s',{open:true})),
 S('parcela-revertida','Parcela revertida',ei+':97',()=>instDetail('r')),
 S('parcela-detalhe-erro','Parcela: erro',ei+':127',()=>instDetail('p',{err:true})),
 S('parcela-nova','Registrar parcela',ei+':165',()=>instForm('n')),
 S('parcela-data','Registrar parcela: vencimento',ei+':218',()=>cal(instForm('n'),5)),
 S('parcela-receber','Registrar recebimento',ei+':274',()=>instForm('s')),
 S('parcela-reverter','Reverter registro',ei+':275',()=>instForm('r')),
 S('parcela-form-erro','Registrar parcela: erro',ei+':336',()=>instForm('n',{err:true})),
 S('renovacao-pendente','Renovação: proposta pendente',rp+':10',()=>contract({renew:'Pendente · 30/12/2026'})),
 S('renovacao-aceita','Renovação: aguardando pagamento',rp+':155',()=>contract({renew:'Aceita · aguardando pagamento · 30/12/2026'})),
 S('renovacao-recusada','Renovação: proposta recusada',rp+':156',()=>contract({renew:'Proposta recusada · 30/12/2026',declined:true})),
 S('renovacao-confirmada','Renovação confirmada',rp+':37',()=>contract({renew:'Renovação confirmada'})),
 S('renovacao-propor','Propor renovação',rp+':54',()=>renew()),
 S('renovacao-erro','Propor renovação: indisponível',rp+':102',()=>renew({err:true})),
]},
{g:'Notas, fotos e lembretes',s:[
 S('notas','Notas internas',nt+':30',()=>notes([noteRows(),retry('Carregar mais')])),
 S('notas-vazio','Notas internas: vazio',nt+':137',()=>notes(empty('Nada por aqui ainda'))),
 S('notas-sem-acesso','Notas internas: sem acesso',nt+':130',()=>notes(text('Sem acesso',{center:true}),'')),
 S('notas-carregando','Notas internas: carregando',nt+':128',()=>notes(loading(),'')),
 S('notas-erro','Notas internas: erro',nt+':132',()=>notes(retry(),'')),
 S('nota-nova','Adicionar nota',nt+':150',()=>noteForm(false)),
 S('nota-erro','Adicionar nota: erro',nt+':228',()=>noteForm(true)),
 S('fotos','Fotos de progresso do cliente',ph+':28',()=>photos([pad(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:13px;text-align:center"><div>${photo(230)}22/12/2026</div><div>${photo(230)}22/11/2026</div></div>`),retry('Carregar mais')])),
 S('fotos-vazio','Fotos de progresso: vazio',ph+':99',()=>photos(empty('Nenhuma foto de progresso disponível para selecionar.'),1)),
 S('fotos-carregando','Fotos de progresso: carregando',ph+':92',()=>photos(loading())),
 S('fotos-erro','Fotos de progresso: erro',ph+':94',()=>photos(retry())),
 S('lembretes','Prazos e lembretes',wf+':44',()=>workflow()),
 S('lembretes-leitura','Prazos e lembretes: só leitura',wf+':170',()=>workflow({read:true})),
 S('lembretes-carregando','Prazos e lembretes: carregando',wf+':67',()=>workflow({loading:true})),
 S('lembretes-erro','Prazos e lembretes: erro',wf+':68',()=>workflow({err:true})),
 S('lembretes-sem-acesso','Prazos e lembretes: sem acesso',wf+':76',()=>workflow({deny:true})),
 S('lembretes-mudou','Prazos e lembretes: desatualizado',wf+':198',()=>workflow({stale:true,invalid:true})),
]},
{g:'Atendimentos do time',s:[
 S('ativar-dieta','Ativar dieta para o cliente',dv+':1172',()=>activate('Dieta de manutenção','Ativar esta dieta para o cliente? Ela substituirá a dieta atual.')),
 S('ativar-protocolo','Ativar protocolo para o cliente',dv+':1179',()=>activate('Protocolo de sono','Ativar este protocolo para o cliente? As etapas ficarão disponíveis para ele.')),
 S('time-entrega','Time de entrega na oferta',dv+':112',deliveryTeam),
 S('atender-convidar','Convidar para atender',dv+':168',()=>grid(false)),
 S('atender-acesso','Acesso por área do membro',dv+':215',()=>grid(true)),
 S('atender-erro','Acesso por área: erro',dv+':238',()=>grid(false,{err:true})),
]},
{g:'Vendas e pedidos',s:[
 S('vendas','Vendas',sl+':51',()=>sales({more:true})),
 S('vendas-filtros','Vendas: filtros',sl+':132',()=>salesFilters()),
 S('vendas-periodo','Vendas: período aplicado',sl+':183',()=>sales({period:true,q:'Caio'})),
 S('vendas-escolher-periodo','Vendas: escolher período',sl+':89',()=>sheet(salesFilters(),{title:'Período',body:group('',[row('Data de início',{v:'01/12/2026',icon:'cal'}),row('Data de término',{v:'23/12/2026',icon:'cal'})]),buttons:btn('Salvar')})),
 S('vendas-filtro-oferta','Vendas: filtro de oferta',sl+':132',()=>pick(salesFilters(),'Oferta',['Todas as ofertas','Consultoria de força','Kit elásticos','Plano de 8 semanas'])),
 S('vendas-filtro-situacao','Vendas: situação escolhida',sl+':168',()=>sales({status:1})),
 S('vendas-vazio','Vendas: nenhum pedido',sl+':346',()=>sales({none:true})),
 S('vendas-carregando','Vendas: carregando',sl+':329',()=>sales({loading:true})),
 S('vendas-erro','Vendas: erro',sl+':333',()=>sales({err:true})),
 S('venda-entrega','Entrega da venda',sl+':408',()=>delivery()),
 S('venda-entrega-fisica','Entrega: produto físico',sl+':550',()=>delivery({phys:true})),
 S('venda-entrega-sem','Entrega: sem conteúdo complementar',sl+':580',()=>delivery({none:true,test:true,inactive:true})),
 S('venda-entrega-reprocessando','Entrega: reprocessando',sl+':624',()=>delivery({sending:true})),
 S('venda-entrega-recuperada','Entrega: conteúdo recuperado',sl+':637',()=>delivery({recovered:true})),
 S('venda-entrega-falha','Entrega: falha ao recuperar',sl+':636',()=>delivery({failed:true})),
 S('venda-entrega-carregando','Entrega: carregando',sl+':503',()=>delivery({loading:true})),
 S('venda-entrega-erro','Entrega: erro',sl+':507',()=>delivery({err:true})),
 S('pedidos','Pedidos',or+':48',()=>orders([group('',[row('Kit elásticos · ×1',{s:'Ana Beltrão · 20/12/2026',tag:'Pago'}),row('Garrafa térmica · ×2',{s:'Diego Ramos · 18/12/2026',tag:'Enviado'})]),retry('Ver mais')])),
 S('pedidos-vazio','Pedidos: vazio',or+':123',()=>orders(empty('Nenhum pedido por aqui'))),
 S('pedidos-carregando','Pedidos: carregando',or+':114',()=>orders(loading())),
 S('pedidos-erro','Pedidos: erro',or+':116',()=>orders(error('Não foi possível carregar',''))),
 S('expedicao-preparar','Expedição: iniciar preparação',ff+':56',()=>ship({action:'Iniciar preparação'})),
 S('expedicao-enviar','Expedição: confirmar envio',ff+':221',()=>ship({action:'Confirmar envio',typing:true,state:'Em preparação'})),
 S('expedicao-entregar','Expedição: marcar como entregue',ff+':164',()=>ship({action:'Marcar como entregue',code:true,state:'Enviado'})),
 S('expedicao-retirada','Expedição: retirada',ff+':163',()=>ship({action:'Marcar pronto para retirada',pick:true,state:'Em preparação'})),
 S('expedicao-falha','Expedição: falha ao atualizar',ff+':230',()=>ship({action:'Iniciar preparação',failed:true})),
 S('expedicao-carregando','Expedição: carregando',ff+':175',()=>ship({loading:true})),
 S('expedicao-erro','Expedição: erro ao abrir',ff+':177',()=>ship({err:true})),
 S('expedicao-sem-acesso','Expedição: sem acesso',ff+':174',()=>ship({lock:true})),
]},
{g:'Perfil profissional e ativação',s:[
 S('cpf','Cadastrar CPF',rq+':302',()=>cpf()),
 S('cpf-erro','Cadastrar CPF: erro',rq+':338',()=>cpf({value:'111.111.111-11',err:'Não foi possível salvar o CPF. Tente novamente.'})),
 S('nif','Cadastrar NIF',rq+':354',()=>cpf({nif:true,value:'123 456 789'})),
 S('ativar-antes','Ativar perfil: antes de começar',wz+':438',()=>wiz(0,'Antes de começar',group('',[row('Documentos profissionais',{s:'Aceite pendente',icon:'file'}),row('CPF',{s:'Pendente',icon:'badge'})]))),
 S('ativar-vertical','Ativar perfil: sua vertical',wz+':444',()=>wiz(1,'Sua vertical',verticals())),
 S('ativar-pais','Ativar perfil: seu país',wz+':457',()=>wiz(2,'Seu país',countries(0))),
 S('ativar-pais-indisponivel','Ativar perfil: país sem modo profissional',wz+':636',()=>wiz(2,'Seu país',countries(3),{dis:true})),
 S('ativar-conselho','Ativar perfil: verificação do conselho',wz+':471',()=>wiz(3,'Verificação do conselho',[flds(field('Conselho','CREF'),field('Número do registro','012345-G/PR')),group('',[row('Adicionar foto',{icon:'cam'})])])),
 S('ativar-embaixador','Ativar perfil: seu embaixador',wz+':683',()=>wiz(4,'Seu embaixador',[group('Embaixador',[person('Helena Prates','HP','@helenaprates')]),group('Associado',[person('Rafael Moura','RM','@rafaelmoura',true),person('Paula Seixas','PS','@paulaseixas')])])),
 S('ativar-sem-associado','Ativar perfil: sem associado',wz+':766',()=>wiz(4,'Seu embaixador',[group('Embaixador',[person('Helena Prates','HP','@helenaprates',true)]),text('Nenhum associado nesta vertical e país.')])),
 S('ativar-vinculo','Ativar perfil: vínculo atual',wz+':721',()=>wiz(4,'Seu embaixador',[group('Vínculo atual',[person('Rafael Moura','RM','@rafaelmoura')]),text('Seu vínculo está válido. Você pode continuar a ativação.')])),
 S('ativar-vinculo-pendente','Ativar perfil: aguardando aceite',wz+':731',()=>wiz(4,'Seu embaixador',[group('Aguardando aceite',[person('Rafael Moura','RM','@rafaelmoura')]),pad(btn('Verificar vínculo',{sec:true}))],{dis:true})),
 S('ativar-vinculo-invalido','Ativar perfil: vínculo inválido',wz+':732',()=>wiz(4,'Seu embaixador',[group('Vínculo atual',[person('Rafael Moura','RM','@rafaelmoura')]),text('Este vínculo não está válido para a ativação. Fale com a equipe responsável.'),pad(btn('Verificar vínculo',{sec:true}))],{dis:true})),
 S('ativar-negocio','Ativar perfil: seu negócio',wz+':492',()=>wiz(5,'Seu negócio',group('',[row('Criar negócio',{icon:'store'}),row('Criar produto',{icon:'bag'})]))),
 S('ativar-carregando','Ativar perfil: carregando',wz+':336',()=>page({title:'Ativar perfil profissional',body:loading()})),
 S('ativar-erro','Ativar perfil: erro ao carregar',wz+':344',()=>page({title:'Ativar perfil profissional',body:[empty('Não foi possível carregar.'),retry()]})),
 S('ativar-falha','Ativar perfil: falha na ativação',wz+':230',()=>wiz(1,'Sua vertical',verticals(),{err:true})),
 S('prof-falha','Perfil profissional: falha ao carregar',sw+':13',()=>page({title:'Perfil profissional',body:[group('',[row('Não foi possível carregar.',{icon:'alert',chevron:false})]),retry()]})),
 S('prof-especialidades','Especialidades',sw+':43',()=>page({title:'Perfil profissional',body:group('',[row('Educação Física',{s:'Conselho CREF',right:icon('check')}),row('Nutrição',{s:'Conselho CRN',chevron:false}),row('Fisioterapia',{s:'Conselho CREFITO',chevron:false})])})),
 S('prof-especialidades-erro','Especialidades: erro',sw+':57',()=>page({title:'Perfil profissional',body:[empty('Não foi possível carregar as especialidades.'),pad(btn('Voltar',{sec:true}))]})),
]},
{g:'Produtos da oferta',s:[
 S('produtos','Produtos da oferta',pc+':21',()=>offer([prodRows(),retry('Ver mais'),pad(btn('Importar do ERP',{sec:true,icon:'plug'}))])),
 S('produtos-vazio','Produtos da oferta: vazio',pc+':121',()=>offer([empty('Nenhum produto nesta oferta'),pad(btn('Importar do ERP',{sec:true,icon:'plug'}))])),
 S('produtos-carregando','Produtos da oferta: carregando',pc+':123',()=>offer(loading())),
 S('produtos-erro','Produtos da oferta: erro',pc+':127',()=>offer([empty('Não foi possível carregar o produto.'),retry()])),
 S('produto-editar','Editar produto: dados',pe+':53',()=>editor(0)),
 S('produto-galeria','Editar produto: galeria',pe+':792',()=>editor(1)),
 S('produto-galeria-vazia','Editar produto: sem fotos',pe+':798',()=>editor(1,{empty:true})),
 S('produto-entrega','Editar produto: entrega, frete e retirada',pe+':804',()=>editor(2)),
 S('produto-entrega-vazia','Editar produto: sem entrega',pe+':489',()=>editor(2,{none:true,err:'Escolha entrega ou retirada e informe o frete.'})),
 S('produto-invalido','Editar produto: dados inválidos',pe+':482',()=>editor(0,{invalid:true,err:'Confira os dados do produto.'})),
 S('produto-negocio-nao-publicado','Editar produto: publicar o negócio',pe+':589',()=>editor(2,{biz:true,err:'Publique o negócio para vender este produto.'})),
 S('produto-salvando','Editar produto: salvando',pe+':923',()=>editor(2,{busy:true})),
 S('produto-verificar-publicacao','Editar produto: verificar publicação',pe+':951',()=>editor(2,{verifyPub:true,err:'Não foi possível concluir. Tente novamente.'})),
 S('produto-verificar-alteracao','Editar produto: verificar alteração',pe+':927',()=>editor(0,{verify:true,err:'Não foi possível concluir. Tente novamente.'})),
 S('produto-carregando','Editar produto: carregando',pe+':698',()=>editor(0,{loading:true})),
 S('produto-erro','Editar produto: erro ao carregar',pe+':704',()=>editor(0,{fail:true})),
 S('produto-mais','Editar produto: mais ações',pe+':685',()=>menu(editor(0),'Mais ações',[['Pausar','pause'],['Arquivar','arch',true]])),
 S('produto-pausar','Pausar produto',pe+':41',()=>life('Pausar produto?','Pausar',false)),
 S('produto-arquivar','Arquivar produto',pe+':42',()=>life('Arquivar produto?','Arquivar')),
 S('produto-restaurar','Restaurar produto',pe+':43',()=>life('Restaurar como rascunho?','Restaurar',false)),
 S('produto-frete','Frete por estado',pe+':306',()=>rateDlg()),
 S('produto-frete-erro','Frete por estado: campo obrigatório',pe+':321',()=>rateDlg({err:true})),
 S('produto-frete-estado','Frete por estado: escolher estado',pe+':317',()=>pick(rateDlg(),'Estado',['AC','AL','AM','BA','CE','DF','PR','SC','SP'],7)),
 S('produto-confirmar-venda','Confirmar colocar à venda',pe+':399',()=>confirm(editor(2),{title:'Colocar à venda',text:'',ok:'Colocar à venda',del:false,cancel:'Cancelar'})),
 S('produto-salvo','Produto salvo (aviso)',pe+':640',()=>toast(editor(2),'Produto à venda')),
]},
{g:'Importar conteúdo com IA',s:[
 S('importar-cartao','Importar conteúdo (cartão)',ic_+':33',()=>lib({})),
 S('importar-fila','Importar conteúdo: rascunhos',ic_+':216',()=>lib({jobs:true})),
 S('importar-enviando','Importar conteúdo: enviando',ic_+':228',()=>lib({busy:true})),
 S('importar-erro','Importar conteúdo: erro',ic_+':229',()=>lib({fail:true})),
 S('importar-salvo','Importar conteúdo: salvo',ic_+':230',()=>lib({saved:true})),
 S('importar-origem','Origem da importação',ic_+':239',()=>source()),
 S('importar-origem-arquivo','Origem: arquivo escolhido',ic_+':306',()=>source({file:true})),
 S('importar-origem-oferta','Origem: arquivo da oferta',ic_+':287',()=>source({offer:true})),
 S('importar-origem-erro','Origem: arquivo inválido',ic_+':311',()=>source({err:true})),
 S('importar-origem-tipo','Origem: tipo de conteúdo',ic_+':313',()=>pick(source({file:true}),'Tipo de conteúdo',['Treino','Programa de treino','Dieta','Protocolo'],1)),
 S('revisar-treino','Revisar conteúdo: treino',ir+':391',()=>review('Força iniciante',[fold('Treino A','',true,flds(field('Título','Treino A'))+stageF()+pad(btn('Adicionar etapa',{sec:true,icon:'plus'}))),pad(btn('Adicionar treino',{sec:true,icon:'plus'}))],{training:true,warn:true,unchecked:true})),
 S('revisar-programa','Revisar conteúdo: programa',ir+':405',()=>review('Força em 8 semanas',[pad(btn('Repetir os dias da primeira semana',{sec:true})),fold('Treino A','Semana 1',true,flds(field('Título','Treino A'),field('Semana','1'),select('Dia da semana','Selecione',{icon:'down'}))+pad(btn('Remover treino',{sec:true,icon:'trash'}))),fold('Treino B','Semana 1',false),pad(btn('Adicionar treino',{sec:true,icon:'plus'}))],{training:true,program:true,days:true,link:true})),
 S('revisar-dieta','Revisar conteúdo: dieta',ir+':422',()=>review('Dieta de manutenção',[fold('Café da manhã','',true,flds(field('Título','Café da manhã'),select('Refeição','Café da manhã',{icon:'down'}),field('Horário','07:30'))+src('Página 1')+flds(field('Alimento','Ovo mexido'),field('Quantidade','2'),select('Unidade','Unidade',{icon:'down'}),field('Orientações',''))+pad(btn('Remover alimento',{sec:true}))+pad(btn('Adicionar alimento',{sec:true,icon:'plus'}))+pad(btn('Remover refeição',{sec:true}))),pad(btn('Adicionar refeição',{sec:true,icon:'plus'}))])),
 S('revisar-protocolo','Revisar conteúdo: protocolo',ir+':452',()=>review('Protocolo de sono',[flds(select('Recorrência','Diária',{icon:'down'}),field('Intervalo entre ocorrências','1')),fold('Desligar telas','',true,src('Página 1')+flds(field('Tarefa','Desligar telas'),textarea('Instrução','Uma hora antes de dormir.'),field('Horário','22:00'),field('Duração em minutos','60'),field('Quantidade','1'),field('Unidade','hora'))+pad(btn('Remover tarefa',{sec:true}))),pad(btn('Adicionar tarefa',{sec:true,icon:'plus'}))])),
 S('revisar-escolher','Revisar conteúdo: escolher dia',ir+':303',()=>pick(review('Força em 8 semanas','',{training:true,program:true}),'Dia da semana',['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'])),
 S('revisar-erro','Revisar conteúdo: erro ao salvar',ir+':557',()=>review('Força iniciante','',{training:true,err:true})),
 S('revisar-salvando','Revisar conteúdo: salvando',ir+':567',()=>review('Força iniciante','',{training:true,busy:true})),
]},
{g:'Integrações (ERP)',s:[
 S('erp-lista','Integrações do negócio',eh+':38',()=>hub({s:'Conectado'})),
 S('erp-lista-carregando','Integrações: carregando',eh+':127',()=>hub({spin:true})),
 S('erp-lista-erro','Integrações: erro',eh+':145',()=>hub({s:'Não foi possível carregar. Tente novamente.',err:true})),
 S('erp-lista-sem-acesso','Integrações: sem acesso',eh+':144',()=>hub({s:'Você não tem acesso a esta integração.'})),
 S('erp-lista-desconectado','Integrações: não conectado',eh+':168',()=>hub({s:'Não conectado'})),
 S('erp-lista-reconectar','Integrações: reconectar',eh+':167',()=>hub({s:'Reconectar conta'})),
 S('erp-conectado','Bling: conectado e catálogo',es+':45',()=>erpFull([catalog(),retry('Carregar mais'),pad(btn('Vendas no Bling',{sec:true,icon:'bag'}))])),
 S('erp-desconectado','Bling: não conectado',ew+':20',()=>erp(conn({s:'Não conectado',company:false,connected:false,disc:false,connect:'Conectar Bling'}))),
 S('erp-reconectar','Bling: reconectar conta',ew+':121',()=>erp(conn({s:'Reconectar conta',connect:'Reconectar',connected:false}))),
 S('erp-indisponivel','Bling: integração indisponível',ew+':45',()=>erp(conn({s:'Integração indisponível',connected:false,syncErr:true}))),
 S('erp-finalizando','Bling: finalizando pedidos',ew+':43',()=>erp(conn({s:'Finalizando pedidos em aberto',connected:false,disc:false}))),
 S('erp-autorizando','Bling: autorizar no navegador',es+':574',()=>erp([conn({s:'Não conectado',company:false,connected:false,disc:false,connect:'Conectar Bling'}),text('Conclua a autorização no navegador.',{center:true}),pad(btn('Verificar conexão',{sec:true,icon:'undo'}))])),
 S('erp-carregando','Bling: carregando',es+':529',()=>erp(loading())),
 S('erp-erro','Bling: erro',es+':540',()=>erp([empty('Não foi possível carregar. Tente novamente.'),retry()])),
 S('erp-sem-acesso','Bling: sem acesso',es+':539',()=>erp(empty('Você não tem acesso a esta integração.'))),
 S('erp-catalogo-carregando','Bling: carregando catálogo',es+':634',()=>erpFull(loading(),{updating:'Sincronizando'})),
 S('erp-catalogo-vazio','Bling: nenhum produto sincronizado',es+':653',()=>erpFull(empty('Nenhum produto sincronizado.'),{updating:'Atualização agendada'})),
 S('erp-busca-vazia','Bling: busca sem resultado',es+':650',()=>erpFull(empty('Nenhum produto encontrado.'),{q:'meia'})),
 S('erp-catalogo-erro','Bling: erro no catálogo',es+':682',()=>erpFull([empty('Não foi possível carregar. Tente novamente.'),retry()])),
 S('erp-selecao','Bling: alterações pendentes',ew+':291',()=>erpFull(catalog(),{foot:[`<p style="text-align:center;font-size:14px;padding-bottom:8px">Alterações pendentes: 2</p>`,btn('Salvar seleção'),btn('Descartar',{sec:true})]})),
 S('erp-salvo','Bling: seleção salva',es+':414',()=>toast(erpFull(catalog()),'Seleção salva')),
 S('erp-limite','Bling: limite da seleção',es+':280',()=>toast(erpFull(catalog()),'Salve a seleção atual antes de alterar mais produtos.')),
 S('erp-tipo','Bling: tipo do produto',es+':377',()=>pick(erpFull(catalog()),'Tipo',['Produtos físicos','Suplementos'],-1)),
 S('erp-descartar','Bling: descartar alterações',es+':419',()=>confirm(erpFull(catalog()),{title:'Descartar alterações?',text:'',ok:'Descartar',cancel:'Cancelar'})),
 S('erp-desconectar','Bling: desconectar',es+':441',()=>confirm(erpFull(catalog()),{title:'Desconectar o Bling?',text:'Pedidos não pagos serão cancelados. Pedidos pagos serão mantidos.',ok:'Desconectar',cancel:'Cancelar'})),
 S('bling-canal','Vendas no Bling: canal',ec+':34',()=>commerce(0)),
 S('bling-pedido','Vendas no Bling: pedido',ec+':219',()=>commerce(1)),
 S('bling-recebimento','Vendas no Bling: recebimento',ec+':247',()=>commerce(2)),
 S('bling-ativas','Vendas no Bling: ativas',ec+':284',()=>commerce(2,{on:true})),
 S('bling-carregando','Vendas no Bling: carregando',ec+':209',()=>commerce(0,{busy:true,noopt:true})),
 S('bling-erro','Vendas no Bling: erro',ec+':270',()=>commerce(0,{noopt:true,err:'Não foi possível carregar a configuração.'})),
 S('bling-reconectar','Vendas no Bling: reconectar',ec+':279',()=>commerce(2,{err:'Não foi possível concluir. Tente novamente.',reconnect:true})),
 S('bling-salva','Vendas no Bling: salva (aviso)',ec+':145',()=>toast(commerce(2,{on:true}),'Configuração salva')),
]},
{g:'Cupons',s:[
 S('cupons','Cupons da oferta',cs+':40',()=>coupons([couponRows(),retry('Carregar mais')])),
 S('cupons-vazio','Cupons: vazio',cs+':149',()=>coupons(empty('Nenhum cupom ainda'))),
 S('cupons-carregando','Cupons: carregando',cs+':128',()=>coupons(loading())),
 S('cupons-erro','Cupons: erro',cs+':133',()=>coupons([empty('Não foi possível carregar.'),retry('Tentar de novo')])),
 S('cupom-novo','Novo cupom',ch+':32',()=>cform()),
 S('cupom-fixo','Novo cupom: valor fixo',ch+':301',()=>cform({fixed:true,some:true})),
 S('cupom-recorrente','Novo cupom: recorrência por meses',ch+':415',()=>cform({recur:true})),
 S('cupom-erros','Novo cupom: campos inválidos',ch+':132',()=>cform({issues:true})),
 S('cupom-erro','Novo cupom: erro ao salvar',ch+':459',()=>cform({err:true})),
 S('cupom-data','Cupom: escolher data',cw+':17',()=>cal(cform())),
 S('cupom-hora','Cupom: escolher hora',cw+':19',()=>clock(cform())),
 S('cupom-editar','Editar cupom: uso e simulação',ch+':480',()=>cedit()),
 S('cupom-simulando','Editar cupom: simulando',ch+':614',()=>cedit({loading:true})),
 S('cupom-simulacao-erro','Editar cupom: falha na simulação',ch+':625',()=>cedit({fail:true,ufail:true})),
]},
{g:'Complementos (order bump e upsell)',s:[
 S('complementos-entrada','Gestão da oferta: linha Complementos',B+'conversion/extras_entry.dart:9',offerPage),
 S('complementos','Complementos',xs+':44',()=>extras()),
 S('complementos-vazio','Complementos: vazio',xs+':274',()=>extras({none:true})),
 S('complementos-indisponivel','Complementos: extra indisponível',xs+':341',()=>extras({unav:true,err:true})),
 S('complementos-carregando','Complementos: carregando',xs+':135',()=>extras({loading:true})),
 S('complementos-erro','Complementos: erro',xs+':142',()=>extras({fail:true})),
 S('bump-novo','Novo order bump',xr+':39',()=>ruleSheet(false)),
 S('upsell-novo','Novo upsell',xr+':171',()=>ruleSheet(true,{disc:true})),
 S('bump-erros','Novo order bump: campos inválidos',xr+':211',()=>ruleSheet(false,{issue:true,disc:true})),
 S('bump-sem-oferta','Novo order bump: sem oferta elegível',xr+':186',()=>ruleSheet(false,{none:true})),
 S('bump-carregando','Novo order bump: carregando',xr+':177',()=>ruleSheet(false,{loading:true})),
]},
{g:'Afiliados (dono da oferta)',s:[
 S('afiliados-linha','Linha Afiliados na gestão da oferta',pg+':25',()=>offerMgmt(group('',[row('Afiliados',{icon:'users'})]))),
 S('afiliados-programa','Programa de afiliados',pg+':66',()=>program({conf:true,coupon:true})),
 S('afiliados-desligado','Programa de afiliados: desligado',pg+':315',()=>program({off:true})),
 S('afiliados-fixo','Programa: valor fixo inválido',pg+':294',()=>program({fixed:true,issues:true})),
 S('afiliados-programa-carregando','Programa: carregando',pg+':83',()=>program({loading:true})),
 S('afiliados-programa-salvo','Programa: alterações salvas',pg+':275',()=>toast(program({conf:true}),'Alterações salvas')),
 S('afiliados-programa-erro','Programa: erro ao salvar',pg+':568',()=>program({err:true})),
 S('afiliados','Afiliados',mb+':18',()=>members({more:true})),
 S('afiliados-pedidos','Afiliados: pedidos',mb+':194',()=>members({sel:1,req:true})),
 S('afiliados-vazio','Afiliados: vazio',mb+':255',()=>members({sel:3,none:true})),
 S('afiliados-carregando','Afiliados: carregando',mb+':241',()=>members({loading:true})),
 S('afiliados-erro','Afiliados: erro',mb+':246',()=>members({fail:true})),
 S('afiliado-acoes-pedido','Afiliado: ações do pedido',mb+':413',()=>actions('Paula Seixas',[['Aprovar','check'],['Recusar','x',true]])),
 S('afiliado-acoes-ativo','Afiliado: ações (ativo)',mb+':427',()=>actions('Lia Fontes',[['Suspender','pause'],['Comissão própria','pen'],['Encerrar','trash',true]])),
 S('afiliado-acoes-suspenso','Afiliado: ações (suspenso)',mb+':434',()=>actions('Otto Vidal',[['Reativar','undo'],['Comissão própria','pen'],['Encerrar','trash',true]])),
 S('afiliado-bloqueado','Afiliado: bloqueado pela OnlyFit',mb+':404',()=>sheet(members(),{title:'Nina Paz',body:tag('Bloqueado pela OnlyFit',true)})),
 S('comissao-propria','Comissão própria',mb+':463',()=>excep({custom:true})),
 S('comissao-propria-erro','Comissão própria: valor inválido',mb+':493',()=>excep({fixed:true,issue:true})),
 S('afiliacao-encerrar','Encerrar esta afiliação?',mb+':128',()=>confirm(members(),{title:'Encerrar esta afiliação?',text:'',ok:'Encerrar',cancel:'Cancelar'})),
 S('resultados','Resultados de afiliados',st_+':15',()=>stats()),
 S('resultados-carregando','Resultados: carregando',st_+':58',()=>stats({loading:true})),
 S('resultados-erro','Resultados: erro',st_+':60',()=>stats({fail:true})),
 S('metas','Metas e bônus',gl+':18',()=>page({title:'Afiliados',body:goalsSec()})),
 S('meta-nova','Nova meta',gl+':120',()=>goal(false)),
 S('meta-editar','Editar meta',gl+':309',()=>goal(true)),
 S('meta-erro','Nova meta: valor inválido',gl+':181',()=>goal(false,{issue:true})),
]},
{g:'Ferramentas do Business',s:[
 S('ferramentas','Ferramentas do Business',BP+'business_tools_screen.dart:69',tools),
 S('bus-carregando','Ferramenta: carregando',bw+':106',()=>tool('Automações',loading())),
 S('bus-erro','Ferramenta: erro',bw+':129',()=>tool('Automações',toolErr())),
 S('bus-sem-plano','Ferramenta: sem plano Business',bw+':142',()=>tool('Automações',lock())),
 S('bus-limite','Ferramentas este mês (limite atingido)',bw+':231',()=>tool('Automações',[h2('Ferramentas este mês'),card(lim('Automações ativas','5 de 5',100),lim('Mensagens automáticas','500 de 500',100)),warn('Limite do plano atingido.'),models()])),
 S('bus-selo','Ferramenta: avisos e selos',bw+':252',()=>tool('Automações',[h2('Suas automações'),autoCard('Aluno sem treinar','WhatsApp',{state:'Pausada: Business inativo',red:true}),warn('Exige conta profissional ativa.'),warn('Disponível só para o dono do negócio.')])),
 S('ia','IA profissional',ia+':44',()=>ai(empty('IA profissional'))),
 S('ia-conversa','IA profissional: fatos e sugestão',ia+':293',()=>ai([bubble('Como o Caio foi este mês?'),facts(),suggestion()])),
 S('ia-pensando','IA profissional: respondendo',ia+':247',()=>ai([bubble('Troque o leg press do Caio.'),loading()])),
 S('ia-proposta','IA profissional: proposta antes/depois',ia+':496',()=>ai([bubble('Ajuste o treino e a dieta do Caio.'),proposal('pending')])),
 S('ia-aplicada','IA profissional: aplicada',ia+':686',()=>ai([bubble('Ajuste o treino do Caio.'),proposal('applied')])),
 S('ia-desfeita','IA profissional: desfeita',ia+':732',()=>ai([bubble('Ajuste o treino do Caio.'),proposal('undone')])),
 S('ia-recusada','IA profissional: não aplicada',ia+':718',()=>ai([bubble('Ajuste o treino do Caio.'),proposal('refused')])),
 S('ia-cancelada','IA profissional: proposta cancelada',ia+':553',()=>ai([bubble('Ajuste o treino do Caio.'),proposal('cancel')])),
 S('ia-nutricao','IA profissional: exige declaração',ia+':329',()=>ai([bubble('Troque o arroz da dieta do Caio.'),warn('Exige a declaração nutricional.'),pad(btn('Declaração nutricional',{sec:true}))])),
 S('ia-sem-tokens','IA profissional: IA do mês acabou',bw+':351',()=>ai([bubble('Como o Caio foi este mês?'),warn('A IA deste mês acabou.')],{p:100})),
 S('ia-bloqueada','IA profissional: sem plano',ia+':230',()=>ai(lock(),{locked:true})),
 S('automacoes','Automações',au+':25',()=>autos([h2('Suas automações'),autoCard('Aluno sem treinar','WhatsApp'),autoCard('Formulário não respondido','Direct',{state:'Pausada por você'}),models()])),
 S('automacoes-pausadas','Automações: pausadas e processando',au+':213',()=>autos([h2('Suas automações'),autoCard('Aluno sem treinar','WhatsApp',{state:'Pausada: modelo indisponível',red:true}),autoCard('Formulário não respondido','Direct',{busy:true}),warn('Alterado em outro lugar. Atualize e tente de novo.')])),
 S('automacoes-vazio','Automações: só modelos',au+':153',()=>autos(models())),
 S('automacoes-todos-usados','Automações: modelos todos em uso',au+':157',()=>autos([h2('Suas automações'),autoCard('Aluno sem treinar','WhatsApp'),h2('Modelos'),text('Todos os modelos já estão em uso.')])),
 S('automacao-ativar','Ativar automação',au+':363',()=>autoEdit({chan:true})),
 S('automacao-editar','Editar automação',au+':628',()=>autoEdit({edit:true,win:true})),
 S('automacao-formulario','Editar automação: horas sem resposta',au+':566',()=>autoEdit({title:'Formulário não respondido',hours:true,edit:true})),
 S('automacao-erro','Editar automação: erro',au+':631',()=>autoEdit({empty:true,err:true})),
 S('automacao-horario','Automação: horário de envio',au+':445',()=>clock(autoEdit())),
 S('automacao-historico','Histórico de envios',au+':703',()=>hist()),
 S('automacao-historico-vazio','Histórico de envios: vazio',au+':737',()=>hist({none:true})),
 S('automacao-historico-carregando','Histórico de envios: carregando',au+':731',()=>hist({loading:true})),
 S('whatsapp-desconectado','WhatsApp: desconectado (QR code)',wp+':24',()=>wa([waStatus('Desconectado'),waConnect(false)])),
 S('whatsapp-codigo','WhatsApp: conectar por código',wp+':163',()=>wa([waStatus('Desconectado'),waConnect(true)])),
 S('whatsapp-reconectar','WhatsApp: reconectar',wp+':243',()=>wa([waStatus('Desconectado',{phone:true,since:true,paused:true}),waConnect(false,{re:true})])),
 S('whatsapp-qr','WhatsApp: lendo QR code',wp+':267',()=>wa([waStatus('Conectando'),pairing({qr:true})])),
 S('whatsapp-pareamento','WhatsApp: código de pareamento',wp+':304',()=>wa([waStatus('Conectando'),pairing({})])),
 S('whatsapp-conectado','WhatsApp: conectado',wp+':250',()=>wa(waStatus('Conectado',{phone:true,since:true}))),
 S('whatsapp-indisponivel','WhatsApp: indisponível',wp+':146',()=>wa([waStatus('Desconectado'),warn('WhatsApp indisponível no momento.')])),
 S('whatsapp-sem-permissao','WhatsApp: sem permissão',wp+':40',()=>wa(empty('Você não tem permissão para gerenciar este negócio.'))),
 S('relatorios','Relatórios de evolução',er+':24',()=>reports(studentsRows())),
 S('relatorios-vazio','Relatórios: sem aluno',er+':51',()=>reports(empty('Nenhum aluno com acompanhamento ativo.'))),
 S('relatorio-aluno','Relatórios do aluno',er+':119',()=>repSheet()),
 S('relatorio-gerando','Relatórios: gerando PDF',er+':227',()=>repSheet({gen:true})),
 S('relatorio-compartilhando','Relatórios: compartilhando',er+':292',()=>repSheet({busy:true})),
 S('relatorio-carregando','Relatórios do aluno: carregando',er+':233',()=>repSheet({loading:true})),
 S('relatorio-erro','Relatórios do aluno: erro',er+':231',()=>repSheet({err:true,none:true})),
 S('inspiram','Conteúdos que inspiram',ip+':21',()=>inspire()),
 S('inspiram-selecionado','Conteúdos que inspiram: post escolhido',ip+':221',()=>inspire({sel:true})),
 S('inspiram-vazio','Conteúdos que inspiram: sem posts',ip+':204',()=>inspire({none:true,noposts:true})),
 S('inspiram-limite','Conteúdos que inspiram: sem vaga',ip+':147',()=>inspire({full:true,err2:true,sel:true})),
 S('inspiram-ilimitado','Conteúdos que inspiram: sem limite',ip+':123',()=>inspire({unl:true})),
 S('meu-business','Meu plano: ferramentas do mês',BP+'my_business_plan_screen.dart:27',()=>myBiz()),
 S('meu-business-desligado','Meu plano: modo profissional desligado',BP+'my_business_plan_screen.dart:47',()=>myBiz({off:true})),
 S('nutricional','Declaração nutricional',nd+':24',()=>nutri({form:true,empty:true})),
 S('nutricional-preenchida','Declaração nutricional: preenchida',nd+':183',()=>nutri({form:true})),
 S('nutricional-vigente','Declaração: registro vigente',nd+':137',()=>nutri({declared:true})),
 S('nutricional-revogada','Declaração: registro revogado',nd+':141',()=>nutri({declared:true,revoked:true})),
 S('nutricional-indisponivel','Declaração: termo indisponível',nd+':127',()=>nutri({declared:true,unavailable:true})),
 S('nutricional-erro','Declaração: erro ao declarar',nd+':260',()=>nutri({form:true,fail:true})),
 S('anuncios','Anúncios no descanso',ra+':23',()=>ads([campaign('Consultoria de força'),campaign('Plano de 8 semanas',{state:'Pausada por você'}),h2('Encerradas'),campaign('Protocolo de sono',{ended:true})])),
 S('anuncios-pausados','Anúncios: pausas e processando',ra+':194',()=>ads([campaign('Consultoria de força',{state:'Pausada: oferta indisponível',red:true}),campaign('Plano de 8 semanas',{busy:true}),warn('Esta oferta já tem campanha.')],{busy:true})),
 S('anuncios-vazio','Anúncios: nenhuma campanha',ra+':123',()=>ads(empty('Nenhuma campanha.'))),
 S('anuncios-oferta','Escolha a oferta',ra+':295',()=>offers()),
 S('anuncios-oferta-vazio','Escolha a oferta: nenhuma disponível',ra+':327',()=>offers({none:true})),
 S('anuncios-oferta-carregando','Escolha a oferta: carregando',ra+':317',()=>offers({loading:true})),
 S('patrocinado','Patrocinado no descanso do treino',BP+'rest_ad_card.dart:22',rest),
]},
]});
})();
