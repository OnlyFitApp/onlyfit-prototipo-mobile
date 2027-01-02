/* Onde você atende (OF-215): o vendedor escolhe os lugares e a compra confere o local antes de cobrar. */
(()=>{
const {iconBtn,page,pad,gap,btn,field,select,search,row,group,chips,h2,text,media,empty,error,loading,sheet,radios,icon}=OF;
const semM=h=>h.replace('padding:0 16px','padding:0').replace('padding:4px 16px 8px','padding:0');
const flds=(...x)=>OF.flds(...x).replace('<div class="fld">','<div class="fld" style="margin:14px 16px 0;padding:0">');
const dentro=(...x)=>OF.flds(...x);
const tabs=s=>OF.tabs(['Detalhes','Entrega','Preço','Página de venda'],s).replace('gap:24px;padding:0 16px','gap:0;padding:0 14px').replace('justify-content:flex-start','justify-content:space-between');
const lixo=`<u style="display:flex;text-decoration:none">${icon('trash')}</u>`;
/* mapa de exemplo: ruas, ponto e raio */
const mapa=(r=62)=>`<div role="img" aria-label="Mapa com o raio atendido" style="position:relative;height:190px;border-radius:16px;overflow:hidden;background:rgb(var(--w)/.07)"><svg viewBox="0 0 340 240" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%"><g fill="none" stroke="currentColor" stroke-opacity=".16"><path stroke-width="9" d="M-10 170C70 150 120 190 200 150S300 90 350 100M120-10C130 60 90 120 130 250"/><path stroke-width="4" d="M-10 60 350 30M-10 110 350 200M50-10 30 250M210-10 240 250M300-10 290 250M-10 215 350 230"/></g><circle cx="170" cy="120" r="${r}" fill="var(--g1)" fill-opacity=".2" stroke="var(--g1)" stroke-width="2"/><circle cx="170" cy="120" r="7" fill="var(--g1)" stroke="#fff" stroke-width="3"/></svg></div>`;
const barra=(pct,v)=>`<div><div style="display:flex;justify-content:space-between;font-size:15px"><span>Distância</span><b>${v}</b></div><div role="slider" aria-label="Distância" aria-valuetext="${v}" style="position:relative;height:36px;margin-top:4px"><i style="position:absolute;left:0;right:0;top:16px;height:4px;border-radius:2px;background:rgb(var(--w)/.16)"></i><i style="position:absolute;left:0;width:${pct}%;top:16px;height:4px;border-radius:2px;background:linear-gradient(90deg,var(--g1),var(--g2))"></i><i style="position:absolute;left:calc(${pct}% - 12px);top:6px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 5px rgba(0,0,0,.35)"></i></div></div>`;

/* ---------- Vendedor ---------- */
const OFERTA='Treino em casa com a Marina',CAPA='funcional_female.webp';
const detalhes=(v='Mundo todo')=>page({title:'Gerenciar oferta',right:iconBtn('more','Mais ações'),top:tabs(0),body:[media(CAPA,{ratio:'4/3'}),flds(field('Nome',OFERTA)),group('',row('Onde você atende',{icon:'mpin',s:v}))],foot:btn('Salvar detalhes')});
const LUG=[['Campinas','Cidade · São Paulo, Brasil'],['Até 15 km de Rua das Palmeiras, 120','São Paulo, SP'],['Portugal','País inteiro']];
const tela=(sel,body='',dis)=>page({title:'Onde você atende',body:[gap(10),radios([['Mundo todo'],['Só em alguns lugares']],sel),body],foot:btn('Salvar',{dis})});
const mundo=()=>tela(0);
const mais=pad(btn('Adicionar lugar',{sec:true,icon:'plus'}));
const semLugar=()=>tela(1,mais,true);
const lugares=()=>tela(1,group('',LUG.map(([t,s])=>row(t,{icon:'mpin',s,right:lixo})))+mais);
const falha=()=>OF.toast(lugares(),'Não foi possível salvar. Tente novamente.');
const nova=()=>sheet(semLugar(),{title:'Adicionar lugar',body:group('',[['País','map'],['Estado ou região','map'],['Cidade','build'],['Distância de um endereço','mpin']].map(([t,i])=>row(t,{icon:i}))).replace('class="zg"','class="zg" style="margin:0;padding:0"')});
const escolha=(t,body,ok='Adicionar',dis)=>sheet(semLugar(),{title:t,body,buttons:btn(ok,{dis})});
const marca=(l,sel)=>`<div style="display:grid;gap:4px">${l.map((t,n)=>OF.check(t,sel.includes(n))).join('')}</div>`;
const paises=()=>escolha('País',[semM(search('Buscar país')),marca(['Brasil','Portugal','Estados Unidos','Argentina','Espanha'],[0,1])],'Adicionar 2 países');
const pais=select('País','Brasil');
const estados=()=>escolha('Estado ou região',[dentro(pais),semM(search('Buscar estado')),marca(['Minas Gerais','Paraná','Rio de Janeiro','São Paulo'],[3])],'Adicionar 1 estado');
const cidades=()=>escolha('Cidade',[dentro(pais),semM(search('Buscar cidade',{value:'Camp'})),marca(['Campinas, SP','Campo Grande, MS','Campina Grande, PB'],[0])],'Adicionar 1 cidade');
const nada=()=>escolha('Cidade',[dentro(pais),semM(search('Buscar cidade',{value:'Xyz'})),empty('Nenhum lugar encontrado')],'Adicionar',true);
const semBusca=()=>escolha('Cidade',[dentro(pais),semM(search('Buscar cidade',{value:'Camp'})),error('Não foi possível buscar')],'Adicionar',true);
const raio=()=>escolha('Distância de um endereço',[dentro(field('Endereço','Rua das Palmeiras, 120, São Paulo')),mapa(),barra(28,'15 km')]);

/* ---------- Frete para outros países ---------- */
const frete=(l)=>page({title:'Entrega do produto',body:[h2('Frete no Brasil'),group('',[row('Todos os estados',{v:'R$ 19,00'}),row('São Paulo',{v:'R$ 12,50'})]),h2('Frete para outros países'),l?group('',[row('Portugal',{v:'R$ 80,00'}),row('Demais países',{v:'R$ 120,00'})]):'',pad(btn('Adicionar país',{sec:true,icon:'plus'}))],foot:btn('Salvar')});
const fretePais=()=>sheet(frete(1),{title:'Frete para Portugal',body:dentro(select('País','Portugal'),field('Valor','R$ 80,00')),buttons:[btn('Salvar'),btn('Remover',{del:true})]});
const fora=()=>page({title:'Entrega',body:[group('',row('Whey Baunilha 900 g',{img:'nutrition-editorial.jpg',s:'1 unidade',chevron:false})),flds(select('País','Portugal'),field('Nome de quem receberá','Marina Duarte'),field('Telefone','+351 911 000 000',{type:'tel'}),field('Endereço','Rua Augusta, 10'),field('Cidade','Lisboa'),field('Região','Lisboa'),field('Código postal','1100-048')),`<div class="cbx" style="margin:12px 16px 0"><div style="display:flex;justify-content:space-between;font-size:15px"><span style="color:var(--mute)">Frete</span><b>R$ 80,00</b></div></div>`],foot:btn('Continuar')});
const semFrete=()=>sheet(fora(),{title:'Este produto não é enviado para Portugal',buttons:[btn('Trocar local'),btn('Falar com o vendedor',{sec:true})]});

/* ---------- Mercado ---------- */
const PR=[['running.jpg','Plano de corrida 10 km','Rafael Moura','R$ 89,00'],[CAPA,OFERTA,'Marina Duarte','R$ 180,00','Atende parte do Brasil'],['nutrition-editorial.jpg','Whey Baunilha 900 g','Studio Norte','R$ 149,90'],['bodybuilding.jpg','Hipertrofia em 8 semanas','Marina Duarte','R$ 149,90']];
const grade=`<div class="mkt"><div class="grid2">${PR.map(([p,n,b,v,a])=>`<button><div class="pic" style="background-image:url(../img/${p});background-size:cover"></div><span class="name">${n}</span><span class="by">${b}</span>${a?`<span class="by">${a}</span>`:''}<span class="price">${v}</span></button>`).join('')}</div></div>`;
const mercado=body=>page({head:search('Buscar no Mercado',{filter:true}),nav:'merc',body});
const vitrine=()=>mercado([gap(8),grade]);
const filtro=()=>sheet(vitrine(),{title:'Filtros',body:[dentro(select('Receber em','Brasil')),`<b style="font-size:14px">Ordenar por</b>`,semM(chips(['Relevância','Mais vendidos','Mais recentes','Menor preço','Maior preço'],0))],buttons:[btn('Ver resultados'),btn('Limpar',{sec:true,dis:true})]});
const filtroPais=()=>sheet(vitrine(),{title:'Receber em',body:[semM(search('Buscar país')),semM(radios([['Brasil'],['Portugal'],['Estados Unidos'],['Argentina']],0))]});
const vazio=()=>mercado(empty('Nenhuma oferta para Portugal','','Trocar país'));

/* ---------- Compra ---------- */
const compra=()=>page({title:'Detalhes',body:[media(CAPA,{ratio:'4/3'}),pad(`<h1 style="font:700 26px Sora,sans-serif">${OFERTA}</h1><p style="color:var(--mute);margin-top:6px">Marina Duarte</p>`),group('',row('Onde atende',{icon:'mpin',s:'Campinas, SP · até 15 km de São Paulo, SP',chevron:false}))],foot:btn('Comprar · R$ 180,00')});
const pede=(body,dis)=>sheet(compra(),{title:'Onde você quer receber?',body,buttons:btn('Continuar',{dis})});
const pedePais=()=>pede(dentro(select('País','Brasil')));
const pedeEstado=()=>pede(dentro(select('País','Brasil'),select('Estado','São Paulo')));
const pedeCidade=()=>pede(dentro(select('País','Brasil'),select('Estado','São Paulo'),select('Cidade','Campinas')));
const pedeEndereco=()=>pede([dentro(field('Endereço ou CEP','Rua Aug',{ph:'Rua e número'})),group('',[row('Rua Augusta, 500',{icon:'mpin',s:'São Paulo, SP',chevron:false}),row('Rua Augusta, 1200',{icon:'mpin',s:'São Paulo, SP',chevron:false})]).replace('class="zg"','class="zg" style="margin:0;padding:0"')],true);
const confere=()=>sheet(compra(),{title:'Onde você quer receber?',body:loading('Conferindo o local')});
const erroLocal=()=>sheet(compra(),{title:'Onde você quer receber?',body:error('Não foi possível conferir o local')});
const nao=()=>sheet(compra(),{title:'Esta oferta não atende Niterói, RJ',text:'Nada foi cobrado.',buttons:[btn('Trocar local'),btn('Falar com o vendedor',{sec:true})]});
const pagar=()=>OF.pay(compra(),{item:OFERTA,price:'R$ 180,00',method:'saved'});

const N='OF-215';
OF.area({id:'atendimento',title:'Onde você atende',groups:[
{g:'Vendedor escolhe os lugares',s:[['oferta','Oferta: onde você atende',N,detalhes],['mundo','Mundo todo',N,mundo],['sem-lugar','Só em alguns lugares: vazio',N,semLugar],['lugares','Só em alguns lugares',N,lugares],['adicionar','Adicionar lugar',N,nova],['paises','Adicionar países',N,paises],['estados','Adicionar estado ou região',N,estados],['cidades','Adicionar cidade',N,cidades],['cidades-vazio','Adicionar cidade: nada encontrado',N,nada],['cidades-erro','Adicionar cidade: erro',N,semBusca],['raio','Distância de um endereço',N,raio],['oferta-lugares','Oferta com lugares',N,()=>detalhes('Campinas, SP e mais 2')],['salvar-erro','Erro ao salvar',N,falha]]},
{g:'Frete para outros países',s:[['frete','Entrega do produto: só Brasil',N,()=>frete()],['frete-paises','Entrega do produto: outros países',N,()=>frete(1)],['frete-pais','Frete de um país',N,fretePais],['endereco-fora','Endereço em outro país',N,fora],['sem-frete','Sem frete para o país',N,semFrete]]},
{g:'Mercado',s:[['mercado','Aviso no cartão',N,vitrine],['filtro','Filtro: receber em',N,filtro],['filtro-pais','Escolher país',N,filtroPais],['mercado-vazio','Nenhuma oferta no país',N,vazio]]},
{g:'Compra',s:[['compra','Detalhe da oferta',N,compra],['pede-pais','Pede o país',N,pedePais],['pede-estado','Pede o estado',N,pedeEstado],['pede-cidade','Pede a cidade',N,pedeCidade],['pede-endereco','Pede o endereço',N,pedeEndereco],['conferindo','Conferindo o local',N,confere],['conferir-erro','Erro ao conferir',N,erroLocal],['nao-atende','Não atende o local',N,nao],['pagar','Atende: pagamento',N,pagar]]}]});
})();
