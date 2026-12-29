/* Área: Treino, produtos e música. */
(()=>{
const {page,row,btn,sheet,confirm,menu,flds,field,textarea,select,dlg,toast,empty,loading,error,card,h2,pad,chips,radios,check,checks,toggle,search,iconBtn,icon}=OF;

/* ---------- auxiliares ---------- */
const MUTE='color:var(--mute)';
const zb=rows=>`<div class="zb">${rows.join('')}</div>`;
const err=t=>`<p role="alert" style="color:var(--red);font-size:13.5px;font-weight:600;padding:0 16px;margin-top:8px">${t}</p>`;
const note=(t,c='var(--mute)')=>`<small style="display:block;font-size:13px;line-height:1.45;color:${c}">${t}</small>`;
const tag=(t,c='var(--on)')=>`<span style="display:inline-block;margin-top:6px;padding:3px 10px;border-radius:20px;font-size:12px;font-weight:700;color:${c};background:color-mix(in srgb,${c} 15%,transparent)">${t}</span>`;
const g2=(a,b)=>`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${a}${b}</div>`;
const g3=(...x)=>`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${x.join('')}</div>`;
const inp=(l,v,o={})=>field(l,v,o);
const chev=up=>`<span style="display:inline-flex;rotate:${up?-90:90}deg">${icon('right')}</span>`;
const linkBtn=(t,ic,c='var(--on)')=>`<button style="display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;width:100%;font:600 14.5px Manrope,sans-serif;color:${c}">${ic?icon(ic):''}${t}</button>`;
/* Título e botões ficam fixos; só o conteúdo da folha rola. */
const sh=(base,title,body,buttons,t='')=>sheet(base,{title,text:t,body,buttons}).replaceAll('max-height:calc(100% - 70px);overflow-y:auto','max-height:calc(100% - 70px);display:flex;flex-direction:column;overflow:hidden').replaceAll('<div class="ksb">','<div class="ksb" style="min-height:0;overflow-y:auto;grid-auto-rows:max-content;align-content:start;scrollbar-width:none">');
const pair=(a,b)=>`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:end">${a}${b}</div>`;
const bbNote=t=>`<div style="padding:8px 14px 12px">${note(t)}</div>`;
const round=(ic,l,extra='')=>`<button aria-label="${l}" style="width:44px;height:44px;border-radius:50%;display:grid;place-items:center;flex:none;background:rgb(var(--w)/.07);${extra}">${icon(ic)}</button>`;

/* Calendário e relógio no lugar dos seletores do sistema (dezembro/2026 começa numa terça). */
const cal=(sel,{off=d=>false}={})=>`${OF.calHead('Dezembro 2026',{off:sel!==23})}<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center">${['D','S','T','Q','Q','S','S'].map(d=>`<small style="${MUTE};font-weight:700">${d}</small>`).join('')}${'<span></span><span></span>'}${Array.from({length:31},(_,i)=>i+1).map(d=>`<button ${off(d)?'disabled':''} aria-pressed="${d===sel}" style="height:40px;width:40px;justify-self:center;display:grid;place-items:center;padding:0;border-radius:50%;font:600 14px Manrope,sans-serif;${d===sel?'background:linear-gradient(90deg,var(--g1),var(--g2));color:#fff':off(d)?'opacity:.45':''}">${d}</button>`).join('')}</div>`;
const calSheet=(base,title,sel,o,ok='OK')=>sh(base,title,cal(sel,o),g2(btn('Cancelar',{sec:true}),btn(ok)));
const wheel=(v,l)=>`<div style="text-align:center;display:grid;gap:6px"><button style="${MUTE};height:34px">${String((v+l-1)%l).padStart(2,'0')}</button><b style="font:600 34px Sora,sans-serif;padding:8px;border-radius:14px;background:rgb(var(--w)/.07)">${String(v).padStart(2,'0')}</b><button style="${MUTE};height:34px">${String((v+1)%l).padStart(2,'0')}</button></div>`;

/* ---------- Iniciar atividade ---------- */
const treinoBase=()=>page({title:'Treino',nav:'my',body:[card('<b style="font:600 16px Sora,sans-serif">Dezembro de 2026</b>'),h2('Treinos do dia'),card(zb([row('Força A: pernas',{s:'4 exercícios',icon:'dumb'})]))]});
const sports=['Musculação','Corrida','Caminhada','Natação','Ciclismo','CrossFit','HYROX','HIIT','Lutas','Mobilidade','Funcional','Yoga','Pilates','Outro'];
const freeSheet=(sel=-1,{fail=false,busy=false}={})=>sh(treinoBase(),'Iniciar atividade',radios(sports.map(s=>[s]),sel),[fail?err('Não foi possível iniciar a atividade. Tente novamente.'):'',busy?`<button class="go" disabled><span class="kspin" style="width:22px;height:22px"></span></button>`:btn('Iniciar atividade',{dis:sel<0})]);

/* ---------- Registrar atividade ---------- */
const dur=(h,m,s,e='')=>g3(inp('Horas',h,{type:'text'}),inp('Minutos',m),inp('Segundos',s))+(e?note(e,'var(--red)'):'');
const metrics=run=>[run?pair(inp('Distância (km)',''),inp('Elevação (m)','')):'',pair(inp('Calorias (kcal)',''),inp('Esforço percebido (1–10)','')),inp('Frequência cardíaca média (bpm)','')].join('');
const regFull=({e=false,run=false}={})=>sh(treinoBase(),'Registrar atividade realizada',[flds(inp('Nome da atividade',e?'':'Corrida no parque',{err:e?'Informe o nome da atividade.':''})),
  zb([row('Tipo',{s:run?'Corrida':'Musculação'}),row('Treino correspondente (opcional)',{s:'Nenhum treino'}),row('Data',{s:'23/12/2026',right:icon('cal')}),row('Horário de início (opcional)',{s:run?'07:30':'',right:icon('clock')})]),
  flds(dur('','','',e?'Informe uma duração entre 1 minuto e 24 horas (minutos e segundos até 59).':''),metrics(run))].join(''),btn('Registrar'));
const regSimple=(open,{saving=false}={})=>sh(treinoBase(),'Registrar atividade realizada',[zb([row('Data',{s:'23/12/2026',right:icon('cal')})]),flds(dur('','45','')),
  `<button style="display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;width:100%;font-weight:700;color:var(--on)">${chev(open)}Mais detalhes</button>`,
  open?flds(inp('Nome da atividade','Força A: pernas'))+zb([row('Tipo',{s:'Musculação'}),row('Horário de início (opcional)',{right:icon('clock')})])+flds(metrics(false)):''].join(''),btn(saving?'Salvando…':'Salvar',{dis:saving}));

/* ---------- Biblioteca ---------- */
const ORIG=['Gratuitos','Adquiridos','Consultorias','Meus treinos'];
const bbt=(sel,labels=ORIG)=>`<div class="bbt" role="group" aria-label="Origem">${labels.map((x,n)=>`<button aria-pressed="${n===sel}">${x}</button>`).join('')}</div>`;
const lib=(sel,body,labels)=>page({title:'Biblioteca',top:bbt(sel,labels),nav:'my',body:`<div style="height:10px"></div>${[].concat(body).join('')}`});
const bbc=(img,t,sub,{open=false,inner='',chev=true,flag='',app=false,opts=false}={})=>`<div class="bbc"${opts?' style="position:relative"':''}><button class="bbm" aria-expanded="${open}" style="height:auto;min-height:${app?72:92}px"><div class="pic" style="${app?'width:96px;':''}height:auto;align-self:stretch;background-image:url(../img/${img})"></div><span style="padding:12px 0"><b${app?' style="font-size:14.5px"':''}>${t}</b>${sub?`<small${app?' style="font-size:12px"':''}>${sub}</small>`:''}${flag}</span>${chev?icon('right','ch'):''}${opts?'<i style="width:38px;flex:none"></i>':''}</button>${opts?`<button aria-label="Opções de ${t}" style="position:absolute;top:0;right:0;width:48px;height:72px;display:grid;place-items:center">${icon('more')}</button>`:''}${inner?`<div class="bbl">${inner}</div>`:''}</div>`;
const bbw=(t,sub,{open=false,inner='',menu=true}={})=>`<section><div class="bbw"><button aria-expanded="${open}">${icon('dumb','sp')}<span><b>${t}</b><small>${sub}</small></span>${icon('right','ch')}</button>${menu?`<button aria-label="Opções de ${t}">${icon('more')}</button>`:''}</div>${inner}</section>`;
const title2=t=>`<h2 style="font:600 16.5px Sora,sans-serif;padding:4px 18px 10px">${t}</h2>`;
const emptyLib=(sel,ic,t,a,labels)=>lib(sel,`<div class="empty">${icon(ic)}<b style="margin-top:12px">${t}</b>${a?`<button class="go sec2" style="margin-top:14px">${a}</button>`:''}</div>`,labels);
const free=[['forca_female.webp','Musculação',3],['corrida_female.webp','Corrida',0],['caminhada_neutral.webp','Caminhada',0],['bicicleta_neutral.webp','Ciclismo',0],['natacao_neutral.webp','Natação',0],['funcional_female.webp','Funcional',0]];
const freeList=(open=-1,zero=false)=>free.map(([i,t,c],n)=>{const q=zero?0:c;return bbc(i,t,`<i>Gratuito</i>${q} ${q===1?'treino':'treinos'}`,{open:n===open,inner:n===open?bbNote('Nenhum treino disponível nesta modalidade no momento.'):''})}).join('');
/* treino aberto na Biblioteca: exercícios na própria lista, com o vídeo no canto */
/* exercícios de um treino aberto na Biblioteca; o Combo usa a mesma lista e o mesmo cartão */
const exLista=l=>l.map(([t,d,img],n)=>`<div class="exr" role="button"><em>${n+1}</em><span class="exv" role="img" aria-label="Vídeo do exercício" style="background:url(../img/${img}) center 25%/cover"></span><span class="n"><b>${t}</b><small>${d}</small></span></div>`).join('');
const exLib=exLista([['Agachamento livre','4 séries • 10','forca_male.webp'],['Afundo','3 séries • 12','funcional_male.webp'],['Subida no banco','3 séries • 12','crossfit_female.webp'],['Ponte de glúteos','3 séries • 15','mobilidade_neutral.webp'],['Panturrilha em pé','4 séries • 15','training.webp'],['Prancha','3 séries • 30 s','yoga_neutral.webp']]);
OF.lib={bbc,exs:exLista};
const doCombo=aberto=>bbw('Circuito de base','6 exercícios',{open:aberto,inner:aberto?exLib:''})+bbw('Base 10 km','Programa · 24 treinos');
const acquired=(open,extra='',combo=false)=>[bbc('running.jpg','10 km completo',`Combo · Studio Norte<br><i>Acesso permanente</i>`,{open:!!combo,inner:combo?doCombo(combo==='treino'):'',app:true}),bbc('forca_female.webp','Força em casa com halteres',`Treino avulso · Studio Norte<br><i>Acesso permanente</i>`,{open:!!open,inner:open||'',app:true}),
  bbc('corrida_male.webp','Primeiros 5 km',`Treino avulso · Marina Duarte<br><i>Acesso até 20/02/2027</i>`,{app:true}),
  bbc('funcional_male.webp','Condicionamento total',`Treino avulso · Rafael Moura<br><span style="color:var(--red);font-weight:700">O período de acesso a este treino terminou.</span>`,{app:true}),
  title2('Programas de treinos'),bbc('crossfit_female.webp','Base de força em 8 semanas','Programa de treino de 8 semanas',{app:true}),extra].join('');
const consult=({open='',expiring=true,expired=true}={})=>[
  bbc('geral_neutral.webp','Consultoria de força',`Rafael Moura<br>Vigência: 01/10/2026 a 31/03/2027<br>${tag('Ativa')}`,{open:!!open,inner:open}),
  expiring?bbc('corrida_female.webp','Assessoria de corrida',`Marina Duarte<br>Vigência: 05/10/2026 a 05/01/2027<br>${tag('Próxima do vencimento','var(--amber)')}`,{inner:bbNote('Sua consultoria termina em breve. Termina em 05/01/2027.')}):'',
  expired?bbc('funcional_female.webp','Consultoria funcional',`Studio Norte<br>Desde 01/04/2026<br>${tag('Expirada','var(--red)')}`,{chev:false,inner:`<div style="padding:8px 14px 14px">${note('Sua consultoria foi encerrada. Os treinos deste acompanhamento não estão mais disponíveis, mas seu histórico permanece salvo.')}<div style="margin-top:10px">${btn('Ver histórico',{sec:true})}</div></div>`}):''].join('');
const counter=t=>`<p style="padding:0 18px 12px;font-weight:700">${t}</p>`;
const createRow=`<div class="cbx" style="padding:0">${zb([row('Criar novo treino',{icon:'plus'})])}</div>`;
const mineCard=(img,t,sub,o={})=>bbc(img,t,sub,{app:true,opts:true,...o});
const mineCards=()=>mineCard('forca_male.webp','Peito e tríceps','Musculação · 6 exercícios')+mineCard('corrida_male.webp','Corrida intervalada','Corrida · 5 passos')+mineCard('funcional_male.webp','Circuito de sábado','Funcional · 3 blocos');
const mine=(head=createRow,used='3 de 10 treinos')=>lib(3,[counter(used),head,mineCards()]);
const limit=(t,{reduced='',premium=false}={})=>card(`<b style="display:block;font:600 15px Sora,sans-serif">${t}</b>${reduced?note(reduced):''}${premium?note('Com o OnlyFit Premium você cria mais treinos.')+`<div style="margin-top:10px">${btn('Conhecer o OnlyFit Premium')}</div>`:''}`);
const mineSwipe=del=>lib(3,[counter('3 de 10 treinos'),createRow,
  `<div style="margin:0 18px 10px;border-radius:16px;overflow:hidden;display:flex;height:92px">${del?'':`<div style="width:110px;display:grid;place-items:center;align-content:center;gap:4px;background:linear-gradient(90deg,var(--g1),var(--g2));color:#fff;font-weight:700">${icon('pen')}Editar</div>`}<div style="flex:1;min-width:0;background:var(--card);padding:18px 14px;white-space:nowrap;overflow:hidden"><b style="font:600 16px Sora,sans-serif">Peito e tríceps</b>${note('Musculação · 6 exercícios')}</div>${del?`<div style="width:110px;display:grid;place-items:center;align-content:center;gap:4px;background:color-mix(in srgb,var(--red) 22%,var(--card));color:var(--red);font-weight:700">${icon('trash')}Excluir</div>`:''}</div>`,
  mineCard('corrida_male.webp','Corrida intervalada','Corrida · 5 passos')]);

/* ---------- Programas ---------- */
const about=`<div class="cbx"><b style="display:block;font:600 19px Sora,sans-serif">Base de força em 8 semanas</b><p style="margin-top:6px"><span class="zt">Ganho de força</span> <span class="zt">Intermediário</span></p><p style="margin-top:10px;line-height:1.5;${MUTE}">Progressão de agachamento, supino e levantamento terra com três treinos por semana.</p>${OF.numbers([['8','semanas'],['3','treinos/semana'],['150','min/semana']])}</div>`;
const prog=OF.hero('Seu progresso','25%','6 de 24 treinos concluídos','<div style="height:6px;border-radius:3px;background:rgb(var(--w)/.1);margin-top:10px"><i style="display:block;width:25%;height:100%;border-radius:3px;background:linear-gradient(90deg,var(--g1),var(--g2))"></i></div>');
const sess=applied=>[1,2].map(w=>`<div class="cbx"><div class="cdh" style="margin:0;padding:0"><h2>Semana ${w}</h2>${chev(w===1)}</div><small style="${MUTE}">3 treinos</small>${w===1?`<div style="margin-top:8px">${zb([['Agachamento e empurrar',1],['Terra e puxar',3],['Corpo inteiro',5]].map(([t,d],n)=>row(t,{s:applied?['seg, 04 jan','qua, 06 jan','sex, 08 jan'][n]+' · 50 min':`Dia ${d} · 50 min`,icon:'dumb',right:applied?icon('right')+icon('pen'):icon('right')})))}</div>`:''}</div>`).join('');
const progPage=(applied=false,{mid=prog,edit=true}={})=>page({title:'Programa de treinos',right:edit?iconBtn('pen','Personalizar programa'):'',body:[mid,about,pad(btn(applied?'Alterar data inicial':'Adicionar ao meu calendário',{icon:'cal'}),applied?linkBtn('Remover aplicação','','var(--red)'):''),h2('Planejamento'),sess(applied)]});
const retryState=t=>`<div class="empty">${t?`<b>${t}</b>`:''}<button class="go sec2">Tentar novamente</button></div>`;
const personalize=()=>sh(progPage(),'Personalizar programa',flds(inp('Nome','Base de força em 8 semanas'),textarea('Descrição','Progressão de agachamento, supino e levantamento terra com três treinos por semana.'),g2(inp('Semanas','8'),inp('Minutos por semana','150')),inp('Equipamentos','Barra, anilhas, banco')),btn('Salvar'));
const sessEdit=()=>sh(progPage(true),'Personalizar treino',flds(inp('Nome','Agachamento e empurrar'),textarea('Observações',''),select('Data','04/01/2027',{icon:'cal'})),[btn('Salvar'),btn('Cancelar',{sec:true})]);

/* ---------- Criar e editar treino ---------- */
const builder=body=>page({title:'Exercícios',body,foot:btn('Continuar')});
const exCard=(t,s)=>row(t,{s,icon:'dumb',right:icon('more')});
const grouped=(extra='')=>builder([h2('Exercícios',iconBtn('plus','Adicionar exercício')),linkBtn('Agrupar exercícios','grid'),card(`<div style="display:flex;align-items:flex-start;gap:8px"><div style="flex:1"><b style="font:600 16px Sora,sans-serif">Bi-set</b>${note('2 exercícios · 3 voltas no total<br>90 s de descanso entre voltas')}</div><button aria-label="Opções do grupo" style="width:44px;height:44px;display:grid;place-items:center">${icon('more')}</button></div><div style="margin-top:8px">${zb([exCard('Supino reto','3 × 10'),exCard('Remada curvada','3 × 12')])}</div>`),card(zb([exCard('Desenvolvimento com halteres','3 × 10'),exCard('Rosca martelo','3 × 12')]))]);
const plain=()=>builder([h2('Exercícios',iconBtn('plus','Adicionar exercício')),linkBtn('Agrupar exercícios','grid'),card(zb([exCard('Supino reto','3 × 10'),exCard('Remada curvada','3 × 12'),exCard('Desenvolvimento com halteres','3 × 10')]))]);
const groupType=()=>sh(plain(),'Agrupar exercícios','<b>Tipo de grupo</b>'+chips(['Bi-set','Tri-set','Superset','Circuito'],-1));
const exList=['Supino reto','Remada curvada','Desenvolvimento com halteres','Rosca martelo'];
const groupSheet=({edit=false,perEx=false,trim=false,over=false}={})=>{const count=over?4:2,rounds=over?'30':trim?'2':'3';return sh(edit?grouped():plain(),edit?'Editar Bi-set':perEx?'Criar Superset':'Criar Bi-set',
  `<b>${perEx||over?`Exercícios · ${count} selecionados`:'Exercícios · 2 de 2'}</b>${checks(...exList.map((n,i)=>check(n,i<count)))}${flds(inp('Voltas no total',rounds,{type:'text'}))}${over?err('Cada grupo comporta até 100 séries. Reduza as voltas ou divida o grupo.'):''}${trim?checks(check('Remover as séries que excedem o total de voltas.',false)):''}<b>Descanso</b>${chips(['Entre voltas','Por exercício'],perEx?1:0)}${flds(perEx?inp('Descanso de Supino reto','60',{ph:'Por série'})+inp('Descanso de Remada curvada','',{ph:'Por série'}):inp('Descanso entre voltas','01:30'))}${edit?linkBtn('Desagrupar exercícios','','var(--red)'):linkBtn('Voltar')}`,
  [note(`${count} exercícios × ${rounds} voltas = ${count*rounds} execuções`),btn(edit?'Salvar grupo':'Criar grupo',{dis:trim||over})])};
const zones=(empty_,{metric='Pace absoluto',e=''}={})=>sh(builder([h2('Etapas',iconBtn('plus','Adicionar etapa')),card(zb([row('Corrida contínua',{s:'5 km',icon:'pulse'})])),pad(btn('Referência, zonas e orientações',{sec:true,icon:'filter'}))]),'Referência, zonas e orientações',flds(
  select('Indicador do limiar',metric),
  metric==='Não informado'?'':metric==='Outro'?inp('Valor do limiar','Nível 7')+inp('Unidade','RPE'):inp('Pace de limiar (min/km)','4:50'),
  empty_?'':`<div style="display:flex;gap:8px;align-items:flex-end"><div style="flex:1;display:grid">${inp('Zona','Z2 leve')}</div>${round('trash','Excluir')}</div>${g2(inp('Percentual mínimo (%)','75'),inp('Percentual máximo (%)','85'))}`,
  linkBtn('Adicionar zona','plus'),
  textarea('Texto original da prescrição',''),textarea('Percurso',''),textarea('Hidratação',''),textarea('Alimentação',''),textarea('Estratégia de ritmo','')
  )+(e?err(e):''),btn('Salvar'));
const mcircle=(l,on)=>`<button class="type" aria-pressed="${on}"><span>${l}</span></button>`;
const chipWrap=(l,sel)=>`<div class="filw" style="gap:2px 4px;margin:0">${l.map((t,i)=>mcircle(t,sel.includes(i))).join('')}</div>`;
const media=(ic,l,has)=>`<div style="display:flex;align-items:center;gap:10px;min-height:44px">${icon(ic)}<span style="flex:1">${has?'Arquivo anexado':l}</span><button style="font-weight:700;color:var(--on)">${has?'Trocar':'Adicionar'}</button>${has?`<button aria-label="Remover" style="width:36px;height:36px;display:grid;place-items:center">${icon('x')}</button>`:''}</div>`;
const pickBase=()=>page({title:'Adicionar exercício',body:[search('Buscar exercício'),card(zb([row('Supino com pausa',{s:'Peito',icon:'dumb',right:icon('more')}),row('Remada unilateral',{s:'Costas',icon:'dumb',right:icon('more')})]))]});
const editor=({video=true,thumb=false,up=false,e='',saving=false,linkErr=false}={})=>sh(pickBase(),'Editar exercício',flds(
  inp('Nome','Supino com pausa',{err:e==='nome'?'Informe um nome com pelo menos 2 caracteres.':''}),textarea('Descrição e execução','Desça a barra até o peito, pause um segundo e empurre.'))+
  `<b>Grupamento muscular</b>${chipWrap(['Peito','Costas','Pernas','Ombros','Glúteos','Bíceps','Tríceps','Core','Quadríceps','Posteriores','Panturrilhas','Antebraços','Abdômen','Dorsais','Trapézio','Lombar'],[0,6])}<b>Modalidades</b>${chipWrap(['Musculação','CrossFit','HYROX','Funcional'],e==='sport'?[]:[0])}${flds(inp('Equipamento','Barra e banco'))}<b>Mídia</b>${media('vid','Vídeo demonstrativo',video)}${video?'':flds(inp('Link do vídeo (YouTube ou Vimeo)',linkErr?'video.exemplo':'',{err:linkErr?'Use um link https do YouTube ou do Vimeo.':''}))}${note('Tamanho recomendado: 720 × 720 px (1:1)')}${media('photo','Imagem de capa',thumb)}${up?`<div style="height:4px;border-radius:2px;background:linear-gradient(90deg,var(--g1) 40%,rgb(var(--w)/.12) 40%)" role="progressbar"></div>`:''}${e==='sport'?err('Escolha ao menos uma modalidade.'):''}${e==='changed'?err('O exercício foi alterado em outro lugar. Carregamos a versão atual.'):''}${e==='format'?err('Formato de arquivo não aceito.'):''}`,btn(saving?'Salvando…':'Salvar',{dis:saving||up}));
const editorState=b=>sh(pickBase(),'',b);

/* ---------- Ficha, treino feito ---------- */
const exr=(t,s,e='',arrow=true)=>`<div class="exr">${e}<span style="width:56px;height:56px;border-radius:12px;background:url(../img/forca_female.webp) center/cover;flex:none"></span><span class="n"><b>${t}</b><small>${s}</small></span>${arrow?icon('right'):''}</div>`;
const ficha=(right='')=>page({title:'Força A: pernas',right,body:`<div class="fcv" style="background-image:url(../img/forca_female.webp)"></div><div class="fct"><h2>Força A: pernas</h2><p><span>Em andamento</span><span>4 exercícios</span></p></div><div class="fcl"><h3>Exercícios</h3>${exr('Agachamento livre','4 séries • 10')}${exr('Levantamento terra','4 séries • 8')}${exr('Afundo','3 séries • 12')}</div>`,foot:btn('Retomar treino',{icon:'tri'})});
const detail=({video=true,varies=false}={})=>sh(ficha(),'',(video?`<div style="width:200px;height:200px;margin:0 auto;border-radius:18px;background:url(../img/forca_female.webp) center/cover"></div>`:note('Vídeo indisponível no momento.'))+`<h3 style="margin:8px 0 0">Agachamento livre</h3>${varies?'':OF.numbers([['4','Séries'],['10','Repetições'],['40 kg','Carga']])}${varies?zb([row('Séries',{v:'4',chevron:false}),...[1,2].map(n=>row(`Série ${n}`,{s:n===1?'12 repetições · 40 kg · Descanso 90 s':'10 repetições · 45 kg · Descanso 90 s',chevron:false}))]):zb([row('Cadência',{v:'3-1-1',chevron:false}),row('Descanso',{v:'90 s',chevron:false})])}<p style="color:var(--ink2);line-height:1.5">Pés na largura dos ombros. Desça com o tronco firme até as coxas ficarem paralelas ao chão.</p>`);
const dl=l=>`<dl style="margin:0">${l.map(([a,b])=>`<div style="display:flex;justify-content:space-between;gap:12px;padding:6px 0"><dt style="${MUTE}">${a}</dt><dd style="margin:0;font-weight:700">${b}</dd></div>`).join('')}</dl>`;
const review=({status='Completo',feeling='Normal'}={})=>page({title:'Revisar treino',body:[`<div style="padding:4px 16px 0"><span style="display:flex;align-items:center;gap:8px;color:var(--on);font:700 12.5px Manrope,sans-serif;letter-spacing:.08em">${icon('dumb')}MUSCULAÇÃO</span><h2 style="font:600 24px/1.25 Sora,sans-serif;margin-top:6px">Força A: pernas</h2><p style="margin-top:4px;${MUTE}">Iniciado às 07:12</p></div>`,
  OF.hero('Duração','52 min',`Treino finalizado · Status: ${status}`,`<div style="display:grid;grid-template-columns:1fr 1fr;text-align:center;margin-top:14px;padding-top:12px;border-top:1px solid var(--line)">${[['4','exercícios'],[feeling,'Intensidade']].map(([v,l])=>`<div><b style="display:block;font:600 20px Sora,sans-serif">${v}</b><small style="${MUTE}">${l}</small></div>`).join('')}</div>`),
  pad(btn('Refazer treino',{icon:'undo'}),'<div style="height:10px"></div>',btn('Ver exercícios',{sec:true,icon:'list'}),linkBtn('Compartilhar atividade','share'))],foot:g3(barBtn('timer','Tempo'),barBtn('list','Execução'),barBtn('trash','Excluir','var(--red)'))});
function barBtn(ic,l,c='var(--ink)'){return `<button style="display:grid;place-items:center;gap:4px;min-height:52px;font:600 12.5px Manrope,sans-serif;color:${c}">${icon(ic)}${l}</button>`}
const statusSheet=sel=>sh(ficha(),'Alterar status',zb([row('Concluído',{icon:'check',right:sel===0?icon('check'):''}),row('Parcial',{icon:'clock',right:sel===1?icon('check'):''}),row('Não realizado',{icon:'x',red:true,right:sel===2?icon('check'):''})]),'','Isso não altera a execução nem os dados registrados.');
const feel=sel=>g3(...[['smile','Leve'],['meh','Normal'],['frown','Pesado']].map(([i,l],n)=>`<button aria-pressed="${n===sel}" style="display:grid;place-items:center;gap:6px;padding:12px;border-radius:14px;border:1.5px solid ${n===sel?'var(--on)':'var(--line)'};color:${n===sel?'var(--on)':'var(--mute)'};font-weight:600">${icon(i)}${l}</button>`));
const durF=(h,m,s,bad)=>flds(dur(h,m,s,bad?'Informe uma duração entre 1 segundo e 24 horas (minutos e segundos até 59).':''));
const howSheet=(title,cta,bad)=>sh(ficha(),title,`<b>Duração total</b>${durF('0',bad?'75':'52','0',bad)}<b>Como foi?</b>${feel(1)}`,btn(cta,{dis:bad}));
const durSheet=bad=>sh(review(),'Editar duração',note('Duração atual: 52min 00s')+durF('0',bad?'75':'52','0',bad),btn('Salvar alterações',{dis:bad}));
const linkSheet=()=>sh(review(),'Corrigir vínculo',zb([row('Força A: pernas',{s:'Treino programado neste dia',icon:'dumb'}),row('Corrida leve',{s:'Treino programado neste dia',icon:'pulse'})]));

/* ---------- Execução: musculação ---------- */
const exbar=(t,time,eye='')=>`<div class="kbar"><button aria-label="Voltar">${icon('left')}</button><b style="display:grid">${eye?`<small style="font:600 11px Manrope,sans-serif;letter-spacing:.1em;${MUTE}">${eye}</small>`:''}${t}</b><span style="padding:7px 10px;border-radius:11px;font:700 13.5px Manrope,sans-serif;color:var(--on);background:color-mix(in srgb,var(--on) 12%,transparent);font-variant-numeric:tabular-nums">${time}</span><button aria-label="Opções do treino">${icon('vdots')}</button></div>`;
const muscle=(foot)=>page({head:exbar('Força A: pernas','12:40'),body:[card(`<b>Agachamento livre</b>${note('4 séries • 10')}${zb([row('Série 1',{s:'10 × 40 kg',icon:'check',chevron:false}),row('Série 2',{s:'10 × 40 kg',icon:'check',chevron:false}),row('Série 3',{s:'10 × 40 kg',chevron:false})])}`),card(zb([row('Levantamento terra',{s:'4 séries • 8',icon:'dumb'})]))],foot});
const restBar=(t,o={})=>`<div style="display:flex;align-items:center;gap:10px;min-height:52px;padding:2px 12px;border-radius:14px;background:linear-gradient(var(--card),var(--card)) padding-box,linear-gradient(90deg,var(--g1),var(--g2)) border-box;border:1px solid transparent">${icon('timer')}<span style="flex:1;font-weight:600">${t}</span>${o.skip?`<button aria-label="Pular descanso" style="width:44px;height:44px;display:grid;place-items:center">${icon('right')}</button>`:''}${o.x?`<button aria-label="Ocultar lembrete deste treino" style="width:44px;height:44px;display:grid;place-items:center">${icon('x')}</button>`:''}</div>`;
const overApp=t=>`${page({title:'Treino',nav:'my',body:[h2('Treinos do dia'),card(zb([row('Força A: pernas',{s:'Em andamento',icon:'dumb'})]))]})}<div style="position:absolute;left:12px;right:12px;bottom:96px;z-index:6">${t}</div>`;

/* ---------- Execução guiada por modalidade ---------- */
const rail=(n,c)=>`<div style="display:flex;gap:4px;padding:8px 20px">${Array.from({length:n},(_,i)=>`<i style="flex:1;height:4px;border-radius:2px;background:${i<c?'var(--on)':i===c?'var(--g2)':'rgb(var(--w)/.14)'}"></i>`).join('')}</div>`;
const tile=([l,v])=>`<div style="padding:10px 8px;border-radius:14px;background:var(--card);text-align:center"><b style="display:block;font:600 15.5px Sora,sans-serif">${v}</b><small style="${MUTE};font-size:12px">${l}</small></div>`;
const stage=({ic,primary,label,metrics=[],cue='',details=[]})=>`<div style="display:grid;justify-items:center;text-align:center;padding:6px 20px 0"><span style="color:var(--on)">${icon(ic)}</span><b style="font:700 48px/1.15 Sora,sans-serif;font-variant-numeric:tabular-nums;margin-top:2px">${primary}</b><span style="${MUTE}">${label}</span>${metrics.length?`<div style="display:grid;grid-template-columns:repeat(${metrics.length===4?2:metrics.length},1fr);gap:8px;width:100%;margin-top:14px">${metrics.map(tile).join('')}</div>`:''}${details.length?`<div style="width:100%;box-sizing:border-box;margin-top:18px;padding:14px;border-radius:14px;background:var(--card);text-align:left">${details.map(d=>`<p style="padding:3px 0">${d}</p>`).join('')}</div>`:''}${cue?`<p style="margin-top:12px;font-size:15px;line-height:1.45;${MUTE}">${cue}</p>`:''}</div>`;
const actual=(t,f)=>`<div style="padding:16px 0 0"><h3 style="font:600 16px Sora,sans-serif;padding:0 16px">${t}</h3>${pad(flds(f.length>1?g2(...f.slice(0,2).map(([l,v,p])=>inp(l,v,{ph:p}))):inp(f[0][0],f[0][1],{ph:f[0][2]})))}</div>`;
const next=(t,v)=>`<div class="cbx" style="margin-top:18px">${zb([row(t,{s:`A seguir · ${v}`,icon:'right',chevron:false})])}</div>`;
const sfoot=(label,o={})=>[o.auto?btn('Ver etapas',{sec:true,icon:'list'}):`<div style="display:flex;gap:10px">${round('left','Etapa anterior','width:54px;height:54px')}<div style="flex:1">${btn(label,{icon:o.ic||'check'})}</div></div>`,linkBtn('Encerrar treino','',MUTE.slice(6))];
const player=({title,eye,time='12:40',role='Parte principal',step,n=4,cur=1,st,act,nx,foot,above='',below=''})=>page({head:exbar(title,time,eye),top:rail(n,cur),body:[above,`<div style="display:flex;gap:12px;padding:10px 20px 0;font:700 13px Manrope,sans-serif"><span style="color:var(--on)">${role}</span><span style="${MUTE}">${cur+1}/${n}</span></div><h2 style="font:600 22px Sora,sans-serif;padding:8px 20px 0">${step}</h2>`,stage(st),below,act?actual(...act):'',nx?next(...nx):''],foot:foot||sfoot('Concluir etapa')});
const F=(t,v,ph)=>[t,v,ph];
const tempo=ph=>F('Tempo','',ph);
const runP=(extra={})=>player({title:'Corrida intervalada',eye:'CORRIDA',step:'Tiro de 400 m',n:5,cur:1,st:{ic:'pulse',primary:'400 m',label:'Meta do trecho',metrics:[['Ritmo','4:40 min/km'],['Zona','Z4'],['Esforço','Forte'],['Tipo de intensidade','Pace']],cue:'Forte e controlado. Preserve a técnica.'},
  below:`${pad(`<small style="${MUTE}">Distância desta etapa: 0,22 km</small>`,`<div style="height:6px;border-radius:3px;background:linear-gradient(90deg,var(--g1) 55%,rgb(var(--w)/.12) 55%);margin-top:6px"></div>`,`<p style="margin-top:8px">0,22 km · 4:38 / km</p>`)}`,act:['Seu trecho',[tempo('24:30'),F('Distância (km)','','5,0')]],nx:['Recuperação','02:00'],...extra});
const walkP=()=>player({title:'Caminhada ativa',eye:'CAMINHADA',step:'Caminhada leve',n:3,cur:0,st:{ic:'foot',primary:'18:00',label:'Tempo de caminhada',metrics:[['Intensidade','Moderado'],['Inclinação','3%'],['Terreno','Plano']],cue:'Mantenha uma passada confortável e postura relaxada.'},below:pad(linkBtn('Medir com GPS','loc'),note('Sem distância medida. Você pode informar a distância ou avançar manualmente.')),act:['Sua caminhada',[tempo('30:00'),F('Distância (km)','','2,8')]]});
const bikeP=()=>player({title:'Pedal de força',eye:'CICLISMO',step:'Bloco de subida',st:{ic:'bike',primary:'Z3',label:'Zona',metrics:[['Tempo','08:00'],['Potência alvo','210 W'],['Cadência','80 rpm'],['Esforço','Moderado']],cue:'Sustente a potência sem perder fluidez na pedalada.'},act:['Seu pedal',[tempo('01:15:00'),F('Distância (km)','','32,5')]]});
const swimP=()=>player({title:'Natação técnica',eye:'NATAÇÃO',step:'Série de crawl',st:{ic:'waves',primary:'200 m',label:'8 voltas',metrics:[['Nado','Crawl'],['Esforço','Moderado'],['Piscina','25 m'],['Saída','04:00']],cue:'Priorize técnica e regularidade em cada volta.'},act:['Sua série',[tempo('18:40'),F('Distância (m)','','1000')]]});
const hiitP=()=>player({title:'HIIT 20 minutos',eye:'HIIT',step:'Burpee',st:{ic:'zap',primary:'00:30',label:'Intervalo de trabalho',metrics:[['Rounds','6'],['Intensidade','Máximo'],['Recuperação','30 s']],cue:'Ataque o intervalo e preserve a qualidade do movimento.'},act:['Seu intervalo',[tempo('12:00'),F('Repetições','','84')]]});
const funcP=()=>player({title:'Circuito funcional',eye:'FUNCIONAL',step:'Agachamento com salto',st:{ic:'flame',primary:'15',label:'Repetições',metrics:[['Esforço','Forte'],['Séries','3'],['Trabalho / pausa','40/20']],cue:'Controle o movimento antes de aumentar a velocidade.'},act:['Sua execução',[tempo('18:20'),F('Repetições','','40')]]});
const check_=(n,t,done)=>`<button role="checkbox" aria-checked="${done}" style="display:flex;align-items:center;gap:12px;width:100%;min-height:52px;text-align:left;padding:8px 14px"><span style="width:24px;height:24px;border-radius:50%;display:grid;place-items:center;flex:none;border:1px solid ${done?'var(--on)':'var(--line)'};${done?'background:var(--on);color:#fff':''}">${done?icon('check'):n}</span><span style="flex:1;${done?'text-decoration:line-through;color:var(--mute)':''}">${t}</span></button>`;
const wodP=(hy)=>player({title:hy?'Simulado HYROX':'WOD de quarta',eye:hy?'HYROX':'CROSSFIT',step:hy?'Estação 1':'AMRAP 12 minutos',n:hy?8:3,cur:1,st:{ic:'flame',primary:hy?'06:40':'12:00',label:hy?'For time':'AMRAP',metrics:hy?[['Rounds','1'],['Limite de tempo','90:00'],['Esforço','Forte']]:[['Limite de tempo','12:00'],['Esforço','Forte'],['Score','Rounds']],cue:'Distribua o esforço para sustentar o ritmo do WOD.'},
  below:`<div style="display:flex;align-items:center;gap:12px;padding:20px 20px 0"><span>Rodada</span><button style="display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border-radius:14px;background:rgb(var(--w)/.07);font-weight:700">2 ${chev(false)}</button></div><div class="cbx" style="margin-top:12px;padding:4px 0">${(hy?[['1000 m no remo',1],['50 m de trenó',0]]:[['15 agachamentos · 40 kg',1],['12 remadas · 30 kg',0],['10 flexões',0]]).map(([t,d],i)=>check_(i+1,t,!!d)).join('')}</div>`,act:['Realizado',[tempo('12:48'),F('Repetições','','18')]]});
const soft=({title,eye,step,ic,primary,label,metrics,cue,act,ph,reps})=>player({title,eye,step,st:{ic,primary,label,metrics,cue},act:act?[act,reps?[tempo(ph),F('Repetições','',reps)]:[F(eye==='YOGA'?'Permanência':'Tempo','',ph)]]:null});
const yoga=()=>soft({title:'Yoga matinal',eye:'YOGA',step:'Cachorro olhando para baixo',ic:'move',primary:'01:30',label:'Permanência',metrics:[['Estilo','Hatha'],['Respiração','Nasal'],['Intensidade','Leve']],cue:'Respire sem pressa e encontre estabilidade na postura.',act:'Sua prática',ph:'01:30'});
const pil=()=>soft({title:'Pilates solo',eye:'PILATES',step:'The hundred',ic:'move',primary:'10',label:'Repetições controladas',metrics:[['Respiração','5 tempos'],['Equipamento','Colchonete'],['Tempo','3-1-1']],cue:'Conecte respiração, centro e precisão em cada repetição.',act:'Seu controle',ph:'02:00',reps:'10'});
const mob=()=>soft({title:'Mobilidade de quadril',eye:'MOBILIDADE',step:'90/90',ic:'move',primary:'01:00',label:'Tempo na posição',metrics:[['Lateralidade','Alternado'],['Região','Quadril'],['Faixa de intensidade','Leve']],cue:'Explore a amplitude sem compensar ou provocar dor.',act:'Sua mobilidade',ph:'01:00'});
const fight=()=>soft({title:'Treino de boxe',eye:'LUTAS',step:'Saco de pancada',ic:'shield',primary:'03:00',label:'Rodada 2 de 5',metrics:[['Modalidade','Boxe'],['Intensidade','Forte'],['Intervalo','60 s']],cue:'Mantenha guarda, base e precisão durante todo o round.',act:'Seu round',ph:'03:00'});
const other=()=>soft({title:'Treino livre guiado',eye:'EXECUÇÃO DE TREINO',step:'Etapa única',ic:'timer',primary:'20:00',label:'Meta da etapa',metrics:[['Modalidade','Escalada'],['Esforço','Moderado']],cue:'Execute a etapa conforme a prescrição.'});
const recov=(paused)=>player({title:'Corrida intervalada',eye:'CORRIDA',role:'Descanso',step:'Recuperação',n:5,cur:2,st:{ic:'clock',primary:'01:12',label:paused?'Pausado':'Recuperação',cue:'Caminhe ou trote leve até o próximo trecho.'},below:pad(restBar('Descanso · 01:12',{skip:true})),foot:sfoot('Encerrar recuperação',{ic:'right'})});
const steps=(auto=false)=>page({head:exbar('Corrida intervalada','12:40','CORRIDA'),top:rail(5,1),body:card(zb([['Aquecimento','10:00','check'],['Tiro de 400 m','400 m · 4:40 min/km','tri'],['Recuperação','02:00',''],['Tiro de 400 m (2)','400 m · 4:40 min/km',''],['Volta à calma','08:00','']].map(([t,s,i],n)=>row(t,{s,icon:i==='check'?'check':'',av:i==='check'?'':String(n+1),right:i==='tri'?icon('tri'):icon('right')})))),foot:auto?[btn('Encerrar treino',{sec:true})]:[btn('Finalizar · 1/5',{icon:'check'}),btn('Encerrar treino',{sec:true})]});
const stepSheet=(act)=>sh(steps(),'Tiro de 400 m (2)',`<p>400 m · 4:40 min/km</p><p style="${MUTE}">Expire em duas passadas.</p><p style="${MUTE}">Mantenha o tronco alto e a passada curta.</p>`,act?btn('Iniciar etapa',{icon:'tri'}):'');
const pmenu=(mode)=>sh(runP(),'',zb([row(mode?'Voltar ao modo guiado':'Ver etapas',{s:mode?'Continuar a etapa atual':'Navegar pelo treino completo',icon:mode?'tri':'list',chevron:false}),row('Orientações da etapa',{icon:'alert',chevron:false}),row('Descartar execução',{icon:'trash',red:true,chevron:false})]));

/* ---------- Capa de publicação ---------- */
const coverForm=(b='')=>page({title:'Novo desafio',body:[pad(flds(field('Nome do desafio','Desafio de verão'))),pad(`<button class="go sec2">${icon('photo')}Adicionar capa</button>`),b],foot:btn('Continuar')});

/* ---------- Música ---------- */
const cats=['Todas','Populares e virais','Funk, Phonk e Trap','Eletrônica, House e EDM','Rock, Hard Rock e Metal','Lifestyle, Chill e Tropical House'];
const trk=[['Pulso de verão','Lia Torres','2:14'],['Ritmo do treino','Caio Vidal','1:58'],['Maré alta','Nina Prado','2:40']];
/* barra de status branca sobre foto/vídeo, também no tema claro */
const CHROMEW=CHROME.replace('class="status"','class="status" style="color:#fff"');
const studio=()=>`<div class="app" style="padding-top:0;background:url(../img/corrida_female.webp) center/cover;color:#fff"><div style="position:absolute;inset:0;background:rgba(0,0,0,.4)"></div></div>${CHROMEW}`;
const mlib=(body,{playing=-1,q=''}={})=>sh(studio(),'OnlyFit Music',search('Música ou artista',{value:q})+body);
const mcats=()=>`<div style="display:flex;overflow-x:auto;scrollbar-width:none;padding:0 4px">${cats.map((c,i)=>mcircle(c,i===0)).join('')}</div>`;
const tracks=(playing=-1)=>`${mcats()}${zb(trk.map(([t,a,d],i)=>`<div class="zr"><button aria-label="${i===playing?'Pausar':'Ouvir'}" style="width:40px;height:40px;border-radius:50%;display:grid;place-items:center;flex:none;background:rgb(var(--w)/.09)">${icon(i===playing?'pause':'tri')}</button><span style="flex:1;min-width:0"><b style="display:block">${t}</b><small style="${MUTE}">${a} · ${d}</small></span><button class="fo">Usar</button></div>`))}`;
const wave=(fill=0)=>`<div style="position:relative;height:64px;display:flex;align-items:center;justify-content:center;gap:3.5px;overflow:hidden">${Array.from({length:44},(_,i)=>`<i style="width:3.5px;flex:none;border-radius:2px;height:${18+((i*37)%50)}%;background:#fff;opacity:${i>13&&i<30?1:.6}"></i>`).join('')}<span style="position:absolute;top:1px;bottom:1px;left:32%;width:36%;box-sizing:border-box;border:3px solid #fff;border-radius:10px;overflow:hidden">${fill?`<i style="position:absolute;inset:0;width:${fill}%;background:linear-gradient(90deg,var(--g1),var(--g2));opacity:.7"></i>`:''}</span></div>`;
const vol=(ic,l,v)=>`<div style="display:flex;align-items:center;gap:8px;min-height:40px">${icon(ic)}<span style="flex:1;font-size:13px">${l}</span><input type="range" value="${v}" aria-label="${l}" style="width:150px;accent-color:var(--g1)"></div>`;
const round_=(ic,l)=>`<button style="display:grid;justify-items:center;gap:6px;width:84px;color:#fff;font-size:12px"><span style="width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:rgba(0,0,0,.65);border:1px solid rgba(255,255,255,.24)">${icon(ic)}</span>${l}</button>`;
const meditor=({video=true,sound=true,paused=false,fill=0}={})=>`<div class="app" style="padding-top:52px;background:url(../img/${video?'corrida_female':'forca_female'}.webp) center/cover;color:#fff"><div style="position:absolute;inset:0;background:rgba(0,0,0,.45)"></div>${paused?`<span style="position:absolute;top:38%;left:0;right:0;display:grid;place-items:center;transform:scale(2.6)">${icon('tri')}</span>`:''}<div style="position:relative;display:flex;align-items:flex-start;padding:6px 12px;text-shadow:0 0 8px rgba(0,0,0,.6)"><button style="color:#fff;min-height:44px">Cancelar</button><span style="flex:1;text-align:center;padding-top:6px"><b style="display:block;font:600 16px Sora,sans-serif">Pulso de verão</b><small style="opacity:.75">Lia Torres</small></span><button style="color:#fff;min-height:44px;font-weight:700">OK</button></div><div style="flex:1"></div><div style="position:relative;display:grid;gap:14px;padding:0 0 30px;text-align:center"><small style="font-weight:600">0:42</small><div style="width:50%;height:4px;margin:0 auto;border-radius:2px;background:linear-gradient(90deg,rgba(255,255,255,.3) 30%,var(--g1) 30% 50%,rgba(255,255,255,.3) 50%)"></div>${wave(fill)}${video?`<div style="margin:0 16px;padding:6px 10px 6px 14px;border-radius:20px;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.16);text-align:left">${vol('vol','Volume da música',80)}${sound?vol('vid','Áudio original',40):'<p style="font-size:12px;opacity:.75;padding:2px 0 6px">Este vídeo não tem som próprio, então só a música toca.</p>'}</div>`:''}<div style="display:flex;justify-content:center">${round_('filter','Volume')}${round_('rep','Trocar')}${round_('trash','Remover')}</div></div></div>${CHROMEW}`;
const volSheet=(photos)=>sh(meditor({video:!photos}),'Volume',(photos?vol('vol','Volume da música',80):'')+zb([toggle('Repetir trecho',false),toggle('Entrada suave',true),toggle('Saída suave',false)].slice(photos?1:0)));
const feed=()=>`<div class="app" style="padding-top:0;background:url(../img/corrida_male.webp) center/cover;color:#fff"><div style="position:absolute;inset:0;background:linear-gradient(transparent 55%,rgba(0,0,0,.7))"></div><div style="position:absolute;left:16px;right:70px;bottom:100px;text-shadow:0 0 6px rgba(0,0,0,.6)"><b style="display:block">Marina Duarte</b><p style="margin-top:4px;font-size:14px">Corrida de hoje feita.</p><button style="display:flex;align-items:center;gap:5px;margin-top:8px;color:#fff;font-size:13px" aria-label="Créditos da música">${icon('vol')}Pulso de verão · Lia Torres</button></div></div>${CHROMEW}`;
const credits=(ai)=>sh(feed(),'Pulso de verão',`<small style="font-weight:700;${MUTE}">OnlyFit Music</small><b style="font-size:16px">Lia Torres</b><p>Fonte: Acervo Aberto</p><p>Licença: CC BY 4.0</p><small style="${MUTE}">“Pulso de verão” por Lia Torres, CC BY 4.0.</small><p>Trecho editado nesta publicação.</p>${ai?'<p>A fonte informa que a faixa foi gerada com IA.</p>':''}`,[btn('Abrir fonte',{sec:true,icon:'ext'}),btn('Ver licença',{sec:true,icon:'file'})]);

/* ---------- Registro ---------- */
const F_='lib/src/features/training/';
const fa=F_+'free_activity_sheet.dart',ma=F_+'manual_activity_sheet.dart',lt=F_+'training_library_tabs.dart',ts=F_+'training_screen.dart',pr=F_+'training_program_repository.dart',pb=F_+'personal_workout_builder_screen.dart',rp=F_+'running_plan_editor.dart',ee=F_+'professional_exercise_editor.dart',ep=F_+'professional_exercise_picker.dart',wi=F_+'workout_information_screen.dart',wd=F_+'workout_exercise_details_sheet.dart',fr=F_+'workout_finished_review.dart',cr=F_+'workout_completion_review.dart',df=F_+'workout_duration_fields.dart',wp=F_+'workout_player_screen.dart',rt=F_+'workout_execution_runtime.dart',sp=F_+'sport_workout_player.dart',SC='lib/src/features/social_products/',MU='lib/src/features/music/';
const mineBase=()=>mine();

OF.area({id:'treino',title:'Treino, produtos e música',groups:[
{g:'Calendário e atividade',s:[
 ['atividade-modalidade','Iniciar atividade',fa+':24',()=>freeSheet(1)],
 ['atividade-iniciando','Iniciar atividade: iniciando',fa+':24',()=>freeSheet(1,{busy:true})],
 ['atividade-carregando','Iniciar atividade: carregando',fa+':140',()=>sh(treinoBase(),'',loading())],
 ['atividade-erro-lista','Iniciar atividade: erro ao carregar',fa+':144',()=>sh(treinoBase(),'',retryState(''))],
 ['atividade-falha','Iniciar atividade: falha ao iniciar',fa+':180',()=>freeSheet(1,{fail:true})],
 ['atividade-retomar','Retomar treino (outra atividade aberta)',fa+':73',()=>confirm(freeSheet(1),{title:'Retomar treino',text:'Força A: pernas',ok:'Retomar treino',del:false})],
 ['registrar','Registrar atividade realizada',ma+':82',()=>regFull()],
 ['registrar-corrida','Registrar atividade: corrida',ma+':500',()=>regFull({run:true})],
 ['registrar-erro','Registrar atividade: campos inválidos',ma+':290',()=>regFull({e:true})],
 ['registrar-tipo','Registrar atividade: escolher tipo',ma+':350',()=>sh(regFull(),'Tipo',radios(sports.map(s=>[s]),0))],
 ['registrar-treino','Registrar atividade: treino correspondente',ma+':430',()=>sh(regFull(),'Treino correspondente (opcional)',radios([['Nenhum treino'],['Força A: pernas'],['Corrida leve']],0))],
 ['treino-feito','Treino feito',ma+':210',()=>regSimple(false)],
 ['treino-feito-detalhes','Treino feito: mais detalhes',ma+':240',()=>regSimple(true)],
 ['treino-feito-salvando','Treino feito: salvando',ma+':190',()=>regSimple(false,{saving:true})],
 ['treino-feito-aviso','Atividade registrada (aviso com atalho)',ma+':70',()=>toast(treinoBase(),'Atividade registrada no seu histórico. <button style="font-weight:700;color:var(--on)">Adicionar detalhes do treino</button>')],
 ['registrar-data','Registrar atividade: data',ma+':396',()=>calSheet(regFull(),'Selecionar data',23,{off:d=>d>23})],
 ['registrar-hora','Registrar atividade: horário de início',ma+':396',()=>sh(regFull(),'Selecionar horário',`<div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px">${wheel(7,24)}<b style="font-size:30px">:</b>${wheel(30,60)}</div>`,g2(btn('Cancelar',{sec:true}),btn('OK')))],
]},
{g:'Biblioteca',s:[
 ['adquiridos','Adquiridos',lt+':425',()=>lib(1,acquired())],
 ['adquiridos-aberto','Adquiridos: treino aberto',lt+':600',()=>lib(1,acquired(bbw('Força em casa A','6 exercícios',{menu:true})+bbw('Força em casa B','5 exercícios')))],
 ['adquiridos-combo','Adquiridos: treinos de um combo','proposta OF-101',()=>lib(1,acquired('','',true))],
 ['adquiridos-combo-treino','Adquiridos: treino do combo aberto','proposta OF-101',()=>lib(1,acquired('','','treino'))],
 ['adquiridos-indisponivel','Adquiridos: treino indisponível',lt+':714',()=>lib(1,acquired(bbNote('Este treino não está disponível para sua conta.')))],
 ['consultorias','Consultorias',lt+':739',()=>lib(2,consult())],
 ['consultoria-aberta','Consultorias: treinos do acompanhamento',lt+':928',()=>lib(2,consult({open:bbw('Força A: pernas','4 exercícios')+bbw('Força B: costas e ombros','4 exercícios'),expiring:false,expired:false}))],
 ['consultoria-sem-treino','Consultorias: sem treino',lt+':933',()=>lib(2,consult({open:bbNote('Nenhum treino disponível nesta consultoria no momento.'),expiring:false,expired:false}))],
 ['meus-treinos','Meus treinos',lt+':955',()=>mine()],
 ['meus-treinos-aberto','Meus treinos: treino aberto',lt+':1070',()=>lib(3,[counter('3 de 10 treinos'),createRow,mineCard('forca_male.webp','Peito e tríceps','Musculação · 6 exercícios',{open:true,inner:exr('Supino reto','4 × 10','<em>1</em>',false)+exr('Tríceps na polia','3 × 12','<em>2</em>',false)})])],
 ['limite-gratis','Limite de treinos: plano grátis',lt+':1093',()=>mine(limit('Você atingiu o limite de treinos do seu plano.',{premium:true}),'3 de 3 treinos')],
 ['limite-premium','Limite de treinos: Premium',lt+':1122',()=>mine(limit('Você atingiu o limite de treinos permitido pelo seu plano.'),'50 de 50 treinos')],
 ['limite-acima','Limite de treinos: acima do limite',lt+':1127',()=>mine(limit('Você atingiu o limite de treinos do seu plano.',{reduced:'Seu plano atual permite menos treinos do que você já possui. Seus treinos foram preservados, mas a criação de novos ficará indisponível até que exista capacidade.',premium:true}),'3 de 1 treinos')],
 ['vazio-adquiridos','Adquiridos: vazio',lt+':457',()=>emptyLib(1,'bag','Você ainda não adquiriu nenhum treino.','Explorar treinos')],
 ['vazio-liberados','Liberados: vazio (iPhone sem compras)',lt+':465',()=>emptyLib(1,'list','Nenhum treino liberado ainda.','',['Gratuitos','Liberados','Acompanhamentos','Meus treinos'])],
 ['vazio-consultorias','Consultorias: vazio',lt+':753',()=>emptyLib(2,'userx','Você ainda não possui uma consultoria de treinamento.','Encontrar profissionais')],
 ['vazio-meus','Meus treinos: vazio',lt+':991',()=>emptyLib(3,'dumb','Você ainda não criou nenhum treino.','Criar meu primeiro treino')],
 ['vazio-gratuitos','Gratuitos: sem treino',lt+':302',()=>lib(0,[`<p style="padding:0 18px 12px;${MUTE}">Ainda não há treinos gratuitos disponíveis.</p>`,freeList(-1,true)])],
 ['vazio-modalidade','Gratuitos: modalidade sem treino',lt+':398',()=>lib(0,freeList(1))],
 ['biblioteca-carregando','Biblioteca: carregando',lt+':285',()=>lib(0,loading())],
 ['biblioteca-erro','Biblioteca: erro',lt+':182',()=>lib(0,empty('Não foi possível carregar seus treinos.','','Tentar novamente'))],
 ['treino-menu','Menu do treino',ts+':738',()=>menu(mineBase(),'Peito e tríceps',[['Duplicar','copy'],['Adicionar para hoje','plus'],['Adicionar ao calendário','cal'],['Editar treino','pen'],['Excluir','trash',true]])],
 ['treino-deslizar-editar','Deslizar treino: Editar',ts+':443',()=>mineSwipe(false)],
 ['treino-deslizar-excluir','Deslizar treino: Excluir',ts+':455',()=>mineSwipe(true)],
 ['treino-excluir','Excluir treino?',ts+':507',()=>confirm(mineBase(),{title:'Excluir treino?',text:'“Peito e tríceps” será removido da sua biblioteca. O histórico realizado será mantido.',ok:'Excluir',cancel:'Cancelar'})],
 ['responsavel','Responsável técnico',ts+':1060',()=>dlg(lib(2,consult()),{title:'Responsável técnico',text:'Rafael Moura da Silva<br>Rafael Moura',actions:[['Voltar']]})],
]},
{g:'Programas de treino',s:[
 ['programa','Detalhe do programa',pr+':751',()=>progPage(false,{mid:''})],
 ['programa-aplicado','Detalhe do programa no calendário',pr+':1180',()=>progPage(true)],
 ['programa-carregando','Programa: carregando',pr+':780',()=>page({title:'Programa de treinos',body:loading()})],
 ['programa-erro','Programa: erro',pr+':782',()=>page({title:'Programa de treinos',body:retryState('Não foi possível carregar o programa.')})],
 ['programa-nao-encontrado','Programa: não encontrado',pr+':800',()=>page({title:'Programa de treinos',body:empty('Programa não encontrado.')})],
 ['programa-analytics-erro','Programa: progresso indisponível',pr+':1150',()=>progPage(true,{mid:card(`<p>Analytics indisponível.</p>${linkBtn('Tentar novamente','sync')}`)})],
 ['programa-sem-calendario','Programa: tocar em treino sem adicionar',pr+':1360',()=>toast(progPage(false,{mid:''}),'Adicione o programa ao calendário para começar.')],
 ['programa-personalizar','Personalizar programa',pr+':829',personalize],
 ['programa-data','Data inicial do programa',pr+':1010',()=>calSheet(progPage(false,{mid:''}),'Selecionar data',28,{off:d=>d!==28})],
 ['programa-alterar-data','Alterar data inicial',pr+':1030',()=>calSheet(progPage(true),'Alterar data inicial',23)],
 ['programa-remover','Remover aplicação?',pr+':1115',()=>confirm(progPage(true),{title:'Remover aplicação?',text:'O planejamento futuro será removido. Seu histórico concluído será preservado.',ok:'Remover',cancel:'Cancelar'})],
 ['sessao-carregando','Sessão do programa: carregando',pr+':714',()=>page({body:loading()})],
 ['sessao-erro','Sessão do programa: erro',pr+':720',()=>page({body:retryState('')})],
 ['sessao-indisponivel','Sessão do programa: indisponível',pr+':1475',()=>page({body:empty('Programa não encontrado.')})],
 ['sessao-personalizar','Personalizar treino da sessão',pr+':1382',sessEdit],
 ['sessao-data','Personalizar treino: data',pr+':1420',()=>calSheet(sessEdit(),'Selecionar data',23)],
]},
{g:'Criar e editar treino',s:[
 ['grupo-lista','Exercícios agrupados',pb+':1070',()=>grouped()],
 ['grupo-tipo','Agrupar exercícios: tipo',pb+':4320',groupType],
 ['grupo-criar','Criar Bi-set',pb+':4350',()=>groupSheet()],
 ['grupo-por-exercicio','Criar Superset: descanso por exercício',pb+':4425',()=>groupSheet({perEx:true})],
 ['grupo-reduzir','Agrupar: remover séries excedentes',pb+':4390',()=>groupSheet({trim:true})],
 ['grupo-limite','Agrupar: limite de séries',pb+':4388',()=>groupSheet({perEx:true,over:true})],
 ['grupo-editar','Editar Bi-set',pb+':4470',()=>groupSheet({edit:true})],
 ['grupo-menu','Opções do grupo',pb+':1116',()=>menu(grouped(),'Bi-set',[['Editar grupo','pen'],['Mover grupo acima','up'],['Mover grupo abaixo','down']])],
 ['zonas','Referência, zonas e orientações',rp+':10',()=>zones(false)],
 ['zonas-vazio','Referência e zonas: sem limiar',rp+':150',()=>zones(true,{metric:'Não informado'})],
 ['zonas-indicador','Indicador do limiar',rp+':155',()=>sh(zones(false),'Indicador do limiar',radios([['Não informado'],['Pace absoluto'],['Velocidade absoluta'],['Frequência cardíaca absoluta'],['Outro']],1))],
 ['zonas-erro','Referência e zonas: erro',rp+':90',()=>zones(false,{e:'Informe um nome único e limites válidos para cada zona.'})],
 ['exercicio-editar','Editar exercício',ee+':330',()=>editor()],
 ['exercicio-editar-link','Editar exercício: link de vídeo',ee+':440',()=>editor({video:false,thumb:true,linkErr:true})],
 ['exercicio-editar-enviando','Editar exercício: enviando mídia',ee+':470',()=>editor({up:true})],
 ['exercicio-editar-erro','Editar exercício: sem modalidade',ee+':230',()=>editor({e:'sport'})],
 ['exercicio-editar-conflito','Editar exercício: alterado em outro lugar',ee+':280',()=>editor({e:'changed'})],
 ['exercicio-carregando','Editar exercício: carregando',ee+':320',()=>editorState(loading())],
 ['exercicio-erro','Editar exercício: erro ao carregar',ee+':322',()=>editorState(retryState(''))],
 ['exercicio-menu','Opções do exercício',ep+':394',()=>menu(pickBase(),'Supino com pausa',[['Editar exercício','pen'],['Excluir exercício','trash',true]])],
 ['exercicio-excluir','Excluir exercício?',ee+':65',()=>confirm(pickBase(),{title:'Excluir exercício?',text:'"Supino com pausa" sai da sua biblioteca.',ok:'Excluir exercício',cancel:'Cancelar'})],
]},
{g:'Ficha e treino feito',s:[
 ['ficha-menu','Ficha: menu Descartar execução',wi+':604',()=>menu(ficha(iconBtn('vdots','Mostrar menu')),'Força A: pernas',[['Descartar execução','trash',true]])],
 ['exercicio-detalhes','Detalhes do exercício',wd+':14',()=>detail()],
 ['exercicio-detalhes-series','Detalhes do exercício: séries diferentes, sem vídeo',wd+':110',()=>detail({video:false,varies:true})],
 ['revisar','Revisar treino',wi+':719',()=>review()],
 ['revisar-incompleto','Revisar treino incompleto',fr+':60',()=>review({status:'Incompleto',feeling:'Pesado'})],
 ['refazer','Refazer treino?',fr+':326',()=>confirm(review(),{title:'Refazer treino?',text:'Uma nova execução independente será criada com este mesmo planejamento.',ok:'Refazer treino',del:false,cancel:'Cancelar'})],
 ['status','Alterar status',wi+':2130',()=>statusSheet(1)],
 ['como-foi','Como foi? (Finalizar treino)',cr+':17',()=>howSheet('Finalizar treino','Continuar')],
 ['como-foi-editar','Editar dados do treino',cr+':17',()=>howSheet('Editar dados do treino','Salvar alterações')],
 ['como-foi-invalido','Como foi?: duração inválida',df+':140',()=>howSheet('Finalizar treino','Continuar',true)],
 ['duracao','Editar duração',df+':200',()=>durSheet(false)],
 ['duracao-invalida','Editar duração: inválida',df+':140',()=>durSheet(true)],
 ['vinculo','Corrigir vínculo',wi+':2276',linkSheet],
 ['vinculo-sem-treino','Corrigir vínculo: sem outro treino',wi+':2285',()=>toast(review(),'Não há outro treino programado neste dia.')],
 ['excluir-feito','Excluir treino feito?',wi+':290',()=>confirm(review(),{title:'Excluir treino feito?',text:'O registro deste treino será apagado e ele volta a ficar pendente no calendário. O histórico, o tempo do dia e os desafios serão recalculados. Não é possível desfazer.',ok:'Excluir',cancel:'Cancelar'})],
 ['excluir-refeito','Excluir treino refeito?',wi+':290',()=>confirm(review(),{title:'Excluir treino refeito?',text:'Este treino refeito sai do dia. O tempo do dia e os desafios serão recalculados. Não dá para desfazer.',ok:'Excluir',cancel:'Cancelar'})],
]},
{g:'Execução: musculação',s:[
 ['retomar-treino','Retomar treino',wp+':219',()=>confirm(ficha(),{title:'Retomar treino',text:'Força A: pernas',ok:'Retomar treino',del:false})],
 ['retomar-erro','Erro ao carregar treino existente',wp+':255',()=>confirm(ficha(),{title:'Não foi possível carregar o treino existente.',ok:'Tentar novamente',del:false})],
 ['reabrir','Reabrir série',wp+':1471',()=>confirm(muscle(),{title:'Reabrir Série 2/4',ok:'Reabrir',del:false,cancel:'Cancelar'})],
 ['descanso','Barra de descanso no player',rt+':1574',()=>muscle(restBar('Descanso · 01:12',{skip:true}))],
 ['descanso-flutuante','Barra de descanso sobre o app',F_+'workout_execution_overlay.dart:67',()=>overApp(restBar('Descanso · 01:12',{x:true}))],
 ['descanso-retomar','Lembrete Retomar treino sobre o app',F_+'workout_execution_overlay.dart:67',()=>overApp(restBar('Retomar treino',{x:true}))],
]},
{g:'Execução: modalidades guiadas',s:[
 ['corrida','Player de corrida',sp+':2853',()=>runP()],
 ['corrida-gps','Corrida: sem distância do GPS',sp+':2700',()=>runP({below:pad(linkBtn('Medir com GPS','loc'),note('Sem distância medida. Informe a distância desta etapa para concluir.'))})],
 ['corrida-orientacoes','Corrida: referência e zonas abertas',sp+':2900',()=>runP({above:card(`<div style="display:flex;justify-content:space-between"><b>Referência, zonas e orientações</b>${chev(true)}</div>${dl([['Percurso','Pista do parque'],['Indicador do limiar','Pace absoluto · 4:50'],['Z2 leve','Mínimo 75% · Máximo 85%']])}`)})],
 ['corrida-automatica','Corrida: etapas automáticas',sp+':3730',()=>runP({foot:sfoot('',{auto:true})})],
 ['caminhada','Player de caminhada',sp+':2959',walkP],
 ['pedal','Player de ciclismo',sp+':2990',bikeP],
 ['natacao','Player de natação',sp+':3040',swimP],
 ['hiit','Player de HIIT',sp+':3075',hiitP],
 ['funcional','Player funcional',sp+':3095',funcP],
 ['crossfit','Player de CrossFit',sp+':3115',()=>wodP(false)],
 ['hyrox','Player HYROX',sp+':3115',()=>wodP(true)],
 ['yoga','Player de yoga',sp+':3236',yoga],
 ['pilates','Player de pilates',sp+':3260',pil],
 ['mobilidade','Player de mobilidade',sp+':3285',mob],
 ['lutas','Player de lutas',sp+':3310',fight],
 ['outro','Player de outra modalidade',sp+':3340',other],
 ['recuperacao','Recuperação',sp+':3365',()=>recov(false)],
 ['recuperacao-pausada','Recuperação pausada',sp+':3365',()=>recov(true)],
 ['etapas','Ver etapas',sp+':3502',()=>steps()],
 ['campos-realizado','Campos realizados da etapa',sp+':3596',()=>runP({act:['Seu trecho',[F('Tempo','01:52','24:30'),F('Distância (km)','0,4','5,0')]],foot:sfoot('Próxima etapa',{ic:'right'})})],
 ['etapa-detalhe','Detalhe da etapa',sp+':1865',()=>stepSheet(true)],
 ['etapa-detalhe-atual','Detalhe da etapa concluída',sp+':1865',()=>stepSheet(false)],
 ['player-menu','Menu do player',sp+':2324',()=>pmenu(false)],
 ['player-menu-lista','Menu do player na lista de etapas',sp+':2345',()=>pmenu(true)],
 ['orientacoes','Orientações',sp+':4245',()=>sh(runP(),'Orientações','<b>Respiração</b><p>Expire em duas passadas.</p><b>Execução</b><p>Mantenha o tronco alto e a passada curta.</p>')],
]},
{g:'Publicação',s:[
 ['capa-origem','Capa: tirar foto ou galeria',SC+'social_cover_picker.dart:50',()=>menu(coverForm(),'Adicionar capa',[['Tirar foto','cam'],['Da galeria','photo']])],
 ['camera-negada','Câmera desativada',SC+'social_media_picker.dart:81',()=>toast(coverForm(),'O acesso à câmera está desativado. Libere a permissão nos ajustes do aparelho.')],
 ['camera-restrita','Câmera restrita',SC+'social_media_picker.dart:85',()=>toast(coverForm(),'O acesso à câmera está restrito neste aparelho.')],
 ['camera-falha','Câmera não iniciou',SC+'social_media_picker.dart:90',()=>toast(coverForm(),'Não foi possível iniciar a câmera.')],
 ['atividades-vazio','Sem atividade nos últimos 14 dias',SC+'recent_activities.dart:146',()=>page({title:'Check-in',body:empty('Nenhuma atividade nos últimos 14 dias.'),foot:btn('Continuar',{dis:true})})],
]},
{g:'Música',s:[
 ['musicas','Biblioteca de músicas',MU+'music_library_sheet.dart:17',()=>mlib(tracks())],
 ['musicas-tocando','Biblioteca de músicas: ouvindo',MU+'music_library_sheet.dart:200',()=>mlib(tracks(0))],
 ['musicas-carregando','Músicas: carregando',MU+'music_library_sheet.dart:115',()=>mlib(loading())],
 ['musicas-erro','Músicas: erro',MU+'music_library_sheet.dart:117',()=>mlib(empty('Não foi possível carregar as músicas.','','Tentar novamente'))],
 ['musicas-vazio','Músicas: nenhuma',MU+'music_library_sheet.dart:175',()=>mlib(mcats()+empty('Nenhuma música'),{q:'xyz'})],
 ['musicas-falha-tocar','Músicas: falha ao tocar',MU+'music_library_sheet.dart:60',()=>toast(mlib(tracks()),'Não foi possível tocar a música.')],
 ['editor','Editor do trecho (vídeo)',MU+'music_editor_screen.dart:72',()=>meditor()],
 ['editor-fotos','Editor do trecho (fotos)',MU+'music_editor_screen.dart:420',()=>meditor({video:false})],
 ['editor-sem-som','Editor: vídeo sem som próprio',MU+'music_editor_screen.dart:620',()=>meditor({sound:false})],
 ['editor-pausado','Editor: prévia pausada',MU+'music_editor_screen.dart:330',()=>meditor({paused:true})],
 ['trecho','Seletor de trecho tocando',MU+'music_editor_screen.dart:661',()=>meditor({fill:55})],
 ['volume','Volume',MU+'music_editor_screen.dart:251',()=>volSheet(false)],
 ['volume-fotos','Volume (fotos)',MU+'music_editor_screen.dart:265',()=>volSheet(true)],
 ['credito-feed','Crédito da música no Feed',MU+'post_music_layer.dart:177',feed],
 ['creditos','Créditos da música',MU+'post_music_layer.dart:230',()=>credits(false)],
 ['creditos-ia','Créditos da música: gerada com IA',MU+'post_music_layer.dart:290',()=>credits(true)],
]},
]});
})();
