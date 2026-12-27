/* Ofertas, página de venda e cursos. Conteúdo lido do app (branch TestFlight). */
(()=>{
const {bar,iconBtn,link,page,pad,gap,btn,small,field,textarea,select,search,row,group,toggle,check,checks,radios,h2,text,stat,progress,media,chips,empty,loading,error,menu,confirm,toast,icon,hero,item,items,numbers,chipsLine}=OF;
/* Campos com a margem lateral da página; dentro da folha a margem já é a da folha. */
const FM=' style="margin:14px 16px 0;padding:0"';
const flds=(...x)=>OF.flds(...x).replace('<div class="fld">',`<div class="fld"${FM}>`);
const sheet=(base,o)=>OF.sheet(base,{...o,body:[].concat(o.body||'').filter(Boolean).join('').split(FM).join('').split('padding:0 16px;margin-top:14px;display:grid').join('margin-top:6px;display:grid').split('<div class="filw" role="group" style="padding:0 16px">').join('<div class="filw" role="group">').split('<div style="padding:4px 16px 8px">').join('<div>').split('class="cbx" style="margin:12px 16px 0').join('class="cbx" style="margin:0').split('<div style="padding:0 16px;margin-top:14px">').join('<div>').split('<p style="padding:0 16px;margin-top:12px;').join('<p style="margin-top:12px;').split('<div class="zb" style="margin:12px 16px 0">').join('<div class="zb">').split('<div class="cbx" style="display:grid;').join('<div class="cbx" style="margin:0;display:grid;').split('<div class="cdh">').join('<div class="cdh" style="padding:0">').split('<div class="nhero">').join('<div class="nhero" style="padding:0;margin:0">')});
/* Quatro ou cinco abas cabem inteiras com espaço e letra menores. */
const tabs=(l,s)=>l.length>3?OF.tabs(l,s).replace('gap:24px;padding:0 16px','gap:0;padding:0 14px').replace('justify-content:flex-start','justify-content:space-between').split('<span>').join(`<span style="font-size:${l.length>4?13:14}px">`):OF.tabs(l,s);

/* ---------- Peças locais (só variáveis do tema) ---------- */
const card=(...x)=>OF.card(...x).replace('<div class="cbx">','<div class="cbx" style="margin:12px 16px 0">');
const note=(t,{red=false,ic='alert'}={})=>`<div class="cbx" style="margin:12px 16px 0;display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.45${red?';color:var(--red)':''}">${icon(ic)}<span style="flex:1">${t}</span></div>`;
const titled=(t,b,o={})=>note(`<b style="display:block;margin-bottom:4px">${t}</b><span style="color:var(--mute)">${b}</span>`,o);
const kv=(list)=>list.map(([k,v,strong])=>`<div style="display:flex;justify-content:space-between;gap:12px;padding:6px 0;font-size:14.5px"><span style="color:var(--mute)">${k}</span><span style="font-weight:${strong?700:500}">${v}</span></div>`).join('');
const up=()=>`<span style="display:flex;rotate:180deg">${icon('down')}</span>`;
const mv=(extra='')=>`<u style="display:flex;gap:10px;align-items:center;text-decoration:none">${up()}${icon('down')}${extra}</u>`;
const trash=`<u style="display:flex;gap:10px;align-items:center;text-decoration:none">${icon('trash')}</u>`;
const plusR=`<u style="display:flex;gap:10px;align-items:center;text-decoration:none">${icon('plus')}</u>`;
const more=`<u style="display:flex;gap:10px;align-items:center;text-decoration:none">${icon('vdots')}</u>`;
const add=t=>pad(btn(t,{sec:true,icon:'plus'}));
const save=(t,dis)=>pad(btn(t,{dis}));
const centered=(...x)=>`<div style="padding:60px 24px;display:grid;gap:14px;justify-items:center;text-align:center">${x.join('')}</div>`;

/* ================= 1. Criar oferta ================= */
const createBase=()=>page({title:'Ofertas',body:[group('Ofertas',[row('Consultoria Performance',{s:'Publicada · R$ 320,00 · mensal'}),row('Plano Corrida 10 km',{s:'Rascunho · R$ 89,00'})])],foot:btn('Criar oferta')});
const typeSheet=(title,rows)=>sheet(createBase(),{title,body:group('',rows),buttons:btn('Voltar',{sec:true})});
const lockR=`<u>${icon('lock')}</u>`;
const typeIndividual=()=>typeSheet('Produto avulso',[row('Treinos e protocolos',{icon:'dumb',s:'Treino pronto ou protocolo, sem acompanhamento'}),row('Dieta avulsa',{icon:'salad',s:'Pagamento único'})]);
const typeList=()=>typeSheet('Treinos e protocolos',[row('Treino avulso',{icon:'dumb',s:'Pagamento único'}),row('Programa de treinos',{icon:'cal',s:'Pagamento único'}),row('Protocolo',{icon:'list',s:'Pagamento único'})]);
const typeContent=()=>typeSheet('Cursos e conteúdos',[row('Curso',{icon:'badge',s:'Pagamento único'}),row('E-book',{icon:'file',s:'Indisponível neste ambiente',right:lockR}),row('Planilha',{icon:'grid',s:'Indisponível neste ambiente',right:lockR})]);
const typesError=()=>sheet(createBase(),{title:'Criar oferta',body:error('Não foi possível carregar',''),buttons:btn('Fechar',{sec:true})});
const typesLoading=()=>sheet(createBase(),{title:'Criar oferta',body:loading(),buttons:btn('Fechar',{sec:true})});
const coverCrop=()=>page({head:bar('Ajustar capa'),body:[`<div style="margin:70px 16px 0;aspect-ratio:4/3;border-radius:16px;border:1px solid rgb(var(--w)/.6);background:linear-gradient(135deg,var(--g1),var(--g2))"></div>`,text('Mova e aproxime a imagem para definir o enquadramento.',{center:true})],foot:btn('Confirmar capa')});
const catBase=()=>page({title:'Ofertas',body:[group('Ofertas',[row('Plano Corrida 10 km',{s:'Rascunho'})])]});
const categories=()=>sheet(catBase(),{title:'Categorias da loja',body:[group('',[
 row('Corrida',{chevron:false,right:mv(icon('trash'))}),row('Força',{chevron:false,right:mv(icon('trash'))}),row('Nutrição',{chevron:false,right:mv(icon('trash'))})]),
 flds(field('Nova categoria',''))],buttons:btn('Adicionar')});
const catRename=()=>sheet(categories(),{title:'Nome da categoria',body:flds(field('Nome da categoria','Corrida')),buttons:[btn('Salvar'),btn('Voltar',{sec:true})]});
const catForm=()=>page({title:'Criar oferta',body:[flds(select('Categoria','Sem categoria'),field('Nome','Plano Corrida 10 km',{hint:'Você poderá alterar depois.'}),textarea('Descrição',''))],foot:btn('Criar')});
const catPick=()=>sheet(catForm(),{title:'Categoria',body:radios([['Sem categoria'],['E-books e planilhas'],['Corrida'],['Força']],0)});

/* ================= 2. Gerenciar oferta ================= */
const TABS=['Detalhes','Entrega','Preço','Página de venda'];
const manage=(sel,body,{names=TABS,title='Gerenciar oferta',foot}={})=>page({title,right:iconBtn('more','Mais ações'),top:names.length?tabs(names,sel):'',body,foot});
const detailsBase=()=>manage(0,[media('running.jpg',{ratio:'4/3'}),pad(btn('Trocar capa',{sec:true})),flds(field('Nome','Plano Corrida 10 km'),textarea('Descrição','Oito semanas para correr 10 km com segurança.')),save('Salvar detalhes')]);
const moreActions=()=>page({title:'Gerenciar oferta',right:iconBtn('more','Mais ações'),top:tabs(TABS,-1),body:[
 h2('Mais ações'),
 h2('Limites de venda'),flds(field('Data','30/01/2027',{ph:'Fim das vendas'}),field('Horário','18:30'),field('Vagas','30',{hint:'12 ocupadas · 18 restantes'})),save('Salvar limites'),
 group('',[row('Complementos',{icon:'plus'}),row('Afiliados',{icon:'hands'}),row('Coprodução',{icon:'users'})]),
 pad(btn('Encerrar',{sec:true}))]});
// Estado da oferta fictícia, compartilhado pelas telas da sessão.
const testOfferKey='onlyfit.prototype.corrida-do-zero.offer';
const testOfferState=()=>JSON.parse(sessionStorage.getItem(testOfferKey)||'{}');
const testOfferReady=state=>state.materials&&state.course;
const offerAction=(markup,action)=>markup.replace('<button ',`<button data-test-course-offer="${action}" `);
const checklistRows=({materials,course})=>`<h2 style="font:600 16px Sora,sans-serif">${2+Number(!!materials)+Number(!!course)} de 4 prontos</h2><div class="zb">${[
 row('Capa',{icon:'check',chevron:false}),row('Detalhes e preço',{icon:'check',chevron:false}),
 materials?row('Materiais',{icon:'check',s:'Entrega salva',chevron:false}):item('Materiais',{sub:'Anexe os materiais para publicar a oferta.',actions:[['Ir para os materiais']]}),
 course?row('Conteúdo (curso publicado)',{icon:'check',s:'Corrida do zero vinculado',chevron:false}):item('Conteúdo (curso publicado)',{sub:'Publique o curso e vincule-o à oferta.',actions:[['Ir para o curso']]})].join('')}</div>`;
const checklist=()=>{
  const state=testOfferState();
  if(state.published)return testOfferPublished();
  return sheet(manage(0,[card('<b>Rascunho</b>')]),{
    title:testOfferReady(state)?'Oferta pronta para publicar':'O que falta para publicar',
    body:checklistRows(state),
    buttons:offerAction(btn('Publicar oferta',{dis:!testOfferReady(state)}),'publish')
  });
};
const testOfferPublished=()=>manage(0,[
  group('',[row('Corrida do zero',{icon:'check',s:'Oferta publicada',chevron:false})]),
  pad(offerAction(btn('Ver como aluno'),'market')),
  testOfferState().access?pad(offerAction(btn('Resetar acesso de teste',{sec:true}),'reset-access')):''
]);
const testOfferMarket=()=>page({title:'Mercado',body:[
  h2('Cursos'),group('',testOfferState().published
    ? [offerAction(row('Corrida do zero',{img:'running.jpg',s:'Studio Norte · Gratuito'}),'offer')]
    : [empty('Nenhum curso disponível')])
]});
const testOfferDetail=()=>{
  const state=testOfferState();
  if(!state.published)return testOfferMarket();
  return page({title:'Corrida do zero',body:[
    media('running.jpg'),h2('Corrida do zero'),text('Studio Norte'),
    text('Do primeiro trote aos 5 km.'),h2('O que você recebe'),
    group('',[row('Curso com aulas e materiais',{icon:'check',chevron:false})])
  ],foot:state.access?offerAction(btn('Abrir curso'),'course'):offerAction(btn('Obter gratuitamente'),'access')});
};
const lessonProgressKey='onlyfit.prototype.corrida-do-zero.lessons';
const readLessonProgress=()=>JSON.parse(sessionStorage.getItem(lessonProgressKey)||'{}');
const testCourseLessons=[
  {id:'video',title:()=>'Como começar',type:'Vídeo',action:'lesson'},
  {id:'text',title:()=>'Como respirar',type:'Texto',action:'text-lesson'},
  {id:'pdf',title:()=>materialTitle(),type:'PDF',action:'pdf-lesson'}
];
const courseProgress=()=>{
  const saved=readLessonProgress();
  const pending=testCourseLessons.filter(({id})=>!saved[id]?.done);
  return {completed:testCourseLessons.length-pending.length,total:testCourseLessons.length,next:pending[0]};
};
const testCourseAccess=()=>{
  const {access,published}=testOfferState();
  return access&&published;
};
const courseProgressLabel=({completed,total})=>completed+' de '+total+(completed===1?' aula concluída':' aulas concluídas');
const courseProgressBar=summary=>progress(Math.round(summary.completed/summary.total*100));
const onlyPlayTestCourse=()=>{
  const summary=courseProgress();
  return [
    h2('Corrida do zero'),
    text(courseProgressLabel(summary)),
    courseProgressBar(summary),
    pad(offerAction(btn(summary.next?'Continuar curso':'Ver aulas'),'continue-course'))
  ];
};
const lessonStatus=id=>{
  const progress=readLessonProgress()[id];
  return progress?.done?'Concluída':progress?.ranges?.length?'Em andamento':'Não iniciada';
};
const lessonCourseRow=(id,title,subtitle,action)=>offerAction(row(title,{
  icon:lessonStatus(id)==='Concluída'?'check':id==='video'?'play':'file',
  s:subtitle+' · '+lessonStatus(id)
}),action);
const completeLessonControl=id=>lessonStatus(id)==='Concluída'
  ? '<p role="status" style="text-align:center">✓ Aula concluída</p>'
  : offerAction(btn('Marcar como concluída'),id==='text'?'complete-text':'complete-pdf');
const courseCompletionControl=()=>
  '<p role="status" style="text-align:center"><strong>Parabéns, você concluiu o curso!</strong></p>'+
  offerAction(btn('Voltar ao Only Play'),'only-play');
const pdfLessonFooter=()=>!courseProgress().next
  ? courseCompletionControl()
  : completeLessonControl('pdf')+offerAction(btn('Voltar às aulas',{sec:true}),'course');
const videoStatus=()=>`<p data-test-video-status role="status" style="padding:8px 16px">${lessonStatus('video')==='Concluída'?'✓ Aula concluída':lessonStatus('video')}</p>`;
const mergeWatchedRanges=ranges=>{
  const merged=[];
  for(const [start,end] of ranges.slice().sort((a,b)=>a[0]-b[0])){
    if(end<=start)continue;
    const last=merged.at(-1);
    if(last&&start<=last[1])last[1]=Math.max(last[1],end);
    else merged.push([start,end]);
  }
  return merged;
};
const saveVideoProgress=video=>{
  if(!Number.isFinite(video.duration)||video.duration<=0||video.seeking)return;
  const progress=readLessonProgress();
  const previous=progress.video||{};
  const played=Array.from({length:video.played.length},(_,i)=>[video.played.start(i),video.played.end(i)]);
  const ranges=mergeWatchedRanges([...(previous.ranges||[]),...played]);
  const watched=ranges.reduce((seconds,[start,end])=>seconds+Math.max(0,Math.min(end,video.duration)-start),0);
  const done=!!previous.done||watched>=.95*video.duration;
  const position=video.currentTime;
  if(previous.position===position&&previous.done===done&&JSON.stringify(previous.ranges)===JSON.stringify(ranges))return;
  progress.video={ranges,position,done};
  sessionStorage.setItem(lessonProgressKey,JSON.stringify(progress));
  const status=video.closest('.screen')?.querySelector('[data-test-video-status]');
  if(status){
    const label=done?'✓ Aula concluída':ranges.length?'Em andamento':'Não iniciada';
    if(status.textContent!==label)status.textContent=label;
  }
};
document.addEventListener('loadedmetadata',event=>{
  const video=event.target;
  if(!video.matches?.('[data-test-lesson-video]'))return;
  const progress=readLessonProgress().video;
  if(progress?.position>0&&progress.position<video.duration)video.currentTime=progress.position;
},true);
for(const name of ['timeupdate','pause','ended','seeked']){
  document.addEventListener(name,event=>{
    const video=event.target;
    if(!video.matches?.('[data-test-lesson-video]'))return;
    saveVideoProgress(video);
    if(name==='ended'){
      video.closest('.screen')?.querySelector('[data-test-next-lesson]')?.classList.remove('sec2');
    }
  },true);
}
addEventListener('pagehide',()=>{
  document.querySelectorAll('[data-test-lesson-video]').forEach(video=>{
    if(video.getClientRects().length)saveVideoProgress(video);
  });
});
const testOfferCourse=()=>{
  const state=testOfferState();
  if(!state.published||!state.access)return testOfferDetail();
  const summary=courseProgress();
  return page({title:'Corrida do zero',body:[
    text(courseProgressLabel(summary)),
    courseProgressBar(summary),
    h2('Primeiros passos'),
    group('',testCourseLessons.map(({id,title,type,action})=>lessonCourseRow(id,title(),type,action)))
  ]});
};
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-test-course-offer]');
  if(!button||button.disabled)return;
  event.preventDefault();
  event.stopImmediatePropagation();
  const state=testOfferState();
  const action=button.dataset.testCourseOffer;
  const video=button.closest('.screen')?.querySelector('[data-test-lesson-video]');
  if(video)saveVideoProgress(video);
  if(action==='complete-text'||action==='complete-pdf'){
    const progress=readLessonProgress();
    const id=action==='complete-text'?'text':'pdf';
    progress[id]={done:true};
    sessionStorage.setItem(lessonProgressKey,JSON.stringify(progress));
    const pdfFooter=button.closest('[data-test-pdf-lesson-footer]');
    if(pdfFooter){
      pdfFooter.innerHTML=pdfLessonFooter();
      return;
    }
    const status=document.createElement('p');
    status.setAttribute('role','status');
    status.style.textAlign='center';
    status.textContent='✓ Aula concluída';
    button.replaceWith(status);
    return;
  }
  const destinations={'only-play':'only-play','reset-access':'oferta-teste-mercado',publish:'oferta-teste-publicada',market:'oferta-teste-mercado',offer:'oferta-teste-detalhe',course:'oferta-teste-curso',lesson:'transcricao','text-lesson':'oferta-teste-aula-texto','pdf-lesson':'oferta-teste-aula-pdf'};
  if(action==='link')state.course=true;
  if(action==='delivery')state.materials=true;
  if(action==='publish'){
    if(!testOfferReady(state))return;
    state.published=true;
  }
  if(action==='access'&&state.published)state.access=true;
  if(action==='reset-access')delete state.access;
  sessionStorage.setItem(testOfferKey,JSON.stringify(state));
  if(action==='continue-course'){
    if(testCourseAccess())materialRoute(destinations[courseProgress().next?.action||'course']);
    return;
  }
  const destination=destinations[action]||
    (action==='link'?'curso-publicado':action==='access'?'oferta-teste-curso':'publicar-pendencias');
  materialRoute(destination);
},true);
const unsaved=()=>manage(0,[flds(field('Nome','Plano Corrida 10 km e 15 km'),textarea('Descrição','Oito semanas para correr com segurança.')),save('Salvar detalhes'),
 group('',[row('Há alterações não salvas',{icon:'alert',s:'Salve em Salvar detalhes antes de publicar.',chevron:false})]),pad(btn('Ir para Salvar detalhes',{sec:true})),pad(btn('Descartar alterações',{sec:true}))],{foot:btn('Publicar oferta',{dis:true})});
