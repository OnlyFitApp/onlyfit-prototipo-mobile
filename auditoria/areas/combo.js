/* Combo (OF-101): uma oferta, um preço e tudo o que o profissional vende. PROPOSTA, espera aprovação. */
(()=>{
const {iconBtn,page,pad,gap,btn,field,textarea,select,search,row,group,check,chips,h2,text,media,empty,error,sheet,confirm,icon,item,pay}=OF;
const FM='<div class="fld" style="margin:14px 16px 0;padding:0">',flds=(...x)=>OF.flds(...x).replace('<div class="fld">',FM);
const tabs=s=>OF.tabs(['Detalhes','Entrega','Preço','Página de venda'],s).replace('gap:24px;padding:0 16px','gap:0;padding:0 14px').replace('justify-content:flex-start','justify-content:space-between');
const kv=l=>`<div class="cbx" style="margin:12px 16px 0">${l.map(([k,v,b])=>`<div style="display:flex;justify-content:space-between;gap:12px;padding:6px 0;font-size:14.5px"><span style="color:var(--mute)">${k}</span><span style="font-weight:${b?700:500}">${v}</span></div>`).join('')}</div>`;
const mudo=t=>`<span style="color:var(--mute);font-size:14px">${t}</span>`,semM=h=>h.replace('padding:0 16px','padding:0').replace('padding:4px 16px 8px','padding:0');
const lixo=`<u style="display:flex;text-decoration:none">${icon('trash')}</u>`,gira='<span class="kspin" role="progressbar" aria-label="Carregando"></span>';
const INS='Comece pelo curso e treine de segunda a sexta. Beba água antes de cada treino e guarde um dia livre para descansar. Em caso de dor, pare e me chame no chat.';
const NOME='10 km completo',CAPA='running.jpg',PRECO='R$ 890,00',DIG='Preparação 10 km',CAPAD='corrida_female.webp';
/* nome, ícone, tipo, detalhe, imagem */
const CONT=[['Circuito de base','dumb','Treino','45 min'],['Base 10 km','cal','Programa','8 semanas · 24 treinos'],['Plano de 1.900 kcal','salad','Dieta','5 refeições'],['Hidratação no treino longo','list','Protocolo','4 hábitos'],['Corrida do zero','vid','Curso','12 aulas'],['Guia de aquecimento','file','E-book','PDF · 4,2 MB']];
const PROD=[['Whey Baunilha 900 g','box','Suplemento','1 unidade','nutrition-editorial.jpg'],['Kit de elásticos','box','Acessório','2 unidades','training.webp']];
const GRUP=[['Consultoria Performance','steth','Consultoria','3 meses'],['30 dias de corrida','flame','Desafio','Começa em 11/01/2027'],['Turma 10 km','users','Comunidade','Acesso liberado'],['Clube Studio Norte','crown','Clube','3 meses']];
const BLOCOS=[['Conteúdos',CONT],['Produtos',PROD],['Acompanhamento e grupos',GRUP]];
const linha=([t,i,k,d,img],o={})=>row(t,{...(img?{img}:{icon:i}),s:`${k} · ${d}`,...o});
const blocos=f=>BLOCOS.map(([t,l])=>group(t,l.map(i=>linha(i,f(i))))).join('');

/* ---------- Criar ---------- */
const fundo=()=>page({title:'Ofertas',body:group('Ofertas',[row('Consultoria Performance',{s:'Publicada · R$ 320,00 · mensal'}),row('Plano Corrida 10 km',{s:'Rascunho · R$ 89,00'})]),foot:btn('Criar oferta')});
const tipo=()=>sheet(fundo(),{title:'Criar oferta',body:group('',[row('Consultoria',{icon:'steth',s:'Acompanhamento online ou presencial'}),row('Produto avulso',{icon:'dumb',s:'Treino, dieta, protocolo ou produto físico'}),row('Combo',{icon:'box',s:'Vários itens por um preço só'}),row('Cursos e conteúdos',{icon:'badge',s:'Curso, e-book ou planilha'}),row('Comunidade e Desafios',{icon:'users',s:'Grupo ou desafio'})])});
const dados=()=>page({title:'Criar combo',body:flds(select('Categoria','Sem categoria'),field('Nome',NOME),textarea('Descrição','Treino, alimentação, suplementos e acompanhamento até os 10 km.'),textarea('Instruções para quem comprar (opcional)',INS)),foot:btn('Criar')});
const editar=()=>gerir(0,[media(CAPA,{ratio:'4/3'}),pad(btn('Trocar capa',{sec:true})),flds(field('Nome',NOME),textarea('Descrição','Treino, alimentação, suplementos e acompanhamento até os 10 km.'),textarea('Instruções para quem comprar (opcional)',INS))],btn('Salvar detalhes'));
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

/* ---------- Usar ----------
   Cada tipo tem três momentos: 0 comprou, 1 usando, 2 terminou. [situação, ação].
   Treino, programa, dieta e protocolo não têm ação na linha: abrem inteiros, como na Biblioteca. */
const USO={Curso:[['12 aulas','Assistir'],['Aula 4 de 12','Continuar'],['Concluído','Rever']],
Treino:[['45 min'],['Ter e qui · hoje'],['Feito 8 vezes']],
Programa:[['8 semanas · 24 treinos'],['Semana 2 de 8'],['Concluído']],
Dieta:[['5 refeições'],['Em uso'],['Usada até 27/03/2027']],
Protocolo:[['4 hábitos'],['3 de 4 feitos hoje'],['Concluído']],
'E-book':[['PDF · 4,2 MB','Ler'],['Página 8 de 24','Ler'],['Lido','Ler']],
Produto:[['Em separação','Acompanhar'],['Enviado · chega até 04/01','Acompanhar'],['Entregue em 04/01/2027','Ver pedido']],
Consultoria:[['Questionário pendente','Responder'],['Até 27/03/2027','Conversar'],['Encerrada em 27/03/2027','Ver']],
Desafio:[['Começa em 11/01/2027','Participar'],['Dia 5 de 30','Registrar'],['Concluído','Resultado']],
Comunidade:[['128 pessoas','Entrar'],['3 publicações novas','Abrir'],['128 pessoas','Abrir']],
Clube:[['Até 27/03/2027','Abrir'],['Até 27/03/2027','Abrir'],['Encerrado em 27/03/2027','Ver']]};
const faz=t=>`<span style="flex:none;color:var(--on);font:700 14px Manrope,sans-serif">${t}</span>`;
const uso=([t,i,k],n,o={})=>row(t,{icon:i,s:o.s||(k==='Produto'?'':k+' · ')+USO[k][n][0],right:o.right||(USO[k][n][1]?faz(USO[k][n][1]):undefined)});
const FIS=['Whey e kit de elásticos','box','Produto'];
/* seções sempre nesta ordem; só aparece a que tem item */
const SEC=[['Curso',['Curso']],['Treinos',['Treino','Programa']],['Alimentação e hábitos',['Dieta','Protocolo']],['Arquivos',['E-book']],['Entrega',['Produto']],['Acompanhamento e grupos',['Consultoria','Desafio','Comunidade','Clube']]];
const secoes=(l,n,o={})=>SEC.map(([t,ks])=>{const v=l.filter(i=>ks.includes(i[2]));return v.length?group(t,v.map(i=>o[i[0]]||uso(i,n,{s:i[3]&&i[4]?i[3]:''}))):''}).join('');
/* o que o profissional escreveu para quem compra; sem texto, o bloco não existe */
const instrucoes=(t,quem='Studio Norte')=>t?`<section class="zg"><h2>Instruções</h2></section><div class="cbx" style="margin:0 16px"><p style="margin:0;font-size:15px;line-height:1.55">${t}</p><p style="color:var(--mute);margin:10px 0 0;font-size:13.5px">${quem}</p></div>`:'';
const calend=pad(btn('Organizar meu calendário',{sec:true,icon:'cal'}));
const compra=(nome,img,ag,l,n,o)=>page({title:nome,body:[...topo(nome,img),ag,secoes(l,n,o),gap(18)]});
const TUDO=[...CONT,FIS,...GRUP].map(i=>i.slice(0,3));
const usar=(o={})=>compra(NOME,CAPA,(o.sem?'':instrucoes(INS))+calend,TUDO,0,o.prep?{'Base 10 km':row('Base 10 km',{icon:'cal',s:'Preparando seu programa',right:gira})}:o.erro?{'Base 10 km':item('Base 10 km',{sub:'Não foi possível preparar o programa.',actions:[['Tentar novamente']]})}:{});
const andamento=()=>compra(NOME,CAPA,instrucoes(INS),TUDO,1);
const concluido=()=>compra(NOME,CAPA,instrucoes(INS),TUDO,2);
const diaSel=semM(chips(['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'],[1,3]));
const organiza=(base,l)=>sheet(base,{title:'Organizar meu calendário',body:[flds(select('Começar em','28/12/2026',{icon:'cal'})).replace('margin:14px 16px 0','margin:0'),`<div class="zb">${l.map(([t,s])=>OF.toggle(t,true,s)).join('')}</div>`],buttons:btn('Adicionar ao calendário')});

/* curso + treino: o treino aparece na aula e na compra, e é o mesmo treino */
const organizar=()=>organiza(usar(),[['Circuito de base','Terça e quinta'],['Base 10 km','Segunda, quarta e sexta'],['Plano de 1.900 kcal','Substitui sua dieta atual'],['Hidratação no treino longo','Todos os dias']]);
const INCT='Assista à aula antes de fazer o treino dela. Faça os três treinos na semana, com um dia de descanso entre eles.';
const CN='Glúteos em casa',CI='forca_female.webp',CUR=['Glúteos: o essencial','vid','Curso'];
const TR=[['Treino A','dumb','Treino','Aula 1 · 35 min',1],['Treino B','dumb','Treino','Aula 2 · 40 min',1],['Treino C','dumb','Treino','Aula 4 · 45 min',1]];
const ct=()=>compra(CN,CI,instrucoes(INCT)+calend,[CUR,...TR],0,{[CUR[0]]:uso(CUR,0,{s:'4 aulas · 3 treinos'})});
const ctOrg=()=>organiza(ct(),[['Treino A','Terça'],['Treino B','Quinta'],['Treino C','Sábado']]);
const ctAnd=()=>compra(CN,CI,instrucoes(INCT),[CUR,...TR],1,{[CUR[0]]:uso(CUR,1,{s:'Aula 2 de 4'}),'Treino A':uso(TR[0],1,{s:'Terça · hoje'}),'Treino B':uso(TR[1],1,{s:'Quinta · próximo em 31/12'}),'Treino C':uso(TR[2],1,{s:'Sábado · próximo em 02/01'})});
const aulaT=(o={})=>page({title:'Agachamento com peso',body:[media('funcional_female.webp',{ratio:'16/9',play:true,radius:0}).replace('margin:12px 16px 0','margin:0'),pad(`<small style="color:var(--mute)">Aula 1 de 4</small><h1 style="font:700 22px Sora,sans-serif;margin-top:2px">Agachamento com peso</h1>`),group('Treino desta aula',row('Treino A',{icon:'dumb',s:o.ag?'Ter e qui · próximo em 29/12':'5 exercícios · 35 min'})),pad(btn('Iniciar treino')),pad(btn(o.ag?'No seu calendário':'Adicionar ao calendário',{sec:true,icon:o.ag?'check':'cal'})),group('Materiais',row('Guia de execução',{icon:'file',s:'PDF · 1,2 MB'}))],foot:btn('Próxima aula',{sec:true})});
const EXA=[['Agachamento com peso','4 séries • 12','funcional_female.webp'],['Levantamento terra romeno','3 séries • 12','forca_female.webp'],['Coice no solo','3 séries • 15','pilates_neutral.webp'],['Ponte de glúteos','4 séries • 15','mobilidade_neutral.webp'],['Prancha','3 séries • 30 s','yoga_neutral.webp']];
const EXB=[['Agachamento livre','4 séries • 10','forca_male.webp'],['Afundo','3 séries • 12','funcional_male.webp'],['Subida no banco','3 séries • 12','crossfit_female.webp'],['Ponte de glúteos','3 séries • 15','mobilidade_neutral.webp'],['Panturrilha em pé','4 séries • 15','training.webp'],['Prancha','3 séries • 30 s','yoga_neutral.webp']];
/* a ficha da Biblioteca: capa, resumo e exercícios com o vídeo no canto; tocar abre o vídeo */
const exr=([t,d,img])=>`<div class="exr"><span class="exv" role="img" aria-label="Vídeo do exercício" style="background:url(../img/${img}) center 25%/cover"></span><span class="n"><b>${t}</b><small>${d}</small></span>${icon('right')}</div>`;
const fichaT=(t,sub,img,min,l,o={})=>page({title:t,body:[`<div class="fcv" style="background-image:url(../img/${img})"></div><div class="fct"><h2>${t}</h2><p><span>${sub}</span><span>${l.length} exercícios</span><span>${min} min</span></p></div><div class="fcl"><h3>Exercícios</h3>${l.map(exr).join('')}</div>`,o.ag?group('No seu calendário',row('Terça e quinta',{icon:'cal',s:'Próximo em 29/12/2026 · até 21/01/2027'})):'',o.aula?group('',row('Assistir à aula',{icon:'vid',s:'Agachamento com peso · 3 min'})):'',naBib('Treinos · Adquiridos')],foot:[btn('Iniciar treino',{icon:'tri'}),o.ag?'':btn('Adicionar ao calendário',{sec:true,icon:'cal'})]});
const treino=(o={})=>fichaT('Treino A',CN,CI,35,EXA,{aula:1,...o});
const circuito=()=>fichaT('Circuito de base',NOME,'funcional_male.webp',45,EXB);
const progT=()=>fichaT('Força A: pernas','Base 10 km','forca_male.webp',40,EXB);
const exercicio=()=>sheet(treino(),{title:'Agachamento com peso',body:[media('funcional_female.webp',{ratio:'16/9',play:true}).replace('margin:12px 16px 0','margin:0'),OF.numbers([['4','séries'],['12','repetições'],['1:00','descanso']]).replace('class="nstat"','class="nstat" style="margin:4px 0"')]});
const naBib=(aba)=>group('',row('Na sua Biblioteca',{icon:'check',s:aba}));
const abre=(t,k,body,foot)=>page({title:k,body:[pad(`<h1 style="font:700 24px Sora,sans-serif">${t}</h1><p style="color:var(--mute);margin-top:4px">${NOME} · Studio Norte</p>`),...body],foot});
const programa=()=>abre('Base 10 km','Programa',[OF.numbers([['8','semanas'],['24','treinos'],['3','por semana']]).replace('class="nstat"','class="nstat" style="margin:14px 16px 0"'),naBib('Treinos · Adquiridos'),...[1,2].map(n=>group(`Semana ${n}`,[['Força A: pernas','Segunda · 6 exercícios · 40 min','forca_male.webp'],['Força B: costas e braços','Quarta · 6 exercícios · 40 min','forca_female.webp'],['Força C: corpo todo','Sexta · 6 exercícios · 45 min','funcional_male.webp']].map(([t,s,img])=>row(t,{img,s}))))],btn('Adicionar ao calendário',{icon:'cal'}));
const dietaV=()=>abre('Plano de 1.900 kcal','Dieta',[OF.numbers([['1.900','kcal'],['120 g','proteínas'],['220 g','carboidratos'],['55 g','gorduras']]).replace('class="nstat"','class="nstat" style="margin:14px 16px 0;grid-template-columns:repeat(4,1fr)"'),naBib('Dietas · Adquiridas'),group('Refeições',[['Café da manhã','7:30 · 420 kcal'],['Lanche da manhã','10:00 · 180 kcal'],['Almoço','12:30 · 600 kcal'],['Lanche da tarde','16:00 · 200 kcal'],['Jantar','19:30 · 500 kcal']].map(([t,s])=>row(t,{s})))],btn('Usar no meu calendário',{icon:'cal'}));
const protocoloV=()=>abre('Hidratação no treino longo','Protocolo',[naBib('Protocolos · Adquiridos'),group('Hábitos',[['Beber 500 ml ao acordar','6:00'],['Beber 250 ml antes do treino','30 min antes'],['Levar água no treino longo','Sexta'],['Repor 500 ml depois do treino','Até 1 hora depois']].map(([t,s])=>row(t,{icon:'drop',s})))],btn('Adicionar ao calendário',{icon:'cal'}));
const dias=(base,ok='Adicionar ao calendário')=>sheet(base,{title:'Dias do treino',body:[diaSel,flds(select('Começar em','29/12/2026',{icon:'cal'})).replace('margin:14px 16px 0','margin:0'),`<b style="font-size:14px">Repetir por</b>`,semM(chips(['Só uma vez','4 semanas','8 semanas','12 semanas'],1))],buttons:btn(ok)});
const treinoFim=()=>page({title:'',body:[`<div style="text-align:center;padding:48px 16px 0"><span style="display:grid;place-items:center;width:64px;height:64px;margin:0 auto;border-radius:50%;background:linear-gradient(135deg,var(--g1),var(--g2));color:#fff">${icon('check')}</span><h1 style="font:700 24px Sora,sans-serif;margin-top:16px">Treino concluído</h1><p style="color:var(--mute);margin-top:4px">Treino A · 36 min</p></div>`,group('A seguir',row('Levantamento terra romeno',{icon:'vid',s:'Aula 2 de 4 · 3 min',right:faz('Assistir')}))],foot:btn('Voltar para Glúteos em casa',{sec:true})});
const comecar=(base,title,s,ok)=>sheet(base,{title,text:s,body:flds(select('Começar em','28/12/2026',{icon:'cal'})).replace('margin:14px 16px 0','margin:0'),buttons:btn(ok)});
const dieta=()=>sheet(dietaV(),{title:'Usar Plano de 1.900 kcal?',text:'Substitui Plano de 2.100 kcal, sua dieta atual. O histórico continua salvo.',buttons:[btn('Usar esta dieta'),btn('Voltar',{sec:true})]});

/* outras combinações: a mesma página, só com as seções que têm item */
const exSup=()=>compra('Força e massa','forca_male.webp',calend,[['Força de pernas','dumb','Treino'],['Plano de 2.400 kcal','salad','Dieta'],['Whey Baunilha 900 g','box','Produto']],0);
const exCons=()=>compra('Emagrecer com apoio','funcional_female.webp',instrucoes('Responda ao questionário hoje. Seu treino chega em até 3 dias.'),[['Guia de receitas','file','E-book'],['Consultoria Performance','steth','Consultoria'],['Turma de janeiro','users','Comunidade']],0);
const ligar=()=>sheet(itens(),{title:'Circuito de base',body:[`<b style="font-size:14px">Mostrar também na aula</b>`,semM(OF.radios([['Nenhuma'],['Aula 1','Como começar'],['Aula 2','Postura e respiração'],['Aula 3','Ritmo de corrida']],1))],buttons:[btn('Salvar'),btn('Remover do combo',{del:true})]});
const compras=()=>page({title:'Minhas compras',body:[search('Buscar compra'),group('',[row(NOME,{img:CAPA,s:'Combo · 12 itens · Studio Norte'}),row('Força em casa',{img:'forca_male.webp',s:'Curso · Studio Norte'})])]});

const N='proposta OF-101';
OF.area({id:'combo',title:'Combo: vários itens em uma oferta',groups:[
{g:'Criar o combo',s:[['tipo','Criar oferta: com Combo',N,tipo],['dados','Nome e descrição',N,dados],['vazio','Entrega: combo vazio',N,vazio],['adicionar','Adicionar ao combo: todos os tipos',N,adicionar],['escolher','Escolher programas',N,escolher],...Object.entries(LISTAS).map(([k,l])=>[`escolher-${k}`,`Escolher: ${l[0]}`,N,()=>lista(l)]),['escolher-vazio','Escolher programas: vazio',N,semItens],['escolher-erro','Escolher programas: erro',N,falha],['produtos','Escolher produtos físicos',N,produtos],['itens','Entrega: itens do combo',N,()=>itens()],['quantidade','Produto: unidades por combo',N,quantidade],['duracao','Consultoria ou Clube: tempo incluso',N,duracao],['ligar-aula','Treino: mostrar na aula do curso',N,ligar],['remover','Remover item',N,remover],['sem-estoque','Produto sem estoque',N,()=>itens(1)],['editar','Detalhes: instruções para quem comprar',N,editar],['preco','Preço do combo',N,preco],['falta','Publicar: falta item',N,falta],['pronto','Publicar: pronto',N,pronto]]},
{g:'Página de venda',s:[['venda','O que está incluso',N,()=>venda()],['venda-digital','Combo só com conteúdos',N,digital],['venda-ja-tem','A pessoa já tem um item',N,()=>venda({tem:1})],['venda-esgotado','Produto esgotado',N,()=>venda({esg:1,foot:btn('Combo esgotado',{dis:true})})],['venda-fora-do-app','Venda indisponível no app',N,()=>venda({foot:btn('Compra não disponível pelo app',{dis:true})})]]},
{g:'Comprar',s:[['entrega','1. Entrega dos produtos',N,entrega],['termo','2. Termo da consultoria',N,termo],['resumo','3. Resumo',N,resumo],['pagar','3. Pagamento',N,pagar]]},
{g:'Usar: qualquer combinação',s:[['compras','Minhas compras',N,compras],['usar','Acabou de comprar',N,()=>usar()],['organizar','Organizar meu calendário',N,organizar],['organizar-erro','Organizar: falha',N,()=>OF.toast(organizar(),'Não foi possível adicionar. Tente novamente.')],['usar-andamento','Usando',N,andamento],['usar-concluido','Terminou',N,concluido],['usar-preparando','Um item preparando',N,()=>usar({prep:1})],['usar-erro','Um item com erro',N,()=>usar({erro:1})],['usar-sem-instrucoes','Sem instruções do profissional',N,()=>usar({sem:1})],['circuito','Treino aberto',N,circuito],['programa','Programa aberto',N,programa],['programa-treino','Programa: treino aberto',N,progT],['dieta','Dieta aberta',N,dietaV],['protocolo','Protocolo aberto',N,protocoloV],['programa-inicio','Programa: adicionar ao calendário',N,()=>comecar(programa(),'Adicionar ao calendário','Base 10 km · 8 semanas · 24 treinos','Adicionar ao calendário')],['dieta-usar','Dieta: usar',N,dieta],['protocolo-inicio','Protocolo: adicionar ao calendário',N,()=>comecar(protocoloV(),'Adicionar ao calendário','Hidratação no treino longo · 4 hábitos por dia','Adicionar ao calendário')]]},
{g:'Usar: curso + treino',s:[['curso-treino','Acabou de comprar',N,ct],['curso-treino-organizar','Organizar meu calendário',N,ctOrg],['aula-treino','Aula com treino',N,()=>aulaT()],['aula-dias','Aula: escolher dias do treino',N,()=>dias(aulaT())],['aula-treino-calendario','Aula: treino no calendário',N,()=>aulaT({ag:1})],['treino','Treino',N,()=>treino()],['exercicio','Exercício: vídeo aberto',N,exercicio],['treino-dias','Treino: escolher dias',N,()=>dias(treino())],['treino-calendario','Treino no calendário',N,()=>treino({ag:1})],['treino-mudar','Treino: mudar dias',N,()=>dias(treino({ag:1}),'Salvar')],['treino-fim','Treino concluído',N,treinoFim],['curso-treino-andamento','Usando',N,ctAnd]]},
{g:'Usar: outras combinações',s:[['treino-dieta-suplemento','Treino + dieta + suplemento',N,exSup],['consultoria-comunidade-ebook','Consultoria + comunidade + e-book',N,exCons]]}]});
})();
