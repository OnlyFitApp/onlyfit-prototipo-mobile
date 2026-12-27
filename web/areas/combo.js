/* Combo (OF-101): uma oferta, um preço e vários conteúdos. PROPOSTA. Usa os passos e a página da oferta de ofertas.js. */
(()=>{
const {btn,row,list,card,ib,badge,modal,confirm,kv,form,field,two,page}=W;
const REF=[['Teachable: bundle com lista única e o tipo em cada item','https://mobbin.com/flows/73302cc1-e147-4ebe-b9dc-7006c143c0e8'],['Fresha: itens inclusos e preço juntos','https://mobbin.com/flows/f19ce0c1-e262-4d3c-9a3a-d216820aba06'],['Discord: quantos itens o pacote tem, antes do botão','https://mobbin.com/screens/a65add2d-7637-441f-97a5-670fd200e814']];
const T=(id,t,h,fica,o={})=>({id,t,h,fica:[].concat(fica),refs:REF,hoje:[o.hoje||'Treino, dieta e protocolo só saem juntos em oferta do tipo E-book ou Planilha, e com um arquivo obrigatório.'],rota:o.rota||'/negocios/:id?ferramenta=ofertas',arq:o.arq||'src/pages/management/OfferingManagementPanel.tsx; src/features/courses/DownloadableMaterialPanel.tsx'});
const NOME='Preparação 10 km',CAPA='corrida_female.webp';
const ITENS=[['Circuito de base','dumb','Treino','45 min'],['Base 10 km','cal','Programa de treino','8 semanas · 24 treinos'],['Plano de 1.900 kcal','salad','Dieta','5 refeições'],['Hidratação no treino longo','list','Protocolo','4 hábitos'],['Corrida do zero','vid','Curso','12 aulas'],['Guia de aquecimento','file','Arquivo','PDF · 4,2 MB']];
const linha=([t,i,k,d],o={})=>row(t,{icon:i,s:`${k} · ${d}`,...o});
const previa=(o={})=>W.ofertaPrevia({nome:NOME,tipo:'Combo',img:CAPA,...o});
const passo=(n,o)=>W.ofertaPasso(n,{titulo:'Novo combo',...o});
const itens=(n=6)=>card(`Conteúdo do combo · ${n} ${n>1?'itens':'item'}`,ITENS.slice(0,n).map(i=>linha(i,{right:ib('trash',`Remover ${i[0]}`,{go:'combo/remover'})})),{flush:1,right:btn('Adicionar',{s:1,icon:'plus',go:'combo/adicionar'})});
const cont=(n,o={})=>passo(3,{lead:'O que a pessoa recebe',ok:'Concluir',go:n>1?'combo/criada':'combo/falta',body:n?itens(n):W.empty('Nenhum conteúdo no combo','',btn('Adicionar ao combo',{p:1,icon:'plus',go:'combo/adicionar'})),aside:previa({preco:'R$ 149,00'}),...o});
const gestao=(on,body,o={})=>W.oferta(on,body,{nome:NOME,tipo:'Combo · pagamento único',...o}).split('"ofertas/conteudo"').join('"combo/conteudo"').split('"ofertas/publicar"').join(o.falta?'"combo/falta"':'"combo/venda"').split('"mercado/oferta"').join('"combo/venda"');
const TP=['Treino','Programa','Dieta','Protocolo','Curso','Arquivo'];
const escolher=body=>cont(1,{over:modal({title:'Adicionar ao combo',back:'<',body:[W.chips(TP,1),...[].concat(body)],buttons:[btn('Cancelar',{go:'<'}),btn(body.dis?'Adicionar':'Adicionar 1 item',{p:1,go:'combo/itens',dis:body.dis})]})});

/* ---------- Venda e uso ---------- */
const topo=(sub)=>W.dsCapa(CAPA,'mercado/mercado',[ib('share','Compartilhar',{go:'mercado/compartilhar'})])+W.head({title:NOME,sub});
const venda=tem=>page({nav:'Mercado',head:topo('Combo · Studio Norte'),body:[card('Sobre','<p>Tudo para correr seus primeiros 10 km.</p>'),card('O que está incluso · 6 itens',ITENS.map((i,n)=>linha(i,{badge:tem&&n===1?badge('Você já tem','ok'):''})),{flush:1})],aside:[card('',['<p class="big num">R$ 149,00</p><p class="mute" style="margin:4px 0 16px">Pagamento único · cartão ou Pix</p>',btn('Comprar',{p:1,full:1,go:'combo/usar'}),'<div style="height:12px"></div><p class="mute">Vendido por Studio Norte. Você tem 7 dias para desistir da compra.</p>']),list(row('Studio Norte',{av:'Studio Norte',s:'Negócio verificado',go:'mercado/negocio'}))],asideFirst:1});
const GO=['treino/biblioteca-treino','treino/programas','nutricao/dieta-detalhe','myfit/protocolo-compra','cursos/curso','cursos/material'];
const abre=n=>linha(ITENS[n],{go:GO[n]});
const usar=(o={})=>page({nav:'Mercado',crumbs:[['Mercado','mercado/mercado'],['Minhas compras','combo/compras']],title:NOME,sub:'Combo · Studio Norte',body:[
 card('Treino',[abre(0),o.prep?row('Base 10 km',{icon:'cal',s:'Preparando seu programa'}):o.erro?row('Base 10 km',{icon:'cal',s:'Não foi possível preparar o programa',right:btn('Tentar novamente',{s:1,go:'combo/usar-preparando'})}):linha(ITENS[1],o.cal?{badge:badge('No seu calendário','ok'),go:GO[1]}:{right:btn('Adicionar ao meu calendário',{s:1,icon:'cal',go:'combo/usar-calendario'})})],{flush:1}),
 card('Dieta',abre(2),{flush:1}),card('Protocolos',abre(3),{flush:1}),card('Cursos',abre(4),{flush:1}),card('Arquivos',abre(5),{flush:1})],
 aside:[`<div role="img" aria-label="${NOME}" style="aspect-ratio:4/3;border-radius:var(--r-k);background:var(--card2) center/cover;background-image:${W.IMG(CAPA)}"></div>`,card('Compra',kv([['Valor','R$ 149,00'],['Comprada em','27/12/2026']])),list(row('Detalhes da compra',{icon:'rcpt',go:'mercado/compra'}))]});
const U={rota:'/compras/:contractId',arq:'src/features/purchases/PurchaseDetail.tsx',hoje:'Os conteúdos comprados com um e-book aparecem na página dos arquivos.'},V={rota:'/ofertas/:id',arq:'src/pages/Market.tsx'};
const tipos=W.ofertaTipos.flatMap(g=>g[0]==='Produto avulso'?[g,['Vários conteúdos',[['Combo','Vários conteúdos por um preço só','box','combo/dados']]]]:[g]);

W.area({id:'combo',title:'Combo: vários conteúdos em uma oferta',groups:[
{g:'Criar o combo',s:[
T('tipo','1. Tipo da oferta',()=>W.ofertaPasso(0,{lead:'O que você vai vender?',go:'combo/dados',dis:1,body:tipos.map(([g,l])=>W.sec(g,W.opts(l,-1,l.length>4?190:250)))}),'Combo é um tipo próprio. E-book e Planilha voltam a ser só para arquivo.'),
T('dados','2. Apresentação',()=>passo(1,{lead:'Apresente o combo',go:'combo/preco',body:card('',form(field('Nome',NOME),W.textarea('Descrição','Tudo para correr seus primeiros 10 km.',{opt:1}),`<div class="f"><span>Capa</span>${W.upload('Trocar imagem','JPG, PNG ou WebP, até 30 MB','photo')}</div>`)),aside:previa()}),'Os mesmos campos das outras ofertas.'),
T('preco','3. Preço',()=>passo(2,{lead:'Defina o preço',go:'combo/vazio',body:card('',form(two(field('Cliente paga','149,00',{pre:'R$',hint:'Mínimo R$ 19,90'}),field('Você recebe no cartão','126,40',{pre:'R$'})))),aside:previa({preco:'R$ 149,00'})}),'Um preço para o combo inteiro. Os itens não têm preço dentro dele.'),
T('vazio','4. Conteúdo, vazio',()=>cont(0),'Uma ação só.'),
T('adicionar','4. Adicionar itens',()=>escolher([W.search('Buscar programa'),W.check('Base 10 km',1,'8 semanas · 24 treinos'),W.check('Força para corredores',0,'6 semanas · 12 treinos'),W.check('Retorno após lesão',0,'4 semanas · 8 treinos')]),['O tipo é um filtro no alto da mesma janela; não abre janela dentro de janela.','Dá para marcar vários itens de uma vez.']),
T('adicionar-vazio','4. Tipo sem itens',()=>escolher(Object.assign([W.empty('Nenhum programa publicado','',btn('Criar programa',{go:'bibliotecas/programa-novo'}),'cal')],{dis:1})),'O vazio leva a criar o item.'),
T('adicionar-erro','4. Erro ao carregar itens',()=>escolher(Object.assign([W.error()],{dis:1})),'Erro com nova tentativa.'),
T('itens','4. Itens do combo',()=>cont(6),['Lista única, com o tipo em cada item.','Arquivo é opcional.']),
T('criada','Combo criado',()=>gestao('Resumo',[card('Pronto para publicar',W.checklist([['Capa',1],['Preço',1],['Conteúdo: 6 itens',1]])),W.stats([['Preço','R$ 149,00'],['Você recebe','R$ 126,40'],['Itens','6']])],{rasc:1}),'Termina na página da oferta, como as outras.'),
T('falta','Falta item para publicar',()=>gestao('Resumo',W.loading(),{rasc:1,falta:1,over:modal({title:'Falta um item para publicar',back:'<',body:W.checklist([['Capa',1],['Preço',1],['Ter pelo menos 2 itens no combo',0,'combo/adicionar']])})}),'Com um item só, a oferta certa é a avulsa.')]},
{g:'Gerenciar o combo',s:[
T('conteudo','Conteúdo',()=>gestao('Conteúdo',itens(6)),'A mesma lista da criação.'),
T('remover','Remover item',()=>gestao('Conteúdo',itens(6),{over:confirm({title:'Remover "Guia de aquecimento"?',text:'Quem já comprou continua com este item.',ok:'Remover',go:'combo/conteudo'})}),'A compra já guarda uma cópia da lista de itens.')]},
{g:'Página de venda',s:[
T('venda','O que está incluso',()=>venda(),'Todos os itens aparecem antes da compra, com tipo e tamanho.',V),
T('venda-ja-tem','A pessoa já tem um item',()=>venda(1),'O item que a pessoa já tem fica marcado antes de ela pagar. O preço não muda.',V)]},
{g:'Usar o combo',s:[
T('compras','Minhas compras',()=>page({nav:'Mercado',crumbs:[['Mercado','mercado/mercado']],title:'Minhas compras',body:list(row(NOME,{img:CAPA,s:'Combo · 6 itens · Studio Norte',v:'R$ 149,00',go:'combo/usar'}),row('Força em 8 semanas',{img:'forca_male.webp',s:'Curso · Studio Norte',v:'R$ 89,00',go:'mercado/compra'}))}),'O combo é uma compra só na lista.',U),
T('usar','Combo comprado',()=>usar(),['Uma página com tudo, por assunto.','Cada item abre no lugar que já existe: My Fit ou Only Play.'],U),
T('usar-calendario','Programa no calendário',()=>usar({cal:1}),'O botão vira a situação do programa.',U),
T('usar-preparando','Um item preparando',()=>usar({prep:1}),'Os outros itens já podem ser usados.',U),
T('usar-erro','Um item com erro',()=>usar({erro:1}),'O erro fica no item, com nova tentativa.',U)]}]});
})();