const pendingImport=()=>sheet(detailsBase(),{title:'Há uma importação pendente',text:'Você pode revisar o conteúdo antes de publicar ou disponibilizar somente os arquivos já salvos.',buttons:[btn('Revisar conteúdo'),btn('Publicar só com arquivos',{sec:true})]});
const endOffer=()=>confirm(moreActions(),{title:'Encerrar Plano Corrida 10 km?',text:'A oferta sai do Mercado e permanece no histórico.',ok:'Encerrar',cancel:'Cancelar'});
const discardDraft=()=>sheet(detailsBase(),{title:'Descartar alterações não salvas?',text:'Somente as alterações ainda não salvas serão descartadas.',buttons:[btn('Descartar alterações',{del:true}),btn('Continuar editando',{sec:true})]});
const endBlocked=(t)=>page({title:'Gerenciar oferta',right:iconBtn('more','Mais ações'),body:[h2('Mais ações'),group('',[row('Complementos',{icon:'plus'}),row('Afiliados',{icon:'hands'}),row('Coprodução',{icon:'users'})]),pad(btn('Encerrar',{sec:true,dis:true})),text(t)]});
const coverEmpty=()=>manage(0,[h2('Imagem de capa'),text('Aparece no card da oferta no Mercado. Obrigatória para publicar; o rascunho pode ser salvo sem ela.'),note('Esta oferta ainda não tem imagem de capa. Adicione uma para ela aparecer bem no Mercado.'),text('Adicione uma imagem de capa para publicar sua oferta.',{mute:false}),add('Adicionar capa'),text('JPG, PNG ou WebP de até 30 MB. O tamanho é ajustado automaticamente.'),text('A capa é salva assim que você toca em Salvar capa.')]);
const coverFull=()=>manage(0,[h2('Imagem de capa'),text('Aparece no card da oferta no Mercado. Obrigatória para publicar; o rascunho pode ser salvo sem ela.'),media('running.jpg',{ratio:'4/3'}),pad(btn('Trocar capa',{sec:true})),text('JPG, PNG ou WebP de até 30 MB. O tamanho é ajustado automaticamente.'),text('A capa é salva assim que você toca em Salvar capa.')]);
const details=()=>manage(0,[media('running.jpg',{ratio:'4/3'}),pad(btn('Trocar capa',{sec:true})),text('Programa de treinos · Rascunho'),flds(field('Nome','Plano Corrida 10 km',{hint:'19/96'}),textarea('Descrição','Oito semanas para correr 10 km com segurança.')),save('Salvar detalhes')]);
const delChallenge=(kind)=>manage(1,[group('',[row(kind,{icon:kind==='Novo desafio'?'flag':'users'})])]);
const delConsult=()=>manage(1,[h2('Consultoria'),group('',[row('Clientes',{icon:'users'}),row('Prazo de resposta',{icon:'clock'})])],{names:['Detalhes','Entrega','Consultoria','Preço','Página de venda']});
const priceBody=(extra=[])=>[h2('Preço'),text('Recorrente · mensal'),flds(select('Período do plano','mensal'),field('Preço base','R$ 320,00',{hint:'Mínimo: R$ 30,00'})),...extra,save('Salvar preço')];
const price=()=>manage(2,priceBody());
const periodPick=()=>sheet(price(),{title:'Período do plano',body:radios([['mensal'],['a cada 2 meses'],['trimestral'],['semestral'],['anual']],0)});
const clubPrice=()=>manage(2,[flds(field('Valor mensal','R$ 29,90',{hint:'Mínimo: R$ 9,90'})),text('A OnlyFit calcula o preço final na loja e os repasses conforme as políticas da plataforma.'),save('Salvar valor mensal')],{title:'Clube',names:['Detalhes','Preço','Página de venda']});
const notFound=()=>page({title:'Gerenciar oferta',body:centered('<b>Oferta não encontrada.</b>',btn('Voltar ao negócio',{sec:true}))});
const channelQ=(ic,name,p,r,open)=>card(`<div style="display:flex;gap:10px;align-items:center;margin-bottom:6px">${icon(ic)}<b>${name}</b></div>`,kv([['Cliente paga',p],['Você recebe',r,true]]),open?`<div style="border-top:1px solid var(--line);margin-top:8px;padding-top:6px">${kv([['Custo do gateway · Stripe','R$ 4,13'],['Taxa do canal','1,2% + R$ 0,39'],['Taxa OnlyFit','R$ 16,00']])}</div>`:'');
const quote=()=>manage(2,priceBody([flds(field('Você recebe','R$ 271,45'),field('Cliente paga','R$ 320,00')),channelQ('card','Cartão','R$ 320,00','R$ 299,87',true),channelQ('pix','Pix','R$ 320,00','R$ 300,80'),channelQ('mob','App Store','R$ 379,90','R$ 249,40')]));
const quoteState=(st)=>manage(2,priceBody([card(`<div style="display:flex;gap:10px;align-items:center">${icon('card')}<b>Cartão</b></div>`,st)]));
const productQuote=(body)=>page({title:'Gerenciar oferta',body:[flds(field('Preço base','R$ 149,00')),h2('Previsão de recebimento'),text('1 unidade · frete padrão'),...body,save('Salvar preço')]});
const prodOk=()=>productQuote([chips(['Cartão','Pix'],0),hero('Negócio recebe','R$ 139,20','Cliente paga R$ 168,00'),h2('Taxas'),card(kv([['Produto','R$ 149,00'],['Frete','R$ 19,00'],['Taxa do canal','R$ 6,09'],['Taxa OnlyFit','R$ 7,45'],['Frete líquido','R$ 17,80']]))]);
const prodFail=()=>productQuote([note('Previsão indisponível'),pad(btn('Tentar novamente',{sec:true}))]);
const apple=(extra)=>manage(2,[h2('Preços na App Store'),flds(select('País ou região','Brasil · BRL'),select('Preço',extra?'Definir valor':'Automático'),extra?field('Valor em BRL','R$ 379,90',{hint:'Preço atual: R$ 379,90'}):''),text('Cotação de referência de 20/12/2026: 1 BRL = 0,17 USD'),...(extra?[pad(btn('Usar R$ 379,90 na App Store',{sec:true}))]:[]),
 h2('Apresentação na Apple'),flds(field('Nome da oferta (opcional)',''),field('Descrição da oferta (opcional)',''),field('Nome da assinatura (opcional)',''),field('Descrição da assinatura (opcional)','')),save('Salvar preços Apple'),pad(btn('Recarregar oferta',{sec:true}))]);
const appleCountry=()=>sheet(apple(false),{title:'País ou região',body:radios([['Brasil · BRL'],['Portugal · EUR'],['Estados Unidos · USD']],0)});
const appleError=()=>manage(2,[h2('Preços na App Store'),note('Não foi possível salvar. Confira os valores e tente novamente.',{red:true}),pad(btn('Tentar novamente',{sec:true}))]);
const capNotice=()=>manage(2,priceBody([note('Teto da App Store: R$ 4.999,00. Acima dele, esta oferta não fica à venda no app, só pelo seu link.')]));
const notice=(t,b)=>manage(0,[media('running.jpg',{ratio:'4/3'}),titled(t,b)]);
const storeReview=()=>manage(0,[titled('Vendas no iPhone e iPad','Enquanto aguarda a liberação da App Store, esta oferta não aparece para compra no iPhone e no iPad. Com o negócio publicado, compartilhe o link da oferta para vender pelo navegador. Quem comprar pelo site pode acessar o conteúdo no app com a mesma conta.',{ic:'mob'})]);
const takedown=()=>manage(0,[titled('A OnlyFit tirou esta oferta do ar','Spam ou golpe',{red:true}),flds(field('Nome','Plano Corrida 10 km'))]);
const modality=(sel=0,extra='')=>manage(1,[h2('Modalidade'),radios([['Presencial','Acontece fora do app. Quem comprar vê local, datas e instruções.'],['Híbrido','Parte presencial, parte no app.'],['Online','Acontece só no app.']],sel),...(sel<2?[flds(field('Local','Studio Norte, sala 2',{ph:'Endereço, cidade ou a combinar'})),chips(['A combinar'],-1),flds(select('Início','12/01/2027',{icon:'cal'}),select('Fim','Sem data',{icon:'cal'}))]:[]),extra,save('Salvar modalidade')]);
const datePick=(base,title)=>sheet(base,{title,body:`<div class="cbx" style="margin:0">${OF.calHead('Janeiro 2027',{off:true})}<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center;font-size:14px">${['D','S','T','Q','Q','S','S'].map(d=>`<small style="color:var(--mute)">${d}</small>`).join('')}${'<span></span>'.repeat(5)}${Array.from({length:31},(_,i)=>`<span style="aspect-ratio:1;display:grid;place-items:center;border-radius:50%${i===11?';background:var(--g1);color:#06231d;font-weight:700':''}">${i+1}</span>`).join('')}</div></div>`,buttons:[btn('OK'),btn('Cancelar',{sec:true})]});
const timePick=()=>sheet(limits(),{title:'Fim das vendas',body:`<div style="display:flex;justify-content:center;gap:10px;font:600 44px Sora,sans-serif;padding:14px 0"><span style="background:rgb(var(--w)/.07);border-radius:14px;padding:8px 18px">18</span>:<span style="background:rgb(var(--w)/.07);border-radius:14px;padding:8px 18px">30</span></div>`,buttons:[btn('OK'),btn('Cancelar',{sec:true})]});
const limitsBody=(tag,extra=[])=>[h2('Limites de venda'),tag?chips([tag],0):'',h2('Fim das vendas'),flds(field('Data','30/01/2027'),field('Horário','18:30',extra[0]||{})),pad(link('Limpar')),flds(field('Vagas','30',{hint:'12 ocupadas · 18 restantes',err:extra[1]||''})),save('Salvar limites')];
const limitsPage=(body)=>page({title:'Gerenciar oferta',body});
const limits=()=>limitsPage(limitsBody(''));

/* ================= 3. Entrega da oferta ================= */
const delivery=(body,sel=1)=>manage(sel,body);
const materials=()=>delivery([h2('Materiais'),group('',[row('planilha-10km.xlsx',{icon:'file',s:'Título no Only Play: Planilha 10 km',chevron:false,right:trash}),row('guia-aquecimento.pdf',{icon:'file',s:'Título no Only Play: Guia de aquecimento',chevron:false,right:trash})]),text('Mantenha pelo menos um material para salvar.'),h2('Conteúdos no OnlyFit'),group('',[row('Treino intervalado',{icon:'dumb',s:'Treino individual',chevron:false,right:trash}),row('Base 10 km',{icon:'cal',s:'Programa de treino · 8 semanas · 24 treinos',chevron:false,right:trash})]),add('Adicionar à entrega'),pad(offerAction(btn('Salvar entrega'),'delivery'))]);
const deliveryAdd=()=>sheet(materials(),{title:'Adicionar à entrega',body:group('',[row('Arquivo',{icon:'file'}),row('Treino individual',{icon:'dumb'}),row('Programa de treino',{icon:'cal'}),row('Dieta',{icon:'salad'}),row('Protocolo',{icon:'list'})])});
const pickC=(body,buttons=btn('Adicionar à entrega'))=>sheet(materials(),{title:'Programa de treino',body,buttons});
const pickList=()=>pickC([search('Buscar'),checks(check('Base 10 km · 8 semanas · 24 treinos',true),check('Força para corredores · 6 semanas · 12 treinos',false),check('Retorno após lesão · 4 semanas · 8 treinos',false)),pad(btn('Ver mais',{sec:true}))]);
const pickEmpty=()=>pickC(empty('Nenhum conteúdo disponível para esta oferta.'),btn('Adicionar à entrega',{dis:true}));
const pickError=()=>pickC([pad(btn('Tentar novamente',{sec:true}))],btn('Adicionar à entrega',{dis:true}));
const salePreview=()=>delivery([text('Prévia da página de venda'),h2('O que você recebe'),group('',[row('2 arquivos no Only Play',{icon:'check',chevron:false}),row('1 programa de treino',{icon:'check',chevron:false}),row('1 treino',{icon:'check',chevron:false})]),pad(btn('Ver prévia',{sec:true,icon:'ext'})),save('Salvar entrega')]);
const protoBase=()=>delivery([h2('Protocolo da oferta'),pad(btn('Selecionar protocolos',{sec:true}))]);
const protoSelect=(body,buttons=[btn('Salvar'),btn('Fechar',{sec:true})])=>sheet(protoBase(),{title:'Selecionar protocolos',body,buttons});
const psList=()=>protoSelect(checks(check('Hidratação no treino longo',true),check('Rotina de sono',false),check('Mobilidade diária',false)));
const psEmpty=()=>protoSelect(text('Publique um protocolo na biblioteca do negócio para incluí-lo aqui.'),btn('Fechar',{sec:true}));
const psError=()=>protoSelect([text('Não foi possível concluir. Confira a conexão e tente novamente.'),pad(btn('Tentar novamente',{sec:true}))],btn('Fechar',{sec:true}));

const ACCESS=[['Treino · Ver e alterar','Treinos, atribuições e registros de execução'],['Dieta · Ver e alterar','Plano alimentar e adesão'],['Protocolos · Ver e alterar','Protocolos do dia'],['Saúde · Apenas ver','Condições e medicações, exames, documentos, fotos de progresso e uso pela IA']];
const listEd=(title,items,ph)=>[title?h2(title):'',flds(...items.map(v=>`<label><input value="${v}" placeholder="${ph}"></label>`)),pad(btn('Adicionar',{sec:true,icon:'plus'}))];
const CNAMES=['Detalhes','Entrega','Consultoria','Preço','Página de venda'];
const consultCfg=()=>manage(2,[group('',[row('Clientes',{icon:'users'}),row('Prazo de resposta',{icon:'clock'})]),
 ...listEd('Entregáveis',['Avaliação inicial','Plano de ação personalizado'],'Ex.: ajuste semanal do plano'),
 group('',[toggle('Encontros',true)]),text('Online · Recorrente · mensal'),h2('Encontros por semana'),chips(['1','2','3','4','5','6','7'],0),h2('Encontros por período'),flds(field('Encontros por período','4',{hint:'1 por semana × 4 semanas = 4 encontros'}),field('Duração do encontro (horas)','1'),textarea('Como agendar','')),
 h2('Boas-vindas'),text('Chat do cliente · Após a contratação'),flds(textarea('Mensagem de boas-vindas','Que bom ter você aqui.')),h2('Prévia da mensagem'),card('Que bom ter você aqui.'),
 h2('Dados do cliente'),group('',[toggle('Exigir anamnese antes do atendimento',true)]),text('O cliente autoriza na contratação.'),checks(...ACCESS.map(([t,s],n)=>check(`${t}<small style="display:block;color:var(--mute)">${s}</small>`,n<3))),save('Salvar configuração')],{names:CNAMES});
