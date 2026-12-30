/* Desistência e contestação de compra (OF-212): pedido, análise da equipe e resultado. */
(()=>{
const {page,row,group,btn,gap,pad,radios,flds,textarea,text,hero,check,sheet,toast,pay,icon}=OF;
const f=(t,v)=>row(t,{v,chevron:false});
const capa=(img,t,by)=>`${OF.media(img,{ratio:'16/9'})}<div style="padding:12px 16px 0"><h2 style="font:600 21px Sora,sans-serif">${t}</h2><small style="color:var(--mute)">${by}</small></div>`;
const LER=`<span style="flex:none;color:var(--on);font:700 14px Manrope,sans-serif">Ler</span>`,TRAVA=`<span style="flex:none;color:var(--mute)">${icon('lock')}</span>`;
const aviso=t=>`<div role="alert" style="display:flex;gap:10px;margin:14px 16px 0;padding:12px 14px;border-radius:14px;background:rgba(255,143,130,.1);font-size:14px;line-height:1.45"><span style="color:var(--red)">${icon('alert')}</span><span style="flex:1">${t}</span></div>`;

/* ---------- compras de exemplo: hoje é 29/12/2026 ---------- */
const C={
 ebook:{img:'corrida_female.webp',t:'Guia dos 10 km',by:'E-book · Studio Norte',v:'R$ 59,00',d:'27/12/2026',ate:'03/01/2027',it:[['Base 10 km','cal','Programa · 8 semanas'],['Guia dos 10 km','file','E-book']]},
 antiga:{img:'bodybuilding.jpg',t:'Força em 8 semanas',by:'Curso · Studio Norte',v:'R$ 89,00',d:'02/12/2026',it:[['Aulas','vid','24 aulas em vídeo'],['Planilha de cargas','file','Planilha']]},
 combo:{img:'hyrox.jpg',t:'Combo Hyrox completo',by:'Combo · Studio Norte',v:'R$ 197,00',d:'27/12/2026',ate:'03/01/2027',it:[['Hyrox em 12 semanas','cal','Programa'],['Plano de 2.200 kcal','salad','Dieta'],['Técnica de estação','vid','Curso']]},
 cons:{img:'training.webp',t:'Consultoria mensal',by:'Consultoria · Marina Duarte',v:'R$ 340,00',d:'27/12/2026',ate:'03/01/2027',it:[['Formulários','clip',''],['Relatórios','file','']],ren:1},
 euro:{img:'training.webp',t:'Consultoria mensal',by:'Consultoria · Marina Duarte',v:'€ 60,00',d:'27/12/2026',ate:'10/01/2027',it:[['Formulários','clip',''],['Relatórios','file','']],ren:1},
 euroDig:{img:'corrida_female.webp',t:'Guia dos 10 km',by:'E-book · Studio Norte',v:'€ 12,00',d:'27/12/2026',aceite:1,it:[['Base 10 km','cal','Programa · 8 semanas'],['Guia dos 10 km','file','E-book']]},
 fisico:{img:'diet.webp',t:'Garrafa infusora 700 ml',by:'Produto físico · Loja Trilha Norte',v:'R$ 94,00',d:'18/12/2026',ate:'03/01/2027',ent:'27/12/2026'}};
const itens=(c,trava)=>c.it?group('Conteúdo',c.it.map(([t,i,s])=>row(t,{icon:i,s,...(trava?{right:TRAVA}:i==='file'&&s==='E-book'?{right:LER}:{})}))):'';
/* Desistir e contestar ficam dentro da ajuda. Só em euro a desistência continua na página: a regra europeia exige que ela fique visível no prazo. */
const direta=c=>c.ate&&c.v[0]==='€'?row('Desistir da compra',{icon:'undo',s:`Até ${c.ate}`}):'';
const linkAjuda=`<div style="text-align:center;padding:20px 16px 0"><button class="zw" style="color:var(--mute)">Ajuda com esta compra</button></div>`;
const compra=(c,o={})=>page({title:'Detalhe da compra',body:[capa(c.img,c.t,c.by),o.top||'',o.sem?'':itens(c,o.trava),
 group('Compra',[f('Valor pago',c.v),f('Data da compra',c.d),c.ent?f('Entregue em',c.ent):'',f('Pagamento','Visa •••• 4821'),c.aceite?f('Acesso imediato aceito em','27/12/2026, 14:32'):'',o.fim!==undefined?o.fim:direta(c),row('Ver a oferta',{icon:'bag'})]),o.fim!==undefined?'':linkAjuda,gap(18)],foot:o.foot});

/* ---------- ajuda: resolver vem antes de desistir ---------- */
const ajudaSheet=(c,base)=>sheet(base||compra(c),{title:'Ajuda com esta compra',body:`<div class="zb">${[c.ent?'':row('Não consigo acessar',{icon:'lock'}),row(c.ent?'Falar com a loja':'Falar com o profissional',{icon:'chat'}),row('Falar com o suporte',{icon:'life'}),c.ate?row('Desistir da compra',{icon:'undo',s:`Até ${c.ate}`}):row('Contestar compra',{icon:'flag'})].join('')}</div>`});
const MD=[['Não era o que eu esperava'],['Não consigo acessar'],['Comprei por engano'],['Preço'],['Outro motivo']];
const motivo=(c,sel=-1,txt)=>page({title:'Desistir da compra',body:[`<div class="zb" style="margin:14px 16px 0">${row(c.t,{img:c.img,s:`Comprada em ${c.d}`,v:c.v,chevron:false})}</div>`,
 `<section class="zg"><h2>Motivo (opcional)</h2></section>`,radios(MD,sel),sel===4?`<div class="fld" style="padding:0 16px;margin-top:14px">${textarea('Conte o que aconteceu (opcional)',txt||'')}</div>`:'',gap(18)],foot:btn('Continuar')});

/* ---------- pedido ---------- */
const desistir=(c,o={})=>sheet(compra(c),{title:'Desistir da compra?',text:o.txt||'A equipe analisa o pedido. O acesso fica pausado até a resposta.',
 body:[o.err?`<div style="margin:0 -16px">${aviso('Não foi possível enviar o pedido. Tente novamente.')}</div>`:'',`<div class="zb">${[f('Compra',c.t),f('Valor',c.v),o.mot?f('Motivo',o.mot):'',f('Devolução para','Visa •••• 4821'),f('Confirmação em','marina@exemplo.com')].join('')}</div>`],
 buttons:[btn(o.env?'Enviando…':'Confirmar desistência',{del:true,dis:o.env}),gap(10),btn('Voltar',{sec:true})]});
const MOT=[['Não consigo acessar'],['Conteúdo diferente do anunciado'],['O profissional não entregou'],['Cobrança em dobro'],['Não reconheço esta compra'],['Outro motivo']];
const contestar=(o={})=>page({title:'Contestar compra',body:[o.err?aviso('Não foi possível enviar a contestação. Tente novamente.'):'',`<div class="zb" style="margin:14px 16px 0">${row(C.antiga.t,{img:C.antiga.img,s:'Comprada em 02/12/2026',v:C.antiga.v,chevron:false})}</div>`,
 `<section class="zg"><h2>Motivo</h2></section>`,radios(MOT,o.sel??-1),`<div class="fld" style="padding:0 16px;margin-top:14px">${textarea('O que aconteceu',o.txt||'')}</div>`],foot:btn('Enviar contestação',{dis:!o.txt})});
const REL='As aulas da semana 5 em diante não abrem desde o dia 20.';

/* ---------- análise e resultado ---------- */
const pedido=l=>group('Pedido',l.map(x=>typeof x==='string'?x:f(...x)));
const texto=(t,p)=>group(t,`<p style="padding:14px;font-size:15px;line-height:1.5">${p}</p>`);
const ajuda=row('Falar com o suporte',{icon:'life'});
const anaD=(c,o={})=>compra(c,{trava:1,fim:'',top:[hero('Desistência da compra','Em análise','Resposta até 31/12/2026'),pedido([['Número','R-20418'],['Recebido em','29/12/2026, 14:32'],['Motivo','Não era o que eu esperava'],['Acesso','Pausado'],c.ren?['Renovação','Suspensa']:'' ,row('Manter a compra',{icon:'undo'})].filter(Boolean))],...o});
const anaC=()=>compra(C.antiga,{fim:'',top:[hero('Contestação da compra','Em análise','Resposta até 03/01/2027'),pedido([['Número','R-20419'],['Recebida em','29/12/2026, 14:40'],['Motivo','Não consigo acessar'],['Acesso','Mantido'],row('Retirar contestação',{icon:'undo'})]),texto('Seu relato',REL)]});
const fim=(c,h,p,o={})=>compra(c,{fim:'',top:[hero(...h),o.x||'',pedido(p)],...o});
const euroPay=on=>pay(page({title:'Guia dos 10 km',body:[OF.media('corrida_female.webp',{ratio:'16/9'}),text('E-book · Studio Norte'),text('Programa de 8 semanas e guia de corrida.')],foot:btn('Comprar por € 12,00')}),{item:'Guia dos 10 km',price:'€ 12,00',method:'saved'})
 .replace(/<div class="pseg"[\s\S]*?<\/button><\/div>/,'').replace(/<div data-pane="0"[^>]*>[\s\S]*?<div data-pane="1"/g,'<div data-pane="1"')
 .replace(/(<button class="go[^"]*") (?:disabled)?>(Pagar € 12,00)/,(m,a,b)=>`${check('Quero acesso agora e aceito perder o direito de desistir em 14 dias.',on)}<div style="height:12px"></div>${a} ${on?'':'disabled'}>${b}`);

/* ---------- avisos ---------- */
const avisos=()=>page({title:'Atualizações',top:OF.tabs(['Mensagens','Notificações'],1),body:[group('Hoje',[row('Compra reembolsada',{icon:'check',s:'Guia dos 10 km · R$ 59,00 no Visa •••• 4821'}),row('Desistência aprovada',{icon:'undo',s:'Guia dos 10 km · devolução em andamento'})]),group('Ontem',[row('Contestação não aprovada',{icon:'alert',s:'Força em 8 semanas · veja o motivo'}),row('Contestação em análise',{icon:'clock',s:'Força em 8 semanas · resposta até 03/01/2027'}),row('Desistência em análise',{icon:'clock',s:'Guia dos 10 km · resposta até 31/12/2026'})])]});
const lista=()=>page({title:'Minhas compras',body:[OF.search('Buscar',{filter:true}),group('',[row('Guia dos 10 km',{img:'corrida_female.webp',s:'Studio Norte · Desistência em análise'}),row('Força em 8 semanas',{img:'bodybuilding.jpg',s:'Studio Norte · Contestação em análise'}),row('Combo Hyrox completo',{img:'hyrox.jpg',s:'Studio Norte · Ativo'}),row('Protocolo de sono',{img:'protocol-editorial.jpg',s:'Marina Duarte · Reembolsada'})])]});

/* ---------- saldo de quem vendeu: o valor da venda contestada não pode ser sacado ---------- */
const saldo=(v,l)=>`<div class="zb zy" style="margin:14px 16px 0"><small>Saldo disponível</small><strong>${v}</strong><div style="display:grid;gap:8px;margin:14px 0;font-size:14px">${l.map(([t,x])=>`<div style="display:flex;justify-content:space-between;gap:12px"><span style="color:var(--mute)">${t}</span><b>${x}</b></div>`).join('')}</div>${v==='R$ 0,00'?btn('Solicitar resgate',{dis:1}):btn('Solicitar resgate')}</div>`;
const VB=row('Venda',{s:'Força em 8 semanas · Em contestação',v:'R$ 74,33'});
const financeiro=(v,l,ex)=>page({title:'Financeiro',body:[saldo(v,l),group('Extrato',ex),gap(18)]});
const venda=(h,l,o={})=>page({title:'Detalhe da venda',body:[hero(...h),group('Venda',[f('Oferta','Força em 8 semanas'),f('Vendida em','02/12/2026'),f('Valor da compra','R$ 89,00'),f('Sua parte','R$ 74,33')]),group(o.t||'Contestação',l.map(x=>f(...x))),gap(18)]});
const resgate=()=>page({title:'Resgate',body:[hero('Resgate','Em espera','R$ 1.840,00'),group('Pedido',[f('Pedido em','28/12/2026, 16:40'),f('Destino','Pix final 4821')]),group('Venda contestada',[row('Força em 8 semanas',{s:'Resposta até 03/01/2027',v:'R$ 74,33'}),f('Livre para resgate','R$ 1.765,67')]),pad(btn('Cancelar e pedir R$ 1.765,67'))]});
const parceria=()=>page({title:'Coproduções',body:[hero('Disponível','R$ 604,40','Em reserva · R$ 120,00'),group('',[f('Bloqueado por contestação','R$ 35,60')]),pad(btn('Solicitar saque',{sec:true})),group('Histórico',[row('Venda · R$ 35,60',{s:'02/12/2026 · Em contestação',chevron:false}),row('Venda · R$ 44,50',{s:'18/12/2026',chevron:false})])]});

const P='proposta OF-212',S=(id,t,h)=>[id,t,P,h];
OF.area({id:'reembolso',title:'Desistência e contestação',groups:[
{g:'Desistir no prazo',s:[
 S('compra','Compra no prazo',()=>compra(C.ebook)),
 S('ajuda','Ajuda com esta compra',()=>ajudaSheet(C.ebook)),
 S('desistir-motivo','Desistir: motivo opcional',()=>motivo(C.ebook)),
 S('desistir-motivo-marcado','Desistir: motivo marcado',()=>motivo(C.ebook,0)),
 S('desistir-motivo-outro','Desistir: outro motivo',()=>motivo(C.ebook,4,'Vou mudar de modalidade.')),
 S('desistir-acesso','Desistir: sem acesso',()=>sheet(motivo(C.ebook,1),{title:'Quer resolver o acesso?',text:'O suporte pode liberar o conteúdo sem encerrar a compra.',buttons:[btn('Falar com o suporte'),gap(10),btn('Continuar com a desistência',{sec:true})]})),
 S('desistir','Desistir da compra',()=>desistir(C.ebook,{mot:'Não era o que eu esperava'})),
 S('desistir-sem-motivo','Desistir: sem motivo',()=>desistir(C.ebook)),
 S('desistir-enviando','Desistir: enviando',()=>desistir(C.ebook,{env:1})),
 S('desistir-erro','Desistir: falha no envio',()=>desistir(C.ebook,{err:1})),
 S('desistencia-analise','Desistência em análise',()=>anaD(C.ebook)),
 S('desistencia-manter','Manter a compra',()=>sheet(anaD(C.ebook),{title:'Manter a compra?',text:'O pedido é cancelado e o acesso volta agora.',buttons:[btn('Manter a compra'),gap(10),btn('Voltar',{sec:true})]}))]},
{g:'Contestar depois do prazo',s:[
 S('compra-contestar','Compra fora do prazo',()=>compra(C.antiga)),
 S('ajuda-contestar','Ajuda depois do prazo',()=>ajudaSheet(C.antiga)),
 S('contestar','Contestar compra',()=>contestar()),
 S('contestar-preenchido','Contestar: preenchido',()=>contestar({sel:0,txt:REL})),
 S('contestar-erro','Contestar: falha no envio',()=>contestar({sel:0,txt:REL,err:1})),
 S('contestacao-analise','Contestação em análise',anaC),
 S('contestacao-retirar','Retirar contestação',()=>sheet(anaC(),{title:'Retirar a contestação?',text:'A análise é encerrada e a compra continua ativa.',buttons:[btn('Retirar contestação',{del:true}),gap(10),btn('Voltar',{sec:true})]}))]},
{g:'Resultado',s:[
 S('aprovada','Aprovada: devolução em andamento',()=>fim(C.ebook,['Desistência da compra','Aprovada','Devolução em andamento'],[['Número','R-20418'],['Valor',C.ebook.v],['Devolução para','Visa •••• 4821'],['Respondido em','30/12/2026, 10:15'],['Acesso','Encerrado']],{sem:1})),
 S('reembolsada','Compra reembolsada',()=>fim(C.ebook,['Desistência da compra','Reembolsada',`${C.ebook.v} no Visa •••• 4821`],[['Devolvido em','31/12/2026'],['Número','R-20418'],['Acesso','Encerrado']],{sem:1})),
 S('devolucao-atrasada','Devolução não concluída',()=>fim(C.ebook,['Desistência da compra','Aprovada','A devolução ainda não foi concluída'],[['Valor',C.ebook.v],['Situação','Nossa equipe está resolvendo'],['Número','R-20418'],ajuda],{sem:1})),
 S('contestacao-rejeitada','Contestação não aprovada',()=>fim(C.antiga,['Contestação da compra','Não aprovada','Sua compra continua ativa'],[['Respondido em','30/12/2026, 11:02'],['Número','R-20419'],['Acesso','Mantido'],ajuda],{x:texto('Motivo','As aulas da semana 5 em diante foram abertas em 27 e 28/12/2026.')})),
 S('desistencia-rejeitada','Desistência não aprovada',()=>fim({...C.ebook,ate:'',d:'20/12/2026'},['Desistência da compra','Não aprovada','Seu acesso foi liberado'],[['Respondido em','30/12/2026, 11:02'],['Número','R-20421'],['Acesso','Liberado'],ajuda],{x:texto('Motivo','Esta cobrança já foi contestada no banco do cartão e a devolução segue por lá.')}))]},
{g:'Outros tipos de compra',s:[
 S('combo','Combo',()=>desistir(C.combo,{txt:'O pedido vale para o Combo inteiro. O acesso fica pausado até a resposta.'})),
 S('consultoria','Consultoria',()=>desistir(C.cons,{txt:'A equipe analisa o pedido. O acompanhamento e a renovação ficam pausados até a resposta.'})),
 S('consultoria-analise','Consultoria em análise',()=>anaD(C.cons)),
 S('premium','Premium',()=>sheet(page({title:'Premium',body:[hero('Plano','Premium','R$ 29,90 por mês'),group('Assinatura',[f('Assinado em','27/12/2026'),f('Renova em','27/01/2027'),f('Pagamento','Visa •••• 4821'),row('Cancelar renovação',{icon:'x'})]),linkAjuda]}),{title:'Desistir do Premium?',text:'A equipe analisa o pedido. O Premium fica pausado até a resposta.',body:`<div class="zb">${f('Valor','R$ 29,90')}${f('Devolução para','Visa •••• 4821')}${f('Confirmação em','marina@exemplo.com')}</div>`,buttons:[btn('Confirmar desistência',{del:true}),gap(10),btn('Voltar',{sec:true})]})),
 S('fisico','Produto físico',()=>compra(C.fisico)),
 S('fisico-ajuda','Produto físico: ajuda',()=>ajudaSheet(C.fisico)),
 S('fisico-aprovado','Produto físico aprovado',()=>fim(C.fisico,['Desistência da compra','Aprovada','Aguardando o produto'],[['Valor',C.fisico.v],['Devolução para','Visa •••• 4821'],row('Combinar envio com Loja Trilha Norte',{icon:'chat'})],{sem:1})),
 S('loja','Compra pela App Store',()=>compra({...C.ebook,ate:''},{fim:row('Pedir reembolso à Apple',{icon:'ext'})}).replace('Visa •••• 4821','App Store'))]},
{g:'Compra em euro',s:[
 S('euro-aceite','Pagamento com aceite',()=>euroPay(0)),
 S('euro-aceite-marcado','Pagamento com aceite marcado',()=>euroPay(1)),
 S('euro-digital','Conteúdo digital com aceite',()=>compra(C.euroDig)),
 S('euro-servico','Consultoria em euro',()=>compra(C.euro))]},
{g:'Acompanhar',s:[
 S('lista','Minhas compras com pedidos',lista),
 S('avisos','Avisos no app',avisos)]},
{g:'Saldo de quem vendeu',s:[
 S('saldo-bloqueado','Financeiro com valor bloqueado',()=>financeiro('R$ 1.765,67',[['A liberar','R$ 620,00'],['Bloqueado por contestação','R$ 74,33'],['Reservado','R$ 0,00']],[VB,row('Comissão',{s:'Corrida do zero aos 10 km',v:'R$ 29,80',chevron:false})])),
 S('venda-bloqueada','Venda em contestação',()=>venda(['Bloqueado por contestação','R$ 74,33','Resposta até 03/01/2027'],[['Aberta em','29/12/2026'],['Situação','Em análise']])),
 S('venda-liberada','Contestação não aprovada: valor liberado',()=>venda(['Disponível para resgate','R$ 74,33','Contestação não aprovada'],[['Aberta em','29/12/2026'],['Encerrada em','30/12/2026']])),
 S('venda-devolvida','Contestação aprovada: venda reembolsada',()=>venda(['Venda reembolsada','− R$ 74,33','Descontado do valor bloqueado'],[['Aberta em','29/12/2026'],['Aprovada em','30/12/2026']])),
 S('resgate-espera','Resgate em espera',resgate),
 S('saldo-compensar','Valor já resgatado antes',()=>financeiro('R$ 0,00',[['A liberar','R$ 620,00'],['A descontar das próximas vendas','R$ 74,33'],['Reservado','R$ 0,00']],[row('Reembolso',{s:'Força em 8 semanas',v:'− R$ 74,33'}),row('Resgate pago',{s:'Pix final 4821',v:'− R$ 1.840,00',chevron:false})])),
 S('coproducao-bloqueada','Coprodução com valor bloqueado',parceria)]}
]});
})();
