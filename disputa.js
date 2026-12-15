export function startRaceDemo({tabS,scr,phones,av,GA,kav,I,CHROME}){
const style=document.createElement('link')
style.rel='stylesheet';style.href='disputa.css';document.head.append(style)
document.title='OnlyFit · Corrida ao vivo'
tabS('soc')
const screens=['pp','pl'].map(id=>document.getElementById(id))
const names=['Davi Rocha','Inês Faria','Você','Noah Blake','Sofia Neves']
const photo=i=>i===2?av(['Você',,,,GA.bodybuilding[0][2]]):kav(['dav','ine','','noa','sof'][i])
const runner=i=>`<span class="runner"><svg viewBox="0 0 38 30" fill="none" stroke="currentColor" stroke-width="3.7" stroke-linejoin="round" stroke-linecap="round"><path d="M21 5L16 16" stroke-width="7"/>${[1,-1].map(()=>'<g><path d="M16 15L23 20 19 28 22 28M20 7L13 9 9 5"/></g>').join('')}</svg>${photo(i)}</span>`
const button=(k,label,cl='primary')=>`<button class="${cl}" data-race="${k}">${label}</button>`
const stages={home:'Desafio',room:'Sala',count:'Largada',race:'Disputa',watch:'Assistir',last:'Reta final',end:'Pódio',story:'Story',replay:'Replay'}
scr.onclick=null;scr.innerHTML=Object.entries(stages).map(([k,v])=>button(k,v,'')).join('')
document.querySelector('.fine').textContent='Corrida ao vivo · Simulação acelerada com dados fictícios'
const invite=`<button class="invite" data-race="room">${runner(2)}<span><small>Sala aberta · 10 km</small><strong>Entrar na disputa</strong></span><span class="goRace">${I('right')}</span></button>`
const header=(title,back='home',tag='')=>`<div class="kbar">${button(back,I('left'),'')}<b>${title}</b>${tag?'<span class="liveTag">'+tag+'</span>':''}</div>`
const fmt=n=>String(Math.floor(n)).padStart(2,'0')
const time=t=>fmt(t/60)+':'+fmt(t%60)
const km=d=>(d/1000).toFixed(2).replace('.',',')
const ends=[2912,2928,2904,2940,2961]
const order=[2,0,1,3,4]
const row=(i,label,tag)=>`<div class="entryRace">${photo(i)}<div>${names[i]}<small>${label}</small></div><span>${tag}</span></div>`
const room=()=>header('Sala de largada','home','GPS pronto')+`<div class="raceBody"><div class="sky"><span>30 dias de corrida leve</span><b>Domingo · 10 km</b><span>7h · Horário de Brasília</span></div>
<div class="split titleRace"><h2>Na largada</h2><small>5 de 5 prontos</small></div>
${names.map((n,i)=>row(i,['Recife','Lisboa','Macapá','São Paulo','Belém'][i],'✓ Pronto')).join('')}
<p class="hint" style="text-align:center;margin:16px 0 10px">Você organiza esta corrida</p>${button('count','Dar largada')}${button('watch','Assistir à disputa','secondary')}</div>`
const stats=(d,t)=>`<div class="statsRace">${[[km(d),'Distância (km)'],[time(t),'Tempo'],[d?time(t*1000/d):'—','Ritmo / km']].map(([a,b],i)=>`<div><b data-stat="${i}">${a}</b><small>${b}</small></div>`).join('')}</div>`
const arena=()=>header('Corrida de domingo','home',mode==='replay'?'Replay':mode==='watch'?'Assistindo':'Ao vivo')+`<div class="raceBody"><section class="summary"><div class="split"><div class="big"></div><span class="diff"></span></div>${stats(0,0)}<div class="realBar"><i></i></div><div class="split" style="margin-top:6px"><small>Prova de 10 km</small><small class="left"></small></div></section>
<div class="split titleRace"><h3>Pelotão</h3><small>Diferença para o líder</small></div>
<div class="pack">${names.map((n,i)=>`<div class="laneRace ${i===2&&mode!=='watch'?'me':''}"><strong></strong><div><div class="split"><b>${i===2&&mode==='watch'?'Caio Reis':n}</b><small></small></div><div class="road"><i class="trail"></i>${runner(i)}</div></div></div>`).join('')}</div></div>`
const end=()=>header('Resultado')+`<div class="raceBody"><div style="text-align:center;margin-top:16px"><small>Corrida de domingo · 10 km</small><h2 style="font-size:27px;margin-top:6px">${watching?'Pódio final':'Você venceu!'}</h2></div><div class="podiumRace">${[1,0,2].map(k=>`<div>${k===0?'<div style="color:var(--on);font-size:25px">♕</div>':''}${photo(order[k])}${k===0&&watching?'Caio':names[order[k]].split(' ')[0]}<b style="height:${[110,86,69][k]}px">${k+1}º<small>${time(ends[order[k]])}</small></b></div>`).join('')}</div>${order.slice(3).map((i,k)=>row(i,(k+4)+'º lugar',time(ends[i]))).join('')}<div style="height:22px"></div>${watching?'':button('story','Compartilhar resultado')}${button('replay','Rever a disputa','secondary')}</div>`
const story=()=>header('Prévia do Story','end')+`<div class="raceBody"><div class="sky storyRace"><div><h3>OnlyFit</h3>Corrida de domingo</div><div><div class="big">1º lugar</div><span>30 dias de corrida leve</span>${stats(10000,2904)}</div></div>${button('replay','Ver replay','secondary')}</div>`
let mode,timer,watching=false
// Distâncias monotônicas por trechos. A mesma linha do tempo alimenta o replay.
const points=[[0,0,0,0,0,0],[600,2070,2050,2010,2040,1980],[1380,4800,4785,4760,4740,4670],[1600,5515,5500,5520,5480,5400],[2200,7630,7590,7610,7480,7420],[2790,9630,9550,9610,9490,9450]]
function meters(i,t){
 const path=points.map(p=>[p[0],p[i+1]]).concat([[ends[i],10000]])
 for(let k=1;k<path.length;k++){
 const [u,a]=path[k-1],[v,b]=path[k]
 if(t<=v)return a+(b-a)*(t-u)/(v-u)
 }
 return 10000
}
function frame(t){
 const d=names.map((_,i)=>meters(i,t)),rank=order.slice().sort((a,b)=>d[b]-d[a])
 const first=rank[0],id=watching?first:2,pos=rank.indexOf(id),sec=Math.min(t,ends[id])
 const gap=i=>Math.round(d[first]-d[i])
 const values=[km(d[id]),time(sec),d[id]?time(sec*1000/d[id]):'—']
 for(const el of screens){
 const q=s=>el.querySelector(s)
 q('.big').innerHTML=watching?(id===2?'Caio':names[id].split(' ')[0]):(pos+1)+'º <small>de 5</small>'
 q('.diff').textContent=watching?'Na liderança':t>=ends[id]?'Chegada registrada':pos?Math.ceil(d[rank[pos-1]]-d[id])+' m para o '+pos+'º lugar':'Você lidera!'
 values.forEach((x,i)=>q('[data-stat="'+i+'"]').textContent=x)
 q('.realBar i').style.width=d[id]/100+'%'
 q('.pack').classList.toggle('sprint',d[first]>=9500)
 q('.left').textContent=d[id]>=10000?'Concluído':Math.ceil(10000-d[id]).toLocaleString('pt-BR')+' m restantes'
 el.querySelectorAll('.laneRace').forEach((lane,i)=>{
 const k=rank.indexOf(i),done=t>=ends[i]
 lane.style.transform='translateY('+78*k+'px)'
 lane.querySelector('strong').textContent=k+1+'º'
 lane.querySelector('small').textContent=done?'✓ '+time(ends[i]):k?(gap(i)?'−'+gap(i)+' m':'< 1 m'):km(d[i])+' km'
 const fraction=d[first]/10000
 const front=.43*(1-Math.exp(-d[first]/170))+.39*fraction+.18*fraction**16
 const x=Math.max(0,front*(1-Math.log1p((d[first]-d[i])/6)/Math.log1p(1500/6)))
 lane.style.setProperty('--x',100*x+'%')
 lane.querySelector('.runner').style.opacity=done?'.6':'1'
 lane.querySelectorAll('g,.av').forEach(g=>g.style.animationPlayState=done?'paused':'running')
 })
 }
}
function show(next){
 clearInterval(timer);mode=next
 if(next!=='end')watching=next==='watch'
 window.scrollTo(0,0)
 scr.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.race===next))
 if(next==='home'){
 phones.forEach(p=>p.go({view:'ddet',ndm:'corrida',kt:'Mural'}))
 return
 }
 const render={room,end,story,count:()=>header('Largada','room')+'<div class="countdown"><h2>Corrida de domingo</h2><div class="orbit">3</div><p>Prepare-se para os 10 km</p></div>'}[next]||arena
 for(const el of screens){
 el.innerHTML='<div class="app kv raceUI">'+render()+'</div>'+CHROME
 const back=el.querySelector('.kbar button');back.setAttribute('aria-label','Voltar')
 }
 if(next==='start')scr.querySelector('[data-race=race]').setAttribute('aria-pressed','true')
 const start=performance.now()
 if(next==='count')timer=setInterval(()=>{
 const n=3-Math.floor((performance.now()-start)/1000)
 if(n<0)return show('start')
 screens.forEach(el=>el.querySelector('.orbit').textContent=n||'Vai!')
 },100)
 else if(render===arena){
 const base=next==='last'?2750:next==='race'||next==='watch'?1380:0
 const speed=next==='replay'?190:next==='last'?18:next==='start'?72:36
 const tick=()=>{const t=base+(performance.now()-start)*speed/1000;if(t>=2961)show('end');else frame(t)}
 tick();timer=setInterval(tick,80)
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-race]')
 if(b){e.stopPropagation();show(b.dataset.race)}
},true)
for(const el of screens)new MutationObserver(()=>{
 if(mode!=='home')return
 const tabs=el.querySelector('.tabs.kst')
 if(tabs&&tabs.firstElementChild.dataset.x==='Regras')tabs.append(tabs.firstElementChild)
 const cover=el.querySelector('.kdd .kdc')
 if(cover&&!el.querySelector('.invite'))cover.insertAdjacentHTML('afterend',invite)
}).observe(el,{childList:true,subtree:true})
show('home')
}