const subCfg=()=>manage(1,[h2('Premium do perfil'),flds(field('Chamada da assinatura','Treine comigo toda semana'),field('Nome do grupo de acesso','Assinantes')),...listEd('Benefícios',['Conteúdo exclusivo do perfil'],'Ex.: vídeos exclusivos semanais'),flds(textarea('Entrega e acesso','Acesso liberado automaticamente após confirmação do pagamento.')),group('',[toggle('Comunidade de assinantes',true)]),flds(field('Nome da comunidade de assinantes','Turma Norte')),group('',[row('Turma Norte',{icon:'users',s:'38 membros'})]),save('Salvar configuração')]);
const courseP=(status,extra=[],b='Editar conteúdo')=>delivery([h2('Curso'),group('',[row('Estrutura do curso',{icon:'badge',s:status,chevron:false})]),...extra,save(b)]);
const clubLink=()=>delivery([h2('Comunidade de assinantes'),group('',[row('Turma Norte',{icon:'users',s:'38 membros'})])]);
const soon=()=>delivery([h2('Entrega'),titled('Consultoria','A configuração detalhada deste tipo será disponibilizada em breve. Você já pode definir preço, descrição e disponibilidade.')]);

const stepB=(n,name)=>group(`${n}`,[row(name,{chevron:false,right:more})]);
const trainLib=(title)=>page({title,body:[flds(select('Modalidade','Funcional'),field('Título do treino','Circuito de base'),textarea('Descrição','Força e resistência em quatro etapas.')),h2('Exercícios',link('Adicionar exercício')),group('',[row('Agachamento livre',{icon:'dumb',s:'3 séries · 12 repetições',chevron:false,right:more}),row('Flexão de braço',{icon:'dumb',s:'3 séries · 10 repetições',chevron:false,right:more})]),h2('Etapas da sessão',link('Adicionar')),group('',[row('Aquecimento',{s:'8 min',chevron:false,right:more}),row('Bloco principal',{s:'4 rodadas',chevron:false,right:more})])],foot:btn('Salvar treino')});
const food=(n,m)=>row(n,{s:m,chevron:false,right:trash});
const meal=(i,name,time,foods)=>[h2(`${i}`,mv(trash)),flds(field('Nome',name),field('Horário',time)),foods?group('',foods):'',foods?flds(field('Quantidade (g)','100'),field('Observações','')):'',pad(btn('Adicionar alimento',{sec:true,icon:'plus'}))];
const dietBody=()=>[h2('Plano alimentar'),text('Monte as refeições e metas entregues após a compra.'),flds(field('Título','Plano de 1.900 kcal'),textarea('Objetivo','Manter energia nos treinos.')),h2('Refeições',link('Adicionar')),...meal(1,'Café da manhã','07:00',[food('Ovo cozido','146 kcal · Proteínas 13 g · Carboidratos 1 g · Gorduras 10 g'),food('Banana prata','98 kcal · Proteínas 1 g · Carboidratos 26 g · Gorduras 0 g')]),...meal(2,'Almoço','12:30'),...meal(3,'Jantar','20:00'),h2('Resumo'),pad(OF.numbers([['244','kcal'],['14 g','Proteínas'],['27 g','Carboidratos'],['10 g','Gorduras']]).replace('class="nstat"','class="nstat nbox"'))];
const diet=()=>manage(1,dietBody(),{foot:btn('Salvar plano alimentar')});
const foodSearch=(st)=>manage(1,[h2('1',mv()),flds(field('Nome','Café da manhã'),field('Horário','07:00')),pad(btn('Adicionar alimento',{sec:true,icon:'plus'})),gap(12),search('Buscar alimento',{value:'aveia'}),
 st==='load'?loading():st==='err'?pad(btn('Tentar novamente',{sec:true,icon:'sync'})):group('',[row('Aveia em flocos',{s:'Base nutricional',right:plusR}),row('Farelo de aveia',{s:'Base nutricional',right:plusR})])],{foot:btn('Salvar plano alimentar')});
const loadFail=()=>manage(1,[note('Não foi possível carregar o treino existente.',{red:true}),pad(btn('Tentar novamente',{sec:true}))]);
const loadFailDiet=()=>manage(1,[note('Não foi possível carregar o plano alimentar.',{red:true}),pad(btn('Tentar novamente',{sec:true}))]);

const protoForm=()=>manage(1,[h2('Protocolo'),pad(btn('Usar protocolo existente',{sec:true,icon:'list'})),flds(field('Nome','Hidratação no treino longo'),field('Categoria','Corrida'),textarea('Descrição','Antes, durante e depois do longão.')),h2('Etapas'),
 h2('Etapa 1',link('Excluir',true)),flds(field('Nome da etapa','Água antes do treino'),textarea('Observações',''),field('Horário','06:00'),field('Detalhes','Beber devagar'),field('Quantidade','500'),field('Unidade','ml'),field('Duração (min)','10'),field('Antecedência do lembrete (min)','15')),group('',[toggle('Etapa obrigatória',true),toggle('Permitir adiamento',false)]),add('Adicionar')],{foot:btn('Salvar')});
const protoLocked=()=>manage(1,[h2('Protocolo'),pad(btn('Usar protocolo existente',{sec:true,icon:'list'})),text('Este modelo não permite edição.'),group('',[row('Água antes do treino',{icon:'check',s:'06:00',chevron:false}),row('Reposição no percurso',{icon:'check',chevron:false})])]);
const protoDiscard=()=>confirm(protoForm(),{title:'Descartar alterações?',text:'As alterações não salvas serão perdidas.',ok:'Descartar',cancel:'Cancelar'});
const pt=(body)=>sheet(protoForm(),{title:'Usar protocolo existente',body:[search('Buscar protocolo'),...body],buttons:btn('Fechar',{sec:true})});
const ptList=()=>pt([group('',[row('Rotina de sono',{s:'Recuperação'}),row('Mobilidade diária',{s:'Mobilidade'})])]);
const ptEmpty=()=>pt([empty('Nenhum protocolo encontrado')]);
const ptError=()=>pt([text('Não foi possível carregar os protocolos.',{center:true}),pad(btn('Tentar novamente',{sec:true}))]);

/* ================= 4. Biblioteca de treinos e programas ================= */
const libPage=(body,foot=true)=>page({title:'Biblioteca de treinos',body,foot:foot?btn('Novo treino',{icon:'plus'}):''});
const progLink=group('',[row('Programas de treinos',{icon:'cal'})]);
const lib=()=>libPage([progLink,group('',[row('Circuito de base',{icon:'dumb',s:'Funcional · 4 etapas',right:more}),row('Intervalado 8x400',{icon:'dumb',s:'Corrida · 3 etapas',right:more}),row('Força de pernas',{icon:'dumb',s:'Musculação · 5 etapas',right:more})]),pad(btn('Ver mais',{sec:true}))]);
const libEmpty=()=>libPage([progLink,empty('Nenhum treino ainda')]);
const libErr=()=>libPage([error('Não foi possível carregar seus treinos.','')],false);
const libLoad=()=>libPage([progLink,loading()]);
const libMenu=()=>menu(lib(),'Opções do treino',[['Duplicar treino','copy']]);
const libDup=(err)=>sheet(lib(),{title:'Duplicar treino',body:flds(field('Título do treino',err?'Ci':'Circuito de base',{err:err?'Informe um título com pelo menos 3 caracteres.':''})),buttons:[btn('Duplicar'),btn('Cancelar',{sec:true})]});
const progPage=(body)=>page({title:'Programas de treinos',right:iconBtn('plus','Novo programa de treino'),body});
const progs=()=>progPage([group('',[row('Base 10 km',{icon:'cal',s:'8 semanas'}),row('Força para corredores',{icon:'cal',s:'6 semanas'})])]);
const progEmpty=()=>progPage([empty('Nenhum programa de treino ainda.')]);
const progErr=()=>progPage([error('Não foi possível carregar o programa.','')]);
const dayRow=(d,w)=>group(d,[w?row(w,{icon:'dumb',chevron:false,right:more}):row('Adicionar treino neste dia',{icon:'plus',chevron:false})]);
const progEdit=(title,err)=>page({title,body:[flds(field('Nome',err?'Ba':'Base 10 km',{err:err?'Informe um nome com pelo menos 3 caracteres.':''}),textarea('Descrição','Oito semanas de base.'),select('Modalidade','Corrida'),field('Semanas','8'),field('Minutos por semana','150')),
 `<div style="display:flex;align-items:center;gap:8px;padding:14px 16px 0"><button aria-label="Semana anterior">${icon('left')}</button><div style="flex:1">${select('','Semana 1')}</div><button aria-label="Próxima semana">${icon('right')}</button></div>`,
 dayRow('Segunda','Intervalado 8x400'),dayRow('Terça'),dayRow('Quarta','Circuito de base'),dayRow('Quinta'),dayRow('Sexta'),dayRow('Sábado','Longo leve'),dayRow('Domingo')],foot:btn('Salvar')});
const moveDay=()=>sheet(progEdit('Programa de treinos'),{title:'Mover treino',body:flds(select('','Semana 1'),select('','Quinta')),buttons:[btn('Salvar'),btn('Cancelar',{sec:true})]});
const dayMenu=()=>menu(progEdit('Programa de treinos'),'Intervalado 8x400',[['Mover para cima','up'],['Mover para baixo','down'],['Mover treino','move'],['Remover','trash',true]]);
const pickW=(body)=>page({title:'Escolher treino',body:[search('Buscar na biblioteca'),...body]});
const pickWList=()=>pickW([group('OnlyFit Health',[row('Caminhada ativa',{s:'Caminhada'}),row('Mobilidade de quadril',{s:'Mobilidade'})]),group('Biblioteca de treinos',[row('Circuito de base',{s:'Funcional'}),row('Intervalado 8x400',{s:'Corrida'})]),pad(btn('Ver mais',{sec:true}))]);
const pickWEmpty=()=>pickW([empty('Nenhum treino disponível na sua biblioteca.')]);

/* ================= 5. Criação de curso ================= */
const csList=(body,foot)=>page({title:'Montar conteúdo',body,foot});
const courses=()=>page({title:'Editar conteúdo',body:[group('Cursos disponíveis',[row('Corrida do zero',{icon:'badge',tag:'Publicado'}),row('Força em casa',{icon:'badge',tag:'Rascunho'}),row('Turma 2025',{icon:'badge',tag:'Arquivado'})])],foot:btn('Novo curso',{icon:'plus'})});
const noCourse=()=>csList([empty('Nenhum curso nesta oferta','Crie o curso desta oferta para adicionar módulos, aulas e materiais de apoio.')],btn('Criar curso',{icon:'plus'}));
const textDlg=(base,title,label,value,err)=>sheet(base,{title,body:flds(field(label,value,{err:err?'Revise os títulos: mínimo de 3 letras':''})),buttons:[btn('Salvar'),btn('Cancelar',{sec:true})]});
const CT=['Aulas','Apresentação','Revisão'];
const course=(sel,body,foot)=>page({title:'Corrida do zero',top:tabs(CT,sel),body,foot});
const lesson=(t,s)=>row(t,{s,chevron:false,right:mv(icon('trash'))});
const lessons=()=>course(0,[group('Primeiros passos · 2 aulas',[lesson('Como começar','Vídeo vertical'),lesson('Aquecimento','Vídeo horizontal · 3 perguntas'),row('Adicionar aula',{icon:'plus',chevron:false})]),group('Ganhando ritmo · 1 aula',[lesson('Planilha da semana','Documento'),row('Adicionar aula',{icon:'plus',chevron:false})])],btn('Novo módulo',{icon:'plus'}));
const modMenu=()=>menu(lessons(),'Menu',[['Renomear módulo','pen'],['Remover','trash',true]]);
const presentation=()=>course(1,[flds(field('Nome do curso','Corrida do zero'),textarea('Descrição curta','Do primeiro trote aos 5 km.')),group('',[toggle('Sequência obrigatória',false),toggle('Comentários',true),toggle('Incluído no Clube',false)]),h2('Capa'),media('running.jpg'),group('',[toggle('Usar a capa da oferta',true)]),save('Salvar alterações')]);
const review=()=>course(2,[card('<b style="font:600 18px Sora,sans-serif">Corrida do zero</b>'),group('',[row('Pronto para publicar',{icon:'check',s:'Rascunho',chevron:false})]),pad(btn('Publicar'))]);
const reviewMissing=()=>course(2,[card('<b style="font:600 18px Sora,sans-serif">Corrida do zero</b>'),group('',[row('Falta completar',{icon:'alert',s:'Rascunho',chevron:false}),row('Pelo menos uma aula',{icon:'circ'}),row('Módulo sem aulas: Ganhando ritmo',{icon:'circ'}),row('Aula sem conteúdo: Aquecimento',{icon:'circ'})]),pad(btn('Publicar',{dis:true}))]);
const reviewPublished=()=>course(2,[hero('Alunos','48','12 concluíram'),group('',[row('Pronto para publicar',{icon:'check',s:'Publicado',chevron:false})]),group('Avaliações das aulas',[row('Como começar',{s:'4,8/5 · 21 avaliações',chevron:false}),row('Aquecimento',{s:'4,6/5 · 14 avaliações',chevron:false})])]);
const rmModule=()=>confirm(lessons(),{title:'Remover este módulo e as aulas dele?',text:'',ok:'Remover',cancel:'Cancelar'});
const rmLesson=()=>confirm(lessons(),{title:'Remover esta aula?',text:'',ok:'Remover',cancel:'Cancelar'});
const coverSec=(st)=>course(1,[h2('Capa'),st==='empty'?'':media('running.jpg'),group('',[toggle('Usar a capa da oferta',st==='offer')]),...(st==='pending'?[note('Ainda não está salva no curso. Toque em Salvar capa.'),save('Salvar capa')]:[]),...(st==='offer'?[]:[pad(btn(st==='empty'?'Adicionar capa':'Trocar capa',{sec:true}))]),text('JPG, PNG ou WebP de até 30 MB. O tamanho é ajustado automaticamente.'),text('A capa é salva assim que você toca em Salvar capa.')]);
const offerStep=(t,b,ic='alert')=>course(2,[note(t,{ic}),pad(b==='Vincular à oferta'?offerAction(btn(b),'link'):btn(b))]);

const STEPS=['Aula','Mídia','Complementos','Revisão'];
const ed=(step,body,{title='Nova aula',b='Continuar',back=step>0}={})=>page({title,top:tabs(STEPS,step),body,foot:[btn(b),back?btn('Voltar',{sec:true}):''].join('')});
const lesAula=()=>ed(0,[flds(field('Nome da aula','Como começar'),textarea('Resumo','O primeiro trote sem pressa.'),textarea('Texto da aula',''))]);
const itemRow=(i,t,s)=>row(t,{icon:i,s,chevron:false,right:trash});
const lesCompl=()=>ed(2,[h2('Da plataforma'),group('',[itemRow('dumb','Intervalado 8x400','Treino'),itemRow('salad','Plano de 1.900 kcal','Dieta')]),chips(['Treino','Programa de treinos','Protocolo','Dieta','Exercício'],-1),
 group('',[toggle('Aula de amostra',false),toggle('Conta para a conclusão',true)]),h2('Ajustes da aula'),flds(select('Liberar após','Na hora'),select('Pré-requisito','Nenhum'),select('Comentários','Como no curso')),group('',[toggle('Transcrição',false)])]);
