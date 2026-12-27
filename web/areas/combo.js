/* Combo (OF-101): uma oferta, um preço e tudo o que o profissional vende. PROPOSTA. Usa os passos e a página da oferta de ofertas.js. */
(()=>{
const {btn,row,list,card,ib,badge,modal,confirm,kv,form,field,two,page,check,note}=W;
const REF=[['Teachable: bundle com lista única e o tipo em cada item','https://mobbin.com/flows/73302cc1-e147-4ebe-b9dc-7006c143c0e8'],['Fresha: itens inclusos e preço juntos','https://mobbin.com/flows/f19ce0c1-e262-4d3c-9a3a-d216820aba06'],['Discord: quantos itens o pacote tem, antes do botão','https://mobbin.com/screens/a65add2d-7637-441f-97a5-670fd200e814']];
const T=(id,t,h,fica,o={})=>({id,t,h,fica:[].concat(fica),refs:REF,hoje:[o.hoje||'Treino, dieta e protocolo só saem juntos em oferta do tipo E-book ou Planilha, e com um arquivo obrigatório. Produto físico, consultoria e grupos só saem sozinhos.'],rota:o.rota||'/negocios/:id?ferramenta=ofertas',arq:o.arq||'src/pages/management/OfferingManagementPanel.tsx; src/features/courses/DownloadableMaterialPanel.tsx'});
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
const acao=i=>PROD.includes(i)?menu('Mudar quantidade','combo/quantidade'):i===GRUP[0]||i===GRUP[3]?menu('Mudar tempo incluso','combo/duracao'):lixo(i);
const topoI=n=>`<div class="acts"><h2 style="flex:1">Itens do combo · ${n}</h2>${btn('Adicionar',{icon:'plus',go:'combo/adicionar'})}</div>`;
const itens=(o={})=>[topoI(12),o.falta?note('Whey Baunilha 900 g está sem estoque. As vendas do combo estão paradas.',{k:'er',action:btn('Atualizar estoque',{s:1,go:'oferta-gestao/produto-1'})}):'',...blocos(i=>({right:acao(i)}))];
const um=[topoI(1),card('Conteúdos',linha(CONT[0],{right:lixo(CONT[0])}),{flush:1})];
const cont=(n,o={})=>passo(3,{lead:'O que a pessoa recebe',ok:'Concluir',go:n>1?'combo/criada':'combo/falta',body:n>1?itens():n?um:W.empty('Nenhum item no combo','',btn('Adicionar ao combo',{p:1,icon:'plus',go:'combo/adicionar'})),aside:previa({preco:PRECO}),...o});
const gestao=(on,body,o={})=>W.oferta(on,body,{nome:NOME,tipo:'Combo · pagamento único',...o}).split('"ofertas/conteudo"').join('"combo/conteudo"').split('"ofertas/publicar"').join(o.falta?'"combo/falta"':'"combo/venda"').split('"mercado/oferta"').join('"combo/venda"');
const TP=['Treino','Programa','Dieta','Protocolo','Curso','Arquivo','Produto físico','Consultoria','Desafio','Comunidade','Clube'];
const escolher=(n,body,ok,dis)=>cont(1,{over:modal({title:'Adicionar ao combo',back:'<',wide:1,body:[W.chips(TP,n),...[].concat(body)],buttons:[btn('Cancelar',{go:'<'}),btn(ok,{p:1,go:'combo/itens',dis})]})});

/* ---------- Venda, compra e uso ---------- */
const venda=(o={})=>page({nav:'Mercado',head:W.dsCapa(o.dig?CAPAD:CAPA,'mercado/mercado',[ib('share','Compartilhar',{go:'mercado/compartilhar'})])+W.head({title:o.dig?DIG:NOME,sub:'Combo · Studio Norte'}),body:[card('Sobre',`<p>${o.dig?'Tudo para correr seus primeiros 10 km.':'Treino, alimentação, suplementos e acompanhamento até os 10 km.'}</p>`),`<h2>O que está incluso · ${o.dig?6:12} itens</h2>`,...(o.dig?[card('Conteúdos',CONT.map(i=>linha(i)),{flush:1})]:blocos(i=>({badge:o.tem&&(i===CONT[1]||i===GRUP[3])?badge('Você já tem','ok'):o.esg&&i===PROD[0]?badge('Esgotado','er'):''})))],aside:[card('',[`<p class="big num">${o.dig?'R$ 149,00':PRECO}</p><p class="mute" style="margin:4px 0 16px">Pagamento único · cartão ou Pix${o.dig?'':'<br>Frete calculado na entrega'}</p>`,o.esg?note('Combo esgotado.',{k:'al',action:btn('Ver outras ofertas',{s:1,go:'mercado/negocio'})}):btn('Comprar',{p:1,full:1,go:o.dig?'mercado/checkout':'combo/entrega'}),'<div style="height:12px"></div><p class="mute">Vendido por Studio Norte. Você tem 7 dias para desistir da compra.</p>']),list(row('Studio Norte',{av:'Studio Norte',s:'Negócio verificado',go:'mercado/negocio'}))],asideFirst:1});
const total=card('Resumo',[row(NOME,{img:CAPA,s:'Combo · 12 itens'}),'<div style="height:14px"></div>',kv([['Combo',PRECO],['Frete','R$ 18,00'],['Total','R$ 908,00',1]])]);
const compra=(n,o)=>W.flow({title:'Comprar combo',steps:['Entrega','Consultoria','Pagamento'],step:n,exit:'combo/venda',aside:total,...o,actions:o.go?btn('Continuar',{p:1,go:o.go}):'' });
const GO=['treino/biblioteca-treino','treino/programas','nutricao/dieta-detalhe','myfit/protocolo-compra','cursos/curso','cursos/material'],GG=['mercado/compra-assinatura','desafios/desafios','comunidades/comunidades','clube/clube'];
const abre=n=>linha(CONT[n],{go:GO[n]});
const usar=(o={})=>page({nav:'Mercado',crumbs:[['Mercado','mercado/mercado'],['Minhas compras','combo/compras']],title:NOME,sub:'Combo · Studio Norte',body:[
 card('Entrega',row(o.ent?'Entregue em 04/01/2027':'Em separação',{icon:o.ent?'check':'box',s:'Whey Baunilha 900 g · 2 kits de elásticos',go:'mercado/pedido'}),{flush:1}),
 card('Acompanhamento e grupos',GRUP.map((i,n)=>linha(i,{go:GG[n],s:n===0?(o.fim?'Consultoria · Encerrada em 27/03/2027':'Consultoria · até 27/03/2027'):n===3?(o.fim?'Clube · Encerrado em 27/03/2027':'Clube · até 27/03/2027'):`${i[2]} · ${n===1&&o.fim?'Concluído':i[3]}`})),{flush:1}),
 card('Treino',[abre(0),o.prep?row('Base 10 km',{icon:'cal',s:'Preparando seu programa'}):o.erro?row('Base 10 km',{icon:'cal',s:'Não foi possível preparar o programa',right:btn('Tentar novamente',{s:1,go:'combo/usar-preparando'})}):linha(CONT[1],o.cal?{badge:badge('No seu calendário','ok'),go:GO[1]}:{right:btn('Adicionar ao meu calendário',{s:1,icon:'cal',go:'combo/usar-calendario'})})],{flush:1}),
 card('Dieta',abre(2),{flush:1}),card('Protocolos',abre(3),{flush:1}),card('Cursos',abre(4),{flush:1}),card('Arquivos',abre(5),{flush:1})],
 aside:[`<div role="img" aria-label="${NOME}" style="aspect-ratio:4/3;border-radius:var(--r-k);background:var(--card2) center/cover;background-image:${W.IMG(CAPA)}"></div>`,card('Compra',kv([['Combo',PRECO],['Frete','R$ 18,00'],['Total','R$ 908,00',1],['Comprada em','27/12/2026']])),list(row('Detalhes da compra',{icon:'rcpt',go:'mercado/compra'}))]});
const U={rota:'/compras/:contractId',arq:'src/features/purchases/PurchaseDetail.tsx',hoje:'Cada compra entrega um tipo só; produto físico fica em Pedidos.'},V={rota:'/ofertas/:id',arq:'src/pages/Market.tsx'},C={rota:'/ofertas/:id',arq:'src/features/market/cart/PhysicalCartDialog.tsx',hoje:'Produto físico passa pelo carrinho; consultoria e conteúdo, por outro pagamento.'};
const tipos=W.ofertaTipos.flatMap(g=>g[0]==='Produto avulso'?[g,['Vários itens',[['Combo','Vários itens por um preço só','box','combo/dados']]]]:[g]);

W.area({id:'combo',title:'Combo: vários itens em uma oferta',groups:[
{g:'Criar o combo',s:[
T('tipo','1. Tipo da oferta',()=>W.ofertaPasso(0,{lead:'O que você vai vender?',go:'combo/dados',dis:1,body:tipos.map(([g,l])=>W.sec(g,W.opts(l,-1,l.length>4?190:250)))}),'Combo é um tipo próprio e aceita tudo o que o profissional vende.'),
T('dados','2. Apresentação',()=>passo(1,{lead:'Apresente o combo',go:'combo/preco',body:card('',form(field('Nome',NOME),W.textarea('Descrição','Treino, alimentação, suplementos e acompanhamento até os 10 km.',{opt:1}),`<div class="f"><span>Capa</span>${W.upload('Trocar imagem','JPG, PNG ou WebP, até 30 MB','photo')}</div>`)),aside:previa()}),'Os mesmos campos das outras ofertas.'),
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
T('conteudo','Itens',()=>gestao('Conteúdo',itens()),'A mesma lista da criação.'),
T('quantidade','Produto: unidades por combo',()=>gestao('Conteúdo',itens(),{over:modal({title:'Kit de elásticos',back:'<',body:field('Unidades por combo','2',{type:'number',hint:'40 em estoque · dá para vender 20 combos'}),buttons:btn('Salvar',{p:1,go:'combo/conteudo'})})}),'Mostra quantos combos o estoque permite vender.'),
T('duracao','Consultoria ou Clube: tempo incluso',()=>gestao('Conteúdo',itens(),{over:modal({title:'Consultoria Performance',back:'<',body:`<div class="f"><span>Tempo incluso no combo</span>${W.chips(['1 mês','3 meses','6 meses','12 meses'],1)}<small>Termina sozinha, sem nova cobrança.</small></div>`,buttons:btn('Salvar',{p:1,go:'combo/conteudo'})})}),'O combo é pagamento único. O que hoje é mensal entra com tempo definido.'),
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
{g:'Usar o combo',s:[
T('compras','Minhas compras',()=>page({nav:'Mercado',crumbs:[['Mercado','mercado/mercado']],title:'Minhas compras',body:list(row(NOME,{img:CAPA,s:'Combo · 12 itens · Studio Norte',v:'R$ 908,00',go:'combo/usar'}),row('Força em 8 semanas',{img:'forca_male.webp',s:'Curso · Studio Norte',v:'R$ 89,00',go:'mercado/compra'}))}),'O combo é uma compra só na lista.',U),
T('usar','Combo comprado',()=>usar(),['Uma página com tudo. A entrega do produto fica no alto.','Cada item abre no lugar que já existe.'],U),
T('usar-calendario','Programa no calendário',()=>usar({cal:1}),'O botão vira a situação do programa.',U),
T('usar-entregue','Produtos entregues',()=>usar({cal:1,ent:1}),'A situação da entrega muda no mesmo lugar.',U),
T('usar-encerrado','Consultoria e Clube encerrados',()=>usar({cal:1,ent:1,fim:1}),'O que tinha tempo acaba; o resto continua.',U),
T('usar-preparando','Um item preparando',()=>usar({prep:1}),'Os outros itens já podem ser usados.',U),
T('usar-erro','Um item com erro',()=>usar({erro:1}),'O erro fica no item, com nova tentativa.',U)]}]});
})();
