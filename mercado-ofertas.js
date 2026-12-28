// Prévia local. As duas superfícies usam o mesmo estado, sem rede e sem transações.
(()=>{
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const labels={desafio:'Desafio',coproducao:'Coprodução',treino:'Treino',programa:'Programa'}
const common={loading:'Carregando',error:'Falha de conexão'}
const states={
  desafio:{start:'Inscrições abertas',rules:'Regras abertas',simple:'Sem prêmio nem capa',ended:'Encerrado',pending:'Aguardando a loja',owned:'Já inscrito',...common},
  coproducao:{start:'Busca por Luiza',blank:'Início',split:'Divisão',long:'Nome longo',invalid:'Indisponível',empty:'Sem resultados',waiting:'Aguardando aceite',...common},
  entrega:{start:'Escolher conteúdo',linked:'Vinculado',sold:'Após venda',empty:'Biblioteca vazia',stale:'Versão alterada',...common}
}
const people=[
  ['Luiza Martins','luiza','corrida_female.webp'],
  ['Luíza Carvalho','luizacarvalho','forca_female.webp'],
  ['Ana Luiza Reis','ana.reis','funcional_female.webp'],
  ['Luiza Ferreira','luizaf','pilates_neutral.webp'],
  ['Maria Luíza Gomes','malu.gomes','caminhada_neutral.webp'],
  ['Rafael Moura','rafaelmoura','corrida_male.webp'],
  ['Marina Duarte','marinaduarte','yoga_neutral.webp'],
  ['Luiza de Albuquerque Vasconcelos e Silva','luiza.silva','mobilidade_neutral.webp']
]
const catalogue={
  programa:[
    ['Base para 10 km','8 semanas · 24 treinos','running.jpg',['Corrida leve','Força para corredores','Rodagem progressiva']],
    ['Força essencial','6 semanas · 12 treinos','forca_female.webp',['Força de membros inferiores','Força de membros superiores']],
    ['Primeiros 5 km','4 semanas · 12 treinos','corrida_female.webp',['Caminhada ativa','Corrida e caminhada','Intervalado leve']],
    ['Mobilidade diária','3 semanas · 15 treinos','mobilidade_neutral.webp',['Quadril','Coluna','Ombros','Tornozelos','Corpo inteiro']],
    ['Ritmo de prova','4 semanas · 8 treinos','corrida_male.webp',['Técnica de corrida','Intervalado']]
  ],
  treino:[
    ['Intervalado 8 × 400 m','Corrida · 3 etapas','corrida_female.webp',['Aquecimento · 10 min','8 × 400 m com 90 s de pausa','Volta à calma · 5 min']],
    ['Força para corredores','Musculação · 4 exercícios','forca_male.webp',['Agachamento · 3 × 10','Avanço · 3 × 8','Elevação pélvica · 3 × 12','Panturrilha em pé · 3 × 15']],
    ['Circuito de base','Funcional · 3 exercícios','funcional_female.webp',['Agachamento · 3 × 10','Flexão · 3 × 10','Prancha · 3 × 30 s']],
    ['Corrida leve','Corrida · 3 etapas','running.jpg',['Caminhada · 5 min','Corrida leve · 20 min','Caminhada · 5 min']],
    ['Mobilidade de quadril','Mobilidade · 2 exercícios','mobilidade_neutral.webp',['Rotação interna · 2 × 8','Rotação externa · 2 × 8']]
  ]
}
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const norm=x=>x.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const pct=n=>(n/100).toLocaleString('pt-BR',{maximumFractionDigits:2})+'%'
const icon=(a,i,l)=>`<button class="micon" data-do="${a}" aria-label="${l}">${I(i)}</button>`
const link=(a,t)=>`<button class="mlink" data-do="${a}">${t}</button>`
const cta=(a,t,off=false)=>`<button class="mcta" data-do="${a}" ${off?'disabled':''}>${t}</button>`
const pic=f=>`<img class="mthumb" src="img/${f}" alt="">`
const heading=t=>`<h2 class="msection">${t}</h2>`
const copy=t=>`<p class="mcopy">${t}</p>`
const words=(t,d)=>`<span><b>${t}</b>${d?`<small>${d}</small>`:''}</span>`
const row=(a,i,t,d,end=I('right'))=>`<button class="mrow" data-do="${a}">${i.startsWith('<')?i:I(i)}${words(t,d)}${end}</button>`
const fold=(i,t,d,body,open=false)=>`<details ${open?'open':''}><summary class="mrow">${I(i)}${words(t,d)}${I('right')}</summary>${body}</details>`
const ring=(percent,content)=>`<span class="mring" aria-hidden="true" style="--p:${percent}%">${content}</span>`
const blank=(i,t,d='',a='')=>`<div class="mempty" role="status">${I(i)}<b>${t}</b><p class="mmeta">${d}</p>${a}</div>`
const bar=(t,r='')=>`<header class="mhead">${icon('back','left','Voltar')}<strong>${t}</strong>${r}</header>`
const page=(title,body,foot='',right='',top='')=>`${bar(title,right)}${top}<div class="mscroll">${body}</div><footer class="mfoot">${foot}</footer>`
const alertBox=()=>'<div class="mnotice" role="alert"></div>'
const findBox=(hint,label=hint)=>`<label class="mfield">${I('search')}<input data-q type="search" value="${esc(s.q)}" placeholder="${hint}" aria-label="${label}" autocomplete="off" maxlength="50">${icon('clear','x','Limpar busca')}</label>`
const hero=(f,t,d)=>`<div class="mfeature">${pic(f)}${words(t,d)}</div>`
let s,stack=[],originOffer=null
const isProgram=()=>s.flow==='programa'
const kind=()=>isProgram()?'programa':'treino'
const cap=()=>isProgram()?'Programa de treino':'Treino avulso'
const offer=()=>isProgram()?'Rumo aos 10 km':'Treino de corrida'
const catalog=()=>s.library
function start(flow,state='start'){
  stack=[]
  originOffer=null
  const ready=state==='split'||state==='long'||state==='waiting'
  const selected=['linked','sold','stale'].includes(state)?0:null
  s={flow,state,view:'home',q:'',library:[...(catalogue[flow]||[])],limit:4,parts:[],from:'',until:'',chosen:selected,saved:selected,dirty:false}
  if(flow==='coproducao'){
    s.q=state==='start'?'Luiza':state==='empty'?'zzzz':state==='invalid'?'luizaf':''
    if(ready)s.parts=[{id:state==='long'?7:0,share:'30'}]
    if(state==='waiting')s.view='waiting'
  }
  history.replaceState(null,'','#'+flow+'/'+state)
  const items=states[flow]||states.entrega
  $('#state').innerHTML=Object.entries(items).map(([k,v])=>`<option value="${k}" ${k===state?'selected':''}>${v}</option>`).join('')
  $('#flows').innerHTML=Object.entries(labels).map(([k,v])=>`<button data-flow="${k}" aria-pressed="${flow===k}">${v}</button>`).join('')
  draw()
}
function go(view){stack.push([s.view,$('.mscroll')?.scrollTop||0]);s.view=view;draw()}
function back(){
  if(originOffer&&['home','waiting','sent'].includes(s.view)){
    const origin=originOffer
    start(origin.data.flow,origin.data.state)
    s=origin.data
    stack=origin.stack
    return draw()
  }
  if(s.view==='home'&&s.dirty){s.dirty=false;s.chosen=s.saved;s.q='';return draw()}
  if(s.view==='sent'||s.view==='waiting'){s.view='list';stack=[];return draw()}
  if(stack.length){const [view,y]=stack.pop();s.view=view;draw(y)}
  else if(s.view!=='home')start(s.flow)
  else go('list')
}
function sale(){
  const simple=s.state==='simple', opened=s.state==='rules', owned=s.state==='owned'
  const award=`<div class="mhero">${ring(100,I('trophy'))}<div><small>Prêmio para o 1º lugar geral</small><strong>R$ 1.000</strong><small>em produtos de saúde</small></div></div>`
  const facts=[['cal','Duração','58 dias'],['pulse','Modalidades','Todas'],['glob','Formato','Online']]
  const phase={ended:'Encerrado',owned:'Inscrição confirmada',pending:'Pagamento pendente'}[s.state]||'Inscrições abertas'
  const body=`
  <div class="mcover">
    ${simple?'':`<button data-do="zoom" class="mart" aria-label="Ampliar capa"><img src="img/desafio-movimento.png" alt="Desafio OnlyFit — Entre em movimento"></button>`}
    <div class="mfacts">${facts.map(([i,l,v])=>`<span>${I(i)}<small>${l}</small><strong>${v}</strong></span>`).join('')}</div>
  </div>
  <div class="mmeta"><b>${phase}</b><span>2 jan – 28 fev 2027</span></div>
  <h1 class="mheadline">Entre em movimento</h1>
  <button class="mx mby" data-do="author"><img src="img/onlyfit-simbolo.svg" alt=""><span>por <b>OnlyFit</b></span>${I('right')}</button>
  ${simple?'':award}
  <div class="mline">${heading('Descrição')}${copy('Durante 58 dias, escolha como se movimentar. Hoje pode ser uma caminhada, amanhã um treino de força. Faça check-in e acompanhe sua posição no ranking. Vence quem treinar em mais dias.')}</div>
  ${simple?'':'<p class="mnote">Os produtos do prêmio serão definidos com os parceiros até o início do desafio.</p>'}
  <div class="mrules" style="margin-top:20px">
    ${fold('cal','Como pontuar','1 ponto por dia com check-in',copy('Dois treinos no mesmo dia valem um ponto. Cinco dias diferentes valem cinco pontos.'),opened)}
    ${fold('pulse','O que registrar','Duração e foto ou vídeo',copy('Vale qualquer modalidade. Informe o tempo de atividade em minutos e anexe uma foto ou um vídeo ao check-in.'),opened)}
    ${fold('trophy','Desempate','Maior tempo total de atividade',copy('Se o tempo também for igual, vence quem alcançou a pontuação final primeiro.'),opened)}
    ${fold('card','Pagamento','Compra única · R$ 22,50',copy('Cobrança pela App Store para esta edição. Sem renovação.')+link('restore','Restaurar compras'))}
    ${row('report','flag','Denunciar oferta','')}
  </div>`
  const buy=owned?cta('access','Abrir desafio'):s.state==='ended'?'<center>Inscrições encerradas</center>':s.state==='pending'?cta('restore','Verificar pagamento'):cta('buy','Participar · R$ 22,50')
  return page('Desafio OnlyFit',body,buy,icon('share','share','Compartilhar'))
}
P.trophy='<path d="M7 3h10v6a5 5 0 0 1-10 0ZM7 5H3v2a5 5 0 0 0 5 5m9-7h4v2a5 5 0 0 1-5 5m-4 2v4m-5 3h10M9 21l1-3h4l1 3"/>'
const points=v=>/^\d{1,3}([,.]\d{1,2})?$/.test(v)?Math.round(Number(v.replace(',','.'))*100):0
const total=()=>s.parts.reduce((a,x)=>a+points(x.share),0)
const rest=()=>Math.max(0,10000-total())
const dateLabel=d=>d.split('-').reverse().join('/')
const validity=()=>[s.from?dateLabel(s.from):'Após os aceites',s.until?dateLabel(s.until):'Sem data final'].join(' · ')
function validation(){
  if(s.parts.some(x=>x.share&&!points(x.share)))return 'Use uma porcentagem maior que zero, com até duas casas decimais.'
  if(total()>=10000)return 'Reserve uma parte para você. O total dos convidados deve ficar abaixo de 100%.'
  if(s.from&&s.until&&s.from>=s.until)return 'Escolha uma data final posterior ao início.'
  return ''
}
function resultPeople(){
  const q=norm(s.q.replace(/^\s*@/,''))
  if(q.length<2)return q?'<p class="mnote">Digite mais uma letra.</p>':''
  if(q.includes('@')&&!/^[^@]+@[^@]+[.][^@]+$/.test(q))return '<p class="mnote">Digite o e-mail completo.</p>'
  const score=([name,user])=>user===q?0:norm(name)===q?1:user.startsWith(q)?2:norm(name).startsWith(q)?3:4
  const list=people.map((p,id)=>({p,id})).filter(({p:[n,u]})=>q.includes('@')?q===u+'@example.org':norm(n).includes(q)||u.includes(q)).sort((a,b)=>score(a.p)-score(b.p))
  if(!list.length)return blank('search','Nenhum profissional encontrado','Confira o nome, o usuário ou o e-mail completo.')
  return `<div class="mtools">${heading('Profissionais')}<small class="mmeta">${list.length}</small></div>`+list.slice(0,s.limit).map(({id,p:[n,u,img]})=>{
    const selected=s.parts.some(x=>x.id===id)
    return row('add:'+id,pic(img),n,'@'+u+(id===3?' · Indisponível':selected?' · Incluído':''),`<span class="mactive" style="flex:none">${I(selected?'check':id===3?'lock':'plus')}</span>`)
  }).join('')+(list.length>s.limit?link('more','Ver mais resultados'):'')
}
function partRows(edit){
  return s.parts.map(({id,share})=>{
    const [n,u,img]=people[id]
    const input=`<label class="mpct"><input data-pct="${id}" aria-label="Parte de ${n}" inputmode="decimal" maxlength="6" placeholder="0" value="${esc(share)}">%</label>`
    return `<div class="mrow mpart">${pic(img)}${words(n,'@'+u)}${edit?input+icon('remove:'+id,'x','Remover '+n):'<b>'+pct(points(share))+'</b>'}</div>`
  }).join('')
}
function summary(){
  return `<div class="mstats"><div><small class="mmeta">Sua parte por venda</small><strong class="mnumber">${pct(rest())}</strong></div>${ring(rest()/100,I('users'))}</div>`
}
function partners(){
  const review=s.view==='review',sent=s.view==='sent'
  const head=hero('running.jpg',originOffer?.name||'Base para 10 km',(originOffer?.type||'Programa de treino')+' · Studio Norte')
  if(s.view==='waiting')return page('Coprodução',head+heading('Aguardando aceite')+partRows(false)+summary()+heading('Vigência')+copy(validity())+'<p class="mnote">A divisão atual continua até todos aceitarem.</p>',cta('finish','Voltar às ofertas'))
  if(sent)return page('Coprodução',head+blank('send','Proposta enviada','A divisão atual continua até todos aceitarem.')+partRows(false)+summary(),cta('waiting','Ver proposta'))
  if(review)return page('Revisar proposta',head+summary()+partRows(false)+heading('Vigência')+copy(validity())+heading('Condições')+copy('A divisão vale para novas vendas após todos aceitarem. Compras anteriores mantêm o acordo original.'),cta('send','Enviar proposta'))
  const period=fold('cal','Vigência',validity(),['from','until'].map((k,i)=>`<label class="mdate">${i?'Fim opcional':'Início opcional'}<input type="date" data-date="${k}" value="${s[k]}"></label>`).join(''),Boolean(s.from||s.until))
  return page('Coprodução',head+
    findBox('Nome, @ ou e-mail','Nome, usuário ou e-mail')+'<div class="mresults" aria-live="polite">'+resultPeople()+'</div>'+
    '<div data-division class="mline" style="margin-top:18px"><div data-split>'+summary()+'</div>'+partRows(true)+'</div>'+
    '<div class="mrules">'+period+'</div><p class="mnote">A divisão atual continua até todos aceitarem.</p>',
    alertBox()+cta('review','Revisar proposta',!s.parts.length||s.parts.some(x=>!points(x.share))||!!validation()))
}
function resultsLibrary(){
  const q=norm(s.q)
  const results=catalog().map(([n,d,img],i)=>({n,d,img,i})).filter(x=>norm(x.n).includes(q))
  if(!results.length)return blank('search','Nenhum resultado','Tente outro nome.',link('clear','Limpar busca'))
  return results.slice(0,s.limit).map(({n,d,img,i})=>`<button class="mrow" aria-pressed="${s.chosen===i}" data-do="pick:${i}">${pic(img)}${words(esc(n),d)}<span class="mchoice">${s.chosen===i?I('check'):''}</span></button>`).join('')+(results.length>s.limit?link('more','Ver mais'):'')
}
function preview(id){
  const [n,d,img,steps]=catalog()[id]
  return `<div class="mpreview"><img src="img/${img}" alt=""><div><h2 class="mheadline">${esc(n)}</h2><span class="mmeta">${d}</span></div></div>`+
    heading(isProgram()?'Primeira semana':'Conteúdo do treino')+steps.map((name,i)=>`<div class="mstep"><strong>${isProgram()?['Seg','Qua','Sex','Sáb','Dom'][i]:String(i+1).padStart(2,'0')}</strong><span>${name}</span></div>`).join('')
}
function delivery(){
  const sold=s.state==='sold',empty=s.state==='empty'
  const tabs=['Detalhes','Entrega','Preço','Página de venda'].map((n,i)=>`<button data-do="tab:${i}" ${i===1?'aria-current="page"':''}>${n}</button>`).join('')
  const header=`<div class="mtabs">${tabs}</div>`

  const search=findBox('Buscar '+(isProgram()?'programa':'treino'))
  const current=s.chosen!==null?catalog()[s.chosen]:null
  if(s.view==='preview')return page('Conferir '+kind(),preview(s.chosen),cta('save','Vincular '+kind()))
  if(s.view==='read')return page(cap(),preview(s.saved),cta('back','Voltar à entrega'))
  if(s.view==='create')return page('Novo '+kind(),heading('Nome do '+kind())+'<label class="mfield"><input data-new aria-label="Nome" maxlength="70" placeholder="Nome" value="'+esc(s.newName)+'"></label>'+heading(isProgram()?'Semana 1':'Etapas')+catalog()[0][3].map((x,i)=>'<div class="mstep"><strong>'+(i+1)+'</strong>'+x+'</div>').join('')+'<p class="mnote">Exemplo com conteúdo simulado do editor.</p>',cta('created','Salvar e conferir',!s.newName.trim()))
  const top=hero('running.jpg',offer(),cap()+' · '+(sold?'Publicada':'Rascunho'))
  const online=`<div class="mmeta mline" style="padding-top:12px">${I('glob')} Online · Studio Norte</div>`
  let body,foot=''
  if(s.saved!==null&&!s.dirty){
    body=top+online+heading('Conteúdo vinculado')+row('read',pic(current[2]),esc(current[0]),current[1])+
    (sold?'<div class="mx mline" style="padding-top:16px">'+I('lock')+words('Entrega protegida','Após a primeira venda, o conteúdo não pode ser trocado.')+'</div>':link('change','Trocar '+kind()))
    body+=heading('Prévia para o aluno')+copy(isProgram()?'O programa ficará na Biblioteca. O aluno poderá escolher quando começar e adicionar os treinos ao calendário.':'O treino ficará na Biblioteca do aluno após a compra.')
    foot=cta('read','Ver '+kind())
  }else{
    body=top+online+`<div class="mtools">${heading('Biblioteca')}${link('create','+ Criar '+kind())}</div>`+
      (empty?blank('dumb','Biblioteca vazia','Nenhum '+kind()+' disponível para venda.') : search+'<div class="mresults">'+resultsLibrary()+'</div>')
    foot=empty?'':cta('preview','Conferir '+kind(),!current)
  }
  return page('Gerenciar oferta',body,foot,icon('options','more','Mais ações'),header)
}
const notes={
  author:['OnlyFit','Perfil da empresa que organiza o desafio.'],
  share:['Compartilhar','A folha de compartilhamento do aparelho abre aqui.'],
  report:['Denunciar oferta','A denúncia segue para o fluxo de moderação do app.'],
  access:['Abrir desafio','O participante segue para o mural da edição.'],
  details:['Detalhes','O cadastro e a capa da oferta permanecem no editor atual.'],
  price:['Preço','A configuração de preço permanece no editor atual.'],
  sales:['Página de venda','A personalização da página continua no editor atual.']
}
function render(){
  const v=s.view
  if(v==='list')return page(s.flow==='desafio'?'Mercado':'Ofertas',row('reopen',pic('running.jpg'),s.flow==='desafio'?'Entre em movimento':s.flow==='coproducao'?'Base para 10 km':offer(),'Voltar à prévia'))
  if(v==='zoom')return page('Capa',`<div style="min-height:100%;display:grid;align-content:center"><img class="mwide" src="img/desafio-movimento.png" alt="Entre em movimento"></div>`)
  if(v==='buy')return page('Revisar compra','<div class="mcover"><img class="mwide" style="display:block" src="img/desafio-movimento.png" alt="Entre em movimento"></div>'+heading('Entre em movimento')+heading('Compra única')+copy('Acesso de 2 de janeiro a 28 de fevereiro de 2027.')+'<div class="mhero"><strong>R$ 22,50</strong></div>'+copy('Prévia da compra pela App Store. Nenhuma cobrança será feita.'),cta('pending','Simular confirmação da loja'))
  if(v==='restore')return page('App Store',blank('apple','Compra simulada','A restauração real continua pela loja do dispositivo.'),cta('owned','Simular acesso restaurado'))
  if(v==='options')return page('Mais ações',row('partners','users','Coprodução','Convidar profissionais'))
  if(v==='blocked')return page('Coprodução',blank('lock','Convite indisponível','Este perfil não pode participar desta oferta.'),cta('back','Voltar à busca'))
  if(v==='duplicate')return page('Coprodução',blank('check','Profissional já incluído','A participação pode ser editada na divisão.'),cta('back','Voltar à proposta'))
  if(notes[v])return page(notes[v][0],blank('ext',notes[v][0],notes[v][1]),cta('back','Voltar'))
  const title=s.flow==='desafio'?'Desafio OnlyFit':s.flow==='coproducao'?'Coprodução':'Entrega'
  if(s.state==='loading')return page(title,blank('clock','Carregando…'))
  if(s.state==='error'||s.state==='stale'){
    const stale=s.state==='stale'
    return page(title,blank('alert',stale?'A oferta mudou':'Não foi possível carregar',stale?'Confira a versão atual antes de alterar a entrega.':'Verifique sua conexão.',link('retry',stale?'Atualizar oferta':'Tentar novamente')))
  }
  if(s.flow==='desafio')return sale()
  if(s.flow==='coproducao')return partners()
  return delivery()
}
function draw(y=0){
  const content=render()
  all('.screen').forEach(el=>{
    el.innerHTML=CHROME+content
    el.querySelector('.mscroll').scrollTop=y
    el.querySelector('[data-do="clear"]')?.toggleAttribute('hidden',!s.q)
  })
}
function refresh(){
  all('.mresults').forEach(el=>el.innerHTML=s.flow==='coproducao'?resultPeople():resultsLibrary())
  all('[data-do="clear"]').forEach(x=>x.hidden=!s.q)
  if(s.flow!=='coproducao'&&s.view==='home'){
    const visible=s.chosen!==null&&norm(catalog()[s.chosen][0]).includes(norm(s.q))
    all('[data-do="preview"]').forEach(x=>x.disabled=!visible)
  }
}
function update(){
  all('[data-split]').forEach(x=>x.innerHTML=summary())
  all('.mnotice').forEach(x=>x.textContent=validation())
  all('[data-do="review"]').forEach(x=>x.disabled=!!validation()||!s.parts.length||s.parts.some(p=>!points(p.share)))
}
document.addEventListener('input',e=>{
  const input=e.target, d=input.dataset
  if(!input.matches('input'))return
  if(input.hasAttribute('data-new')){
    s.newName=input.value
    all('[data-new]').forEach(x=>{if(x!==input)x.value=s.newName})
    all('[data-do="created"]').forEach(x=>x.disabled=!s.newName.trim())
    return
  }
  const selector=d.q!==undefined?'[data-q]':d.pct!==undefined?`[data-pct="${d.pct}"]`:`[data-date="${d.date}"]`
  all(selector).forEach(el=>{if(el!==input)el.value=input.value})
  if(d.q!==undefined){s.q=input.value;s.limit=4;refresh();return}
  if(d.pct!==undefined)s.parts.find(p=>p.id===+d.pct).share=input.value
  if(d.date){
    s[d.date]=input.value
    all('.mrules summary small').forEach(el=>el.textContent=validity())
  }
  update()
})
function act(a,id,target){
  const y=target.closest('.screen').querySelector('.mscroll').scrollTop
  switch(a){
    case 'back':return back()
    case 'reopen':if(!stack.length){s.view='waiting';return draw()}return back()
    case 'more':s.limit+=4;return refresh()
    case 'clear':{
      s.q='';all('[data-q]').forEach(el=>el.value='');refresh()
      return target.closest('.screen').querySelector('[data-q]').focus()
    }
    case 'pick':
      s.chosen=id
      all('[data-do^="pick:"]').forEach(b=>{
        const active=b.dataset.do==='pick:'+id
        b.setAttribute('aria-pressed',active)
        b.querySelector('.mchoice').innerHTML=active?I('check'):''
      })
      all('[data-do="preview"]').forEach(b=>b.disabled=false)
      return
    case 'add':{
      if(id===3)return go('blocked')
      if(s.parts.some(p=>p.id===id))return go('duplicate')
      const parent=target.closest('.screen')
      s.parts.push({id,share:''});s.q='';draw()
      parent.querySelector(`[data-pct="${id}"]`).focus()
      return
    }
    case 'remove':s.parts=s.parts.filter(x=>x.id!==id);draw(y);update();return
    case 'send':stack=[];s.view='sent';return draw()
    case 'waiting':s.view='waiting';return draw()
    case 'finish':return back()
    case 'retry':return start(s.flow,s.state==='stale'?'linked':'start')
    case 'owned':case 'pending':return start('desafio',a)
    case 'partners':{
      const origin={data:{...s,view:'home'},name:offer(),type:cap(),stack:stack.slice(0,-1)}
      start('coproducao','blank')
      originOffer=origin
      return draw()
    }
    case 'create':s.newName='';return go('create')
    case 'created':{
      if(!s.newName.trim())return
      const example=catalogue[s.flow][0]
      s.library.unshift([s.newName.trim(),isProgram()?'1 semana · 3 treinos':example[1],...example.slice(2)])
      if(s.saved!==null)s.saved++
      s.state='start';s.chosen=0;s.q='';stack.pop();s.view='home';return go('preview')
    }
    case 'change':s.dirty=true;s.q='';s.limit=Math.max(4,s.chosen+1);return draw()
    case 'save':s.saved=s.chosen;s.q='';s.dirty=false;s.view='home';stack=[];return draw()
    case 'tab':if(id!==1)go(['details','','price','sales'][id]);return
    default:go(a)
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(b?.dataset.flow)start(b.dataset.flow)
  if(!b?.dataset.do)return
  e.preventDefault()
  const [a,id]=b.dataset.do.split(':')
  act(a,Number(id),b)
})
document.addEventListener('toggle',e=>{
  if(!e.target.matches('details'))return
  const screen=e.target.closest('.screen'),index=[...screen.querySelectorAll('details')].indexOf(e.target)
  all('.screen').forEach(x=>{if(x!==screen&&x.querySelectorAll('details')[index])x.querySelectorAll('details')[index].open=e.target.open})
},true)
$('#theme').onclick=()=>{$('#theme').textContent=document.body.classList.toggle('light')?'Tema escuro':'Tema claro'}
$('#reset').onclick=()=>start(s.flow)
$('#state').onchange=e=>start(s.flow,e.target.value)
const [f,k]=location.hash.slice(1).split('/')
const initial=Object.hasOwn(labels,f)?f:'desafio'
start(initial,Object.hasOwn(states[initial]||states.entrega,k)?k:'start')
})()