const relPick=()=>sheet(lesCompl(),{title:'Liberar após',body:radios([['Na hora'],['1 dia'],['3 dias'],['7 dias'],['14 dias'],['21 dias'],['30 dias'],['60 dias'],['90 dias']],0)});
const preReq=()=>sheet(lesCompl(),{title:'Pré-requisito',body:radios([['Nenhum'],['Como começar'],['Aquecimento']],0)});
const comPick=()=>sheet(lesCompl(),{title:'Comentários',body:radios([['Como no curso'],['Ligados'],['Desligados']],0)});
const materialOriginalName='planilha.pdf';
// Uma fonte de conteúdo para a prévia e para o PDF baixado.
const materialPdfLines=[
  'Planilha de treino da semana',
  'Segunda: caminhada leve - 20 minutos',
  'Quarta: caminhada e trote - 25 minutos',
  'Sexta: caminhada leve - 20 minutos'
];
const materialDownloadKey='onlyfit.prototype.lesson-material.download';
const materialDownloadSettings=()=>JSON.parse(sessionStorage.getItem(materialDownloadKey)||'{"enabled":true,"days":0}');
const materialCanDownload=()=>{
  const settings=materialDownloadSettings();
  return settings.enabled&&(!settings.days||Date.now()>=settings.unlockAt);
};
const materialDownloadSummary=()=>{
  const {enabled,days}=materialDownloadSettings();
  if(!enabled)return 'Apenas leitura';
  return days?`Download · Após ${days} ${days===1?'dia':'dias'}`:'Download · Imediatamente';
};
const materialPdf=()=>{
  const operations=materialPdfLines.map((line,i)=>
    `BT /F1 ${i?15:24} Tf 56 ${770-i*39} Td (${line}) Tj ET`).join('\n');
  const objects=[
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${operations.length} >>\nstream\n${operations}\nendstream`
  ];
  let pdf='%PDF-1.4\n';
  const offsets=objects.map((object,index)=>{
    const offset=pdf.length;
    pdf+=`${index+1} 0 obj\n${object}\nendobj\n`;
    return String(offset).padStart(10,'0')+' 00000 n ';
  });
  const xref=pdf.length;
  pdf+=`xref\n0 6\n0000000000 65535 f \n${offsets.join('\n')}\ntrailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return new Blob([pdf],{type:'application/pdf'});
};
const materialTitleKey='onlyfit.prototype.lesson-material.planilha';
const materialEscape=value=>value.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const materialTitle=()=>materialEscape(sessionStorage.getItem(materialTitleKey)||materialOriginalName);
const lesReview=()=>ed(3,[card('O primeiro trote sem pressa.'),group('',[row(materialTitle(),{icon:'file',s:'PDF · '+materialDownloadSummary(),chevron:false}),row('Intervalado 8x400',{icon:'dumb',s:'Treino',chevron:false})])],{b:'Salvar aula'});
const media1=(extra=[])=>ed(1,[h2('Formato do vídeo'),chips(['Vídeo vertical','Vídeo horizontal'],0),h2('Vídeo'),media('running.jpg'),h2('Materiais da aula'),...extra,add('Enviar arquivo')]);
const sendFile=()=>sheet(media1(),{title:'Enviar arquivo',body:group('',[row('PDF',{icon:'file'}),row('Imagem',{icon:'photo'}),row('Áudio',{icon:'dmic'}),row('Link',{icon:'ext'})])});
const linkDlg=()=>sheet(media1(),{title:'Link',body:flds(field('Endereço (https://)','https://studionorte.example/guia'),field('Nome do link','Guia da semana')),buttons:[btn('Salvar'),btn('Cancelar',{sec:true})]});
const fileErr=t=>media1([note(t,{red:true})]);
const itemPick=(body)=>sheet(lesCompl(),{title:'Treino',body:[search('Buscar'),...body]});
const itList=()=>itemPick([group('',[row('Circuito de base',{right:plusR}),row('Intervalado 8x400',{right:plusR})])]);
const itEmpty=()=>itemPick([empty('Nada para escolher')]);
const itErr=()=>itemPick([pad(btn('Tentar novamente',{sec:true}))]);
const qCard=()=>[h2('Pergunta 1',link('Remover',true)),flds(field('Pergunta','Qual é o primeiro passo?')),radios([['Aquecer',''],['Correr no máximo','']],0),flds(field('Opção 1','Aquecer'),field('Opção 2','Correr no máximo')),pad(btn('Nova opção',{sec:true,icon:'plus'})),flds(textarea('Explicação',''))];
const quizEd=()=>ed(2,[h2('Quiz'),group('',[toggle('Obrigatório para concluir',true)]),card('<span style="display:block;margin-bottom:8px">Nota mínima: 70%</span><input type="range" value="70" min="0" max="100" step="5" style="width:100%;accent-color:#1f8f7a">'),...qCard(),add('Nova pergunta')]);
const quizEdEmpty=()=>ed(2,[h2('Quiz'),add('Nova pergunta')]);
const dlRow=()=>media1([
  group('',[`<div style="display:flex;align-items:center;padding-right:12px">
    ${row('<span data-material-title>'+materialTitle()+'</span>',{icon:'file',s:materialDownloadSummary(),chevron:false}).replace('<button ', '<button data-lesson-material="download" ')}
    <button type="button" data-lesson-material="rename" aria-label="Renomear material" style="display:grid;place-items:center;min-width:44px;min-height:44px">${icon('pen')}</button>
    ${trash}
  </div>`]),
  pad(btn('Ver como aluno',{sec:true}).replace('<button ','<button data-lesson-material="student" '))
]);
const studentLessonMaterial=()=>lessonPage(1,[
  group('Materiais da aula',[row(materialTitle(),{icon:'file',s:'PDF'}).replace('<button ','<button data-lesson-material="open-pdf" ')])
]);
const materialRoute=id=>{
  const target=window.parent===window?window:window.parent;
  target.location.hash='ofertas/'+id;
};
const renameLessonMaterial=screen=>{
  const host=document.createElement('div');
  host.dataset.materialRename='';
  host.innerHTML=sheet('',{
    title:'Renomear material',
    body:flds(field('Nome do material',materialTitle(),{hint:'Este é o nome que o aluno verá.'})),
    buttons:[btn('Salvar').replace('<button ','<button data-lesson-material="save" '),btn('Cancelar',{sec:true}).replace('<button ','<button data-lesson-material="cancel" ')]
  });
  const dialog=host.querySelector('[role="dialog"]');
  dialog.setAttribute('aria-label','Renomear material');
  dialog.setAttribute('aria-modal','true');
  const input=host.querySelector('input');
  input.maxLength=120;
  input.required=true;
  screen.append(host);
  input.focus();
  input.select();
};
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-lesson-material]');
  if(!button)return;
  event.preventDefault();
  event.stopImmediatePropagation();
  const screen=button.closest('.screen');
  const action=button.dataset.lessonMaterial;
  if(action==='download'){
    const settings=materialDownloadSettings();
    materialRoute(!settings.enabled?'download-leitura':settings.days?'download-prazo':'download-folha');
    return;
  }
  if(action==='open-pdf'){materialRoute('aula-material-pdf');return}
  if(action==='download-pdf'){
    if(!materialCanDownload())return;
    const url=URL.createObjectURL(materialPdf());
    const link=document.createElement('a');
    link.href=url;link.download=materialOriginalName;
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    return;
  }
  if(action==='toggle-download'){
    const enabled=button.getAttribute('aria-checked')==='true';
    materialRoute(enabled?'download-leitura':'download-folha');
    return;
  }
  if(action==='save-download'){
    const sheet=button.closest('[role="dialog"]');
    const enabled=sheet.querySelector('[data-lesson-material="toggle-download"]').getAttribute('aria-checked')==='true';
    const input=sheet.querySelector('input');
    const days=enabled&&input?Number(input.value):0;
    if(enabled&&input&&(!Number.isInteger(days)||days<1)){
      input.setCustomValidity('Informe um prazo de pelo menos um dia.');
      input.reportValidity();
      input.addEventListener('input',()=>input.setCustomValidity(''),{once:true});
      return;
    }
    const saved=materialDownloadSettings();
    const unlockAt=saved.enabled&&saved.days===days?saved.unlockAt:Date.now()+days*86400000;
    sessionStorage.setItem(materialDownloadKey,JSON.stringify({enabled,days,unlockAt}));
    materialRoute('download-linha');
    return;
  }
  if(action==='student'){materialRoute('aula-material-aluno');return}
  if(!screen)return;
  const host=screen.querySelector('[data-material-rename]');
  if(action==='rename'){
    if(!host)renameLessonMaterial(screen);
    return;
  }
  if(!host)return;
  if(action==='save'){
    const input=host.querySelector('input');
    const title=input.value.trim();
    if(!title){
      input.value='';
      input.reportValidity();
      return;
    }
    sessionStorage.setItem(materialTitleKey,title);
    document.querySelectorAll('[data-material-title]').forEach(label=>{label.textContent=title});
  }
  host.remove();
  screen.querySelector('[data-lesson-material="rename"]')?.focus();
},true);
const dlSheet=(on,after,extra={})=>sheet(dlRow(),{title:materialTitle(),body:[group('',[toggle('Permitir download',on).replace('<button ','<button data-lesson-material="toggle-download" ')]),on?radios([['Imediatamente'],['Após um prazo']],after?1:0):'',after?flds(field('Prazo em dias',String(materialDownloadSettings().days||7),{type:'number',hint:'O prazo começa quando a pessoa ganha acesso.',...extra})):''],buttons:btn('Salvar').replace('<button ','<button data-lesson-material="save-download" ')});
const dlForced=()=>sheet(dlRow(),{title:'aula.zip',body:[group('',[toggle('Permitir download',true)]),text('Este formato precisa de download para ser aberto.'),radios([['Imediatamente'],['Após um prazo']],0)],buttons:btn('Salvar')});

/* ================= 6. Página de venda ================= */
const saleSec=()=>manage(3,[h2('Página de venda'),media('running.jpg',{ratio:'3/4'}),pad(btn('Publicar'),btn('Editar página',{sec:true}))]);
const videoToast=t=>`${saleSec()}<div class="toast on" role="status" style="display:flex;gap:12px;align-items:center;white-space:normal"><span style="flex:1">${t}</span><b>Ver planos</b></div>`;
const salePage=(extra=[])=>[media('running.jpg',{ratio:'4/3',radius:0}),pad(`<h1 style="font:700 26px Sora,sans-serif">Plano Corrida 10 km</h1><p style="color:var(--mute);margin-top:6px">Do trote aos 10 km em oito semanas.</p>`),...extra,h2('O que você recebe'),group('',[row('Planilha semanal',{icon:'check',chevron:false}),row('Aulas de técnica',{icon:'check',chevron:false})]),card(kv([['Preço','R$ 89,00',true]]))];
const draftPreview=()=>page({title:'Prévia da página de venda',body:salePage(),foot:btn('Comprar · R$ 89,00')});
const orderRows=()=>['Preço da oferta','O que você recebe','Perguntas frequentes','Garantia'].map(t=>row(t,{chevron:false,right:mv()}));
const pageCfg=()=>page({title:'Página de venda',body:[h2('Capa'),media('running.jpg'),pad(btn('Escolher imagem de capa',{sec:true,icon:'photo'})),
 flds(field('Título','Plano Corrida 10 km'),field('Subtítulo','Do trote aos 10 km em oito semanas.'),textarea('Sobre','Treino guiado por Marina Duarte.'),textarea('O que você recebe','Planilha semanal\nAulas de técnica',{ph:'Itens, um por linha'}),field('Preço da oferta','R$ 89,00'),field('Preço anterior (opcional)','R$ 129,00')),
 group('',[toggle('Mostrar contagem regressiva',false,'Defina e salve o fim das vendas para exibir o contador.')]),flds(field('Dias de garantia','7')),group('',[toggle('Mostrar perguntas frequentes',true)]),
 h2('Pergunta 1',link('Remover pergunta 1',true)),flds(field('Pergunta','Preciso já correr?'),textarea('Resposta','Não. O plano começa com caminhada.')),add('Adicionar pergunta'),
 group('Ordem das seções',orderRows()),pad(btn('Restaurar ordem padrão',{sec:true}),btn('Recarregar',{sec:true}))],foot:btn('Salvar')});
const pageCfgErr=()=>page({title:'Página de venda',body:[note('Página alterada em outro lugar',{red:true}),flds(field('Título','',{err:'Informe o título da página.'}),field('Preço anterior (opcional)','R$ 50,00',{err:'O preço anterior deve ser maior que o atual.'}),field('Dias de garantia','3',{err:'Informe de 7 a 365 dias ou deixe em branco.'})),pad(btn('Recarregar',{sec:true}))],foot:btn('Salvar')});

const guide=(n,title,body,b='Continuar')=>page({title:'Página de venda',body:[text(`Etapa ${n} de 7`),h2(title),...body],foot:[btn(b),n>1?btn('Voltar',{sec:true}):''].join('')});
const g1=()=>guide(1,'Confira os dados da oferta',[text('Do trote aos 10 km em oito semanas.',{mute:false}),text('Online'),group('',[row('Planilha semanal',{chevron:false}),row('Aulas de técnica',{chevron:false})]),pad(btn('Editar dados da oferta',{sec:true}))]);
const g2=()=>guide(2,'Quais seções sua página terá?',[checks(check('Capa',true),check('O que você recebe',true),check('Para quem é',true),check('Depoimentos',false),check('Perguntas frequentes',true),check('Garantia',false))]);
const paletteBody=()=>[h2('Tema'),chipsLine(['Cinema','Editorial','Energia','Sereno','Ateliê'],0),h2('Paleta'),chipsLine(['Oceano','Lima','Papel','Porcelana','Pétala'],0),chips(['Escura','Clara'],0)];
const g3=()=>guide(3,'Escolha o tema e a paleta',paletteBody());
const g4=()=>guide(4,'O que você recebe',[flds(field('Título','O que você recebe'),textarea('Itens, um por linha','Planilha semanal\nAulas de técnica'))]);
const g5=()=>guide(7,'Revise a página',salePage(),'Pronto');

