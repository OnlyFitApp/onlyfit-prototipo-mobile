/* Onde você atende (OF-215): o vendedor escolhe os lugares e a compra confere o local antes de cobrar. PROPOSTA. */
(()=>{
const {btn,row,list,card,ib,modal,kv,form,field,two,page,check,select,search,opts,empty,note}=W;
const T=(id,t,h,fica,o={})=>({id,t,h,fica:[].concat(fica),refs:[],hoje:[o.hoje||'A oferta é vendida para qualquer lugar e ninguém confere o local antes de cobrar.'],rota:o.rota||'/negocios/:id?ferramenta=ofertas',arq:o.arq||'src/pages/management/offering/OfferingDetail.tsx'});
const M={rota:'/mercado',arq:'src/pages/Market.tsx'},C={rota:'/mercado',arq:'src/components/payments/OfferCheckoutDialog.tsx'},F={arq:'src/pages/management/offering/physical/PhysicalProductsSection.tsx',hoje:'O produto físico só é enviado para o Brasil.'};
const A='atendimento/',NOME='Treino em casa com a Marina',CAPA='funcional_female.webp';
const mapa=`<div role="img" aria-label="Mapa com o raio atendido" style="height:260px;border-radius:var(--r-k);overflow:hidden;background:var(--card2)"><svg viewBox="0 0 560 260" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%"><g fill="none" stroke="currentColor" stroke-opacity=".16"><path stroke-width="10" d="M-10 190C120 160 200 210 330 160S480 90 570 110M200-10C220 70 150 130 220 270"/><path stroke-width="4" d="M-10 60 570 30M-10 120 570 220M80-10 50 270M350-10 400 270M500-10 480 270"/></g><circle cx="280" cy="130" r="74" fill="var(--g1)" fill-opacity=".2" stroke="var(--g1)" stroke-width="2"/><circle cx="280" cy="130" r="7" fill="var(--g1)" stroke="#fff" stroke-width="3"/></svg></div>`;
const LUG=[['Campinas','Cidade · São Paulo, Brasil'],['Até 15 km de Rua das Palmeiras, 120','São Paulo, SP'],['Portugal','País inteiro']];
const area=(n,o={})=>W.oferta('Apresentação',[card('Onde você atende',[opts([['Mundo todo','','compass',A+'mundo'],['Só em alguns lugares','','mpin',A+'sem-lugar']],n,220),...(n?[o.cheia?LUG.map(([t,s])=>row(t,{icon:'mpin',s,right:ib('trash','Remover '+t,{go:A+'sem-lugar'})})):'',`<div style="margin-top:14px">${btn('Adicionar lugar',{icon:'plus',go:A+'adicionar'})}</div>`]:[])]),o.erro?note('Não foi possível salvar. Tente novamente.',{k:'er'}):'',`<div class="acts" style="justify-content:flex-end">${btn('Salvar',{p:1,dis:n&&!o.cheia,go:A+(n?'lugares':'mundo')})}</div>`],{nome:NOME,tipo:'Consultoria · pagamento único',over:o.over});
const TP=[['País','map','paises'],['Estado ou região','map','estados'],['Cidade','build','cidades'],['Distância de um endereço','mpin','raio']];
const jan=(t,body,ok,dis)=>area(1,{over:modal({title:t,back:'<',body:[].concat(body),buttons:[btn('Cancelar',{go:'<'}),btn(ok||'Adicionar',{p:1,go:A+'lugares',dis})]})});
const marca=(l,s)=>`<div style="display:grid;gap:10px">${l.map((t,n)=>check(t,s.includes(n))).join('')}</div>`;
const pais=select('País','Brasil');
const frete=(l,over)=>W.oferta('Conteúdo',[card('Frete no Brasil',[row('Todos os estados',{v:'R$ 19,00'}),row('São Paulo',{v:'R$ 12,50'})],{flush:1}),card('Frete para outros países',l?[row('Portugal',{v:'R$ 80,00',go:A+'frete-pais'}),row('Demais países',{v:'R$ 120,00',go:A+'frete-pais'})]:empty('Só enviado no Brasil'),{flush:l,right:btn('Adicionar país',{s:1,icon:'plus',go:A+'frete-pais'})})],{nome:'Whey Baunilha 900 g',tipo:'Produto físico',over});
const PR=[['Plano de corrida 10 km','running.jpg','Rafael Moura','R$ 89,00'],[NOME,CAPA,'Marina Duarte · Atende parte do Brasil','R$ 180,00'],['Whey Baunilha 900 g','nutrition-editorial.jpg','Studio Norte','R$ 149,90'],['Hipertrofia em 8 semanas','bodybuilding.jpg','Marina Duarte','R$ 149,90']];
const merc=(p,vazio,over)=>page({nav:'Mercado',title:'Mercado',body:[W.bar(search('Buscar no Mercado'),`<button class="ch" data-go="${A}pais">${W.ic('mpin')} ${p}</button>`),vazio?empty('Nenhuma oferta para '+p,'',btn('Trocar país',{go:A+'pais'})):W.grid(PR.map(([t,img,s,price])=>W.tile(t,{img,s,price,go:A+'oferta'})))],over});
const ofe=over=>page({nav:'Mercado',crumbs:[['Mercado',A+'mercado']],title:NOME,sub:'Marina Duarte',body:[`<div role="img" aria-label="${NOME}" style="aspect-ratio:16/9;border-radius:var(--r-k);background:center/cover;background-image:${W.IMG(CAPA)}"></div>`],aside:[card('',['<p class="big num">R$ 180,00</p>',btn('Comprar',{p:1,full:1,go:A+'cidade'})]),card('Onde atende',[row('Campinas, SP',{icon:'mpin'}),row('Até 15 km de São Paulo, SP',{icon:'mpin'})],{flush:1})],over});
const pede=(body,o={})=>ofe(modal({title:'Onde você quer receber?',back:'<',body:form(...body),buttons:o.sem?[]:[btn('Cancelar',{go:'<'}),btn('Continuar',{p:1,go:A+'pagamento',dis:o.dis})]}));
const Br=select('País','Brasil'),Uf=select('Estado','São Paulo');
W.area({id:'atendimento',title:'Onde você atende',groups:[
{g:'Vendedor escolhe os lugares',s:[
T('mundo','Mundo todo',()=>area(0),'É a opção de toda oferta nova e das já publicadas.'),
T('sem-lugar','Só em alguns lugares: vazio',()=>area(1),'Salvar só libera com um lugar escolhido.'),
T('lugares','Só em alguns lugares',()=>area(1,{cheia:1}),'Países, estados, cidades e distância podem ser misturados.'),
T('adicionar','Adicionar lugar',()=>area(1,{over:modal({title:'Adicionar lugar',back:'<',body:TP.map(([t,i,g])=>row(t,{icon:i,go:A+g})),buttons:[btn('Cancelar',{go:'<'})]})}),'Um tipo de lugar por vez.'),
T('paises','Adicionar países',()=>jan('País',[search('Buscar país'),marca(['Brasil','Portugal','Estados Unidos','Argentina','Espanha'],[0,1])],'Adicionar 2 países'),'Dá para marcar vários de uma vez.'),
T('estados','Adicionar estado ou região',()=>jan('Estado ou região',[form(pais),search('Buscar estado'),marca(['Minas Gerais','Paraná','Rio de Janeiro','São Paulo'],[3])],'Adicionar 1 estado'),'Fora do Brasil, a busca traz as regiões do país.'),
T('cidades','Adicionar cidade',()=>jan('Cidade',[form(pais),search('Buscar cidade','Camp'),marca(['Campinas, SP','Campo Grande, MS','Campina Grande, PB'],[0])],'Adicionar 1 cidade'),'A lista aparece ao digitar.'),
T('cidades-vazio','Adicionar cidade: nada encontrado',()=>jan('Cidade',[form(pais),search('Buscar cidade','Xyz'),empty('Nenhum lugar encontrado')],0,1),'A busca continua na tela.'),
T('raio','Distância de um endereço',()=>jan('Distância de um endereço',[form(field('Endereço','Rua das Palmeiras, 120, São Paulo'),field('Distância em km','15',{type:'number'})),mapa]),'O mapa mostra até onde vai.'),
T('salvar-erro','Erro ao salvar',()=>area(1,{cheia:1,erro:1}),'Os lugares escolhidos continuam na tela.')]},
{g:'Frete para outros países',s:[
T('frete','Só Brasil',()=>frete(0),'Sem valor cadastrado, o produto não é enviado para fora.',F),
T('frete-paises','Outros países',()=>frete(1),'Um valor por país e um para os demais.',F),
T('frete-pais','Frete de um país',()=>frete(1,modal({title:'Frete para Portugal',back:'<',body:form(select('País','Portugal'),field('Valor','80,00',{pre:'R$'})),buttons:[btn('Remover',{d:1,go:A+'frete'}),btn('Salvar',{p:1,go:A+'frete-paises'})]})),'País e valor.',F),
T('endereco-fora','Endereço em outro país',()=>W.flow({title:'Comprar produto',steps:['Entrega','Pagamento'],step:0,exit:A+'mercado',actions:btn('Continuar',{p:1,go:A+'pagamento'}),lead:'Entrega',body:card('',form(select('País','Portugal'),two(field('Nome','Marina Duarte'),field('Telefone','+351 911 000 000')),field('Endereço','Rua Augusta, 10'),two(field('Cidade','Lisboa'),field('Região','Lisboa')),field('Código postal','1100-048'))),aside:card('Resumo',kv([['Whey Baunilha 900 g','R$ 149,90'],['Frete','R$ 80,00'],['Total','R$ 229,90',1]]))}),'O endereço muda com o país; no Brasil, continua com CEP e estado.',{...C})]},
{g:'Mercado',s:[
T('mercado','Aviso no cartão',()=>merc('Brasil'),'Oferta que atende só parte do país traz o aviso; a que não atende o país não aparece.',M),
T('pais','Trocar o país',()=>merc('Brasil',0,modal({title:'Receber em',back:'<',body:[search('Buscar país'),opts([['Brasil','','',A+'mercado'],['Portugal','','',A+'mercado-vazio'],['Estados Unidos'],['Argentina']],0)]})),'O país vem do local salvo ou do perfil.',M),
T('mercado-vazio','Nenhuma oferta no país',()=>merc('Portugal',1),'A saída é trocar o país.',M)]},
{g:'Compra',s:[
T('oferta','Detalhe da oferta',()=>ofe(),'Os lugares aparecem antes da compra.',C),
T('cidade','Pede o que falta',()=>pede([Br,Uf,select('Cidade','Campinas')]),'Só aparece o que falta: país, estado, cidade ou endereço.',C),
T('endereco','Pede o endereço',()=>pede([field('Endereço ou CEP','Rua Augusta, 500, São Paulo')]),'Só para oferta com distância.',C),
T('conferir-erro','Erro ao conferir',()=>pede([Br,Uf,select('Cidade','Campinas'),note('Não foi possível conferir o local. Tente novamente.',{k:'er'})]),'Nada é cobrado sem conferir.',C),
T('nao-atende','Não atende o local',()=>ofe(modal({title:'Esta oferta não atende Niterói, RJ',back:'<',body:'<p>Nada foi cobrado.</p>',buttons:[btn('Falar com o vendedor',{go:'mensagens/mensagens'}),btn('Trocar local',{p:1,go:A+'cidade'})]})),'Duas saídas: trocar o local ou falar com o vendedor.',C),
T('pagamento','Atende: pagamento',()=>W.flow({title:'Comprar',steps:['Local','Pagamento'],step:1,exit:A+'oferta',lead:'Pagamento',body:card('Forma de pagamento',form(opts([['Cartão','Crédito','card'],['Pix','Aprovação na hora','pix']],0,150),btn('Pagar R$ 180,00',{p:1,full:1}))),aside:card('Resumo',[row(NOME,{img:CAPA,s:'Campinas, SP'}),kv([['Total','R$ 180,00',1]])])}),'O local fica gravado na compra.',C)]}]});
})();
