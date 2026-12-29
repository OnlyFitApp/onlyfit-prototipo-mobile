/* Combo (OF-101): uma oferta, um preço e tudo o que o profissional vende. PROPOSTA. Usa os passos e a página da oferta de ofertas.js. */
(()=>{
const {btn,row,list,card,ib,badge,modal,confirm,kv,form,field,two,page,check,note}=W;
const REF=[['Teachable: bundle com lista única e o tipo em cada item','https://mobbin.com/flows/73302cc1-e147-4ebe-b9dc-7006c143c0e8'],['Fresha: itens inclusos e preço juntos','https://mobbin.com/flows/f19ce0c1-e262-4d3c-9a3a-d216820aba06'],['Discord: quantos itens o pacote tem, antes do botão','https://mobbin.com/screens/a65add2d-7637-441f-97a5-670fd200e814']];
const T=(id,t,h,fica,o={})=>({id,t,h,fica:[].concat(fica),refs:REF,hoje:[o.hoje||'Treino, dieta e protocolo só saem juntos em oferta do tipo E-book ou Planilha, e com um arquivo obrigatório. Produto físico, consultoria e grupos só saem sozinhos.'],rota:o.rota||'/negocios/:id?ferramenta=ofertas',arq:o.arq||'src/pages/management/OfferingManagementPanel.tsx; src/features/courses/DownloadableMaterialPanel.tsx'});
const INS='<h3>Como usar o combo</h3><p>Treine de <b>segunda a sexta</b> e guarde um dia livre para descansar.</p><ol><li>Comece pelo curso Corrida do zero.</li><li>Faça o Circuito de base duas vezes na primeira semana.</li><li>Na segunda semana, siga o programa Base 10 km.</li></ol><h4>Antes de cada treino</h4><ul><li>Beba 250 ml de água.</li><li>Aqueça por 5 minutos.</li></ul><p><i>Em caso de dor, pare e me chame no chat.</i></p>';
const RTI={bl:'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01" stroke-width="3"/></svg>',ol:'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 6h10M10 12h10M10 18h10M4 4.500 5.500 4v5M4 9h3M4 15.500c.500-1 3-1 2.500.500L4 20h3"/></svg>'};
/* editor de texto com formatação básica: mostra o resultado enquanto a pessoa escreve */
const RTB=[['Título 1','formatBlock','H3','T1'],['Título 2','formatBlock','H4','T2'],['Negrito','bold','','<b>N</b>'],['Itálico','italic','','<i>I</i>'],['Lista numerada','insertOrderedList','',RTI.ol],['Lista com marcadores','insertUnorderedList','',RTI.bl]];
const richArea=(label,html)=>`<div class="rte"><span class="lb">${label}</span><div class="rtw"><div class="rtb" role="toolbar" aria-label="Formatação">${RTB.map(([t,c,v,f])=>`<button type="button" aria-label="${t}" title="${t}" onmousedown="event.preventDefault()" onclick="document.execCommand('${c}',false,${v?`document.queryCommandValue('formatBlock').toUpperCase()==='${v}'?'P':'${v}'`:'null'})">${f}</button>`).join('')}</div><div class="rt" contenteditable="true" role="textbox" aria-multiline="true" aria-label="${label}">${html}</div></div></div>`;
const RTM=t=>`<div class="rtm"><div class="rt">${t}</div><button type="button" onclick="const a=this.parentElement.classList.toggle('ab');this.textContent=a?'Mostrar menos':'Ler tudo'">Ler tudo</button></div>`;
const NOME='10 km completo',CAPA='running.jpg',PRECO='R$ 890,00',DIG='Preparação 10 km',CAPAD='corrida_female.webp';
const CONT=[['Circuito de base','dumb','Treino','45 min'],['Base 10 km','cal','Programa','8 semanas · 24 treinos'],['Plano de 1.900 kcal','salad','Dieta','5 refeições'],['Hidratação no treino longo','list','Protocolo','4 hábitos'],['Corrida do zero','vid','Curso','12 aulas'],['Guia de aquecimento','file','E-book','PDF · 4,2 MB']];
const PROD=[['Whey Baunilha 900 g','box','Suplemento','1 unidade','nutrition-editorial.jpg'],['Kit de elásticos','box','Acessório','2 unidades','training.webp']];
const GRUP=[['Consultoria Performance','steth','Consultoria','3 meses'],['30 dias de corrida','flame','Desafio','Começa em 11/01/2027'],['Turma 10 km','users','Comunidade','Acesso liberado'],['Clube Studio Norte','crown','Clube','3 meses']];
const BLOCOS=[['Conteúdos',CONT],['Produtos',PROD],['Acompanhamento e grupos',GRUP]];
const linha=([t,i,k,d,img],o={})=>row(t,{...(img?{img}:{icon:i}),s:`${k} · ${d}`,...o});
const blocos=f=>BLOCOS.map(([t,l])=>card(t,l.map(i=>linha(i,f(i))),{flush:1}));
const previa=(o={})=>W.ofertaPrevia({nome:NOME,tipo:'Combo',img:CAPA,...o});
const passo=(n,o)=>W.ofertaPasso(n,{titulo:'Novo combo',...o});
const lixo=i=>ib('trash',`Remover ${i[0]}`,{go:'combo/remover'});
const menu=(t,go)=>W.more([[t,'pen',0,go],['Remover','trash',1,'combo/remover']]);
const acao=i=>PROD.includes(i)?menu('Mudar quantidade','combo/quantidade'):i===CONT[0]?menu('Mostrar em uma aula','combo/ligar-aula'):i===GRUP[0]||i===GRUP[3]?menu('Mudar tempo incluso','combo/duracao'):lixo(i);
const topoI=n=>`<div class="acts"><h2 style="flex:1">Itens do combo · ${n}</h2>${btn('Adicionar',{icon:'plus',go:'combo/adicionar'})}</div>`;
const itens=(o={})=>[topoI(12),o.falta?note('Whey Baunilha 900 g está sem estoque. As vendas do combo estão paradas.',{k:'er',action:btn('Atualizar estoque',{s:1,go:'oferta-gestao/produto-1'})}):'',...blocos(i=>({right:acao(i)}))];
const um=[topoI(1),card('Conteúdos',linha(CONT[0],{right:lixo(CONT[0])}),{flush:1})];
const cont=(n,o={})=>passo(3,{lead:'O que a pessoa recebe',ok:'Concluir',go:n>1?'combo/criada':'combo/falta',body:n>1?itens():n?um:W.empty('Nenhum item no combo','',btn('Adicionar ao combo',{p:1,icon:'plus',go:'combo/adicionar'})),aside:previa({preco:PRECO}),...o});
const gestao=(on,body,o={})=>W.oferta(on,body,{nome:NOME,tipo:'Combo · pagamento único',...o}).split('"ofertas/editar"').join('"combo/editar"').split('"ofertas/conteudo"').join('"combo/conteudo"').split('"ofertas/publicar"').join(o.falta?'"combo/falta"':'"combo/venda"').split('"mercado/oferta"').join('"combo/venda"');
const TP=['Treino','Programa','Dieta','Protocolo','Curso','Arquivo','Produto físico','Consultoria','Desafio','Comunidade','Clube'];
const escolher=(n,body,ok,dis)=>cont(1,{over:modal({title:'Adicionar ao combo',back:'<',wide:1,body:[W.chips(TP,n),...[].concat(body)],buttons:[btn('Cancelar',{go:'<'}),btn(ok,{p:1,go:'combo/itens',dis})]})});

/* ---------- Venda, compra e uso ---------- */
const venda=(o={})=>page({nav:'Mercado',head:W.dsCapa(o.dig?CAPAD:CAPA,'mercado/mercado',[ib('share','Compartilhar',{go:'mercado/compartilhar'})])+W.head({title:o.dig?DIG:NOME,sub:'Combo · Studio Norte'}),body:[card('Sobre',`<p>${o.dig?'Tudo para correr seus primeiros 10 km.':'Treino, alimentação, suplementos e acompanhamento até os 10 km.'}</p>`),`<h2>O que está incluso · ${o.dig?6:12} itens</h2>`,...(o.dig?[card('Conteúdos',CONT.map(i=>linha(i)),{flush:1})]:blocos(i=>({badge:o.tem&&(i===CONT[1]||i===GRUP[3])?badge('Você já tem','ok'):o.esg&&i===PROD[0]?badge('Esgotado','er'):''})))],aside:[card('',[`<p class="big num">${o.dig?'R$ 149,00':PRECO}</p><p class="mute" style="margin:4px 0 16px">Pagamento único · cartão ou Pix${o.dig?'':'<br>Frete calculado na entrega'}</p>`,o.esg?note('Combo esgotado.',{k:'al',action:btn('Ver outras ofertas',{s:1,go:'mercado/negocio'})}):btn('Comprar',{p:1,full:1,go:o.dig?'mercado/checkout':'combo/entrega'}),'<div style="height:12px"></div><p class="mute">Vendido por Studio Norte. Você tem 7 dias para desistir da compra.</p>']),list(row('Studio Norte',{av:'Studio Norte',s:'Negócio verificado',go:'mercado/negocio'}))],asideFirst:1});
const total=card('Resumo',[row(NOME,{img:CAPA,s:'Combo · 12 itens'}),'<div style="height:14px"></div>',kv([['Combo',PRECO],['Frete','R$ 18,00'],['Total','R$ 908,00',1]])]);
const compra=(n,o)=>W.flow({title:'Comprar combo',steps:['Entrega','Consultoria','Pagamento'],step:n,exit:'combo/venda',aside:total,...o,actions:o.go?btn('Continuar',{p:1,go:o.go}):'' });
/* Cada tipo: três momentos (0 comprou, 1 usando, 2 terminou) com [situação, ação], e onde abre.
   Treino, programa, dieta e protocolo não têm botão: a linha abre o item inteiro, como na Biblioteca. */
const USO={Curso:[['12 aulas','Assistir'],['Aula 4 de 12','Continuar'],['Concluído','Rever'],'combo/aula-treino'],
Treino:[['45 min'],['Ter e qui · hoje'],['Feito 8 vezes'],'combo/circuito'],
Programa:[['8 semanas · 24 treinos'],['Semana 2 de 8'],['Concluído'],'combo/programa'],
Dieta:[['5 refeições'],['Em uso'],['Usada até 27/03/2027'],'nutricao/dieta-detalhe'],
Protocolo:[['4 hábitos'],['3 de 4 feitos hoje'],['Concluído'],'myfit/protocolo-aplicar'],
'E-book':[['PDF · 4,2 MB','Ler'],['Página 8 de 24','Ler'],['Lido','Ler'],'cursos/material'],
Produto:[['Em separação','Acompanhar'],['Enviado · chega até 04/01','Acompanhar'],['Entregue em 04/01/2027','Ver pedido'],'mercado/pedido'],
Consultoria:[['Questionário pendente','Responder'],['Até 27/03/2027','Conversar'],['Encerrada em 27/03/2027','Ver'],'mercado/compra-assinatura'],
Desafio:[['Começa em 11/01/2027','Participar'],['Dia 5 de 30','Registrar'],['Concluído','Resultado'],'desafios/desafios'],
Comunidade:[['128 pessoas','Entrar'],['3 publicações novas','Abrir'],['128 pessoas','Abrir'],'comunidades/comunidades'],
Clube:[['Até 27/03/2027','Abrir'],['Até 27/03/2027','Abrir'],['Encerrado em 27/03/2027','Ver'],'clube/clube']};
const uso=([t,i,k,s],n)=>row(t,{icon:i,s:s||(k==='Produto'?'':k+' · ')+USO[k][n][0],...(USO[k][n][1]?{right:btn(USO[k][n][1],{s:1,go:USO[k][3]})}:{go:/^Treino [ABC]$/.test(t)?'combo/treino':USO[k][3]})});
const SEC=[['Curso',['Curso']],['Treinos',['Treino','Programa']],['Alimentação e hábitos',['Dieta','Protocolo']],['Arquivos',['E-book']],['Entrega',['Produto']],['Acompanhamento e grupos',['Consultoria','Desafio','Comunidade','Clube']]];
const secoes=(l,n,o={})=>SEC.map(([t,ks])=>{const v=l.filter(i=>ks.includes(i[2]));return v.length?card(t,v.map(i=>o[i[0]]||uso(i,n)),{flush:1}):''});
/* o que o profissional escreveu para quem compra; sem texto, o bloco não existe */
const instrucoes=t=>card('Instruções',[t.length>260?RTM(t):`<div class="rt">${t}</div>`,'<p class="mute" style="margin-top:10px">Studio Norte</p>']);
const calend=go=>`<div>${btn('Organizar meu calendário',{icon:'cal',go})}</div>`;
const compraP=(nome,img,ag,l,n,o={})=>page({nav:'Mercado',crumbs:[['Mercado','mercado/mercado'],['Minhas compras','combo/compras']],title:nome,sub:'Combo · Studio Norte',body:[ag,...secoes(l,n,o.troca)].filter(Boolean),aside:[`<div role="img" aria-label="${nome}" style="aspect-ratio:4/3;border-radius:var(--r-k);background:var(--card2) center/cover;background-image:${W.IMG(img)}"></div>`,list(row('Detalhes da compra',{icon:'rcpt',s:'27/12/2026',go:'mercado/compra'}))],over:o.over});
const FIS=['Whey e kit de elásticos','box','Produto'],TUDO=[...CONT,FIS,...GRUP].map(i=>i.slice(0,3));
const usar=(o={})=>compraP(NOME,CAPA,(o.sem?'':instrucoes(INS))+calend('combo/organizar'),TUDO,0,{over:o.over,troca:o.prep?{'Base 10 km':row('Base 10 km',{icon:'cal',s:'Preparando seu programa'})}:o.erro?{'Base 10 km':row('Base 10 km',{icon:'cal',s:'Não foi possível preparar o programa',right:btn('Tentar novamente',{s:1,go:'combo/usar-preparando'})})}:{}});
const andamento=()=>compraP(NOME,CAPA,instrucoes(INS),TUDO,1);
const inicio=(v='28/12/2026')=>field('Começar em',v,{icon:'cal'});
const janela=(title,body,ok,go)=>modal({title,back:'<',body:form(...[].concat(body)),buttons:[btn('Cancelar',{go:'<'}),btn(ok,{p:1,go})]});
const ORG=[['Circuito de base','Terça e quinta'],['Base 10 km','Segunda, quarta e sexta'],['Plano de 1.900 kcal','Substitui sua dieta atual'],['Hidratação no treino longo','Todos os dias']];
const organiza=(l,go,o={})=>janela('Organizar meu calendário',[o.erro?note('Não foi possível adicionar. Tente novamente.',{k:'er'}):'',inicio(),...l.map(([t,s])=>W.toggle(t,1,s))],'Adicionar ao calendário',go);
const organizar=o=>usar({over:organiza(ORG,'combo/usar-andamento',o)});
const INCT='<ol><li>Assista à aula antes de fazer o treino dela.</li><li>Faça os <b>três treinos</b> na semana.</li><li>Deixe um dia de descanso entre eles.</li></ol>';
const CN='Glúteos em casa',CI='forca_female.webp',CUR=s=>['Glúteos: o essencial','vid','Curso',s];
const TR=[['Treino A','dumb','Treino','Aula 1 · 35 min'],['Treino B','dumb','Treino','Aula 2 · 40 min'],['Treino C','dumb','Treino','Aula 4 · 45 min']];
const ct=(o={})=>compraP(CN,CI,instrucoes(INCT)+calend('combo/curso-treino-organizar'),[CUR('4 aulas · 3 treinos'),...TR],0,o);
const ctAnd=()=>compraP(CN,CI,instrucoes(INCT),[CUR('Aula 2 de 4'),['Treino A','dumb','Treino','Terça · hoje'],['Treino B','dumb','Treino','Quinta · próximo em 31/12'],['Treino C','dumb','Treino','Sábado · próximo em 02/01']],1);
const trilha=x=>[['Minhas compras','combo/compras'],[CN,'combo/curso-treino'],...(x||[])];
const aulaT=(o={})=>page({nav:'Mercado',crumbs:trilha(),title:'Agachamento com peso',sub:'Aula 1 de 4',body:[`<div role="group" aria-label="Vídeo da aula" style="aspect-ratio:16/9;border-radius:var(--r-k);background:var(--card2) url(../img/funcional_female.webp) center/cover;display:grid;place-items:center">${btn('Reproduzir',{icon:'play'})}</div>`,card('Treino desta aula',[`<h3 style="font-size:20px">Treino A</h3><p class="mute" style="margin:4px 0 16px">${o.ag?'Ter e qui · próximo em 29/12':'5 exercícios · 35 min'}</p>`,`<div class="acts">${btn('Iniciar treino',{p:1,go:'combo/treino-fim'})}${o.ag?btn('No seu calendário',{icon:'check',go:'combo/treino-calendario'}):btn('Adicionar ao calendário',{icon:'cal',go:'combo/aula-dias'})}${btn('Ver exercícios',{q:1,go:'combo/treino'})}</div>`]),card('Materiais',row('Guia de execução',{icon:'file',s:'PDF · 1,2 MB',go:'cursos/aula-material'}),{flush:1})],aside:[card('Aulas do curso',[['Agachamento com peso','Assistindo · Treino A'],['Levantamento terra romeno','3 min · Treino B'],['Coice no solo','2 min'],['Alongamento final','4 min · Treino C']].map(([t,s],n)=>row(t,{icon:n?'vid':'play',s})),{flush:1}),btn('Próxima aula',{full:1})],over:o.over});
const EXA=[['Agachamento com peso','4 séries • 12','funcional_female.webp'],['Levantamento terra romeno','3 séries • 12','forca_female.webp'],['Coice no solo','3 séries • 15','pilates_neutral.webp'],['Ponte de glúteos','4 séries • 15','mobilidade_neutral.webp'],['Prancha','3 séries • 30 s','yoga_neutral.webp']];
const EXB=[['Agachamento livre','4 séries • 10','forca_male.webp'],['Afundo','3 séries • 12','funcional_male.webp'],['Subida no banco','3 séries • 12','crossfit_female.webp'],['Ponte de glúteos','3 séries • 15','mobilidade_neutral.webp'],['Panturrilha em pé','4 séries • 15','training.webp'],['Prancha','3 séries • 30 s','yoga_neutral.webp']];
/* o mesmo cartão da Biblioteca: capa no canto, abre no lugar, exercícios numerados com o vídeo; tocar abre o vídeo no painel */
const listaEx=l=>`<ol class="exl">${l.map(([t,s,img],n)=>`<li><a href="#" data-go="combo/exercicio"><em>${n+1}</em><span class="im" role="img" aria-label="Vídeo do exercício" style="background-image:${W.IMG(img)}"></span><span class="x"><b>${t}</b><small>${s}</small></span></a></li>`).join('')}</ol>`;
const opT=t=>W.more([['Adicionar para hoje','plus',0,'treino/treino'],['Adicionar ao calendário','cal',0,'combo/treino-dias']],'Opções de '+t);
const cartao=(t,img,sub,l,go)=>card('',`<div class="bcv${l?' ab':''}"><span class="im" style="background-image:${W.IMG(img)}"></span><${go?`a href="#" data-go="${go}"`:'span'} class="x"><span><b>${t}</b><small>${sub}</small></span>${go?W.ic('right'):''}</${go?'a':'span'}>${opT(t)}</div>${l?listaEx(l)+(go?`<div style="padding:8px 20px 16px">${btn('Iniciar treino',{p:1,go:'combo/treino-fim'})}</div>`:''):''}`,{flush:1});
const treino=(o={})=>page({nav:'Mercado',crumbs:trilha(),title:'Treino A',sub:'5 exercícios · 35 min',actions:[o.ag?'':btn('Adicionar ao calendário',{go:'combo/treino-dias'}),btn('Iniciar treino',{p:1,go:'combo/treino-fim'})],body:cartao('Treino A',CI,'5 exercícios · 35 min',EXA),aside:[o.ag?card('No seu calendário',[kv([['Dias','Terça e quinta'],['Próximo','29/12/2026'],['Até','21/01/2027']]),'<div style="height:14px"></div>',btn('Mudar dias',{full:1,go:'combo/treino-mudar'})]):'',list(row('Assistir à aula',{icon:'vid',s:'Agachamento com peso · 3 min',go:'combo/aula-treino'}),row('Na sua Biblioteca',{icon:'check',s:'Treinos · Adquiridos',go:'treino/biblioteca-adquiridos'}))].filter(Boolean),over:o.over});
const doCombo=(t,sub,x,o={})=>page({nav:'Mercado',crumbs:[['Minhas compras','combo/compras'],[NOME,'combo/usar'],...x],title:t,sub,actions:[btn('Adicionar ao calendário',{icon:o.cal?'cal':'',go:o.cal||'combo/treino-dias',p:o.cal?1:0}),o.cal?'':btn('Iniciar treino',{p:1,go:'combo/treino-fim'})],body:o.body||cartao(t,o.img,sub,EXB),aside:list(row('Na sua Biblioteca',{icon:'check',s:'Treinos · Adquiridos',go:'treino/biblioteca-adquiridos'}))});
const circuito=()=>doCombo('Circuito de base','6 exercícios · 45 min',[],{img:'funcional_male.webp'});
const SEM=[['Força A: pernas','Segunda · 6 exercícios · 40 min','forca_male.webp'],['Força B: costas e braços','Quarta · 6 exercícios · 40 min','forca_female.webp'],['Força C: corpo todo','Sexta · 6 exercícios · 45 min','funcional_male.webp']];
const programa=aberto=>doCombo('Base 10 km','8 semanas · 24 treinos',[],{cal:'treino/programa-data',body:[1,2].map(n=>`<section class="bcs"><h2>Semana ${n}</h2>${SEM.map(([t,s,img],k)=>{const ab=aberto&&n===1&&!k;return cartao(t,img,s.replace(' · ','<br>'),ab?EXB:0,ab?'combo/programa':'combo/programa-treino')}).join('')}</section>`)});
const progT=()=>programa(1);
const exercicio=()=>treino({over:W.drawer({title:'Agachamento com peso',body:[`<div role="img" aria-label="Vídeo do exercício" style="aspect-ratio:16/9;border-radius:var(--r-k);background:var(--card2) url(../img/funcional_female.webp) center/cover"></div>`,kv([['Séries','4'],['Repetições','12'],['Descanso','1:00']])]})});
const dias=(ok,go)=>janela('Dias do treino',[`<div class="f"><span>Dias</span>${W.chips(['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'],1).replace(/(<button[^>]*?)aria-pressed="false"([^>]*>Qui<)/,'$1aria-pressed="true"$2')}</div>`,inicio('29/12/2026'),`<div class="f"><span>Repetir por</span>${W.chips(['Só uma vez','4 semanas','8 semanas','12 semanas'],1)}</div>`],ok,go);
const treinoFim=()=>page({nav:'Mercado',crumbs:trilha(),title:'Treino concluído',sub:'Treino A · 36 min',body:[card('A seguir',row('Levantamento terra romeno',{icon:'vid',s:'Aula 2 de 4 · 3 min',right:btn('Assistir',{p:1,go:'combo/aula-treino'})}),{flush:1}),`<div>${btn('Voltar para Glúteos em casa',{go:'combo/curso-treino-andamento'})}</div>`]});
const exSup=()=>compraP('Força e massa','forca_male.webp',calend('combo/organizar'),[['Força de pernas','dumb','Treino'],['Plano de 2.400 kcal','salad','Dieta'],['Whey Baunilha 900 g','box','Produto']],0);
const exCons=()=>compraP('Emagrecer com apoio','funcional_female.webp',instrucoes('Responda ao questionário hoje. Seu treino chega em até 3 dias.'),[['Guia de receitas','file','E-book'],['Consultoria Performance','steth','Consultoria'],['Turma de janeiro','users','Comunidade']],0);
const U={rota:'/compras/:contractId',arq:'src/features/purchases/PurchaseDetail.tsx',hoje:'Cada compra entrega um tipo só; produto físico fica em Pedidos.'},V={rota:'/ofertas/:id',arq:'src/pages/Market.tsx'},C={rota:'/ofertas/:id',arq:'src/features/market/cart/PhysicalCartDialog.tsx',hoje:'Produto físico passa pelo carrinho; consultoria e conteúdo, por outro pagamento.'};
const tipos=W.ofertaTipos;

W.area({id:'combo',title:'Combo: vários itens em uma oferta',groups:[
{g:'Criar o combo',s:[
T('tipo','1. Tipo da oferta',()=>W.ofertaPasso(0,{lead:'O que você vai vender?',go:'combo/dados',dis:1,body:tipos.map(([g,l])=>W.sec(g,W.opts(l,-1,l.length>4?190:250)))}),'Combo é um tipo próprio e aceita tudo o que o profissional vende.'),
T('dados','2. Apresentação',()=>passo(1,{lead:'Apresente o combo',go:'combo/preco',body:card('',form(field('Nome',NOME),W.textarea('Descrição','Treino, alimentação, suplementos e acompanhamento até os 10 km.',{opt:1}),richArea('Instruções para quem comprar (opcional)',INS),`<div class="f"><span>Capa</span>${W.upload('Trocar imagem','JPG, PNG ou WebP, até 30 MB','photo')}</div>`)),aside:previa()}),['Os mesmos campos das outras ofertas.','Instruções é opcional: aparece no alto da compra. Sem texto, o bloco não existe.']),
T('preco','3. Preço',()=>passo(2,{lead:'Defina o preço',go:'combo/vazio',body:card('',form(two(field('Cliente paga','890,00',{pre:'R$',hint:'Pagamento único. O frete é cobrado à parte.'}),field('Você recebe no cartão','748,60',{pre:'R$'})))),aside:previa({preco:PRECO})}),'Um preço para o combo inteiro.'),
T('vazio','4. Itens, vazio',()=>cont(0),'Uma ação só.'),
T('adicionar','4. Adicionar conteúdos',()=>escolher(1,[W.search('Buscar programa'),check('Base 10 km',1,'8 semanas · 24 treinos'),check('Força para corredores',0,'6 semanas · 12 treinos'),check('Retorno após lesão',0,'4 semanas · 8 treinos')],'Adicionar 1 item'),['Todos os tipos ficam no alto da mesma janela.','Dá para marcar vários itens de uma vez.']),
T('produtos','4. Adicionar produtos físicos',()=>escolher(6,[W.search('Buscar produto'),check('Whey Baunilha 900 g',1,'Suplemento · 18 em estoque'),check('Kit de elásticos',1,'Acessório · 40 em estoque'),check('Camiseta Studio Norte M',0,'Vestuário · 6 em estoque')],'Adicionar 2 itens'),'Usa os produtos já cadastrados, com o estoque à vista.'),
T('adicionar-vazio','4. Tipo sem itens',()=>escolher(1,W.empty('Nenhum programa publicado','',btn('Criar programa',{go:'bibliotecas/programa-novo'}),'cal'),'Adicionar',1),'O vazio leva a criar o item.'),
T('adicionar-erro','4. Erro ao carregar itens',()=>escolher(1,W.error(),'Adicionar',1),'Erro com nova tentativa.'),
T('itens','4. Itens do combo',()=>cont(12),['Três blocos: Conteúdos, Produtos, Acompanhamento e grupos. Só aparece o bloco que tem item.','Nenhum tipo é obrigatório.']),
T('criada','Combo criado',()=>gestao('Resumo',[card('Pronto para publicar',W.checklist([['Capa',1],['Preço',1],['12 itens',1]])),W.stats([['Preço',PRECO],['Você recebe','R$ 748,60'],['Itens','12']])],{rasc:1}),'Termina na página da oferta, como as outras.'),
T('falta','Falta item para publicar',()=>gestao('Resumo',W.loading(),{rasc:1,falta:1,over:modal({title:'Falta um item para publicar',back:'<',body:W.checklist([['Capa',1],['Preço',1],['Ter pelo menos 2 itens no combo',0,'combo/adicionar']])})}),'Com um item só, a oferta certa é a avulsa.')]},
{g:'Gerenciar o combo',s:[
T('editar','Apresentação',()=>gestao('Apresentação',[card('',form(field('Nome',NOME),W.textarea('Descrição','Treino, alimentação, suplementos e acompanhamento até os 10 km.',{opt:1}),richArea('Instruções para quem comprar (opcional)',INS))),W.save()]),'O profissional escreve ou muda as instruções quando quiser; quem já comprou vê o texto novo.'),
T('conteudo','Itens',()=>gestao('Conteúdo',itens()),'A mesma lista da criação.'),
T('quantidade','Produto: unidades por combo',()=>gestao('Conteúdo',itens(),{over:modal({title:'Kit de elásticos',back:'<',body:field('Unidades por combo','2',{type:'number',hint:'40 em estoque · dá para vender 20 combos'}),buttons:btn('Salvar',{p:1,go:'combo/conteudo'})})}),'Mostra quantos combos o estoque permite vender.'),
T('duracao','Consultoria ou Clube: tempo incluso',()=>gestao('Conteúdo',itens(),{over:modal({title:'Consultoria Performance',back:'<',body:`<div class="f"><span>Tempo incluso no combo</span>${W.chips(['1 mês','3 meses','6 meses','12 meses'],1)}<small>Termina sozinha, sem nova cobrança.</small></div>`,buttons:btn('Salvar',{p:1,go:'combo/conteudo'})})}),'O combo é pagamento único. O que hoje é mensal entra com tempo definido.'),
T('ligar-aula','Treino: mostrar na aula do curso',()=>gestao('Conteúdo',itens(),{over:janela('Circuito de base',W.select('Mostrar também na aula','Aula 1 · Como começar'),'Salvar','combo/conteudo')}),'O treino é um só: aparece na aula e na lista da compra, com a mesma situação.'),
T('remover','Remover item',()=>gestao('Conteúdo',itens(),{over:confirm({title:'Remover "Guia de aquecimento"?',text:'Quem já comprou continua com este item.',ok:'Remover',go:'combo/conteudo'})}),'A compra guarda uma cópia da lista de itens.'),
T('sem-estoque','Produto sem estoque',()=>gestao('Conteúdo',itens({falta:1})),'As vendas param e quem vende vê o motivo e a saída.')]},
{g:'Página de venda',s:[
T('venda','O que está incluso',()=>venda(),'Todos os itens aparecem antes da compra, com tipo, quantidade ou tempo.',V),
T('venda-digital','Combo só com conteúdos',()=>venda({dig:1}),'Sem produto físico não há frete nem etapa de entrega.',V),
T('venda-ja-tem','A pessoa já tem um item',()=>venda({tem:1}),'O item que a pessoa já tem fica marcado antes de ela pagar. O preço não muda.',V),
T('venda-esgotado','Produto esgotado',()=>venda({esg:1}),'O combo inteiro para de vender: ninguém paga por item que não será entregue.',V)]},
{g:'Comprar',s:[
T('entrega','1. Entrega',()=>compra(0,{lead:'Entrega',go:'combo/termo',body:[card('Produtos',PROD.map(i=>linha(i)),{flush:1}),card('',form(W.opts([['Receber','R$ 18,00 · até 7 dias','box'],['Retirar','Grátis · Studio Norte','store']],0,200),two(field('Nome','Marina Duarte'),field('Telefone','(11) 90000-0000')),field('Endereço','Rua das Palmeiras, 120'),two(field('CEP','13000-000'),field('Cidade','Campinas')),W.select('Estado','São Paulo')))]}),'Só aparece quando o combo tem produto físico.',C),
T('termo','2. Consultoria',()=>compra(1,{lead:'Consultoria',go:'combo/pagamento',body:[card('',linha(GRUP[0]),{flush:1}),card('Dados que o profissional vai ver',['<p>Treino, dieta, protocolos e saúde</p>','<div style="height:14px"></div>',check('Li e aceito o contrato de consultoria.',1),check('Autorizo o acesso aos dados listados acima.',1)])]}),'Só aparece quando o combo tem consultoria.',C),
T('pagamento','3. Pagamento',()=>compra(2,{lead:'Pagamento',body:card('Forma de pagamento',form(W.opts([['Cartão','Crédito','card'],['Pix','Aprovação na hora','pix']],0,150),W.opts([['Cartão final 4821','Vence em 08/29','card'],['Outro cartão','','plus']],0,200),btn('Pagar R$ 908,00',{p:1,full:1,go:'combo/usar'})))}),'Um pagamento para tudo.',C)]},
{g:'Usar: qualquer combinação',s:[
T('compras','Minhas compras',()=>page({nav:'Mercado',crumbs:[['Mercado','mercado/mercado']],title:'Minhas compras',body:list(row(NOME,{img:CAPA,s:'Combo · 12 itens · Studio Norte',v:'R$ 908,00',go:'combo/usar'}),row('Força em 8 semanas',{img:'forca_male.webp',s:'Curso · Studio Norte',v:'R$ 89,00',go:'mercado/compra'}))}),'O combo é uma compra só na lista.',U),
T('usar','Acabou de comprar',()=>usar(),['No alto, o que o profissional escreveu para quem comprou.','Cada item aparece uma vez. Curso tem Assistir; treino, programa, dieta e protocolo abrem inteiros, como na Biblioteca, com a opção de calendário.','Tudo já fica na Biblioteca, em Adquiridos, desde a compra.','Só aparece a seção que tem item, sempre na mesma ordem.'],U),
T('usar-sem-instrucoes','Sem instruções do profissional',()=>usar({sem:1}),'O bloco não aparece.',U),
T('circuito','Treino aberto',()=>circuito(),'Os exercícios com o vídeo no canto, como na Biblioteca.',U),
T('programa','Programa aberto',()=>programa(),'As semanas mostram os treinos, e cada um abre. O calendário é opcional.',U),
T('programa-treino','Programa: treino aberto',()=>progT(),'Dá para ver os exercícios antes de pôr no calendário.',U),
T('organizar','Organizar meu calendário',()=>organizar(),'Treino, programa, dieta e protocolo entram no calendário de uma vez.',U),
T('organizar-erro','Organizar: falha',()=>organizar({erro:1}),'As escolhas continuam na tela.',U),
T('usar-andamento','Usando',()=>andamento(),'A situação de cada item muda na própria linha; o treino de hoje continua no My Fit.',U),
T('usar-concluido','Terminou',()=>compraP(NOME,CAPA,instrucoes(INS),TUDO,2),'O conteúdo e as instruções continuam ali.',U),
T('usar-preparando','Um item preparando',()=>usar({prep:1}),'Os outros itens já podem ser usados.',U),
T('usar-erro','Um item com erro',()=>usar({erro:1}),'O erro fica no item, com nova tentativa.',U)]},
{g:'Usar: curso + treino',s:[
T('curso-treino','Acabou de comprar',()=>ct(),'Cada treino diz de qual aula é.',U),
T('curso-treino-organizar','Organizar meu calendário',()=>ct({over:organiza([['Treino A','Terça'],['Treino B','Quinta'],['Treino C','Sábado']],'combo/curso-treino-andamento')}),'Os treinos do curso vão para o calendário sem abrir aula por aula.',U),
T('aula-treino','Aula com treino',()=>aulaT(),['O treino fica logo abaixo do vídeo, com as duas ações.','O treino já está na biblioteca da pessoa desde a compra.'],U),
T('aula-dias','Aula: escolher dias do treino',()=>aulaT({over:dias('Adicionar ao calendário','combo/aula-treino-calendario')}),'Escolhe os dias sem sair da aula.',U),
T('aula-treino-calendario','Aula: treino no calendário',()=>aulaT({ag:1}),'O botão vira a situação.',U),
T('treino','Treino',()=>treino(),['Exercícios como na Biblioteca, com o vídeo no canto.','O treino também leva de volta à aula.'],U),
T('exercicio','Exercício: vídeo aberto',()=>exercicio(),'O vídeo abre no painel; a lista continua atrás.',U),
T('treino-dias','Treino: escolher dias',()=>treino({over:dias('Adicionar ao calendário','combo/treino-calendario')}),'A mesma janela da aula.',U),
T('treino-calendario','Treino no calendário',()=>treino({ag:1}),'Dias, próximo treino e fim.',U),
T('treino-mudar','Treino: mudar dias',()=>treino({ag:1,over:dias('Salvar','combo/treino-calendario')}),'Muda só os próximos.',U),
T('treino-fim','Treino concluído',()=>treinoFim(),'Do treino a pessoa segue para a próxima aula.',U),
T('curso-treino-andamento','Usando',()=>ctAnd(),'Cada treino mostra o próximo dia.',U)]},
{g:'Usar: outras combinações',s:[
T('treino-dieta-suplemento','Treino + dieta + suplemento',()=>exSup(),'A mesma página com três seções.',U),
T('consultoria-comunidade-ebook','Consultoria + comunidade + e-book',()=>exCons(),'Sem nada para o calendário, o botão de organizar não aparece.',U)]}]});
})();