const edHeader=(status='Rascunho salvo',canPub=true)=>`<div class="kbar"><button aria-label="Fechar editor">${icon('x')}</button><b>Editar página</b><button aria-label="Desfazer">${icon('undo')}</button><button aria-label="Refazer" style="transform:scaleX(-1)">${icon('undo')}</button><button aria-label="Ver como visitante">${icon('eye')}</button><button aria-label="Mais ações">${icon('more')}</button></div><div style="padding:0 16px 8px"><small style="display:block;margin-bottom:6px;font-size:12.5px;color:var(--mute);text-align:center">${status}</small>${btn('Publicar',{dis:!canPub})}</div>`;
const tools=`<div style="display:grid;grid-template-columns:repeat(4,1fr);text-align:center;font-size:12px">${[['plus','Adicionar bloco'],['pix','Tema'],['grid','Modelos'],['hist','Versões']].map(([i,l])=>`<button style="display:grid;gap:4px;justify-items:center">${icon(i)}<span>${l}</span></button>`).join('')}</div>`;
const editor=(o={})=>page({head:edHeader(o.status,o.pub!==false),top:o.banner||'',body:salePage(),foot:tools});
const banner=(t,b)=>`<div class="cbx" style="margin:0 16px;display:flex;gap:10px;align-items:center;color:var(--red)">${icon('alert')}<span style="flex:1">${t}</span>${link(b)}</div>`;
const edDenied=()=>page({title:'Editar página',body:centered('<b>Você não pode editar a página desta oferta.</b>')});
const edError=()=>page({title:'Editar página',body:centered('<b>Não foi possível abrir a página.</b>',btn('Tentar de novo',{sec:true}))});
const edLoading=()=>page({title:'Editar página',body:loading()});
const edMenu=()=>menu(editor(),'Mais ações',[['Despublicar página','eye',true]]);
const exitEd=()=>sheet(editor({status:'Não salvou'}),{title:'Há alterações que não foram salvas.',buttons:[btn('Ficar'),btn('Sair assim',{del:true})]});
const blockRows=l=>group('',l.map(t=>row(t,{icon:'plus',chevron:false})));
const addBlock=(open)=>sheet(editor(),{title:'Adicionar bloco',body:[blockRows(['Capa','O que você recebe','Para quem é','Depoimentos','Perguntas frequentes','Garantia']),...(open?[blockRows(['Quem vai te treinar','Preço','Informações legais']),group('Conversão',['Cupom','Contador','Escassez','Order bump','Upsell'].map(t=>row(t,{icon:'plus',chevron:false}))),group('Blocos de movimento: 0 de 3',['Capa em vídeo','Sequência de quadros','História fixa','Vídeo na rolagem','Camadas em paralaxe'].map(t=>row(t,{icon:'plus',chevron:false})))]:[group('',[row('Mais blocos',{icon:'down',chevron:false})])])]});
const theme=()=>sheet(editor(),{body:paletteBody()});
const background=()=>sheet(editor(),{title:'Imagem de fundo',body:[media('bodybuilding.jpg'),pad(btn('Trocar',{sec:true}),btn('Limpar',{sec:true})),h2('Cor da sobreposição'),chipsLine(['Fundo da página','Cartões','Texto','Destaque'],0),card('<span style="display:block;margin-bottom:8px">60%</span><input type="range" value="60" style="width:100%;accent-color:#1f8f7a">')]});
const versions=(body)=>sheet(editor(),{title:'Versões',body});
const restore='<u>Restaurar</u>';
const verList=()=>versions([group('',[row('Versão 3',{s:'18/12/2026 09:40',chevron:false,right:restore}),row('Versão 2',{s:'02/12/2026 17:05',chevron:false,right:restore})])]);
const verEmpty=()=>versions(empty('Nenhuma versão publicada ainda.'));
const verError=()=>versions([text('Não foi possível carregar as versões.',{center:true}),pad(btn('Tentar de novo',{sec:true}))]);
const verRestoreErr=()=>versions([note('Não foi possível restaurar a versão.',{red:true}),group('',[row('Versão 3',{chevron:false,right:restore})])]);
const panel=(sel,body,name='O que você recebe')=>sheet(editor(),{title:name,body:[tabs(['Conteúdo','Estilo'],sel),...body,`<div class="nacts" style="display:grid;grid-template-columns:repeat(3,1fr)">${['Subir','Descer','Duplicar','Esconder','Apagar'].map(t=>`<button${t==='Apagar'?' style="color:var(--red)"':''}>${t}</button>`).join('')}</div>`],buttons:btn('Pronto')});
const pContent=()=>panel(0,[flds(field('Título','O que você recebe'),textarea('Itens, um por linha','Planilha semanal\nAulas de técnica'),field('Texto do botão','Comprar')),pad(btn('Adicionar bloco aqui',{sec:true,icon:'plus'}))]);
const pStyle=()=>panel(1,[flds(select('Templates','Template 1'),select('Identificação da pessoa','Somente nome'),select('Orientação','Horizontal'),select('Ênfase','Estável'),select('Movimento','Surgir'),select('Visível em','Todos'))]);
const delBlock=()=>confirm(pContent(),{title:'Apagar &quot;O que você recebe&quot;?',text:'',ok:'Apagar',cancel:'Cancelar'});
const addTesti=()=>sheet(panel(0,[pad(btn('Adicionar depoimento',{sec:true}))],'Depoimentos'),{title:'Adicionar depoimento',body:[flds(textarea('Texto',''),field('Autor','')),h2('Imagem'),pad(btn('Escolher',{sec:true,icon:'photo'}))],buttons:[btn('Pronto'),btn('Cancelar',{sec:true})]});
const addFaq=()=>sheet(panel(0,[pad(btn('Adicionar pergunta',{sec:true}))],'Perguntas frequentes'),{title:'Adicionar pergunta',body:flds(field('Pergunta',''),textarea('Resposta','')),buttons:[btn('Pronto'),btn('Cancelar',{sec:true})]});
const imgField=(st)=>panel(0,[h2('Imagem'),...(st==='empty'?[pad(btn('Escolher',{sec:true,icon:'photo'}))]:st==='load'?[loading()]:st==='err'?[note('A imagem passa de 10 MB.',{red:true}),pad(btn('Escolher',{sec:true}))]:[media('running.jpg'),pad(btn('Trocar',{sec:true}),btn('Limpar',{sec:true}))])],'Capa');
const range=(t,v)=>card(`<span style="display:block;margin-bottom:8px">${t}</span><input type="range" value="${v}" style="width:100%;accent-color:#1f8f7a">`);
const lenChips=()=>[h2('Duração da rolagem'),chips(['Curta','Média','Longa'],1)];
const cineCover=()=>panel(0,[h2('Imagem de espera'),text('Obrigatória: é a primeira imagem e a que aparece nos aparelhos sem movimento.'),media('bodybuilding.jpg'),h2('Vídeo'),pad(btn('Trocar',{sec:true})),h2('Imagem leve (opcional)'),pad(btn('Escolher',{sec:true})),group('',[toggle('Repetir em laço',true)]),range('Escurecer o vídeo: 40%',40),flds(field('Título','Corra seus 10 km'),field('Subtítulo',''),field('Texto do botão','Começar'))],'Capa em vídeo');
const cineFrames=()=>panel(0,[h2('12 de 60 quadros'),group('',[1,2,3].map(n=>row(`Quadro ${n}`,{img:'running.jpg',chevron:false,right:mv(icon('trash'))}))),add('Adicionar quadros'),...lenChips()],'Sequência de quadros');
const cineSteps=()=>panel(0,[h2('Passos · 2/6'),h2('Passo 1',mv(icon('trash'))),flds(field('Título do passo','Base'),textarea('Texto do passo','Duas semanas de adaptação.')),h2('Imagem do passo'),media('running.jpg'),add('Adicionar passo'),...lenChips()],'História fixa');
const cineLayers=()=>panel(0,[h2('Camadas · 2/4'),h2('Camada 1',mv(icon('trash'))),media('bodybuilding.jpg'),range('Velocidade 0,4',40),add('Adicionar camada')],'Camadas em paralaxe');
const convCount=()=>panel(0,[text('Datas e vagas vêm das configurações da oferta.'),flds(field('Título','A oferta termina em')),group('',[toggle('Mostrar segundos',true),toggle('Mostrar o total de vagas',false)]),text('Variáveis: {offerName}')],'Contador');
const convExtra=()=>panel(0,[text('No app, o extra é oferecido depois da primeira compra.'),flds(field('Título','Leve também'),field('Selo','Oferta extra'),field('Texto do botão','Quero também')),group('',[toggle('Mostrar imagem',true)])],'Order bump');
const convCoupon=()=>panel(0,[text('O cupom aparece só no link e na web.'),flds(field('Título','Tem um cupom?'))],'Cupom');
const unpublish=()=>confirm(saleSec(),{title:'Despublicar a página?',text:'Os compradores deixam de ver esta página. O rascunho continua.',ok:'Despublicar página',cancel:'Cancelar'});
const ai=(body,buttons)=>sheet(editor(),{title:'Criar página com IA',body,buttons});
const aiForm=(err,msg)=>ai([...(msg?[note(msg,{red:true})]:[]),flds(textarea('Descreva o que você vende e para quem',err?'Plano de corrida':'Plano de oito semanas para quem quer correr 10 km.')),text(err?'16 de 500':'52 de 500'),...(err?[note('Escreva pelo menos 20 caracteres.',{red:true})]:[]),h2('Tom'),chips(['Direto','Acolhedor','Premium'],0)],btn(msg?'Tentar de novo':'Gerar páginas',{dis:err}));
const aiLoading=()=>ai(loading('Criando as páginas...'),btn('Cancelar',{sec:true}));
const aiOpts=()=>ai([1,2].map(n=>h2(`Opção ${n}`)+`<div style="margin:8px 16px 0;height:180px;border-radius:16px;background:url(../img/${n===1?'running':'bodybuilding'}.jpg) center/cover" role="img" aria-label="Prévia da opção ${n}"></div>`+pad(btn('Usar esta'))),'');
const shareBase=()=>manage(3,[h2('Página de venda'),pad(btn('Link da oferta',{sec:true,icon:'ext'}))]);
const share=body=>sheet(shareBase(),{title:'Link da oferta',body});
const shareMain=(metrics)=>share([card('<span style="word-break:break-all">onlyfit.example/o/corrida-10km</span>'),pad(link('Editar endereço')),pad(btn('Compartilhar',{icon:'share'}),btn('Copiar',{sec:true,icon:'copy'})),h2('Últimos 30 dias'),...(metrics?[stat([['214','Visitas'],['37','Toques em comprar'],['9','Vendas']]),h2('Origens'),items(...[['Instagram','140','25','6'],['WhatsApp','74','12','3']].map(([n,v,t,c])=>`<div class="nitem"><div class="ntop"><b>${n}</b></div>${numbers([[v,'Visitas'],[t,'Toques em comprar'],[c,'Vendas']])}</div>`))]:[text('Ainda sem visitas.')])]);
const shareEdit=(err)=>share([flds(field('Endereço','corrida-10km',{err:err||''})),pad(btn('OK'))]);
const shareErr=()=>share([text('Não foi possível carregar o link.',{center:true}),pad(btn('Tentar de novo',{sec:true}))]);

/* ================= 7. Cupons e complementos ================= */
const cpPage=(body,foot=true)=>page({title:'Cupons da oferta',body,foot:foot?btn('Novo cupom',{icon:'plus'}):''});
const cpIntro=text('Descontos que você divulga para as suas ofertas. Não ligam a venda a nenhum afiliado; o cupom do afiliado fica em Afiliados, dentro de cada produto.');
const cps=()=>cpPage([cpIntro,items(...[['NORTE10','Ativo','10% de desconto · Todas as ofertas','12 de 100 usos'],['VOLTA20','Agendado','R$ 20,00 de desconto · 1 oferta','3 usos'],['VERAO','Esgotado','15% de desconto · 2 ofertas','50 de 50 usos'],['OUTONO','Expirado','5% de desconto · 1 oferta','1 uso']].map(([c,t,d,u])=>item(c,{tag:t,sub:`${d}<br>${u}`}))),pad(btn('Carregar mais',{sec:true}))]);
const cpEmpty=()=>cpPage([cpIntro,empty('Nenhum cupom ainda')]);
const cpErr=()=>cpPage([cpIntro,text('Não foi possível carregar.',{center:true}),pad(btn('Tentar de novo',{sec:true}))],false);
const cpFields=(o={})=>[flds(field('Código',o.code||'',{err:o.err||''})),chips(['Percentual','Valor fixo'],o.fixed?1:0),flds(field('Valor',o.value||'',{err:o.verr||''}),o.fixed?select('Moeda do valor fixo','BRL'):'',select('Início','Sem data',{icon:'cal'}),select('Fim','31/01/2027 23:59',{icon:'cal'}),field('Limite de usos','100'),field('Usos por pessoa','1')),group('',[toggle('Todas as ofertas',!o.some)]),o.some?checks(check('Consultoria Performance',true),check('Plano Corrida 10 km',false)):'',group('',[toggle('Valer nas compras pelas lojas',false)]),chips(['Só a primeira','Por meses','Enquanto durar'],o.months?1:0),o.months?flds(field('Meses','3')):'',group('',[toggle('Ativo',true)])];
const cpNew=(o)=>sheet(cps(),{title:'Novo cupom',body:cpFields(o),buttons:btn('Criar cupom')});
const usage=()=>[hero('Desconto dado','R$ 106,80','11 compradores',numbers([['12','Confirmados'],['1','Pendentes'],['87','Restantes']]))];
const sim=()=>[h2('Simular'),flds(select('Oferta','Plano Corrida 10 km')),chips(['Cartão','Pix'],0),card(kv([['Preço','R$ 89,00'],['Desconto','R$ 8,90'],['Cliente paga','R$ 80,10'],['Você receberia sem cupom','R$ 80,20'],['Você recebe com cupom','R$ 71,95',true]]))];
const cpEdit=()=>sheet(cps(),{title:'NORTE10',body:[...usage(),...cpFields({code:'NORTE10',value:'10'}),...sim()],buttons:btn('Salvar')});
const cpUsageErr=()=>sheet(cps(),{title:'NORTE10',body:[note('Não foi possível carregar.',{red:true}),h2('Simular'),flds(select('Oferta','Plano Corrida 10 km')),note('Não foi possível simular.',{red:true})],buttons:btn('Salvar')});
const extrasEntry=()=>page({title:'Gerenciar oferta',body:[h2('Mais ações'),group('',[row('Complementos',{icon:'plus'})])]});
const rule=(n,d,v,on=true,un=false)=>`<div class="nitem"><div class="ntop"><b>${n}</b><span role="switch" aria-checked="${on}" aria-label="Ativo"><i class="ksw" style="display:block"></i></span></div><span class="nsub">${d}<br>${un?'Indisponível agora':'Você recebe '+v}</span><div class="nacts"><button aria-label="Subir">${up()}</button><button aria-label="Descer">${icon('down')}</button></div></div>`;
const exPage=(body)=>page({title:'Complementos',body});
const exInfo=[text('Ativos no máximo: 2 order bumps e 1 upsell.'),text('No app, o extra é oferecido depois da primeira compra.')];
const exList=()=>exPage([...exInfo,h2('Order bumps',link('Adicionar')),items(rule('Guia de nutrição','10% de desconto','R$ 24,30'),rule('Aulas de mobilidade','Sem desconto','',false,true)),h2('Upsell',link('Adicionar')),items(rule('Consultoria Performance','R$ 50,00 de desconto','R$ 241,00'))]);
const exEmpty=()=>exPage([...exInfo,h2('Order bumps',link('Adicionar')),text('Nenhum ainda'),h2('Upsell',link('Adicionar')),text('Nenhum ainda')]);
const exErr=()=>exPage([text('Não foi possível carregar.',{center:true}),pad(btn('Tentar de novo',{sec:true}))]);
const exNew=(t,o={})=>sheet(exList(),{title:t,body:o.none?[text('Nenhuma oferta elegível')]:[h2('Escolha uma oferta'),radios([['Guia de nutrição','R$ 27,00'],['Aulas de mobilidade','R$ 39,00']],0),chips(['Sem desconto','Percentual','Valor fixo'],o.val?1:0),o.val?flds(field('Valor','10')):''],buttons:btn('Salvar',{dis:o.none})});

/* ================= 8. Comprar ================= */
const offer=(extra=[],foot=btn('Comprar · R$ 89,00'))=>page({title:'Detalhes',body:salePage(extra),foot});
const pay=body=>sheet(offer(),{title:'Escolha como pagar',body,buttons:btn('Fechar',{sec:true})});
const offState=b=>page({title:'Oferta',body:b});
const oLoad=()=>offState(loading());
const oErr=()=>offState(error('Não foi possível carregar',''));
const oGone=()=>offState(empty('Oferta indisponível.'));
const oContent=()=>page({title:'Detalhes',body:empty('Este conteúdo não está disponível.')});
const pending=()=>offer([titled('Pagamento pendente','Acesso liberado automaticamente após confirmação do pagamento.',{ic:'clock'})],btn('Ir para pagamento'));
const renew=()=>offer([],text('O período atual segue até 30 de jan. de 2027. O novo período começa depois.',{center:true})+gap(8)+btn('Renovar acesso'));
const renewResume=()=>offer([],text('O novo período começa após a confirmação do pagamento. O acompanhamento continua no mesmo contrato.',{center:true})+gap(8)+btn('Renovar acesso'));
const free=()=>offer([],btn('Obter gratuitamente'));
const appStore=()=>offer([],btn('Comprar pela App Store · R$ 99,90',{icon:'apple'}));
const storeErr=()=>offer([],text('Não foi possível consultar a loja. Tente novamente.',{center:true})+gap(8)+btn('Tentar novamente',{sec:true}));
const storeOff=()=>offer([],text('Esta compra está indisponível na loja do aparelho.',{center:true})+gap(8)+btn('Compra não disponível pelo app',{dis:true}));
const consentErr=()=>offer([note('Contratação indisponível: falta publicar o documento de consentimento exigido por esta oferta.',{red:true}),pad(btn('Tentar novamente',{sec:true}))],btn('Comprar · R$ 320,00',{dis:true}));
const place=()=>offer([h2('Modalidade'),group('',[row('Presencial',{icon:'mpin',chevron:false}),row('12/01/2027 a 06/03/2027',{icon:'cal',chevron:false})]),h2('Local'),card('Studio Norte, sala 2')]);
const inClub=()=>offer([group('',[row('Incluso no Clube Studio Norte',{icon:'crown',v:'Ver o Clube'})])]);
const extraOffer=(b)=>page({title:'Sua oferta extra',body:[media('running.jpg',{ratio:'4/3'}),pad('<h1 style="font:700 24px Sora,sans-serif">Guia de nutrição do corredor</h1><p style="color:var(--mute);margin-top:6px">R$ 27,00</p>')],foot:[btn(b),btn('Agora não',{sec:true})].join('')});
const unit=(v,l)=>`<div style="background:rgb(var(--w)/.07);border-radius:14px;padding:10px 0;text-align:center"><b style="display:block;font:700 24px Sora,sans-serif">${v}</b><small style="color:var(--mute)">${l}</small></div>`;
const countdown=()=>offer([card(`<b style="display:block;margin-bottom:10px">A oferta termina em</b><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${unit('02','Dias')}${unit('14','Horas')}${unit('37','Min')}${unit('09','Seg')}</div>`)]);
const ended=()=>offer([card('<b>Vendas encerradas</b>')],btn('Vendas encerradas',{dis:true}));
const scarce=(t,pct)=>offer([card(`<b style="display:block;margin-bottom:8px">${t}</b>`,progress(pct))],btn('Comprar · R$ 89,00',{dis:pct===100}));
const testimonials=()=>offer([h2('Depoimentos'),text('4,9 · 38 avaliações'),card('<small style="color:var(--mute)">Destacado pelo profissional</small><p style="margin:8px 0">Completei meus primeiros 10 km.</p><b>Rafael Moura</b>'),card('<p style="margin-bottom:8px">Treinos claros e na medida certa.</p><b>Camila Prado</b>')]);
const motionBlock=(img,title,sub,extra='')=>`<div class="app kv zz" style="background:url(../img/${img}) center/cover"><div style="position:absolute;inset:0;background:linear-gradient(transparent 35%,rgba(0,0,0,.8))"></div><div style="position:absolute;left:20px;right:20px;bottom:40px;color:#fff"><h1 style="font:700 28px Sora,sans-serif">${title}</h1><p style="margin:8px 0 14px">${sub}</p>${extra}</div></div>${OF.CHROME().replace('class="status"','class="status" style="color:#fff"').replace('class="hbar"','class="hbar" style="background:#fff"')}`;
const mHero=()=>motionBlock('bodybuilding.jpg','Corra seus 10 km','Oito semanas com Marina Duarte.',btn('Começar').replace('<button ','<button style="color:var(--ink)" '));
const mSeq=()=>motionBlock('running.jpg','Sua passada, quadro a quadro','');
const mStory=()=>motionBlock('running.jpg','Base','Duas semanas de adaptação.','<small>1 / 3</small>');
const mParallax=()=>motionBlock('bodybuilding.jpg','Força que sustenta a corrida','');

