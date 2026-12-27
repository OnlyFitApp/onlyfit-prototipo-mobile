/* Combo (OF-101): uma oferta, um preço e tudo o que o profissional vende. PROPOSTA, espera aprovação. */
(()=>{
const {iconBtn,page,pad,gap,btn,field,textarea,select,search,row,group,check,chips,h2,text,media,empty,error,sheet,confirm,icon,item,pay}=OF;
const FM='<div class="fld" style="margin:14px 16px 0;padding:0">',flds=(...x)=>OF.flds(...x).replace('<div class="fld">',FM);
const tabs=s=>OF.tabs(['Detalhes','Entrega','Preço','Página de venda'],s).replace('gap:24px;padding:0 16px','gap:0;padding:0 14px').replace('justify-content:flex-start','justify-content:space-between');
const kv=l=>`<div class="cbx" style="margin:12px 16px 0">${l.map(([k,v,b])=>`<div style="display:flex;justify-content:space-between;gap:12px;padding:6px 0;font-size:14.5px"><span style="color:var(--mute)">${k}</span><span style="font-weight:${b?700:500}">${v}</span></div>`).join('')}</div>`;
const mudo=t=>`<span style="color:var(--mute);font-size:14px">${t}</span>`,semM=h=>h.replace('padding:0 16px','padding:0').replace('padding:4px 16px 8px','padding:0');
const lixo=`<u style="display:flex;text-decoration:none">${icon('trash')}</u>`,gira='<span class="kspin" role="progressbar" aria-label="Carregando"></span>';
const NOME='10 km completo',CAPA='running.jpg',PRECO='R$ 890,00',DIG='Preparação 10 km',CAPAD='corrida_female.webp';
/* nome, ícone, tipo, detalhe, imagem */
const CONT=[['Circuito de base','dumb','Treino','45 min'],['Base 10 km','cal','Programa','8 semanas · 24 treinos'],['Plano de 1.900 kcal','salad','Dieta','5 refeições'],['Hidratação no treino longo','list','Protocolo','4 hábitos'],['Corrida do zero','badge','Curso','12 aulas'],['Guia de aquecimento','file','E-book','PDF · 4,2 MB']];
const PROD=[['Whey Baunilha 900 g','box','Suplemento','1 unidade','nutrition-editorial.jpg'],['Kit de elásticos','box','Acessório','2 unidades','training.webp']];
const GRUP=[['Consultoria Performance','steth','Consultoria','3 meses'],['30 dias de corrida','flame','Desafio','Começa em 11/01/2027'],['Turma 10 km','users','Comunidade','Acesso liberado'],['Clube Studio Norte','crown','Clube','3 meses']];
const BLOCOS=[['Conteúdos',CONT],['Produtos',PROD],['Acompanhamento e grupos',GRUP]];
const linha=([t,i,k,d,img],o={})=>row(t,{...(img?{img}:{icon:i}),s:`${k} · ${d}`,...o});
const blocos=f=>BLOCOS.map(([t,l])=>group(t,l.map(i=>linha(i,f(i))))).join('');

/* ---------- Criar ---------- */
const fundo=()=>page({title:'Ofertas',body:group('Ofertas',[row('Consultoria Performance',{s:'Publicada · R$ 320,00 · mensal'}),row('Plano Corrida 10 km',{s:'Rascunho · R$ 89,00'})]),foot:btn('Criar oferta')});
const tipo=()=>sheet(fundo(),{title:'Criar oferta',body:group('',[row('Consultoria',{icon:'steth',s:'Acompanhamento online ou presencial'}),row('Produto avulso',{icon:'dumb',s:'Treino, dieta, protocolo ou produto físico'}),row('Combo',{icon:'box',s:'Vários itens por um preço só'}),row('Cursos e conteúdos',{icon:'badge',s:'Curso, e-book ou planilha'}),row('Comunidade e Desafios',{icon:'users',s:'Grupo ou desafio'})])});
const dados=()=>page({title:'Criar combo',body:flds(select('Categoria','Sem categoria'),field('Nome',NOME),textarea('Descrição','Treino, alimentação, suplementos e acompanhamento até os 10 km.')),foot:btn('Criar')});
const gerir=(s,body,foot)=>page({title:'Gerenciar oferta',right:iconBtn('more','Mais ações'),top:tabs(s),body,foot});
const mais=pad(btn('Adicionar ao combo',{sec:true,icon:'plus'}));
const vazio=()=>gerir(1,empty('Nenhum item no combo','','Adicionar ao combo'));
const um=()=>gerir(1,[h2('Itens do combo',mudo('1 item')),mais,group('',linha(CONT[0],{right:lixo}))],btn('Salvar entrega'));
const itens=(falta)=>gerir(1,[h2('Itens do combo',mudo('12 itens')),mais,blocos(i=>({right:lixo,...(falta&&i===PROD[0]?{s:'<span style="color:var(--red)">Sem estoque · vendas do combo paradas</span>'}:{})}))],btn('Salvar entrega'));
const TIPOS=[['Treino','dumb'],['Programa de treino','cal'],['Dieta','salad'],['Protocolo','list'],['Curso','badge'],['Arquivo','file','E-book, planilha ou PDF'],['Produto físico','box','Suplementos, acessórios e outros'],['Consultoria','steth'],['Desafio','flame'],['Comunidade','users'],['Clube','crown']];
const adicionar=()=>sheet(um(),{title:'Adicionar ao combo',body:group('',TIPOS.map(([t,i,s])=>row(t,{icon:i,s})))});
const escolha=(title,body,o={})=>sheet(um(),{title,body,buttons:btn(o.b||'Adicionar',{dis:o.dis})});
const busca=semM(search('Buscar'));
const marca=l=>`<div style="display:grid;gap:4px">${l.map(([t,d,on])=>check(`${t}<small style="display:block;color:var(--mute)">${d}</small>`,on)).join('')}</div>`;
const escolher=()=>escolha('Programa de treino',[busca,marca([['Base 10 km','8 semanas · 24 treinos',1],['Força para corredores','6 semanas · 12 treinos'],['Retorno após lesão','4 semanas · 8 treinos']])],{b:'Adicionar 1 item'});
/* a mesma folha para os outros tipos */
const LISTAS={treino:['Treino',['Circuito de base','45 min'],['Tiros de 400 m','50 min']],dieta:['Dieta',['Plano de 1.900 kcal','5 refeições'],['Plano de 2.400 kcal','6 refeições']],protocolo:['Protocolo',['Hidratação no treino longo','4 hábitos'],['Sono do corredor','3 hábitos']],curso:['Curso',['Corrida do zero','12 aulas'],['Técnica de corrida','8 aulas']],desafio:['Desafio',['30 dias de corrida','Começa em 11/01/2027'],['Semana do core','Começa em 01/02/2027']],comunidade:['Comunidade',['Turma 10 km','128 pessoas'],['Corredores de Campinas','64 pessoas']]};
const lista=([t,a,b])=>escolha(t,[busca,marca([[...a,1],b])],{b:'Adicionar 1 item'});
const semItens=()=>escolha('Programa de treino',empty('Nenhum programa publicado','','Criar programa'),{dis:true});
const falha=()=>escolha('Programa de treino',error(),{dis:true});
const produtos=()=>escolha('Produto físico',[busca,marca([['Whey Baunilha 900 g','Suplemento · 18 em estoque',1],['Kit de elásticos','Acessório · 40 em estoque',1],['Camiseta Studio Norte M','Vestuário · 6 em estoque']])],{b:'Adicionar 2 itens'});
const quantidade=()=>sheet(itens(),{title:'Kit de elásticos',body:flds(field('Unidades por combo','2',{type:'number',hint:'40 em estoque · dá para vender 20 combos'})).replace('margin:14px 16px 0','margin:0'),buttons:btn('Salvar')});
const duracao=()=>sheet(itens(),{title:'Consultoria Performance',body:[`<b style="font-size:14px">Tempo incluso no combo</b>`,semM(chips(['1 mês','3 meses','6 meses','12 meses'],1)),`<p style="color:var(--mute);font-size:14px;margin:0">Termina sozinha, sem nova cobrança.</p>`],buttons:btn('Salvar')});
const remover=()=>confirm(itens(),{title:'Remover "Guia de aquecimento"?',text:'Quem já comprou continua com este item.',ok:'Remover'});
const preco=()=>gerir(2,[h2('Preço'),flds(field('Cliente paga',PRECO),field('Você recebe no cartão','R$ 748,60')),text('Pagamento único. O frete é cobrado à parte.')],btn('Salvar preço'));
const falta=()=>sheet(um(),{title:'O que falta para publicar',body:`<div class="zb">${row('Capa',{icon:'check',chevron:false})}${row('Detalhes e preço',{icon:'check',chevron:false})}${item('Itens',{sub:'O combo precisa de pelo menos 2 itens.',actions:[['Adicionar ao combo']]})}</div>`,buttons:btn('Publicar oferta',{dis:true})});
const pronto=()=>sheet(itens(),{title:'Oferta pronta para publicar',body:`<div class="zb">${['Capa','Detalhes e preço'].map(t=>row(t,{icon:'check',chevron:false})).join('')}${row('Itens',{icon:'check',s:'12 itens',chevron:false})}</div>`,buttons:btn('Publicar oferta')});

/* ---------- Vender ---------- */
const topo=(n,c,d)=>[media(c,{ratio:'4/3'}),pad(`<h1 style="font:700 26px Sora,sans-serif">${n}</h1><p style="color:var(--mute);margin-top:6px">Combo · Studio Norte</p>${d?`<p style="margin-top:12px;line-height:1.5">${d}</p>`:''}`)];
const venda=(o={})=>page({title:'Detalhes',body:[...topo(NOME,CAPA,'Treino, alimentação, suplementos e acompanhamento até os 10 km.'),gap(12),h2('O que está incluso',mudo('12 itens')),blocos(i=>({chevron:false,tag:o.tem&&(i===CONT[1]||i===GRUP[3])?'Você já tem':o.esg&&i===PROD[0]?'Esgotado':''})),kv([['Preço',PRECO,1],['Pagamento','Único'],['Frete','Calculado na entrega']])],foot:o.foot||btn(`Comprar · ${PRECO}`)});
const digital=()=>page({title:'Detalhes',body:[...topo(DIG,CAPAD,'Tudo para correr seus primeiros 10 km.'),gap(12),h2('O que está incluso',mudo('6 itens')),group('',CONT.map(i=>linha(i,{chevron:false}))),kv([['Preço','R$ 149,00',1],['Pagamento','Único']])],foot:btn('Comprar · R$ 149,00')});
const etapa=n=>`<div style="display:flex;gap:6px;padding:4px 16px 0" role="progressbar" aria-valuenow="${n}" aria-valuemax="3">${[1,2,3].map(i=>`<i style="flex:1;height:4px;border-radius:2px;background:${i<=n?'linear-gradient(90deg,var(--g1),var(--g2))':'rgb(var(--w)/.12)'}"></i>`).join('')}</div>`;
const entrega=()=>page({title:'Entrega',body:[etapa(1),group('',PROD.map(i=>linha(i,{chevron:false}))),gap(6),chips(['Receber','Retirar'],0),flds(field('Nome de quem receberá','Marina Duarte'),field('Telefone','(11) 90000-0000',{type:'tel'}),field('Endereço completo','Rua das Palmeiras, 120'),field('Cidade','Campinas'),field('UF','SP'),field('CEP','13000-000')),kv([['Frete','R$ 18,00'],['Prazo','Até 7 dias']])],foot:btn('Continuar')});
const termo=()=>page({title:'Consultoria',body:[etapa(2),group('',linha(GRUP[0],{chevron:false})),h2('Dados que o profissional vai ver'),text('Treino, dieta, protocolos e saúde'),`<div style="padding:0 16px;margin-top:18px;display:grid;gap:4px">${check('Li e aceito o contrato de consultoria.',true)}${check('Autorizo o acesso aos dados listados acima.',true)}</div>`],foot:btn('Continuar')});
const resumo=()=>page({title:'Pagamento',body:[etapa(3),group('',row(NOME,{img:CAPA,s:'Combo · 12 itens',chevron:false})),kv([['Combo',PRECO],['Frete','R$ 18,00'],['Total','R$ 908,00',1]]),group('Entrega',row('Marina Duarte',{s:'Rua das Palmeiras, 120, Campinas, SP',chevron:false}))],foot:btn('Escolher pagamento')});
const pagar=()=>pay(resumo(),{item:NOME,price:'R$ 908,00',method:'saved'});

/* ---------- Usar ---------- */
const usar=(o={})=>page({title:NOME,body:[...topo(NOME,CAPA),
 group('Entrega',row(o.ent?'Entregue em 04/01/2027':'Em separação',{icon:o.ent?'check':'box',s:'Whey Baunilha 900 g · 2 kits de elásticos'})),
 group('Acompanhamento e grupos',GRUP.map((i,n)=>linha(i,{s:n===0?(o.fim?'Consultoria · Encerrada em 27/03/2027':'Consultoria · até 27/03/2027'):n===3?(o.fim?'Clube · Encerrado em 27/03/2027':'Clube · até 27/03/2027'):`${i[2]} · ${n===1&&o.fim?'Concluído':i[3]}`}))),
 group('Treino',[linha(CONT[0]),o.prep?row('Base 10 km',{icon:'cal',s:'Preparando seu programa',right:gira}):o.erro?item('Base 10 km',{sub:'Não foi possível preparar o programa.',actions:[['Tentar novamente']]}):linha(CONT[1])]),
 o.prep||o.erro?'':pad(btn(o.cal?'No seu calendário':'Adicionar ao meu calendário',{icon:o.cal?'check':'cal',sec:o.cal})),
 group('Dieta',linha(CONT[2])),group('Protocolos',linha(CONT[3])),group('Cursos',linha(CONT[4])),group('Arquivos',linha(CONT[5]))]});
const compras=()=>page({title:'Minhas compras',body:[search('Buscar compra'),group('',[row(NOME,{img:CAPA,s:'Combo · 12 itens · Studio Norte'}),row('Força em casa',{img:'forca_male.webp',s:'Curso · Studio Norte'})])]});

const N='proposta OF-101';
OF.area({id:'combo',title:'Combo: vários itens em uma oferta',groups:[
{g:'Criar o combo',s:[['tipo','Criar oferta: com Combo',N,tipo],['dados','Nome e descrição',N,dados],['vazio','Entrega: combo vazio',N,vazio],['adicionar','Adicionar ao combo: todos os tipos',N,adicionar],['escolher','Escolher programas',N,escolher],...Object.entries(LISTAS).map(([k,l])=>[`escolher-${k}`,`Escolher: ${l[0]}`,N,()=>lista(l)]),['escolher-vazio','Escolher programas: vazio',N,semItens],['escolher-erro','Escolher programas: erro',N,falha],['produtos','Escolher produtos físicos',N,produtos],['itens','Entrega: itens do combo',N,()=>itens()],['quantidade','Produto: unidades por combo',N,quantidade],['duracao','Consultoria ou Clube: tempo incluso',N,duracao],['remover','Remover item',N,remover],['sem-estoque','Produto sem estoque',N,()=>itens(1)],['preco','Preço do combo',N,preco],['falta','Publicar: falta item',N,falta],['pronto','Publicar: pronto',N,pronto]]},
{g:'Página de venda',s:[['venda','O que está incluso',N,()=>venda()],['venda-digital','Combo só com conteúdos',N,digital],['venda-ja-tem','A pessoa já tem um item',N,()=>venda({tem:1})],['venda-esgotado','Produto esgotado',N,()=>venda({esg:1,foot:btn('Combo esgotado',{dis:true})})],['venda-fora-do-app','Venda indisponível no app',N,()=>venda({foot:btn('Compra não disponível pelo app',{dis:true})})]]},
{g:'Comprar',s:[['entrega','1. Entrega dos produtos',N,entrega],['termo','2. Termo da consultoria',N,termo],['resumo','3. Resumo',N,resumo],['pagar','3. Pagamento',N,pagar]]},
{g:'Usar o combo',s:[['compras','Minhas compras',N,compras],['usar','Combo comprado',N,()=>usar()],['usar-calendario','Programa no calendário',N,()=>usar({cal:1})],['usar-entregue','Produtos entregues',N,()=>usar({cal:1,ent:1})],['usar-encerrado','Consultoria e Clube encerrados',N,()=>usar({cal:1,ent:1,fim:1})],['usar-preparando','Um item preparando',N,()=>usar({prep:1})],['usar-erro','Um item com erro',N,()=>usar({erro:1})]]}]});
})();
