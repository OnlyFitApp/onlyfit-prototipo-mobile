const I=icons, main=document.querySelector('main'), sheet=document.querySelector('dialog')
const params=new URLSearchParams(location.search)
let p=params.has('protocolos'), tab=0, day=15, empty=params.has('vazio')
document.body.classList.toggle('light',params.has('claro'))
const title=(s,a='',f='')=>`<div class="flex title"><h2>${s}</h2>${a?`<button class="link" onclick="${f}">${a} →</button>`:''}</div>`
const ico=n=>`<span class="icon">${I[n]}</span>`
const card=rows=>'<div class="card">'+rows+'</div>'
const data=[['TriangleAlert','Alergias','Penicilina'],['Activity','Condições de saúde','Em acompanhamento'],['FileText','Exames','Hemograma · 2 dez'],['Ruler','Avaliações corporais','Bioimpedância · 12 dez'],['CalendarDays','Ciclo e sintomas','Último registro · 13 dez'],['HeartPulse','Anamnese','Atualizada em 6 dez']]
const sources=[['Watch','Apple Saúde','Sincronizado às 08:12'],['Activity','Health Connect','Disponível no Android'],['Dumbbell','OnlyFit','Treinos e registros pessoais']]
const workouts=[['Dumbbell','Supino reto com barra','8 repetições · 60 kg'],['Dumbbell','Agachamento livre','10 repetições · 85 kg'],['Footprints','Corrida ao ar livre','5,20 km · 28min']]
const metrics=[['Coração',['FC em repouso','57','bpm',[63,58,59,54,59,57,57]],['Variabilidade','42','ms · SDNN',[31,37,35,44,38,41,42]],['Recuperação','29','bpm em 1 min',[20,19,32,25,29,24,29]]],['Atividade e corpo',['Passos','8.130','passos',[4,7,6,9,4,6,8]],['Energia ativa','430','kcal',[5,4,2,3,6,4,5]],['Peso','73,2','kg',[74,73,73.5,74,73,73,73.2]]],['Recuperação',['Respiração','15','resp/min',[15,16,15,14,15,14,15]],['Oxigenação','98','%',[99,98,97,99,98,99,98]]]]
const tasks=[['07:00','Mobilidade ao acordar','Manhã',true],['09:00','Beber água','Manhã',true],['11:30','Pausa para respirar','Manhã',true],['15:30','Alongar os ombros','Tarde',false],['17:00','Caminhada leve','Tarde',false],['22:00','Desligar as telas','Noite',false]]
const row=([icon,s,d])=>option(icon,escapeText(s),escapeText(d),'detail(this.querySelector("b").textContent,this.querySelector("small").textContent)'.replaceAll('"','&quot;'))
const spark=(a,c)=>`<svg viewBox="0 0 100 36" class="spark"><polyline stroke="${['#ed647d','#857bd5','#26b8a5'][c]}" stroke-width="2.6" stroke-linejoin="round" fill="none" points="${a.map((x,j)=>[j*16+2,31-26*(x-Math.min(...a))/(Math.max(...a)-Math.min(...a)||1)]).join(' ')}"/></svg>`
function trends([s,...items],idx){
return title(s,'Ver mais','more('+idx+')')+card(items.map(([n,v,u,a],i)=>`<button class="row" onclick="more(${idx})"><span class="fill">${n}</span>${spark(a,i)}<span class="value"><strong>${v}</strong><small>${u}</small></span></button>`).join(''))}
function openPanel(s,h){sheet.innerHTML=`<div class="flex"><h2>${s}</h2><button aria-label="Fechar" onclick="sheet.close()">${I.X}</button></div>${h}`;sheet.showModal()}
function more(i){openPanel(metrics[i][0],'<small>Últimos 7 dias</small>'+metrics[i].slice(1).map(([s,v,u,a],j)=>`<div class="row"><span class="fill">${s}</span>${spark(a,j)}<b>${v} ${u}</b></div>`).join('')+'<small>Apple Saúde · 08:12</small>')}
function detail(s,d){openPanel(escapeText(s),'<p>'+escapeText(d)+'</p><small>15 de dezembro de 2026 · OnlyFit</small>')}
function change(n){tab=n;render();scrollTo(0,0)}
function toggle(){p=!p;history.replaceState(null,'',p?'?protocolos':'?saude');change(0)}
const sleep=`<button class="night" onclick="detail('Sono','23:18 – 06:42 · 7h &thinsp;24min')"><div class="flex"><div><span class="eyebrow">Última noite</span><strong>7h 24min</strong><small>Meta de 8h</small></div><div class="orbit">${I.Moon}</div></div><div class="bar"><i style="width:25%;background:#ae95eb"></i><i style="width:58%;background:#3fe1c7"></i><i style="width:17%;background:#649eff"></i></div><div class="third">${['REM','Essencial','Profundo'].map((s,i)=>'<div><small>'+s+'</small><b>'+['1h 51','4h 17','1h 16'][i]+'</b></div>').join('')}</div></button><div class="flex"><small>Apple Saúde · 08:12</small><button class="link" onclick="change(3)">Fontes →</button></div>`
function health(){
const hero='<button class="hero top" onclick="change(1)"><span>Musculação</span><small>Supino reto com barra</small><strong>20 &thinsp;→&thinsp; 60 kg</strong><small>8 repetições · 2015 a 2026</small><div class="go">'+I.ArrowUpRight+'</div></button>'
if(tab===1)return hero+title('Evolução por exercício')+card(workouts.map(row).join(''))
if(tab===2)return title('Meu histórico')+card(data.map(row).join(''))
if(tab===3)return title('Dados conectados')+card(sources.map(row).join(''))
return hero+'<div class="columns"><div>'+sleep+'</div><div>'+title('Meu histórico','Ver tudo','change(2)')+card(data.slice(0,4).map(row).join(''))+'</div></div><div class="columns"><div>'+trends(metrics[0],0)+trends(metrics[2],2)+'</div><div>'+trends(metrics[1],1)+title('Ciclo e sintomas')+card(row(data[4]))+'</div></div>'}
const days={15:tasks}
const library=[['Wind','Respiração','07:00'],['Moon','Sono','22:00'],['Droplets','Hidratação','09:00'],['Timer','Foco','14:00']]
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const option=(icon,label,sub,fn)=>`<button class="row" onclick="${fn}">${ico(icon)}<span class="fill"><b>${label}</b><small>${sub}</small></span>${I.ChevronRight}</button>`
function newItem(){
 if(!p)return openPanel('Novo registro',data.map(([icon,s],i)=>option(icon,s,'','healthForm('+i+')')).join(''))
 openPanel('Adicionar protocolo',`<small>Para ${day} de dezembro</small>
 <div class="lead">${option('Plus','Criar protocolo','Monte sua rotina do zero','editPlan()')}</div>
 <button class="hero agenda library" onclick="sheet.close();change(2)"><strong>Biblioteca</strong><small>Meus protocolos e modelos</small></button>
 ${option('BookOpen','Usar um modelo','Escolha e personalize','models()')}`)
}
function healthForm(i){
 openPanel(data[i][1],'<form><label>Registro<input required maxlength="90" name="entry" placeholder="Nome do registro"></label><label>Data<input type="date" name="date" required value="2026-12-15"></label><button class="action">Salvar registro</button></form>')
 sheet.querySelector('form').onsubmit=e=>{e.preventDefault();const v=new FormData(e.target);if(!v.get('entry').trim())return
 data.unshift([data[i][0],data[i][1],v.get('entry').trim()+' · '+v.get('date').split('-').reverse().join('/')]);empty=false;sheet.close();change(2)}
}
function models(){openPanel('Escolha um modelo',library.slice(0,4).map(([icon,s,time],i)=>option(icon,s,time,'editPlan('+i+')')).join(''))}
function editPlan(i=-1){
 const [,name='',time='08:00']=library[i]||[]
 openPanel(i<0?'Criar protocolo':'Personalizar modelo',`<form><label>Nome do protocolo<input required name="name" maxlength="80" placeholder="Ex. Rotina de manhã" value="${escapeText(name)}"></label>
 <label>Hábito<input required name="habit" maxlength="90" placeholder="Ex. Alongar os ombros" value="${escapeText(name)}"></label>
 <label>Horário<input required name="time" type="time" value="${time}"></label>
 <button class="action">Salvar na biblioteca</button></form>`)
 sheet.querySelector('form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target)
 if(!f.get('name').trim()||!f.get('habit').trim())return
 library.push(['Activity',f.get('name').trim(),f.get('time'),f.get('habit').trim()]);empty=false;applyPlan(library.length-1)}
}
function applyPlan(i){
 const [,s,time,habit=s]=library[i]
 const exists=days[day]?.some(t=>t[4]===i)
 openPanel(escapeText(s),`<p>${escapeText(habit)} · ${time}</p><small>${day} de dezembro</small><button class="action" onclick="schedule(${i})">${exists?'Ver na rotina':'Aplicar no calendário'}</button>`)
}
function schedule(i){
 const [,s,time,habit=s]=library[i],list=days[day]??=[]
 if(!list.some(t=>t[4]===i))list.push([time,habit,time<'12:00'?'Manhã':time<'18:00'?'Tarde':'Noite',false,i])
 list.sort((a,b)=>a[0].localeCompare(b[0]));sheet.close();empty=false;change(0)
}
function record(i){
 const t=days[day][i]
 openPanel(escapeText(t[1]),'<p>'+t[0]+' · '+t[2]+'</p><button class="action" onclick="finish('+i+')">'+(t[3]?'Desfazer registro':'Marcar como feito')+'</button>')
}
function finish(i){days[day][i][3]=!days[day][i][3];sheet.close();render()}
function protocols(){
 if(tab===1)return title('Últimos 7 dias')+card([['ChartNoAxesColumn','Adesão semanal','27 de 32 · 84%'],['CalendarDays','Revisão da semana','9 a 15 dez'],['Watch','Dados de saúde','Apple Saúde']].map(row).join(''))
 if(tab===2)return title('Biblioteca')+card(library.map(([icon,s,time],i)=>option(icon,escapeText(s),time,'applyPlan('+i+')')).reverse().join(''))
 const list=days[day]||[],done=list.filter(t=>t[3]).length,next=list.find(t=>!t[3]),percent=Math.round(done/list.length*100)
 const week='<div class="week">'+['S','T','Q','Q','S','S','D'].map((s,i)=>`<button class="${i+14===day?'on':''}" onclick="day=${i+14};render()"><small>${s}</small><b>${i+14}</b><i style="opacity:${days[i+14]?.length?1:0}"></i></button>`).join('')+'</div>'
 if(!list.length)return week+blank()
 return `<div class="columns"><div>${week}<section class="card wrap">
 <div class="hero agenda"><span>${next?'Próximo hábito':'Dia completo'}</span>
 <strong>${next?escapeText(next[1]):'Tudo feito'}</strong>
 <small>${next?next[0]+' · '+escapeText(library[next[4]]?.[1]||'Minha rotina'):done+' de '+list.length}</small>
 <div class="bar"><i style="width:${percent}%"></i></div></div>
 <div class="third summary">${['Concluídos','Pendentes','Progresso'].map((s,i)=>'<div>'+ico(['CircleCheck','Timer','Activity'][i])+'<small>'+s+'</small><strong>'+[done,list.length-done,percent+'%'][i]+'</strong></div>').join('')}</div>
 ${next?'<button class="register" onclick="record('+list.indexOf(next)+')">Registrar hábito '+I.ArrowUpRight+'</button>':''}</section></div><div>`+
 ['Manhã','Tarde','Noite'].map(period=>{
 const rows=list.map(([time,s,h,c],i)=>h!==period||list[i]===next?'':`<button class="row" onclick="record(${i})"><span class="time">${time}</span><span class="fill"><b>${escapeText(s)}</b></span>${c?ico('Check'):I.ChevronRight}</button>`).join('')
 return rows?title(period)+card(rows):''}).join('')+'</div></div>'
}
function blank(){return '<div class="card empty">'+ico(p?'CalendarDays':'HeartPulse')+'<h2>'+(p?'Dia livre':'Seu histórico começa aqui')+'</h2><small>Use o + para adicionar '+(p?'um protocolo':'um registro')+'.</small></div>'}
function render(){main.innerHTML=`<header><button onclick="toggle()">${I.ChevronLeft} MyFit</button><button aria-label="Trocar tema" onclick="document.body.classList.toggle('light')">${I.Sun}</button></header><div class="flex"><h1>${p?'Protocolos':'Saúde'}</h1><div class="flex" style="gap:10px"><small>${p?day:15} de dezembro</small>${(p?tab!==1:tab!==3)?'<button class="fab" aria-label="Adicionar" onclick="newItem()">'+I.Plus+'</button>':''}</div></div><nav>${(p?['Rotina','Evolução','Biblioteca']:['Resumo','Treinos','Histórico','Fontes']).map((s,i)=>`<button class="${tab===i?'on':''}" onclick="change(${i})">${s}</button>`).join('')}</nav>${empty?blank():p?protocols():health()}`}
render()