/* ================= 9. Área de membros: Only Play ================= */
const tile=(img,t,s,st,pct)=>`<button style="text-align:left;align-self:start"><span style="display:block;aspect-ratio:3/4;border-radius:14px;background:url(../img/${img}) center/cover"></span><b style="display:block;margin-top:6px;font-size:14px">${t}</b><small style="color:var(--mute)">${s}</small>${st?`<small style="display:block;color:var(--mute)">${st}</small>`:''}${pct?progress(pct).replace('padding:0 16px','padding:0'):''}</button>`;
const grid=(...x)=>`<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 16px;margin-top:14px">${x.join('')}</div>`;
const trend=()=>[h2('Em alta na OnlyFit'),`<div style="display:flex;gap:10px;overflow-x:auto;padding:8px 16px 0">${[['running.jpg','Corrida do zero'],['bodybuilding.jpg','Força em casa'],['running.jpg','Primeiros 5 km']].map(([i,t])=>`<button style="flex:none;width:130px;text-align:left"><span style="display:block;aspect-ratio:3/4;border-radius:14px;background:url(../img/${i}) center/cover"></span><small>${t}</small></button>`).join('')}</div>`];
const hubsPage=(body)=>page({title:'Only Play',body});
const pros=()=>group('Seus profissionais',[row('Studio Norte',{av:'SN',s:'Com Marina Duarte · 6 conteúdos'}),row('Rafael Moura',{av:'RM',s:'Com Rafael Moura · 1 conteúdo'})]);
const hubs=()=>hubsPage([search('Buscar profissional ou negócio'),...(testCourseAccess()?onlyPlayTestCourse():[]),group('',[row('Aulas favoritas',{icon:'heart'})]),pros(),pad(btn('Ver mais',{sec:true}))]);
const trending=()=>hubsPage([...trend(),pros()]);
const hubHead=[`<div style="display:flex;gap:12px;align-items:center;padding:0 16px"><span class="av">SN</span><span><b>Studio Norte</b><small style="display:block;color:var(--mute)">Com Marina Duarte · 6 conteúdos</small></span></div>`,search('Buscar por título ou profissional'),chipsLine(['Em andamento','Concluídos','Acesso encerrado'],-1)];
const hub=()=>page({title:'Conteúdo',right:iconBtn('filter','Filtrar'),body:[...hubHead,h2('Liberado para você'),grid(tile('running.jpg','Corrida do zero','Com Marina Duarte','Em andamento',40),tile('bodybuilding.jpg','Força em casa','Com Marina Duarte','Concluído'),tile('running.jpg','Mobilidade diária','Com Rafael Moura','Novo'),tile('bodybuilding.jpg','Como respirar','Com Marina Duarte','')),pad(btn('Ver mais',{sec:true}))]});
const hubFilter=()=>sheet(hub(),{body:radios([['Todos'],['Cursos'],['Vídeos'],['Artigos']],0)});
const rail=(body)=>page({title:'Conteúdo',body:[hubHead[0],grid(tile('running.jpg','Corrida do zero','Com Marina Duarte','Em andamento',40)),h2('Conheça também'),...body]});
const showcase=()=>rail([grid(tile('bodybuilding.jpg','Consultoria Performance','R$ 320,00'),tile('running.jpg','Plano Corrida 10 km','R$ 89,00')),pad(btn('Ver mais',{sec:true}))]);
const showLoad=()=>rail([loading()]);
const showErr=()=>rail([text('Não foi possível carregar a vitrine.',{center:true}),pad(btn('Tentar novamente',{sec:true}))]);
const sk=h=>`<div style="margin:12px 16px 0;height:${h}px;border-radius:14px;background:rgb(var(--w)/.07)"></div>`;
const hubLoading=()=>hubsPage([`<div role="progressbar" aria-label="Carregando…">${sk(50)}${sk(160)}${sk(72)}${sk(72)}</div>`]);
const hubError=()=>hubsPage([empty('Conteúdo temporariamente indisponível','Confira sua conexão e tente novamente.','Tentar novamente')]);
const hubNoResult=()=>page({title:'Conteúdo',right:iconBtn('filter','Filtrar'),body:[...hubHead,empty('Conteúdo indisponível.','','Limpar filtros')]});
const hubEmpty=()=>hubsPage([empty('Nenhum conteúdo liberado','Os negócios dos seus conteúdos aparecerão aqui.')]);
const hubEnded=()=>hubsPage([empty('Acesso indisponível','Este conteúdo expirou ou não está mais disponível para a sua conta.','Ver minhas compras')]);
const areaBar=()=>page({title:'Only Play',body:[group('',[row('Corrida do zero',{img:'running.jpg',s:'Studio Norte'})]),pad(btn('Ver minhas compras',{sec:true,icon:'bag'}))]});

/* ================= 10. Consumir curso e materiais ================= */
const LT=['Sobre','Materiais','Comentários','Transcrição'];
const lessonPage=(sel,body,extra={})=>{
  const test=testOfferState().access;
  const video=test
    ? '<video data-test-lesson-video controls playsinline preload="metadata" poster="../img/running.jpg" src="../img/inspira-video.mp4" aria-label="Vídeo da aula Como começar" style="display:block;width:100%;max-height:270px;background:#000"></video>'
    : media('running.jpg',{play:true,radius:0}).replace('<div ','<button aria-label="Pinça no vídeo" ').replace('margin:12px 16px 0','width:100%').replace(/<\/div>$/,'</button>');
  return page({title:'Como começar',body:[video,tabs(LT,sel),...(test?[videoStatus()]:[]),...body],
    ...(test?{foot:offerAction(btn('Próxima aula',{sec:true}).replace('<button ','<button data-test-next-lesson '),'text-lesson')}:{}),...extra});
};
const transcript=()=>lessonPage(3,[group('',[row('Comece caminhando por cinco minutos.',{v:'00:04',chevron:false}),row('Depois alterne trote e caminhada.',{v:'00:12',chevron:false}),row('Respire no seu ritmo.',{v:'00:21',chevron:false})])]);
const noTranscript=()=>lessonPage(3,[empty('Transcrição indisponível')]);
const videoState=(t,b)=>`<div class="app kv zz"><div class="scroll"><div style="margin-top:50px;aspect-ratio:9/13;background:#000;color:#fff;display:grid;place-content:center;gap:12px;justify-items:center;text-align:center;padding:24px"><b>${t}</b><button class="go" style="width:auto;padding-inline:24px;color:var(--ink)">${b}</button></div></div></div>${OF.CHROME()}`;
const comment=(own)=>`<div style="display:flex;gap:10px;padding:12px 16px"><span class="av">${own?'RM':'MD'}</span><div style="flex:1"><b>${own?'Rafael Moura':'Marina Duarte'}</b>${own?'':' <span class="zt">Profissional</span>'}<p style="margin:4px 0;line-height:1.45">${own?'Posso fazer na esteira?':'Pode sim, com 1% de inclinação.'}</p><small style="display:flex;gap:14px;color:var(--mute)"><span style="display:flex;gap:4px">${icon('heart')}3</span><b>Responder</b></small></div><button aria-label="Mais ações">${icon('vdots')}</button></div>`;
const composer=(head='',val='')=>`${head?`<div style="display:flex;justify-content:space-between;font-size:13px;color:var(--mute);margin-bottom:6px"><span>${head}</span><b>Cancelar</b></div>`:''}<div style="display:flex;gap:8px;align-items:center"><div class="search" style="flex:1"><input placeholder="Escreva um comentário" value="${val}"></div><button aria-label="Enviar">${icon('send')}</button></div>`;
const comments=(head,val)=>lessonPage(2,[comment(true),comment(false)],{foot:composer(head,val)});
const cMenu=()=>menu(comments(),'Mais ações',[['Responder','chat'],['Editar comentário','pen'],['Excluir comentário','trash',true],['Remover como moderador','shield',true],['Denunciar comentário','flag']]);
const cReply=()=>comments('Respondendo a Marina Duarte','');
const cEdit=()=>comments('Editar comentário','Posso fazer na esteira?');
const cLoad=()=>lessonPage(2,[loading()],{foot:composer()});
const cErr=()=>lessonPage(2,[text('Não foi possível carregar.',{center:true}),pad(btn('Tentar novamente',{sec:true}))],{foot:composer()});
const cConfirm=(t,del=true)=>confirm(comments(),{title:t,text:'',ok:'Confirmar',del,cancel:'Cancelar'});
const quizCard=()=>lessonPage(0,[card('<b>Quiz</b><p style="color:var(--mute);margin:4px 0 12px">3 perguntas · Melhor nota: 67%</p>',btn('Responder de novo'))]);
const quizQ=()=>sheet(quizCard(),{title:'Quiz',body:[text('1 de 3'),h2('Qual é o primeiro passo?'),radios([['Aquecer'],['Correr no máximo'],['Alongar parado']],0)],buttons:btn('Próxima')});
const quizResult=(ok)=>sheet(quizCard(),{title:'Quiz',body:[hero(ok?'Aprovado':'Mínimo de 70%',ok?'100%':'33%','de acerto'),group('',[row('Qual é o primeiro passo?',{icon:'check',s:'Resposta correta',chevron:false}),row('Quantas vezes na semana?',{icon:ok?'check':'x',s:ok?'Resposta correta':'Resposta incorreta<br>Resposta correta: Três',chevron:false})])],buttons:[btn('Responder de novo'),btn('Fechar',{sec:true})]});
const locked=(t)=>page({title:'Aula',body:centered(icon('lock'),'<b>Bloqueada</b>',`<span style="color:var(--mute)">${t}</span>`)});
const unavail=()=>page({title:'Aula',body:empty('Conteúdo temporariamente indisponível','Confira sua conexão e tente novamente.','Tentar novamente')});
const lessonUnavail=()=>page({title:'Aula',body:empty('Conteúdo temporariamente indisponível')});
const accessEnded=()=>page({title:'Aula',body:empty('Acesso indisponível','Este conteúdo expirou ou não está mais disponível para a sua conta.','Ver minhas compras')});
const favs=(body)=>page({title:'Aulas favoritas',body});
const favList=()=>favs([group('',[row('Como começar',{img:'running.jpg',s:'Corrida do zero'}),row('Agachamento sem dor',{img:'bodybuilding.jpg',s:'Força em casa'})])]);
const favEmpty=()=>favs([empty('Nenhuma aula favorita','Salve aulas para encontrá-las rapidamente aqui.')]);
const favErr=()=>favs([empty('Conteúdo temporariamente indisponível','Confira sua conexão e tente novamente.','Tentar novamente')]);
const reader=(title,body,foot)=>page({title,right:iconBtn('down','Baixar'),body,foot});
const pager=`<div style="display:flex;justify-content:center;align-items:center;gap:24px"><button aria-label="Página anterior">${icon('left')}</button><b>1 / 12</b><button aria-label="Próxima página">${icon('right')}</button></div>`;
const paper=(h,inner)=>`<div style="margin:12px 16px 0;min-height:${h}px;border-radius:8px;background:#fff;color:#111;padding:24px;line-height:1.6">${inner}</div>`;
const studentMaterialPdf=(lesson=false)=>page({
  title:materialTitle(),
  right:materialCanDownload()?iconBtn('down','Baixar').replace('<button ','<button data-lesson-material="download-pdf" '):'',
  body:[paper(480,`<h2>${materialPdfLines[0]}</h2>${materialPdfLines.slice(1).map(line=>`<p style="margin-top:16px">${line}</p>`).join('')}`)],
  foot:'<p style="text-align:center">1 / 1</p>'+(lesson?'<div data-test-pdf-lesson-footer style="display:grid;gap:10px">'+pdfLessonFooter()+'</div>':'')
});
const pdf=()=>reader('guia-aquecimento.pdf',[paper(480,'<b>Guia de aquecimento</b><p>Cinco minutos de caminhada, depois mobilidade de tornozelo e quadril.</p>')],pager);
const openErr=(t)=>reader(t,[centered('<b>Não foi possível abrir este material.</b>',btn('Tentar novamente',{sec:true}))]);
const imgReader=()=>reader('postura.jpg',[media('running.jpg',{ratio:'3/4',radius:0})]);
const noPreview=()=>reader('aula.zip',[centered(icon('file'),'<span style="color:var(--mute)">Prévia indisponível para este arquivo.</span>')]);
const sheetCells=()=>{const d=[['','A','B','C'],['1','Semana','Treino','km'],['2','1','Trote leve','3'],['3','1','Intervalado','4'],['4','2','Longo','6']];return `<div style="margin:12px 16px 0;background:#fff;color:#111;border-radius:8px;overflow:auto"><table style="border-collapse:collapse;width:100%;font-size:13px">${d.map((r,i)=>`<tr>${r.map((c,j)=>`<td style="border:1px solid #ddd;padding:8px${i===0||j===0?';background:#f1f2f3;color:#3f454a;text-align:center':''}">${c}</td>`).join('')}</tr>`).join('')}</table></div>`};
const xlsx=()=>reader('planilha-10km.xlsx',[chips(['Semanas','Ritmos'],0),sheetCells()]);
const articleText=()=>[pad('<p style="line-height:1.65">Respire de forma solta e constante. No trote leve, você deve conseguir conversar.</p><p style="line-height:1.65;margin-top:12px">Se faltar ar, volte a caminhar por um minuto.</p>')];
const article=()=>reader('Como respirar',articleText());
const testTextLesson=()=>page({title:'Como respirar',body:articleText(),
  foot:completeLessonControl('text')+offerAction(btn('Próxima aula',{sec:true}),'pdf-lesson')
});
const down=`<u style="display:flex;gap:10px;align-items:center;text-decoration:none">${icon('down')}</u>`;
const buyMaterials=()=>page({title:'Only Play',body:[h2('Plano Corrida 10 km'),flds(select('','guia-aquecimento.pdf',{icon:'down'})),group('Materiais',[row('guia-aquecimento.pdf',{icon:'file',s:'PDF · 1,2 MB',right:down}),row('planilha-10km.xlsx',{icon:'file',s:'Download disponível em 05/01/2027 09:00',chevron:false})])]});
const delivered=(prog,cal)=>page({title:'Only Play',body:[group('Materiais',[row('guia-aquecimento.pdf',{icon:'file'})]),h2('Conteúdos no OnlyFit'),prog?card('<b>Base 10 km</b><p style="color:var(--mute);margin:4px 0 12px">Preparando seu programa</p>',btn('Tentar novamente',{sec:true})):group('',[row('Base 10 km',{icon:'cal',s:'8 semanas · 24 treinos'}),row('Treino intervalado',{icon:'dumb',s:'Treino individual'})]),...(cal?[pad(btn('Adicionar ao meu calendário',{icon:'cal'})),pad(btn('Ver na Biblioteca',{sec:true}))]:[])]});
const content=(ic,kind,title,extra=[],b='Adicionar à biblioteca')=>page({title:kind,body:[`<div style="display:flex;gap:10px;align-items:center;padding:0 16px"><span class="av">SN</span><span><b>Studio Norte</b><small style="display:block;color:var(--mute)">${kind}</small></span></div>`,pad(icon(ic),`<h1 style="font:700 24px Sora,sans-serif;margin-top:8px">${title}</h1>`),...extra],foot:btn(b)});
const cWorkout=()=>content('dumb','Treino','Circuito de base',[text('Faça quatro rodadas com 1 minuto de descanso.'),chips(['Funcional','Iniciante','Halteres'],-1)]);
const cProgram=()=>content('cal','Programa de treino','Base 10 km',[text('Oito semanas de base.')],'Na sua biblioteca · Abrir');
const cDiet=()=>content('salad','Dieta','Plano de 1.900 kcal',[text('Manter energia nos treinos.'),pad(OF.numbers([['1900','kcal'],['120 g','Proteínas'],['220 g','Carboidratos'],['55 g','Gorduras']]).replace('class="nstat"','class="nstat nbox"'))]);
const cProtocol=()=>content('list','Protocolo','Hidratação no treino longo',[text('Antes, durante e depois do longão.')]);
const cExercise=()=>content('pulse','Exercício','Agachamento livre',[media('bodybuilding.jpg',{ratio:'1/1'}),text('Desça mantendo o tronco firme.')],'Na sua biblioteca');
const cUnavail=()=>page({title:'Conteúdo',body:empty('Acesso indisponível','','Tentar novamente')});

