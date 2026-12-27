/* Combo (OF-101): uma oferta, um preço e vários conteúdos. PROPOSTA, espera aprovação. */
(()=>{
const {bar,iconBtn,page,pad,btn,field,textarea,select,search,row,group,check,h2,text,media,empty,loading,error,sheet,confirm,icon,item}=OF;
const FM='<div class="fld" style="margin:14px 16px 0;padding:0">',flds=(...x)=>OF.flds(...x).replace('<div class="fld">',FM);
const tabs=s=>OF.tabs(['Detalhes','Entrega','Preço','Página de venda'],s).replace('gap:24px;padding:0 16px','gap:0;padding:0 14px').replace('justify-content:flex-start','justify-content:space-between');
const kv=l=>`<div class="cbx" style="margin:12px 16px 0">${l.map(([k,v,b])=>`<div style="display:flex;justify-content:space-between;gap:12px;padding:6px 0;font-size:14.5px"><span style="color:var(--mute)">${k}</span><span style="font-weight:${b?700:500}">${v}</span></div>`).join('')}</div>`;
const lixo=`<u style="display:flex;text-decoration:none">${icon('trash')}</u>`;
const NOME='Preparação 10 km',CAPA='corrida_female.webp';
/* nome, ícone, tipo na lista, detalhe */
const ITENS=[['Circuito de base','dumb','Treino','45 min'],['Base 10 km','cal','Programa de treino','8 semanas · 24 treinos'],['Plano de 1.900 kcal','salad','Dieta','5 refeições'],['Hidratação no treino longo','list','Protocolo','4 hábitos'],['Corrida do zero','badge','Curso','12 aulas'],['Guia de aquecimento','file','Arquivo','PDF · 4,2 MB']];
const linha=([t,i,k,d],o={})=>row(t,{icon:i,s:`${k} · ${d}`,...o});

/* ---------- Criar ---------- */
const fundo=()=>page({title:'Ofertas',body:group('Ofertas',[row('Consultoria Performance',{s:'Publicada · R$ 320,00 · mensal'}),row('Plano Corrida 10 km',{s:'Rascunho · R$ 89,00'})]),foot:btn('Criar oferta')});
const tipo=()=>sheet(fundo(),{title:'Criar oferta',body:group('',[row('Consultoria',{icon:'steth',s:'Acompanhamento online ou presencial'}),row('Produto avulso',{icon:'dumb',s:'Treino, dieta, protocolo ou produto físico'}),row('Combo',{icon:'box',s:'Vários conteúdos por um preço só'}),row('Cursos e conteúdos',{icon:'badge',s:'Curso, e-book ou planilha'}),row('Comunidade e Desafios',{icon:'users',s:'Grupo ou desafio'})])});
const dados=()=>page({title:'Criar combo',body:flds(select('Categoria','Sem categoria'),field('Nome',NOME),textarea('Descrição','Tudo para correr seus primeiros 10 km.')),foot:btn('Criar')});
const gerir=(s,body,foot)=>page({title:'Gerenciar oferta',right:iconBtn('more','Mais ações'),top:tabs(s),body,foot});
const vazio=()=>gerir(1,empty('Nenhum conteúdo no combo','','Adicionar ao combo'));
const lista=(n=6)=>gerir(1,[h2('Conteúdo do combo',`<span style="color:var(--mute);font-size:14px">${n} ${n>1?'itens':'item'}</span>`),group('',ITENS.slice(0,n).map(i=>linha(i,{right:lixo}))),pad(btn('Adicionar ao combo',{sec:true,icon:'plus'}))],btn('Salvar entrega'));
const adicionar=()=>sheet(lista(1),{title:'Adicionar ao combo',body:group('',[['Treino','dumb'],['Programa de treino','cal'],['Dieta','salad'],['Protocolo','list'],['Curso','badge'],['Arquivo','file']].map(([t,i])=>row(t,{icon:i})))});
const escolha=(body,o={})=>sheet(lista(1),{title:'Programa de treino',body,buttons:btn(o.b||'Adicionar',{dis:o.dis})});
const busca=search('Buscar').replace('padding:4px 16px 8px','padding:0');
const escolher=()=>escolha([busca,`<div style="display:grid;gap:4px">${[['Base 10 km','8 semanas · 24 treinos',1],['Força para corredores','6 semanas · 12 treinos'],['Retorno após lesão','4 semanas · 8 treinos']].map(([t,d,on])=>check(`${t}<small style="display:block;color:var(--mute)">${d}</small>`,on)).join('')}</div>`],{b:'Adicionar 1 item'});
const semItens=()=>escolha(empty('Nenhum programa publicado','','Criar programa'),{dis:true});
const falha=()=>escolha(error(),{dis:true});
const remover=()=>confirm(lista(),{title:'Remover "Guia de aquecimento"?',text:'Quem já comprou continua com este item.',ok:'Remover'});
const preco=()=>gerir(2,[h2('Preço'),flds(field('Cliente paga','R$ 149,00'),field('Você recebe no cartão','R$ 126,40')),text('Pagamento único')],btn('Salvar preço'));
const falta=()=>sheet(lista(1),{title:'O que falta para publicar',body:`<div class="zb">${row('Capa',{icon:'check',chevron:false})}${row('Detalhes e preço',{icon:'check',chevron:false})}${item('Conteúdo',{sub:'O combo precisa de pelo menos 2 itens.',actions:[['Adicionar ao combo']]})}</div>`,buttons:btn('Publicar oferta',{dis:true})});
const pronto=()=>sheet(lista(),{title:'Oferta pronta para publicar',body:`<div class="zb">${['Capa','Detalhes e preço'].map(t=>row(t,{icon:'check',chevron:false})).join('')}${row('Conteúdo',{icon:'check',s:'6 itens',chevron:false})}</div>`,buttons:btn('Publicar oferta')});

/* ---------- Página de venda ---------- */
const venda=(tem)=>page({title:'Detalhes',body:[media(CAPA,{ratio:'4/3'}),pad(`<h1 style="font:700 26px Sora,sans-serif">${NOME}</h1><p style="color:var(--mute);margin-top:6px">Combo · Studio Norte</p><p style="margin-top:12px;line-height:1.5">Tudo para correr seus primeiros 10 km.</p>`),OF.gap(12),h2('O que está incluso',`<span style="color:var(--mute);font-size:14px">6 itens</span>`),group('',ITENS.map((i,n)=>linha(i,{chevron:false,tag:tem&&n===1?'Você já tem':''}))),kv([['Preço','R$ 149,00',1],['Pagamento','Único']])],foot:btn('Comprar · R$ 149,00')});

/* ---------- Usar ---------- */
const topo=[media(CAPA,{ratio:'4/3'}),pad(`<h1 style="font:700 24px Sora,sans-serif">${NOME}</h1><p style="color:var(--mute);margin-top:4px">Combo · Studio Norte</p>`)];
const usar=(o={})=>page({title:NOME,body:[...topo,
 group('Treino',[linha(ITENS[0]),o.prep?row('Base 10 km',{icon:'cal',s:'Preparando seu programa',right:'<span class="kspin" role="progressbar" aria-label="Carregando"></span>'}):o.erro?item('Base 10 km',{sub:'Não foi possível preparar o programa.',actions:[['Tentar novamente']]}):linha(ITENS[1])]),
 o.prep||o.erro?'':pad(btn(o.cal?'No seu calendário':'Adicionar ao meu calendário',{icon:o.cal?'check':'cal',sec:o.cal})),
 group('Dieta',linha(ITENS[2])),group('Protocolos',linha(ITENS[3])),group('Cursos',linha(ITENS[4])),group('Arquivos',linha(ITENS[5]))]});
const compras=()=>page({title:'Minhas compras',body:[search('Buscar compra'),group('',[row(NOME,{img:CAPA,s:'Combo · 6 itens · Studio Norte'}),row('Força em casa',{img:'forca_male.webp',s:'Curso · Studio Norte'})])]});

const N='proposta OF-101';
OF.area({id:'combo',title:'Combo: vários conteúdos em uma oferta',groups:[
{g:'Criar o combo',s:[['tipo','Criar oferta: com Combo',N,tipo],['dados','Nome e descrição',N,dados],['vazio','Entrega: combo vazio',N,vazio],['adicionar','Adicionar ao combo',N,adicionar],['escolher','Escolher itens',N,escolher],['escolher-vazio','Escolher itens: vazio',N,semItens],['escolher-erro','Escolher itens: erro',N,falha],['itens','Entrega: itens do combo',N,()=>lista()],['remover','Remover item',N,remover],['preco','Preço do combo',N,preco],['falta','Publicar: falta item',N,falta],['pronto','Publicar: pronto',N,pronto]]},
{g:'Página de venda',s:[['venda','O que está incluso',N,()=>venda()],['venda-ja-tem','A pessoa já tem um item',N,()=>venda(1)]]},
{g:'Usar o combo',s:[['compras','Minhas compras',N,compras],['usar','Combo comprado',N,()=>usar()],['usar-calendario','Programa no calendário',N,()=>usar({cal:1})],['usar-preparando','Um item preparando',N,()=>usar({prep:1})],['usar-erro','Um item com erro',N,()=>usar({erro:1})]]}]});
})();