/* ================= Registro ================= */
const f=(n,l)=>`${n}.dart:${l}`;
const bs='business_screens',om='offering_management_screen',cat='offer_categories',cov='offering_cover_panel',pub='offering_publication',ap='apple_offer_pricing',lim='conversion/offer_sales_limits_panel',dl='downloadable_offer_panel',pr='offer_protocol_builder_deliveries',cf='offering_config_forms',ob='offering_content_builders',sp='standalone_protocol_builder',wl='workout_template_library_screen',pg='program_template_builder_screen',cs='course_studio/course_studio_screen',le='course_studio/course_lesson_editor',pe='page_editor/page_editor_screen',sh='page_editor/page_editor_sheets',sl_='page_editor/page_selection_panel',cin='page_editor/page_cinematic_panel',st='page_editor/offer_sales_page_settings',gd='page_editor/sales_page_guide',ais='page_editor/page_ai_drafts',lk='offer_share_link_sheet',cpn='conversion/coupons_screen',cpf='conversion/coupon_sheet',exs='conversion/extras_screen',exr='conversion/extra_rule_sheet',od='offering_detail_screen',mh='member_business_hubs_screen',ls='member_course/lesson_screen',lc='member_course/lesson_comments',mq='member_quiz_sheet',mc='member_courses_screen',ma='member_action_screen';

OF.area({id:'ofertas',title:'Ofertas, página de venda e cursos',groups:[
{g:'Criar oferta',s:[
 ['criar-avulso','Criar oferta: Produto avulso',f(bs,1857),typeIndividual],
 ['criar-tipos','Criar oferta: Treinos e protocolos',f(bs,1910),typeList],
 ['criar-bloqueados','Criar oferta: formatos bloqueados',f(bs,1975),typeContent],
 ['criar-carregando','Criar oferta: carregando tipos',f(bs,1843),typesLoading],
 ['criar-erro','Criar oferta: erro ao carregar tipos',f(bs,1855),typesError],
 ['capa-recorte','Ajustar capa (Confirmar capa)',f(cov,59),coverCrop],
 ['categorias','Categorias da loja',f(cat,265),categories],
 ['categoria-nome','Nome da categoria',f(cat,236),catRename],
 ['categoria-campo','Criar oferta: campo Categoria',f(cat,165),catForm],
 ['categoria-escolha','Escolher categoria',f(cat,165),catPick],
]},
{g:'Gerenciar oferta',s:[
 ['mais-acoes','Mais ações',f(om,965),moreActions],
 ['publicar-pendencias','O que falta para publicar',f(pub,269),checklist],
 ['oferta-teste-publicada','Oferta de teste publicada',f(pub,269),testOfferPublished],
 ['oferta-teste-mercado','Oferta de teste no Mercado',f(pub,269),testOfferMarket],
 ['oferta-teste-detalhe','Oferta de teste: Corrida do zero',f(pub,269),testOfferDetail],
 ['oferta-teste-curso','Oferta de teste: aulas do curso',f(pub,269),testOfferCourse],
 ['oferta-teste-aula-texto','Oferta de teste: aula de texto',f(pub,269),testTextLesson],
 ['oferta-teste-aula-pdf','Oferta de teste: aula em PDF',f(pub,269),()=>studentMaterialPdf(true)],
 ['nao-salvo','Há alterações não salvas',f(pub,308),unsaved],
 ['importacao-pendente','Publicar com importação pendente',f(om,423),pendingImport],
 ['encerrar','Encerrar oferta?',f(om,496),endOffer],
 ['descartar','Descartar alterações não salvas?','course_studio/course_editor_navigation.dart:50',discardDraft],
 ['encerrar-clientes','Encerrar bloqueado: clientes ativos',f(om,1152),()=>endBlocked('Esta oferta tem clientes ativos e não pode ser encerrada. Pause para parar de vender; depois que as assinaturas e contratos terminarem, você poderá encerrá-la.')],
 ['encerrar-compra','Encerrar bloqueado: compra em andamento',f(om,1151),()=>endBlocked('Há uma compra sendo paga. Tente encerrar depois que ela terminar.')],
 ['capa-vazia','Imagem de capa: vazia',f(cov,124),coverEmpty],
 ['capa-preenchida','Imagem de capa: com capa',f(cov,124),coverFull],
 ['detalhes','Detalhes da oferta',f(om,657),details],
 ['entrega-desafio','Entrega: Novo desafio',f(om,743),()=>delChallenge('Novo desafio')],
 ['entrega-comunidade','Entrega: Nova comunidade',f(om,744),()=>delChallenge('Nova comunidade')],
 ['entrega-consultoria','Consultoria: clientes e prazo',f(om,813),delConsult],
 ['preco','Preço',f(om,842),price],
 ['preco-periodo','Período do plano',f(om,875),periodPick],
 ['preco-clube','Clube: valor mensal',f(om,1174),clubPrice],
 ['nao-encontrada','Oferta não encontrada',f(om,1293),notFound],
 ['cotacao','Cliente paga e Você recebe por canal',f('offer_price_quote_panel',29),quote],
 ['cotacao-calculando','Cotação: calculando',f('offer_price_quote_panel',468),()=>quoteState(loading('Calculando…'))],
 ['cotacao-erro','Cotação: erro',f('offer_price_quote_panel',524),()=>quoteState(text('Não foi possível calcular este canal agora.')+pad(btn('Tentar novamente',{sec:true})))],
 ['previsao','Previsão de recebimento (produto físico)',f('product_price_quote',241),prodOk],
 ['previsao-indisponivel','Previsão indisponível',f('product_price_quote',257),prodFail],
 ['apple-precos','Preços na App Store: automático',f(ap,288),()=>apple(false)],
 ['apple-manual','Preços na App Store: definir valor',f(ap,357),()=>apple(true)],
 ['apple-pais','País ou região',f(ap,118),appleCountry],
 ['apple-erro','Preços na App Store: erro',f(ap,258),appleError],
 ['teto-loja','Aviso de preço acima do limite da loja',f('offer_modality',342),capNotice],
 ['aviso-clube-iphone','Aviso: Clube ainda não aparece no iPhone',f('offer_content_required_notice',16),()=>notice('Clube ainda não aparece no iPhone','Antes do primeiro conteúdo exclusivo, seu Clube não aparece no app para iPhone e não é vendido pela App Store nem pelo Google Play. Publique um post para membros ou adicione um item à Biblioteca para liberar.')],
 ['aviso-materiais','Aviso: materiais obrigatórios',f('offer_content_required_notice',34),()=>notice('Materiais','Adicione os materiais para liberar a oferta no iPhone e nas lojas. Quem já comprou mantém o acesso.')],
 ['aviso-curso','Aviso: curso sem aula',f('offer_content_required_notice',39),()=>notice('Curso fora do iPhone e das lojas','Este curso não tem nenhuma aula visível. Até você publicar uma aula, ele não aparece no app para iPhone nem é vendido pelas lojas de aplicativos. Quem já comprou continua com acesso.')],
 ['aviso-programa','Aviso: programa sem treino',f('offer_content_required_notice',44),()=>notice('Programa fora do iPhone e das lojas','Este programa não tem nenhum dia de treino. Até você adicionar um treino, ele não aparece no app para iPhone nem é vendido pelas lojas de aplicativos. Quem já comprou continua com acesso.')],
 ['analise-iphone','Venda no iPhone em análise',f('offer_store_review_notice',9),storeReview],
 ['derrubada','A OnlyFit tirou esta oferta do ar',f('conversion/offer_takedown_notice',20),takedown],
 ['modalidade-presencial','Modalidade: presencial',f('offer_modality',68),()=>modality(0)],
 ['modalidade-online','Modalidade: online',f('offer_modality',68),()=>modality(2)],
 ['modalidade-data','Modalidade: escolher data',f('offer_modality',131),()=>datePick(modality(0),'Início')],
 ['limites','Limites de venda',f(lim,279),limits],
 ['limites-encerradas','Limites: vendas encerradas',f(lim,183),()=>limitsPage(limitsBody('Vendas encerradas'))],
 ['limites-esgotado','Limites: esgotado',f(lim,188),()=>limitsPage(limitsBody('Esgotado'))],
 ['limites-invalido','Limites: campos inválidos',f(lim,205),()=>limitsPage(limitsBody('',[{err:'Use um horário válido, como 18:30.'},'As vagas não podem ser menos que as já ocupadas.']))],
 ['limites-carregando','Limites: carregando',f(lim,138),()=>limitsPage([h2('Limites de venda'),loading()])],
 ['limites-erro','Limites: erro',f(lim,147),()=>limitsPage([h2('Limites de venda'),text('Não foi possível carregar.',{center:true}),pad(btn('Tentar de novo',{sec:true}))])],
 ['seletor-data','Seletor de data',f('conversion/conversion_widgets',18),()=>datePick(limits(),'Fim das vendas')],
 ['seletor-hora','Seletor de horário',f('conversion/conversion_widgets',28),timePick],
]},
{g:'Entrega da oferta',s:[
 ['materiais','Materiais e conteúdos no OnlyFit',f(dl,411),materials],
 ['entrega-adicionar','Adicionar à entrega',f(dl,165),deliveryAdd],
 ['entrega-conteudos','Escolher conteúdos',f(dl,675),pickList],
 ['entrega-conteudos-vazio','Escolher conteúdos: vazio',f(dl,827),pickEmpty],
 ['entrega-conteudos-erro','Escolher conteúdos: erro',f(dl,821),pickError],
 ['entrega-previa','O que você recebe',f(dl,508),salePreview],
 ['protocolos-selecionar','Selecionar protocolos',f(pr,122),psList],
 ['protocolos-vazio','Selecionar protocolos: vazio',f(pr,143),psEmpty],
 ['protocolos-erro','Selecionar protocolos: erro',f(pr,131),psError],
 ['cfg-consultoria','Configurar consultoria',f(cf,290),consultCfg],
 ['cfg-assinatura','Configurar assinatura',f(cf,519),subCfg],
 ['curso-sem','Curso na oferta: sem curso',f(cf,60),()=>courseP('Nenhum curso nesta oferta',[],'Montar conteúdo')],
 ['curso-estrutura','Curso na oferta: estrutura criada',f(cf,84),()=>courseP('Estrutura criada · Publicado · 3 aulas')],
 ['curso-preparando','Curso na oferta: preparando',f(cf,77),()=>courseP('Preparando a estrutura…')],
 ['curso-erro','Curso na oferta: erro',f(cf,78),()=>courseP('A estrutura será criada com a atualização do servidor.',[pad(link('Tentar novamente'))],'Montar conteúdo')],
 ['clube-comunidade','Comunidade do Clube',f(cf,915),clubLink],
 ['cfg-em-breve','Configuração em breve',f(cf,887),soon],
 ['dieta','Dieta da oferta: plano alimentar',f(ob,541),diet],
 ['dieta-busca','Dieta: busca de alimento',f(ob,1679),()=>foodSearch('ok')],
 ['dieta-busca-carregando','Dieta: buscando alimento',f(ob,1679),()=>foodSearch('load')],
 ['dieta-busca-erro','Dieta: erro na busca',f(ob,1697),()=>foodSearch('err')],
 ['treino-erro','Treino: erro ao carregar',f(ob,1861),loadFail],
 ['dieta-erro','Dieta: erro ao carregar',f(ob,1861),loadFailDiet],
 ['protocolo','Protocolo da oferta',f(sp,323),protoForm],
 ['protocolo-bloqueado','Protocolo: modelo sem edição',f(sp,337),protoLocked],
 ['protocolo-descartar','Descartar alterações do protocolo?',f(sp,134),protoDiscard],
 ['protocolo-existente','Usar protocolo existente',f(sp,694),ptList],
 ['protocolo-existente-vazio','Usar protocolo existente: vazio',f(sp,764),ptEmpty],
 ['protocolo-existente-erro','Usar protocolo existente: erro',f(sp,750),ptError],
]},
{g:'Biblioteca de treinos e programas',s:[
 ['biblioteca','Biblioteca de treinos',f(wl,249),lib],
 ['biblioteca-vazia','Biblioteca: vazia',f(wl,306),libEmpty],
 ['biblioteca-erro','Biblioteca: erro',f(wl,277),libErr],
 ['biblioteca-carregando','Biblioteca: carregando',f(wl,249),libLoad],
 ['biblioteca-menu','Opções do treino',f(wl,330),libMenu],
 ['treino-duplicar','Duplicar treino',f(wl,427),()=>libDup(false)],
 ['treino-novo','Novo treino da biblioteca',f(wl,200),()=>trainLib('Novo treino')],
 ['treino-editar','Editar treino da biblioteca',f(wl,201),()=>trainLib('Editar treino')],
 ['programas','Programas de treinos',f(pg,105),progs],
 ['programas-vazio','Programas: vazio',f(pg,136),progEmpty],
 ['programas-erro','Programas: erro',f(pg,91),progErr],
 ['programa-novo','Novo programa de treino',f(pg,482),()=>progEdit('Novo programa de treino')],
 ['programa-editar','Editar programa',f(pg,483),()=>progEdit('Programa de treinos')],
 ['programa-mover','Mover treino',f(pg,366),moveDay],
 ['programa-dia-menu','Menu do treino no dia',f(pg,441),dayMenu],
 ['programa-escolher','Escolher treino',f(pg,713),pickWList],
 ['programa-escolher-vazio','Escolher treino: vazio',f(pg,780),pickWEmpty],
]},
{g:'Criação de curso',s:[
 ['cursos','Cursos disponíveis',f(cs,126),courses],
 ['cursos-vazio','Nenhum curso nesta oferta',f(cs,116),noCourse],
 ['curso-novo','Novo curso',f(cs,157),()=>textDlg(courses(),'Novo curso','Nome do curso','')],
 ['modulo-novo','Novo módulo',f(cs,631),()=>textDlg(lessons(),'Novo módulo','Nome do módulo','')],
 ['modulo-renomear','Renomear módulo',f(cs,646),()=>textDlg(lessons(),'Renomear módulo','Nome do módulo','Ga',true)],
 ['aulas-modulos','Aulas: menu do módulo',f(cs,1024),modMenu],
 ['apresentacao','Curso: Apresentação',f(cs,840),presentation],
 ['revisao','Curso: Revisão pronta para publicar',f(cs,905),review],
 ['revisao-falta','Curso: Revisão com pendências',f(cs,980),reviewMissing],
 ['revisao-publicado','Curso publicado: avaliações das aulas',f(cs,932),reviewPublished],
 ['modulo-remover','Remover módulo?',f(cs,808),rmModule],
 ['aula-remover','Remover aula?',f(cs,816),rmLesson],
 ['capa-curso','Capa do curso: usar a da oferta',f('course_studio/course_cover_section',61),()=>coverSec('offer')],
 ['capa-curso-vazia','Capa do curso: sem capa',f('course_studio/course_cover_section',91),()=>coverSec('empty')],
 ['capa-curso-pendente','Capa do curso: ainda não salva',f('course_studio/course_cover_section',70),()=>coverSec('pending')],
 ['curso-vincular','Vincular curso à oferta',f('course_studio/course_offer_step',34),()=>offerStep('O curso ainda não está ligado à oferta.','Vincular à oferta')],
 ['curso-vincular-erro','Vincular curso: erro',f('course_studio/course_offer_step',34),()=>offerStep('Não foi possível ligar o curso à oferta. Tente novamente.','Vincular à oferta')],
 ['curso-publicado','Curso publicado, falta publicar a oferta',f('course_studio/course_offer_step',42),()=>offerStep('Curso publicado. Falta publicar a oferta.','Voltar para a oferta','check')],
 ['aula-passo-aula','Nova aula: passo Aula',f(le,544),lesAula],
 ['aula-complementos','Nova aula: passo Complementos',f(le,564),lesCompl],
 ['aula-liberar','Liberar após',f(le,639),relPick],
 ['aula-prerequisito','Pré-requisito',f(le,667),preReq],
 ['aula-comentarios','Comentários da aula',f(le,686),comPick],
 ['aula-revisao','Nova aula: passo Revisão',f(le,455),lesReview],
 ['aula-enviar','Enviar arquivo',f(le,232),sendFile],
 ['aula-link','Link',f(le,269),linkDlg],
 ['aula-item','Escolher item da plataforma',f(le,765),itList],
 ['aula-item-vazio','Escolher item: vazio',f(le,818),itEmpty],
 ['aula-item-erro','Escolher item: erro',f(le,834),itErr],
 ['quiz-editor','Quiz do professor',f(le,858),quizEd],
 ['quiz-editor-vazio','Quiz do professor: sem perguntas',f(le,858),quizEdEmpty],
 ['download-linha','Download do material: linha',f('course_studio/material_download_settings',52),dlRow],
 ['aula-material-aluno','Material da aula: visão do aluno',f('course_studio/material_download_settings',52),studentLessonMaterial],
 ['aula-material-pdf','Material da aula: leitor de PDF',f('course_studio/material_download_settings',52),studentMaterialPdf],
 ['download-folha','Download: imediato',f('course_studio/material_download_settings',117),()=>dlSheet(true,false)],
 ['download-prazo','Download: após um prazo',f('course_studio/material_download_settings',157),()=>dlSheet(true,true)],
 ['download-leitura','Download: apenas leitura',f('course_studio/material_download_settings',44),()=>dlSheet(false,false)],
 ['download-obrigatorio','Download obrigatório para o formato',f('course_studio/material_download_settings',84),dlForced],
 ['arquivo-formato','Envio: formato não aceito',f('course_studio/course_lesson_files',191),()=>fileErr('Este formato não é aceito aqui. Formatos aceitos: PDF, PNG, MP3.')],
 ['arquivo-grande','Envio: arquivo grande demais',f('course_studio/course_lesson_files',194),()=>fileErr('O arquivo é grande demais. O limite é 500 MB.')],
 ['arquivo-falha','Envio: falha de conexão',f('course_studio/course_lesson_files',170),()=>fileErr('Não foi possível enviar o arquivo. Verifique sua conexão e tente novamente.')],
]},
{g:'Página de venda (profissional)',s:[
 ['video-plano','Aviso de plano: página em vídeo é do Business',f('page_editor/page_video_plan',62),()=>videoToast('A página em vídeo faz parte do Business.')],
 ['video-limite','Aviso de plano: limite de páginas em vídeo',f('page_editor/page_video_plan',65),()=>videoToast('Seu plano tem 1 página em vídeo no ar por negócio.')],
 ['previa','Prévia da página de venda',f('page_editor/page_draft_preview',10),draftPreview],
 ['configurar','Configurar página de venda',f(st,386),pageCfg],
 ['configurar-erro','Configurar página: campos inválidos',f(st,676),pageCfgErr],
 ['guia-1','Passo a passo: dados da oferta',f(gd,69),g1],
 ['guia-2','Passo a passo: seções',f(gd,70),g2],
 ['guia-3','Passo a passo: tema e paleta',f(gd,71),g3],
 ['guia-secao','Passo a passo: conteúdo da seção',f(gd,127),g4],
 ['guia-4','Passo a passo: revisão',f(gd,72),g5],
 ['editor','Editor da página',f(pe,633),()=>editor()],
 ['editor-conflito','Editor: alterada em outro lugar',f(pe,826),()=>editor({status:'Página alterada em outro lugar',banner:banner('Esta página foi alterada em outro lugar.','Recarregar')})],
 ['editor-campos','Editor: campos para corrigir',f(pe,835),()=>editor({status:'Corrija os campos',banner:banner('Há campos para corrigir.','Ver')})],
 ['editor-offline','Editor: não salvou',f(pe,844),()=>editor({status:'Não salvou',banner:banner('Não foi possível salvar. Verifique a conexão.','Tentar de novo')})],
 ['editor-inativa','Editor: oferta inativa',f(pe,797),()=>editor({pub:false,banner:text('Ative a oferta para publicar a página.')})],
 ['editor-menu','Editor: Mais ações',f(pe,694),edMenu],
 ['editor-erro','Editor: erro ao abrir',f(pe,462),edError],
 ['editor-sem-permissao','Editor: sem permissão',f(pe,627),edDenied],
 ['editor-carregando','Editor: carregando',f(pe,440),edLoading],
 ['editor-sair','Sair sem salvar',f(pe,353),exitEd],
 ['bloco-adicionar','Adicionar bloco',f(sh,68),()=>addBlock(false)],
 ['bloco-mais','Adicionar bloco: mais blocos',f(sh,79),()=>addBlock(true)],
 ['tema','Tema e paleta',f(sh,114),theme],
 ['fundo','Imagem de fundo',f('page_editor/page_design_controls',213),background],
 ['versoes','Versões',f(sh,209),verList],
 ['versoes-vazio','Versões: vazio',f(sh,249),verEmpty],
 ['versoes-erro','Versões: erro',f(sh,232),verError],
 ['versoes-restaurar-erro','Versões: falha ao restaurar',f(sh,215),verRestoreErr],
 ['painel-conteudo','Bloco: Conteúdo e ações',f(sl_,54),pContent],
 ['painel-estilo','Bloco: Estilo',f(sl_,946),pStyle],
 ['bloco-apagar','Apagar bloco?',f(sl_,77),delBlock],
 ['depoimento-adicionar','Adicionar depoimento',f(sl_,598),addTesti],
 ['pergunta-adicionar','Adicionar pergunta',f(sl_,491),addFaq],
 ['campo-imagem','Campo de imagem: vazio',f(sl_,810),()=>imgField('empty')],
 ['campo-imagem-cheio','Campo de imagem: trocar ou limpar',f(sl_,922),()=>imgField('full')],
 ['campo-imagem-enviando','Campo de imagem: enviando',f(sl_,810),()=>imgField('load')],
 ['campo-imagem-erro','Campo de imagem: erro',f(sl_,854),()=>imgField('err')],
 ['mov-capa','Ajustes: capa em vídeo',f(cin,131),cineCover],
 ['mov-quadros','Ajustes: sequência de quadros',f(cin,343),cineFrames],
 ['mov-passos','Ajustes: história fixa (passos)',f(cin,450),cineSteps],
 ['mov-camadas','Ajustes: camadas em paralaxe',f(cin,631),cineLayers],
 ['conv-contador','Ajustes: contador e escassez',f('page_editor/page_conversion_panel',51),convCount],
 ['conv-extra','Ajustes: order bump e upsell',f('page_editor/page_conversion_panel',64),convExtra],
 ['conv-cupom','Ajustes: cupom',f('page_editor/page_conversion_panel',63),convCoupon],
 ['despublicar','Despublicar a página?',f('page_editor/page_unpublish',9),unpublish],
 ['ia','Criar página com IA',f(ais,191),()=>aiForm(false)],
 ['ia-curta','Criar com IA: descrição curta',f(ais,254),()=>aiForm(true)],
 ['ia-gerando','Criar com IA: gerando',f(ais,305),aiLoading],
 ['ia-erro','Criar com IA: erro',f(ais,282),()=>aiForm(false,'A IA está indisponível agora. Tente de novo em instantes.')],
 ['ia-opcoes','Criar com IA: opções',f(ais,366),aiOpts],
 ['link','Link da oferta com métricas',f(lk,158),()=>shareMain(true)],
 ['link-sem-visitas','Link da oferta: sem visitas',f(lk,241),()=>shareMain(false)],
 ['link-editar','Link da oferta: editar endereço',f(lk,197),()=>shareEdit('')],
 ['link-em-uso','Link da oferta: endereço em uso',f(lk,115),()=>shareEdit('Este endereço já está em uso.')],
 ['link-erro','Link da oferta: erro',f(lk,137),shareErr],
]},
{g:'Cupons e complementos',s:[
 ['cupons','Cupons da oferta',f(cpn,105),cps],
 ['cupons-vazio','Cupons: vazio',f(cpn,149),cpEmpty],
 ['cupons-erro','Cupons: erro',f(cpn,136),cpErr],
 ['cupom-novo','Novo cupom',f(cpf,256),()=>cpNew({})],
 ['cupom-opcoes','Novo cupom: valor fixo, ofertas e meses',f(cpf,304),()=>cpNew({fixed:true,some:true,months:true,code:'VOLTA20',value:'R$ 20,00'})],
 ['cupom-invalido','Novo cupom: valor inválido',f(cpf,247),()=>cpNew({code:'X',value:'0',verr:'Valor inválido'})],
 ['cupom-editar','Editar cupom com usos e simulação',f(cpf,509),cpEdit],
 ['cupom-usos-erro','Editar cupom: erro em usos e simulação',f(cpf,523),cpUsageErr],
 ['complementos-entrada','Entrada Complementos',f('conversion/extras_entry',24),extrasEntry],
 ['complementos','Complementos',f(exs,129),exList],
 ['complementos-vazio','Complementos: vazio',f(exs,274),exEmpty],
 ['complementos-erro','Complementos: erro',f(exs,142),exErr],
 ['bump-novo','Novo order bump',f(exr,170),()=>exNew('Novo order bump')],
 ['upsell-novo','Novo upsell',f(exr,171),()=>exNew('Novo upsell',{val:true})],
 ['bump-sem-oferta','Novo order bump: nenhuma oferta elegível',f(exr,186),()=>exNew('Novo order bump',{none:true})],
]},
{g:'Comprar',s:[
 ['pagar-consultando','Escolha como pagar: consultando',f(od,2610),()=>pay(loading('Consultando formas de pagamento…'))],
 ['pagar-indisponivel','Escolha como pagar: indisponível',f(od,2615),()=>pay(text('Esta oferta não é vendida neste país da App Store.',{center:true}))],
 ['pagar-erro','Escolha como pagar: erro da loja',f(od,2623),()=>pay([text('Não foi possível consultar a loja. Tente novamente.',{center:true}),pad(btn('Tentar novamente',{sec:true}))])],
 ['oferta-carregando','Oferta: carregando',f(od,105),oLoad],
 ['oferta-erro','Oferta: erro',f(od,109),oErr],
 ['oferta-indisponivel','Oferta indisponível',f(od,129),oGone],
 ['conteudo-indisponivel','Conteúdo não disponível',f(od,146),oContent],
 ['pagamento-pendente','Pagamento pendente na oferta',f(od,1017),pending],
 ['renovar','Renovar acesso: período atual segue',f(od,930),renew],
 ['renovar-retomar','Renovar acesso: período encerrado',f(od,945),renewResume],
 ['gratis','Obter gratuitamente',f(od,1501),free],
 ['app-store','Comprar pela App Store',f(od,1505),appStore],
 ['loja-erro','Compra: erro ao consultar a loja',f(od,1543),storeErr],
 ['loja-indisponivel','Compra não disponível pelo app',f(od,1538),storeOff],
 ['consentimento-falta','Contratação: falta documento publicado',f(od,2243),consentErr],
 ['presencial','Local, datas e instruções',f('offer_modality',545),place],
 ['no-clube','Incluso no Clube',f('page/offer_widgets',94),inClub],
 ['oferta-extra','Sua oferta extra',f('page/extra_offer_card',55),()=>extraOffer('Quero também')],
 ['oferta-extra-adicionar','Sua oferta extra: adicionar',f('page/extra_offer_card',108),()=>extraOffer('Adicionar')],
 ['contador','Contador',f('page/conversion_blocks',280),countdown],
 ['contador-encerrado','Contador: vendas encerradas',f('page/conversion_blocks',292),ended],
 ['escassez','Escassez: vagas restantes',f('page/conversion_blocks',678),()=>scarce('Restam 18 vagas',40)],
 ['esgotado','Escassez: esgotado',f('page/conversion_blocks',673),()=>scarce('Esgotado',100)],
 ['depoimentos','Depoimentos',f('page/page_testimonials',35),testimonials],
 ['mov-video','Bloco de movimento: vídeo de capa',f('page/cinematic/video_hero_block',1),mHero],
 ['mov-sequencia','Bloco de movimento: sequência',f('page/cinematic/sequence_block',1),mSeq],
 ['mov-historia','Bloco de movimento: história',f('page/cinematic/story_scrub_blocks',1),mStory],
 ['mov-paralaxe','Bloco de movimento: paralaxe',f('page/cinematic/parallax_block',1),mParallax],
]},
{g:'Área de membros: Only Play',s:[
 ['only-play','Only Play: seus profissionais',f(mh,185),hubs],
 ['em-alta','Em alta na OnlyFit',f('member_trending_strip',26),trending],
 ['hub','Hub do profissional',f(mh,276),hub],
 ['hub-filtro','Hub do profissional: filtro de tipo',f(mh,276),hubFilter],
 ['conheca','Conheça também',f(mh,1175),showcase],
 ['conheca-carregando','Conheça também: carregando',f(mh,1229),showLoad],
 ['conheca-erro','Conheça também: erro',f(mh,1271),showErr],
 ['hub-carregando','Only Play: carregando',f(mh,844),hubLoading],
 ['hub-erro','Only Play: erro',f(mh,1297),hubError],
 ['hub-sem-resultado','Only Play: sem resultado',f(mh,1365),hubNoResult],
 ['hub-vazio','Only Play: sem conteúdo',f(mh,1365),hubEmpty],
 ['hub-acesso','Only Play: acesso indisponível',f(mh,1406),hubEnded],
 ['ver-compras','Ver minhas compras',f('member_area_shell',22),areaBar],
]},
{g:'Área de membros: curso e materiais',s:[
 ['transcricao','Aula: Transcrição',f(ls,1248),transcript],
 ['transcricao-indisponivel','Transcrição indisponível',f(ls,1255),noTranscript],
 ['aula-pinca','Aula: pinça na foto ou no vídeo','core/widgets/pinch_preview.dart',()=>OF.pinca(transcript(),'running.jpg',{top:12,ratio:'16/9',escala:2})],
 ['video-indisponivel','Vídeo indisponível',f('member_course/lesson_video',455),()=>videoState('Vídeo indisponível no momento.','Tentar de novo')],
 ['comentario-menu','Comentários: menu',f(lc,289),cMenu],
 ['comentario-responder','Comentários: responder',f(lc,64),cReply],
 ['comentario-editar','Comentários: editar',f(lc,61),cEdit],
 ['comentarios-carregando','Comentários: carregando',f(lc,17),cLoad],
 ['comentarios-erro','Comentários: erro',f(lc,38),cErr],
 ['comentario-excluir','Excluir comentário?',f(lc,374),()=>cConfirm('Remover este comentário da conversa?')],
 ['comentario-denunciar','Denunciar comentário?',f(lc,376),()=>cConfirm('Enviar este comentário para análise?',false)],
 ['quiz-cartao','Quiz na aula',f(mq,14),quizCard],
 ['quiz-pergunta','Quiz: pergunta',f(mq,89),quizQ],
 ['quiz-aprovado','Quiz: aprovado',f(mq,351),()=>quizResult(true)],
 ['quiz-reprovado','Quiz: abaixo do mínimo',f(mq,351),()=>quizResult(false)],
 ['aula-bloqueada','Aula bloqueada',f(mc,374),()=>locked('Libera ao concluir a aula anterior')],
 ['aula-indisponivel','Aula indisponível',f(mc,421),lessonUnavail],
 ['acesso-expirado','Acesso indisponível',f(mc,438),accessEnded],
 ['sem-conexao','Conteúdo temporariamente indisponível',f(mc,450),unavail],
 ['favoritas','Aulas favoritas',f(mc,60),favList],
 ['favoritas-vazio','Aulas favoritas: vazio',f(mc,60),favEmpty],
 ['favoritas-erro','Aulas favoritas: erro',f(mc,60),favErr],
 ['pdf','Leitor de PDF',f(mc,1210),pdf],
 ['pdf-erro','Leitor de PDF: erro',f(mc,1352),()=>openErr('guia-aquecimento.pdf')],
 ['imagem','Leitor de imagem',f(mc,1043),imgReader],
 ['sem-previa','Prévia indisponível',f(mc,1016),noPreview],
 ['planilha','Leitor de planilha',f('member_spreadsheet_reader',271),xlsx],
 ['planilha-erro','Leitor de planilha: erro',f('member_spreadsheet_reader',335),()=>openErr('planilha-10km.xlsx')],
 ['texto','Leitor de texto',f('member_text_reader',13),article],
 ['texto-erro','Leitor de texto: erro',f('member_text_reader',47),()=>openErr('Como respirar')],
 ['materiais-compra','Materiais da compra',f(mc,930),buyMaterials],
 ['entrega-compra','Entrega da compra',f(mc,767),()=>delivered(false,false)],
 ['entrega-preparando','Entrega: preparando seu programa',f(mc,853),()=>delivered(true,false)],
 ['entrega-calendario','Entrega: adicionar ao calendário',f(mc,910),()=>delivered(false,true)],
 ['entregue-treino','Conteúdo entregue: treino',f(ma,182),cWorkout],
 ['entregue-programa','Conteúdo entregue: programa',f(ma,173),cProgram],
 ['entregue-dieta','Conteúdo entregue: dieta',f(ma,200),cDiet],
 ['entregue-protocolo','Conteúdo entregue: protocolo',f(ma,200),cProtocol],
 ['entregue-exercicio','Conteúdo entregue: exercício',f(ma,230),cExercise],
 ['entregue-adicionado','Adicionado à biblioteca',f(ma,135),()=>toast(cWorkout(),'Adicionado à sua biblioteca')],
 ['entregue-erro','Falha ao adicionar',f(ma,138),()=>toast(cWorkout(),'Não foi possível adicionar agora')],
 ['entregue-indisponivel','Conteúdo entregue: acesso indisponível',f(ma,294),cUnavail],
]},
]});
})();
