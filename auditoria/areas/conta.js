(()=>{
const {page,group,row,btn,sheet,confirm,dlg,toast,menu,flds,field,textarea,select,check,checks,radios,card,h2,text,pad,gap,chips,search,empty,loading,error,icon,CHROME}=OF;

P.wifioff='<path d="M12 20h.01M8.500 16.429a5 5 0 0 1 7 0M5 12.859a10 10 0 0 1 5.170-2.690M19 12.859a10 10 0 0 0-2.007-1.523M2 8.820a15 15 0 0 1 4.177-2.643M22 8.820a15 15 0 0 0-11.288-3.764M2 2l20 20"/>';
P.bank='<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z"/>';

/* ---------- Folha sobre foto (login e cadastro), como no protótipo ---------- */
const eg=({t='',back=true,sub='',body='',foot='',step,steps=5,logo})=>`<div class="eg"></div><div class="egs"><i></i>${step?`<div class="egbar" style="grid-template-columns:repeat(${steps},1fr)">${Array.from({length:steps},(_,n)=>`<u class="${n<step?'on':''}"></u>`).join('')}</div>`:''}${t?`<div class="egh ${back?'bk':''}">${back?`<button aria-label="Voltar">${I('left')}</button>`:''}<h2>${t}</h2></div>`:''}<div class="egb">${logo?'<img class="eglogo" src="../img/marca.webp" alt="OnlyFit">':''}${sub?`<p class="egsub">${sub}</p>`:''}${body}</div><div class="egf">${foot}</div></div>${CHROME()}`;
const go=(t,off,sec)=>`<button class="go ${sec?'sec2':''}" ${off?'disabled':''}>${t}</button>`;
const sec=t=>go(t,false,true);
const lk=t=>`<button class="eglk">${t}</button>`;
const q=(t,l)=>`<div class="egq">${t}${lk(l)}</div>`;
const inp=(ic,label,value='',{type='text',right='',err='',ph='',dis}={})=>`<label class="egin" ${err?'style="border-color:var(--red);margin-bottom:4px"':''}>${ic?icon(ic):''}<span><small>${label}</small><input type="${type}" value="${value}" placeholder="${ph}" aria-label="${label}" ${dis?'disabled':''}></span>${right}</label>${err?msg(err,true):''}`;
const eye=`<button aria-label="Mostrar senha">${I('eye')}</button>`;
const pick=(ic,label,value)=>`<button class="egin" style="width:100%;text-align:left">${ic?icon(ic):''}<span><small>${label}</small>${value}</span>${I('right')}</button>`;
const msg=(t,err)=>`<p role="status" style="margin:0 0 10px;font-size:13.5px;font-weight:600;color:${err?'var(--red)':'var(--on)'}">${t}</p>`;
const hint=(t,ok)=>`<p style="margin:-6px 4px 12px;font-size:13px;color:${ok?'var(--on)':'var(--mute)'}">${t}</p>`;
const p=(t,{center,mute}={})=>`<p style="margin-bottom:14px;font-size:15px;line-height:1.5;${center?'text-align:center;':''}${mute?'color:var(--mute)':''}">${t}</p>`;
const hero=(ic,title,body='',red)=>`<div style="display:grid;justify-items:center;text-align:center;gap:10px;padding:6px 0 10px"><span style="width:72px;height:72px;border-radius:50%;display:grid;place-items:center;background:rgb(var(--w)/.08);color:${red?'var(--red)':'var(--on)'}">${icon(ic)}</span><h2 style="font:600 21px/1.25 Sora,sans-serif;letter-spacing:-.02em">${title}</h2>${body?`<p style="font-size:14.5px;line-height:1.5;color:var(--mute)">${body}</p>`:''}</div>`;
const wait=t=>`<div style="display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0 12px;font-size:13.5px;color:var(--mute)"><span class="kspin" style="width:16px;height:16px;border-width:2px"></span>${t}</div>`;
const spin=`<div style="display:grid;place-items:center;padding:28px 0"><span class="kspin" role="progressbar" aria-label="Carregando"></span></div>`;
const box=(x,ok)=>`<div style="margin-bottom:10px;padding:12px 14px;border-radius:16px;border:1px solid ${ok?'var(--g1)':'rgb(var(--w)/.14)'};background:rgb(var(--w)/.05)">${x}</div>`;

/* ---------- Tela cheia com aviso central ---------- */
const center=({ic,title,body='',buttons='',foot='',top,red=true,head})=>`<div class="app kv zz">${head||''}<div style="flex:1;display:grid;place-content:center;justify-items:center;gap:12px;padding:32px;text-align:center">${ic?`<span style="color:${red?'var(--red)':'var(--mute)'}">${icon(ic)}</span>`:''}<b style="font:600 18px/1.35 Sora,sans-serif">${title}</b>${body?`<p style="font-size:14.5px;color:var(--mute);line-height:1.5">${body}</p>`:''}<div style="width:260px;display:grid;gap:8px;margin-top:10px">${buttons}</div>${foot}</div></div>${CHROME()}`;

/* Padrão aprovado em Gestão do negócio: item inteiro em cartão, situação em etiqueta, ações embaixo. */
const tag=(t,k='')=>`<span class="zt ${k}">${t}</span>`;
const nitem=({av,title,sub='',right='',extra='',actions,tap})=>`<${tap?'button':'div'} class="nitem"><div class="ntop">${av?`<span class="av">${av}</span>`:''}<b style="min-width:0">${title}</b>${right}${tap?I('right'):''}</div>${sub?`<span class="nsub" style="overflow-wrap:anywhere">${sub}</span>`:''}${extra}${actions?`<span class="nacts">${actions.map(a=>`<button>${a}</button>`).join('')}</span>`:''}</${tap?'button':'div'}>`;
const rad=(list,sel)=>radios(list,sel).replace('style="padding:0 16px"','style="padding:0"');
const head=t=>`<section class="zg"><h2>${t}</h2></section>`;
const title=t=>`<b style="display:block;font:600 16px/1.35 Sora,sans-serif">${t}</b>`;

/* ============ 1. Entrada e login ============ */
const loginBg=()=>eg({logo:true,sub:'',body:p('Sua comunidade de alta performance.',{center:true,mute:true}),foot:go('Continuar com e-mail')+gap(8)+sec('Criar conta')});
const loginForm=({notice='',err=false,inst=false,id='',pw=''}={})=>eg({t:'Entrar com e-mail',
  body:inp('mail','E-mail ou usuário',id,{ph:'E-mail ou @usuário'})+inp('lock','Senha',pw,{type:'password',right:eye})+`<div style="text-align:right">${lk('Esqueci minha senha')}</div>`,
  foot:(notice?msg(notice,err):'')+go(inst?'Acesso institucional':'Entrar')+q('Não tem conta?','Criar conta')});
const accountType=()=>sheet(loginBg(),{title:'Que tipo de conta você quer criar?',body:`<div class="zb">${row('Perfil pessoal',{icon:'user'})}${row('Conta empresarial',{icon:'build'})}</div>`});
const notice=(t,err)=>()=>loginForm({notice:t,err});
const resetSocial=()=>eg({t:'Confira seu e-mail',body:hero('mail','Link enviado','Se houver uma conta com marina@exemplo.com, o link para criar uma senha nova chega em alguns minutos. Veja também o spam.'),foot:sec('Reenviar em 52 s')+lk('Voltar para o login')});
const mfa=()=>eg({t:'Verificação em duas etapas',body:p('Abra seu app autenticador e digite o código de 6 dígitos.',{mute:true})+inp('shield','Código do autenticador','482'),foot:go('Entrar')+lk('Voltar para o login')});
const accessLoading=()=>`<div class="app kv zz"><div style="flex:1;display:grid;place-items:center"><span class="kspin" role="progressbar" aria-label="Carregando"></span></div></div>${CHROME()}`;
const failure=(title,code,ic,under,body)=>()=>center({ic,title,body,buttons:(under?'':btn('Tentar novamente'))+btn('Sair',{sec:true}),foot:`<small style="font-size:11.5px;color:var(--mute);margin-top:8px">${code}</small>`});

/* ============ 2. Cadastro pessoal ============ */
const signup=(n,title,body,{err='',action='Continuar',busy,off}={})=>eg({t:title,step:n,steps:6,sub:`Passo ${n} de 6`,body,foot:(err?msg(err,true):'')+go(busy?'<span class="kspin" style="width:18px;height:18px;border-width:2px"></span>':action,off)+q('Já tem conta?','Entrar')});
const lang=(flag,n,c,on)=>`<button class="egc ${on?'on':''}" aria-pressed="${!!on}"><em class="ic">${flag}</em><span><b>${n}</b><small>${c}</small></span>${on?I('check'):''}</button>`;
const stepLang=()=>signup(1,'Escolha o idioma',lang('🇧🇷','Português','Brasil',true)+lang('🇵🇹','Português','Portugal')+lang('🇺🇸','English','Estados Unidos'));
const stepName=(status,kind)=>()=>signup(2,'Como você se chama?',inp('user','Nome completo','Marina Duarte')+inp('user','Nome de usuário','marina.duarte')+hint(status,kind==='ok').replace('var(--mute)',kind==='bad'?'var(--red)':'var(--mute)'),{busy:kind==='busy'});
const stepAbout=()=>signup(3,'Sobre você',inp('cal','Data de nascimento','14/03/1996',{ph:'DD/MM/AAAA'})+pick('glob','País onde você mora','Brasil')+hint('Onde você mora, não o idioma do app.'));
const stepContact=()=>signup(4,'Seu contato',inp('mail','E-mail','marina@exemplo.com',{type:'email'})+inp('mob','WhatsApp ou telefone (opcional)','',{type:'tel',ph:'+55'}));
const rules=`<div style="display:flex;flex-wrap:wrap;gap:4px 9px;margin:-4px 4px 14px;font-size:11.5px">${['8 ou mais','maiúscula','minúscula','número','símbolo'].map((r,n)=>`<span style="color:${n<4?'var(--on)':'var(--mute)'}">${n<4?'✓':'○'} ${r}</span>`).join('')}</div>`;
const stepPass=()=>signup(5,'Crie sua senha',inp('lock','Senha','Senha123',{type:'password',right:eye})+rules+inp('shield','Confirmar senha','Senha123',{type:'password'})+hint('As senhas coincidem.',true));
const term=(t,on,l)=>box(check(t,on)+`<div style="padding-left:34px">${lk(l).replace('class="eglk"','class="eglk" style="padding:0"')}</div>`);
const stepTerms=()=>signup(6,'Termos',term('Li e aceito os Termos de Uso.',true,'Termos de Uso')+term('Li e aceito a Política de Privacidade.',false,'Política de Privacidade'),{action:'Criar conta'});
const stepTermsErr=()=>signup(6,'Termos',`<div style="text-align:center;padding:12px 0">${lk('Tentar novamente')}</div>`,{action:'Criar conta',off:true});
const calendar=()=>sheet(stepAbout(),{title:'Confirme sua data de nascimento',body:`${OF.calHead('Março 1996')}<div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;gap:4px;font-size:14px">${['D','S','T','Q','Q','S','S'].map(d=>`<small style="color:var(--mute)">${d}</small>`).join('')}${Array.from({length:5},()=>'<span></span>').join('')}${Array.from({length:31},(_,n)=>`<button style="width:38px;height:38px;display:grid;place-items:center;justify-self:center;border-radius:50%;${n===13?'background:linear-gradient(90deg,light-dark(#14705f,#2CB498),light-dark(#2f6fa8,#4C89BC));color:#fff':''}">${n+1}</button>`).join('')}</div>`,buttons:`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${btn('Cancelar',{sec:true})}${btn('OK')}</div>`});
const country=()=>{const c=(f,n,on)=>row(`${f}&nbsp; ${n}`,{chevron:false,right:on?I('check'):''});return sheet(stepAbout(),{body:search('Buscar país')+`<div class="zb">${c('🇧🇷','Brasil',true)}${c('🇵🇹','Portugal')}${c('🇺🇸','Estados Unidos')}${c('🇦🇷','Argentina')}${c('🇨🇱','Chile')}</div>`+`<b style="font-size:13px;color:var(--mute);padding:6px 4px">Outros países</b><div class="zb">${c('🇿🇦','África do Sul')}${c('🇦🇹','Áustria')}${c('🇩🇰','Dinamarca')}</div>`})};

const confirmMail=({expired,noApp,resent,typed}={})=>eg({back:false,
  body:hero('mail','Confirme seu e-mail',typed?'':'Enviamos um link para marina@exemplo.com. Toque nele e o app continua sozinho, sem pedir a senha de novo.',expired)+(expired||typed?'':wait('Esperando a confirmação…'))+(typed?inp('mail','E-mail','',{type:'email'}):''),
  foot:(expired?msg('Este link expirou ou já foi usado.',true):'')+(noApp?msg('Não encontramos um app de e-mail neste aparelho.',true):'')+(resent?msg('Enviamos uma nova confirmação. Verifique também o spam.'):'')+go('Abrir meu e-mail')+(expired||typed?'':gap(8)+sec('Já confirmei meu e-mail'))+`<div class="egq">${lk(resent?'Reenviar em 58 s':'Reenviar link')}${typed?'':lk('Corrigir e-mail')}${lk('Sair')}</div>`});
const mailOk=()=>eg({back:false,body:hero('check','E-mail confirmado')+spin});
const editPending=()=>eg({t:'Corrigir cadastro',sub:'A confirmação vai para o e-mail que estiver aqui.',body:inp('mail','E-mail','marina.duarte@exemplo.com',{type:'email'})+inp('user','Nome completo','Marina Duarte')+inp('user','Nome de usuário','marina.duarte')+inp('cal','Data de nascimento','14/03/1996'),foot:go('Salvar e reenviar')+lk('Excluir cadastro e começar de novo')});
const editDelete=()=>confirm(editPending(),{title:'Excluir cadastro?',text:'A conta criada será apagada e você poderá se cadastrar novamente do zero.',ok:'Excluir',cancel:'Cancelar'});
const newPass=()=>page({title:'Nova senha',body:flds(field('Senha','Senha123!',{type:'password'}),field('Confirmação da senha','Senha123!',{type:'password'})),foot:[btn('Salvar nova senha'),btn('Ir para o login',{sec:true})]});
const newPassExpired=()=>page({title:'Nova senha',body:`<div style="padding-top:60px">${hero('clock','Este link expirou ou já foi usado.','',true)}</div>`,foot:btn('Ir para o login',{sec:true})});
const waitlist=({code='',err=''}={})=>eg({t:'Você está na lista',back:false,body:p('O OnlyFit está abrindo por convite. Seu lugar está garantido e avisamos marina@exemplo.com quando liberar.',{mute:true})+wait('Esta tela libera sozinha quando seu acesso sair.')+p('<b>Tem um código de convite?</b>')+inp('ticket','Código de convite',code,{err}),foot:go('Entrar com o código',!code)+lk('Sair')});
const released=()=>eg({back:false,body:hero('check','Acesso liberado','Bem-vindo ao OnlyFit'),foot:''});

const onbForm=()=>eg({t:'Sobre você',back:false,body:inp('cal','Data de nascimento','14/03/1996')+pick('glob','País onde você mora','Brasil')+check('Li e aceito os Termos de Uso.',true),foot:go('Começar')+lk('Sair')});
const onbLoading=()=>eg({back:false,body:spin});
const onbError=()=>eg({back:false,body:hero('wifioff','Não foi possível carregar seu onboarding.','',true),foot:go('Tentar novamente')+lk('Sair')});
const onbSaved=()=>eg({t:'Sobre você',back:false,body:inp('cal','Data de nascimento','14/03/1996')+pick('glob','País onde você mora','Brasil'),foot:msg('Seu perfil foi salvo. Toque em Concluir para verificar o acesso.',true)+go('Começar')+lk('Sair')});
const onbLeave=()=>confirm(onbForm(),{title:'Sair do cadastro?',text:'Você sairá da conta e voltará para a tela inicial.',ok:'Sair',cancel:'Continuar cadastro',del:false});
const legalGate=()=>page({title:'Documentos vigentes',back:false,right:OF.link('Sair'),body:[group('Conta',[row('marina@exemplo.com',{chevron:false})]),gap(),`<div class="nhero">`+card(title('Termos de Uso'),`<small style="color:var(--mute)">v3.0</small><p style="margin:8px 0;font-size:14.5px;color:var(--mute)">Regras de uso do OnlyFit.</p><button class="eglk" style="padding:0">Abrir documento</button>`,check('Li e aceito os Termos de Uso.',false),`<button class="go" disabled>Aceitar e continuar</button>`)+'</div>']});

/* ============ 3. Cadastro e acesso de empresa ============ */
const emailStep=()=>eg({t:'Corrigir e-mail',body:inp('mail','E-mail','contato@studionorte.com',{type:'email'}),foot:go('Salvar e reenviar')});
const emp=(n,title,sub,body,{action='Continuar',off,foot='',above=''}={})=>eg({t:title,step:n,sub,body,foot:above+go(action,off)+foot});
const data1=()=>emp(3,'Dados da empresa','Passo 3 de 5, parte 1 de 2. Como está no registro da empresa.',inp('build','CNPJ','12.345.678/0001-95',{right:`<span style="color:var(--on)" aria-label="Número válido">${I('check')}</span>`})+inp('','Razão social','Studio Norte Atividades Físicas Ltda')+hint('Como está no cartão do CNPJ.'));
const data2=()=>emp(3,'Dados da empresa','Passo 3 de 5, parte 2 de 2. Como a empresa aparece para as pessoas no app.',inp('','Nome do perfil','Studio Norte')+hint('Por exemplo: Academia Forte.')+inp('user','Usuário (@)','studionorte')+hint('Sugerido a partir do nome. Dá para trocar.'));
const docHead=(t,s,sent)=>`<div style="display:flex;gap:8px;align-items:flex-start"><span style="flex:1;min-width:0"><b style="font-size:14.5px">${t}</b>${s?`<small style="display:block;color:var(--mute);font-size:12.5px">${s}</small>`:''}</span>${sent?tag('Enviado','ok'):tag('Falta','wait')}</div>`;
const docSent=(t,s,file)=>box(docHead(t,s,true)+`<div style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mute)">${icon('file')}<span style="flex:1">${file}</span>${lk('Remover')}</div>`,true);
const docMissing=(t,s,extra='',off)=>box(docHead(t,s,false)+(extra?`<div style="margin-top:10px">${extra}</div>`:'')+`<button class="go sec2" style="width:100%;margin-top:10px" ${off?'disabled':''}>${icon('aup')}Enviar arquivo</button>`);
const partners=n=>box(`<b style="display:block;font-size:14.5px">Quantos sócios constam no contrato social?</b><div style="display:flex;align-items:center;justify-content:center;gap:18px;margin-top:10px"><button aria-label="Menos um sócio" style="width:44px;height:44px;border-radius:50%;background:rgb(var(--w)/.07);display:grid;place-items:center" ${n<2?'disabled':''}>${I('minus')}</button><b style="min-width:32px;text-align:center;font:600 24px Sora,sans-serif">${n}</b><button aria-label="Mais um sócio" style="width:44px;height:44px;border-radius:50%;background:rgb(var(--w)/.07);display:grid;place-items:center">${I('plus')}</button></div>`);
const docs=(body,left,extra)=>emp(4,'Documentos da empresa','Passo 4 de 5. PDF, JPG, PNG ou WebP, até 15 MB. Cada arquivo fica salvo assim que é enviado.',body,{above:left?`<p style="font-size:13.5px;color:var(--mute);margin-bottom:8px">${left}</p>`:'',foot:lk('Continuar depois'),...extra});
const docsBr0=()=>docs(partners(0)+docMissing('Contrato social',''),'Informe quantos sócios constam no contrato social.');
const docsBr=()=>docs(partners(2)+docSent('Contrato social','','contrato-social.pdf')+docSent('Sócio 1','Rafael Moura','rafael-documento.jpg')+docMissing('Sócio 2','Documento com foto do sócio',inp('user','Nome do sócio',''),true),'Falta 1 de 3 documentos');
const certChoice=byCode=>`<b style="display:block;margin-bottom:8px;font-size:14.5px">Certidão permanente</b><div style="margin-bottom:12px">${OF.chipsLine(['Tenho o código','Enviar o arquivo'],byCode?0:1).replace('padding:0 16px','padding:0')}</div>`;
const docsPtCode=()=>docs(certChoice(true)+inp('','Código de acesso','1234-5678-9012')+sec('Usar código'),'Falta 1 de 1 documentos');
const docsPtFile=()=>docs(certChoice(false)+docMissing('Certidão permanente',''),'Falta 1 de 1 documentos');
const docsMissing=()=>docs(partners(2)+docMissing('Contrato social','')+['Envie o contrato social.','Envie um documento com foto de cada sócio.'].map(t=>`<p style="display:flex;gap:8px;margin-top:8px;font-size:14px"><span style="color:var(--red)">${icon('alert')}</span>${t}</p>`).join(''),'Faltam 3 de 3 documentos');
const sumRow=(l,v,d,last)=>`<div style="padding:10px 0;${last?'':'border-bottom:1px solid rgb(var(--w)/.1)'}"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><small style="color:var(--mute)">${l}</small>${lk('Editar').replace('class="eglk"','class="eglk" style="padding:0"')}</div><b style="display:block;font-size:14.5px">${v}</b>${d?`<small style="display:block;color:var(--mute)">${d}</small>`:''}</div>`;
const summary=box(sumRow('Empresa','Studio Norte Atividades Físicas Ltda','CNPJ •••• 0195')+sumRow('Perfil no app','Studio Norte','@studionorte')+sumRow('Documentos','3 enviados','',true));
const review=()=>emp(5,'Revise e envie','Passo 5 de 5. Confira os dados antes de mandar para análise.',summary+box(`<b style="font-size:14.5px">Termos para empresas</b><div><button class="eglk" style="padding:0">Abrir documento</button></div>`+check('Li e aceito os termos para empresas.',true)),{action:'Enviar para análise',foot:`<p style="margin-top:10px;font-size:13px;color:var(--mute);text-align:center">Avisamos por e-mail quando a análise terminar.</p>`});
const reviewNoTerms=()=>eg({t:'Revise e envie',step:5,sub:'Passo 5 de 5. Confira os dados antes de mandar para análise.',body:summary+p('Os termos de uso para empresas não estão disponíveis agora. Tente de novo mais tarde.')+sec('Tentar novamente'),foot:''});
const companyLoading=()=>eg({t:'Dados da empresa',body:spin});
const companyError=()=>eg({t:'Cadastrar empresa',body:p('Algo deu errado. Tente novamente.'),foot:go('Tentar novamente')});
const picker=notice=>()=>eg({t:'Escolha a empresa',sub:'Você entra como ana@studionorte.com',body:`<div class="eghl w">${notice}</div><button class="egc"><em class="ic">S</em><span><b>Studio Norte</b><small>@studionorte · Admin</small></span>${I('right')}</button><button class="egc"><em class="ic">A</em><span><b>Academia Forte</b><small>@academiaforte · Editor</small></span>${I('right')}</button>`,foot:sec('Cadastrar outra empresa')+lk('Sair')});
const invite=({signed=true,expired}={})=>eg({t:expired?'Convite para o time':'Studio Norte',sub:expired?'':'Entre com sua conta OnlyFit para aceitar o convite e acessar o perfil da empresa.',
  body:expired?hero('clock','Convite expirado. Peça um novo a quem administra a empresa.','',true):box(`<div style="display:flex;gap:12px;align-items:center"><span class="av">SN</span><span><b>@studionorte</b><small style="display:block;color:var(--mute)">a•••@studionorte.com</small><small style="display:block;color:var(--mute)">Papel: Admin</small></span></div>`),
  foot:expired?go('Tentar novamente'):go(signed?'Aceitar convite':'Entrar na OnlyFit')+lk(signed?'Usar outra conta':'Criar conta pessoal')});

/* ============ 4. Modo empresa ============ */
const you=' <small style="display:inline;color:var(--on)">você</small>';
const member=(av,n,role,mail,tap)=>nitem({av,title:n,right:role?tag(role):'',sub:mail,tap});
const owner=`<div class="cbx" style="display:flex;gap:12px;margin:14px 16px 0">${icon('alert')}<span style="font-size:14px">Para trocar o Titular ou deixar a empresa, fale com o OnlyFit.</span></div>`;
const leave=`<div style="padding:16px 16px 0">${btn('Sair do time',{del:true,icon:'out'})}</div>`;
const members=(title,list)=>`<section class="zg"><h2>${title}</h2><div class="zb">${list.join('')}</div></section>`;
const invFoot=()=>btn('Convidar',{icon:'userp'});
const team=()=>page({title:'Time da empresa',body:[members('Membros',[member('RM','Rafael Moura'+you,'Admin','rafael@studionorte.com'),member('AC','Ana Costa','','Acesso principal da empresa<br>ana@studionorte.com'),member('BL','Bruno Lima','Editor','bruno@studionorte.com',true)]),members('Convites',[member('CS','Carla Souza','Editor','carla@exemplo.com<br>Vence em 30/12/2026',true),member('DP','Diego Prado','Admin','diego@exemplo.com',true).replace('</span></button>','</span><span style="display:block;margin-top:8px">'+tag('Expirado','bad')+'</span></button>')]),leave],foot:invFoot()});
const teamEmpty=()=>page({title:'Time da empresa',body:[members('Membros',[member('AC','Ana Costa'+you,'','Acesso principal da empresa<br>ana@studionorte.com')]),owner,leave],foot:invFoot()});
const teamError=()=>page({title:'Time da empresa',body:error('Algo deu errado. Tente novamente.','')});
const teamStatusError=()=>page({title:'Time da empresa',body:error('Não foi possível carregar','Algo deu errado. Tente novamente.')});
const inviteSheet=()=>sheet(team(),{title:'Convidar',body:[flds(field('Nome','Carla Souza'),field('E-mail','carla@exemplo.com',{type:'email'})),rad([['Admin','Publica, atende clientes, vê o financeiro, compra e gerencia o time.'],['Editor','Publica, atende clientes e edita o perfil da empresa.']],1)],buttons:btn('Enviar convite')});
const memberActions=()=>sheet(team(),{title:'Bruno Lima',body:[`<b style="font-size:13px;color:var(--mute)">Trocar papel</b>`,rad([['Admin'],['Editor']],1),`<div class="zb">${row('Remover do time',{icon:'userx',red:true,chevron:false})}</div>`]});
const inviteActions=()=>menu(team(),'Carla Souza',[['Reenviar convite','send'],['Cancelar convite','x',true]]);
const removeMember=()=>confirm(team(),{title:'Remover Bruno Lima do time?',text:'',ok:'Remover do time',cancel:'Cancelar'});
const cancelInvite=()=>confirm(team(),{title:'Cancelar o convite de Carla Souza?',text:'',ok:'Cancelar convite',cancel:'Cancelar'});
const leaveTeam=()=>confirm(team(),{title:'Sair do time desta empresa?',text:'',ok:'Sair do time',cancel:'Cancelar'});
const ownerNotice=()=>dlg(teamEmpty(),{title:'',text:'Para trocar o Titular ou deixar a empresa, fale com o OnlyFit.',actions:[['Fechar']]});
const avatar=`<div style="display:grid;justify-items:center;gap:6px;margin-top:14px"><button aria-label="Foto do perfil" style="position:relative;width:88px;height:88px;border-radius:24px;background:url(../img/training.webp) center/cover"><span style="position:absolute;right:0;bottom:0;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:light-dark(#14705f,#2CB498);color:#fff">${I('cam')}</span></button><small style="color:var(--mute)">Recomendado: 1080 × 1080 (1:1)</small></div>`;
const companyForm=(pending)=>()=>page({title:'Editar perfil',body:[avatar,flds(
  pending?'<label>Nome do perfil<input value="Studio Norte" disabled></label><label>Nome de usuário<input value="studionorte" disabled></label>':field('Nome do perfil','Studio Norte')+field('Nome de usuário','studionorte'),
  textarea('Bio','Treino funcional e corrida em Campinas.')),
  `<section class="zg"><h2>Links</h2></section>`,flds(...[['Instagram','@studionorte'],['WhatsApp','+55 11 90000-0000'],['TikTok',''],['YouTube',''],['Site','studionorte.com']].map(([l,v])=>field(l,v)))],foot:btn('Salvar alterações')});
const profileLoading=()=>page({title:'Editar perfil',body:loading()});
const profileErr=()=>page({title:'Editar perfil',body:error('Não foi possível carregar seu perfil.','')});

const holder=group('',[row('Studio Norte Atividades Físicas Ltda',{icon:'build',s:'CNPJ final 0195',chevron:false})]);
const acct=(k,l,st,kind,why)=>nitem({title:k,right:tag(st,kind),sub:l,extra:why?`<span class="nsub" style="color:var(--red)">${why}</span>`:'',actions:['Remover']});
const payout=()=>page({title:'Contas de recebimento',body:[holder,OF.items(acct('Pix (chave CNPJ)','Chave Pix final 0195','Confirmada','ok'),acct('Conta bancária','Banco 341 · conta final 4821','Em análise','wait'),acct('Conta bancária','Banco 001 · conta final 7310','Recusada','bad','O comprovante não está no nome da empresa.'))],foot:btn('Cadastrar conta',{icon:'plus'})});
const payoutEmpty=()=>page({title:'Contas de recebimento',body:[holder,empty('Nenhuma conta de recebimento cadastrada.')],foot:btn('Cadastrar conta',{icon:'plus'})});
const payoutErr=()=>page({title:'Contas de recebimento',body:error('Algo deu errado. Tente novamente.','')});
const payForm=(sel,fields,proof)=>()=>sheet(payoutEmpty(),{title:'Nova conta de recebimento',text:'<b>Studio Norte Atividades Físicas Ltda</b><br>CNPJ final 0195',body:[OF.chipsLine(['Pix (chave CNPJ)','Conta bancária','IBAN'],sel).replace('padding:0 16px','padding:0'),...fields,proof?btn('Enviar comprovante',{sec:true,icon:'clip'}):''],buttons:btn('Cadastrar')});
const payPix=payForm(0,[flds(field('Chave Pix (CNPJ)','12.345.678/0001-95'))]);
const payBank=payForm(1,[flds(field('Código do banco','341'),`<div style="display:grid;grid-template-columns:3fr 2fr;gap:10px">${field('Agência','1234')}${field('Dígito','')}</div>`,`<div style="display:grid;grid-template-columns:3fr 2fr;gap:10px">${field('Conta','00048')}${field('Dígito','1')}</div>`,select('Tipo de conta','Conta corrente'),field('CNPJ do titular','12.345.678/0001-95'))],true);
const payIban=payForm(2,[flds(field('IBAN','PT50 0000 0000 0000 0000 0000 0'),field('NIPC do titular','500 000 000'))],true);
const payRemove=()=>confirm(payout(),{title:'Remover esta conta de recebimento?',text:'Chave Pix final 0195',ok:'Remover',cancel:'Cancelar'});
const saldos=`<div style="display:grid;gap:8px;margin-top:14px;font-size:14px">${[['A liberar','R$ 380,00'],['Reservado','R$ 0,00']].map(([l,v])=>`<div style="display:flex;justify-content:space-between;gap:12px"><span style="color:var(--mute)">${l}</span><b>${v}</b></div>`).join('')}</div>`;
const finance=({blocked,isOwner=true})=>()=>page({title:'Financeiro',body:[group('',[row('Contas de recebimento',{icon:'bank'})]),head('Saldo atual · todos os papéis'),OF.hero('Saldo disponível','R$ 1.240,00 · BRL','',saldos+(blocked?`<p style="display:flex;gap:8px;font-size:14px;margin:14px 0 10px">${icon('alert')}<span>Para sacar, cadastre uma conta no nome da empresa e aguarde a confirmação. As vendas continuam normalmente.</span></p>${isOwner?btn('Cadastrar conta de recebimento',{sec:true}):'<small style="color:var(--mute)">Só o Titular cadastra a conta de recebimento.</small>'}`:'')+(isOwner?`<div style="margin-top:10px">${btn('Solicitar saque',{dis:blocked})}</div>`:''))]});
const payoutRequest=()=>sheet(finance({})(),{title:'Solicitar saque',text:'Saldo disponível: R$ 1.240,00<br>A liberar: R$ 380,00, 14 dias após cada venda',body:[flds(field('Valor do saque','R$ 1.240,00')),`<b style="font-size:14px">Conta de destino</b>`,rad([['Pix (chave CNPJ)','Chave Pix final 0195'],['Conta bancária','Banco 341 · conta final 4821']],0)],buttons:btn('Solicitar')});
const offerLoading=()=>page({title:'Oferta',body:loading()});
const offerError=()=>page({title:'Oferta',body:error('Algo deu errado. Tente novamente.','')});
const companyArea=()=>page({title:'',body:empty('Esta área não está disponível para a empresa.','','Voltar ao início')});
const noPurchase=()=>page({title:'Curso',body:[OF.media('training.webp'),text('<b style="color:var(--ink)">Força para corredores</b><br>Studio Norte',{mute:true})],foot:`<p style="text-align:center;font-size:14.5px;color:var(--mute)">Compras de empresas ainda não estão disponíveis no app</p>`});

/* ============ 5. Perfil ============ */
const profTop=`<div class="ph1"><button class="por" style="background-image:url(../img/running.jpg)" aria-label="Ver a foto de Marina Duarte"></button><img class="plogo" src="../img/marca.webp" alt="OnlyFit"><div class="pside"><button aria-label="Menu">${I('menu')}</button><button aria-label="Mensagens">${I('chat')}</button><button aria-label="Compartilhar perfil">${I('share')}</button></div><button class="pcam" aria-label="Alterar foto">${I('cam')}</button></div>`;
const tabbed=(body)=>`<div class="app">${body}${OF.navBar('perf')}</div>${CHROME()}`;
const noPosts=()=>tabbed(`<div class="scroll">${profTop}<div class="pid"><h2>Marina Duarte</h2><span class="us">@marina.duarte</span><button class="bio no" aria-label="Adicionar bio"><span>Adicionar bio</span>${I('pen')}</button><div class="fw"><button>0 Seguidores</button><button>0 Seguindo</button></div></div>${empty('Suas publicações aparecerão aqui.')}</div>`);
const myLoading=()=>tabbed(`<div style="flex:1;display:grid;place-items:center"><span class="kspin" role="progressbar" aria-label="Carregando"></span></div>`);
const myError=()=>tabbed(`<div style="flex:1;display:grid;place-content:center;justify-content:stretch;padding:32px">${btn('Tentar novamente',{sec:true,icon:'sync'})}</div>`);
const myNotFound=()=>tabbed(`<div style="flex:1;display:grid;place-content:center">${empty('Perfil não encontrado')}</div>`);
const cropBase=(msgText,broken)=>()=>`<div class="app"><div class="kbar"><button aria-label="Fechar">${I('x')}</button><b>Enquadrar foto</b></div><div class="scroll"><div class="pcr">${broken?`<div style="margin:0 5%;aspect-ratio:1;border-radius:24px;display:grid;place-items:center;background:rgb(var(--w)/.06);color:var(--mute)">${icon('photo')}</div>`:`<div class="por" style="background-image:url(../img/running.jpg);background-size:cover;background-position:center" role="img" aria-label="Enquadramento da foto do perfil"></div><label>Zoom<input type="range" min="1" max="5" step=".01" value="1"></label>`}<p style="color:var(--red);font-weight:600;font-size:14px;margin:12px 5%">${msgText}</p><div class="pair3"><button class="go sec2">Cancelar</button><button class="go" ${broken?'disabled':''}>Confirmar</button></div></div></div></div>${CHROME()}`;
const myProfile=()=>noPosts();
const follow=(title,body)=>()=>sheet(myProfile(),{title,body});
const person=(img,n,u)=>`<button class="cbx" style="display:flex;align-items:center;gap:12px;width:100%;margin:0 0 8px;padding:0 12px 0 0;overflow:hidden;text-align:left"><span style="width:56px;align-self:stretch;min-height:56px;flex:none;background:url(../img/${img}.webp) center/cover"></span><span style="flex:1;min-width:0;padding:8px 0"><b style="display:block">${n}</b><small style="display:block;color:var(--mute)">${u}</small></span>${I('right')}</button>`;
const people=`<div>${person('corrida_male','Rafael Moura','@rafa.moura')}${person('training','Studio Norte','@studionorte')}${person('yoga_neutral','Carla Souza','@carlasouza')}</div><button class="go sec2">Ver mais</button>`;
const pbar=(more)=>`<div class="kbar"><button aria-label="Voltar">${I('left')}</button><b></b>${more?`<button aria-label="Mais ações">${I('more')}</button>`:''}</div>`;
const pubMsg=body=>`<div class="app kv zz">${pbar()}<div style="flex:1;display:grid;grid-template-columns:1fr;align-content:center;padding:32px;text-align:center">${body}</div></div>${CHROME()}`;
const pubNotFound=()=>pubMsg('<b style="font:600 17px Sora,sans-serif">Perfil não encontrado</b>');
const pubError=()=>pubMsg(`<b style="font:600 17px Sora,sans-serif">Não foi possível carregar este conteúdo.</b><div style="margin-top:16px">${btn('Tentar novamente',{sec:true})}</div>`);
const other=extra=>`<div class="app"><div class="scroll"><div class="ph1"><button class="por" style="background-image:url(../img/bodybuilding.jpg)" aria-label="Ver a foto de Rafael Moura"></button><div class="pbar"><button aria-label="Voltar">${I('left')}</button><button aria-label="Compartilhar perfil">${I('share')}</button><button aria-label="Mais ações">${I('more')}</button></div></div><div class="pid"><h2>Rafael Moura</h2><span class="us">@rafa.moura</span><p>Treinador de corrida.</p><div class="fw"><button>812 Seguidores</button><button>96 Seguindo</button></div><div class="pact"><button class="fo">Seguir</button><button class="fo" aria-label="Enviar mensagem">${I('chat')}</button></div></div>${extra}</div></div>${CHROME()}`;
const noFree=()=>other(OF.tabs(['Conteúdo','Vitrine'],0)+empty('Ainda não há conteúdo gratuito por aqui.'));
const blocked=()=>pubMsg(`<b style="font:600 22px Sora,sans-serif">Rafael Moura</b><span style="color:var(--mute)">@rafa.moura</span><div style="margin-top:20px">${btn('Desbloquear',{sec:true})}</div>`);
const actions=()=>menu(noFree(),'Ações do perfil',[['Denunciar usuário','flag'],['Bloquear usuário','lock',true]]);
const reportOk=()=>dlg(noFree(),{title:'Denunciar usuário',text:'Denúncia enviada. Obrigado por nos avisar.',actions:[['Fechar']]});
const reportFail=()=>dlg(noFree(),{title:'Denunciar usuário',text:'Não foi possível enviar a denúncia.',actions:[['Fechar'],['Tentar novamente']]});
const block=()=>confirm(noFree(),{title:'Bloquear usuário?',text:'Vocês deixarão de ver o conteúdo um do outro.',ok:'Bloquear',cancel:'Cancelar'});
const seal=()=>sheet(noFree(),{body:[`<div style="text-align:center"><span class="zt ok" style="display:inline-flex;gap:6px;align-items:center">${icon('badge')}CREF verificado</span></div>`,`<div class="zb">${[['Conselho','CREF'],['UF','SP'],['Número do registro','000000-G'],['Verificado','12 de nov. de 2026']].map(([l,v])=>row(l,{v,chevron:false})).join('')}</div>`]});
const proArea=()=>page({title:'Perfil profissional',body:empty('Esta área é exclusiva do perfil profissional ativo.'),foot:btn('Ativar perfil profissional')});
const proAreaErr=()=>page({title:'Perfil profissional',body:error('Algo deu errado. Tente novamente.','')});

/* ============ 6. Configurações ============ */
const personalLoading=()=>page({title:'Dados pessoais',body:loading()});
const personalError=()=>page({title:'Dados pessoais',body:error('Não foi possível carregar seu perfil.','')});
const drop=(l,v)=>select(l,v).replace('<svg','<svg style="rotate:90deg"');
const personalNoDoc=()=>page({title:'Dados pessoais',body:[head('Seus dados'),flds(field('Nome completo','Marina Duarte'),field('Nome de usuário','marina.duarte'),textarea('Bio','Corrida e força.'),field('Telefone','+1 305 000 0000',{type:'tel'}),drop('País','Estados Unidos')),text('A OnlyFit ainda não pede documento pessoal neste país.'),
  `<section class="zg"><h2>Seu momento fitness</h2><p>Você pode atualizar estas respostas a qualquer momento.</p></section>`,flds(textarea('Objetivo principal','Correr 10 km.'),drop('Como você se considera hoje?','Já treino há algum tempo')),text('<b style="color:var(--ink)">Data de nascimento: 14/03/1996</b>'),text('Para corrigir a data, fale com a equipe OnlyFit: @onlyfitapp no app, contato@onlyfitapp.com ou outro canal em onlyfitapp.com.'),
  head('Links'),flds(...[['Instagram','@marina.duarte'],['WhatsApp',''],['TikTok',''],['YouTube',''],['Site','']].map(([l,v])=>field(l,v)))],foot:btn('Salvar alterações')});
const docBlockBody=[title('Termos de Uso'),`<small style="color:var(--mute)">v3.0</small><p style="margin:6px 0 10px;font-size:14px;color:var(--mute)">Regras de uso do OnlyFit.</p>${tag('Aceito em 02/11/2026','ok')}<div style="margin-top:10px"><button class="eglk" style="padding:0">Abrir documento</button></div>`].join('');
const contracts=()=>page({title:'Privacidade e termos',body:[head('Plataforma'),inCard(docBlockBody),head('Contratos'),`<div class="nhero">${card(title('Rafael Moura'),`<small style="display:block;color:var(--mute)">Consultoria de corrida · Termo de consultoria · v2</small><div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0">${tag('Aceito em 05/11/2026')}${tag('Encerrado em 05/12/2026')}</div><button class="eglk" style="padding:0">Abrir documento</button>`)}</div>`]});
const noDocs=()=>page({title:'Privacidade e termos',body:group('Plataforma',[`<p style="padding:14px;color:var(--mute);font-size:14.5px">Nenhum documento disponível.</p>`])});
const privacyErr=()=>page({title:'Privacidade e termos',body:error('Não foi possível carregar.','')});

/* ============ 7. Consentimentos ============ */
const bought=body=>page({title:'Consultoria de corrida',body:[group('',[row('Rafael Moura',{av:'RM',s:'@rafa.moura'})]),`<section class="zg"><h2>Dados autorizados</h2></section>`,body]});
const inCard=(...x)=>`<div class="nhero">${card(...x)}</div>`;
const teamAccess=()=>bought(inCard(`<div style="display:flex;gap:12px;align-items:center"><span class="av">RM</span><span><b>Rafael Moura</b><small style="display:block;color:var(--mute)">Saúde · Treinos</small></span></div><p style="margin:12px 0 8px;font-size:12.5px;font-weight:700;color:var(--mute)">Equipe com acesso</p><div style="display:flex;flex-wrap:wrap;gap:8px">${['@carlasouza','@bruno.lima'].map(n=>tag(n)).join('')}</div>`,`<div style="margin-top:14px">${[['heart','Saúde'],['dumb','Treinos']].map(([i,l])=>`<div style="display:flex;align-items:center;gap:10px;padding:10px 0">${icon(i)}<span style="flex:1;font-size:14.5px"><b>${l}</b><small style="display:block;color:var(--mute)">Leitura</small></span>${lk('Remover acesso').replace('class="eglk"','class="eglk" style="padding:0"')}</div>`).join('')}</div>`,`<div style="margin-top:14px">${btn('Revogar todos os acessos',{del:true})}</div>`));
const nothing=(t,right='',ic='shield')=>()=>bought(`<div class="cbx" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 16px;color:var(--mute)">${icon(ic)}<span style="flex:1">${t}</span>${right?tag(right):''}</div>`);
const dataErr=()=>bought(`<div style="padding:0 16px">${btn('Tentar novamente',{sec:true,icon:'sync'})}</div>`);
const history=()=>bought(inCard(`<div style="display:flex;align-items:center;gap:10px">${icon('heart')}<b style="flex:1;font-size:15px">Saúde</b>${tag('Leitura')}</div><small style="display:block;margin:8px 0;color:var(--mute)">Autorizado em 05/11/2026</small><button class="eglk" style="padding:0">Termo de compartilhamento de dados</button>`));
const terms=()=>sheet(history(),{title:'Termo de compartilhamento de dados · v2',text:'Autorizo o profissional a ver os dados que escolhi enquanto a consultoria estiver ativa.',buttons:btn('Fechar',{sec:true})});
const aiCard=inner=>bought(inCard(`<div style="display:flex;gap:10px;align-items:center">${icon('zap')}<b style="flex:1;font-size:15px">IA do profissional</b></div><p style="margin:8px 0 10px;font-size:14px;line-height:1.45">Permite que os profissionais das suas consultorias usem o assistente de IA da OnlyFit sobre os dados de saúde que você compartilhou com eles. Vale para todas as suas consultorias e pode ser revogado quando quiser.</p>${inner[0]}`,inner[1]));
const small=t=>tag(t,/^Autorizado/.test(t)?'ok':'');
const aiAsk=(on)=>()=>aiCard([small('Não autorizado'),`<p style="margin:12px 0 0;font-size:14px">Autorizo o uso da IA sobre os dados que compartilhei.</p><button class="eglk" style="padding:0">Ler o termo completo</button>${check('Li e concordo.',on)}<button class="go" ${on?'':'disabled'}>Autorizar</button>`]);
const aiGranted=()=>aiCard([small('Autorizado em 05/11/2026'),`<div style="margin-top:12px">${btn('Revogar autorização',{del:true})}</div>`]);
const aiConfirm=()=>aiCard([small('Autorizado em 05/11/2026'),`<div style="margin-top:12px">${btn('Confirmar',{del:true})}</div>`]);
const aiNoTerm=()=>aiCard([small('Não autorizado'),`<p style="margin-top:12px;font-size:14px">O termo ainda não está disponível. Tente mais tarde.</p>`]);
const aiErr=()=>bought(`<div style="padding:0 16px">${btn('Tentar novamente',{sec:true,icon:'sync'})}</div>`);
const chatBase=()=>page({title:'Assistente',body:pad('')});
const aiContext=body=>()=>sheet(chatBase(),{title:'O que a IA lê sobre você',body:`<div style="min-height:300px">${body}</div>`});

/* ============ 8. Sistema ============ */
const maintenance=()=>center({ic:'build',red:false,title:'O OnlyFit está em manutenção',buttons:btn('Tentar novamente')});
const notFound=()=>page({title:'Tela não encontrada',body:empty('Este link não está mais disponível.','','Voltar ao início')});
const timePicker=()=>sheet(page({title:'Dieta',body:group('Café da manhã',[row('Horário',{v:'07:30'})])}),{title:'Definir horário',body:`<div class="fld" style="grid-template-columns:1fr 1fr">${field('Hora','07',{type:'number'})}${field('Minuto','30',{type:'number'})}</div>`,buttons:[btn('Confirmar'),btn('Cancelar',{sec:true})]});

OF.area({id:'conta',title:'Conta, cadastro e empresa',groups:[
 {g:'Entrada e login',s:[
  ['tipo-conta','Que tipo de conta criar','features/auth/login_screen.dart:199',accountType],
  ['login-email','Entrar com e-mail','features/auth/login_screen.dart:413',()=>loginForm({id:'marina@exemplo.com',pw:'12345678'})],
  ['login-erro','Entrar com e-mail: senha inválida','features/auth/login_screen.dart:413',()=>loginForm({id:'marina@exemplo.com',pw:'12345678',notice:'Usuário, e-mail ou senha inválidos.',err:true})],
  ['login-institucional','Acesso institucional','features/auth/login_screen.dart:413',()=>loginForm({inst:true})],
  ['aviso-email-confirmado','Aviso: e-mail confirmado','features/auth/login_screen.dart:32',notice('E-mail confirmado. Entre para continuar.')],
  ['aviso-senha-alterada','Aviso: senha alterada','features/auth/login_screen.dart:32',notice('Senha alterada. Entre com a nova senha.')],
  ['aviso-concluir-perfil','Aviso: concluir o perfil','features/auth/login_screen.dart:32',notice('Entre de novo para concluir seu perfil.')],
  ['aviso-entrar-senha','Aviso: entrar com senha','features/auth/login_screen.dart:32',notice('Entre com seu e-mail e senha para continuar.')],
  ['aviso-nao-encontrado','Aviso: cadastro não encontrado','features/auth/login_screen.dart:32',notice('Não encontramos esse cadastro. Ele pode ter sido removido ou expirado — faça o cadastro novamente.',true)],
  ['aviso-excluido','Aviso: cadastro excluído','features/auth/login_screen.dart:32',notice('Cadastro excluído. Você pode criar sua conta novamente.',true)],
  ['aviso-descartado','Aviso: cadastro descartado','features/auth/login_screen.dart:32',notice('Cadastro descartado. Você pode criar sua conta novamente.',true)],
  ['link-conta-social','Link enviado (conta social)','features/auth/login_screen.dart:804',resetSocial],
  ['login-mfa','Código do autenticador','features/auth/login_screen.dart:521',mfa],
  ['acesso-carregando','Carregando acesso','features/auth/auth_error_screen.dart:39',accessLoading],
  ['acesso-erro','Falha de acesso','core/widgets/app_failure_screen.dart:66',failure('O app está com um problema','access.500.INTERNAL_SERVER_ERROR','alert')],
  ['acesso-sem-conexao','Sem conexão','core/widgets/app_failure_screen.dart:66',failure('Sem conexão com a internet','access.network','plug')],
  ['acesso-menor','Menor de 18 anos','core/widgets/app_failure_screen.dart:66',failure('O OnlyFit é para maiores de 18 anos','access.403.AGE_UNDER_MINIMUM','alert',true,'Sua conta está suspensa até você completar 18.')],
 ]},
 {g:'Cadastro pessoal',s:[
  ['cad-idioma','Passo 1: idioma','features/auth/signup_screen.dart:670',stepLang],
  ['cad-nome-disponivel','Passo 2: usuário disponível','features/auth/signup_screen.dart:423',stepName('Nome de usuário disponível.','ok')],
  ['cad-nome-indisponivel','Passo 2: usuário indisponível','features/auth/signup_screen.dart:423',stepName('Esse nome de usuário está indisponível. Escolha outro.','bad')],
  ['cad-nome-verificando','Passo 2: verificando usuário','features/auth/signup_screen.dart:423',stepName('Verificando disponibilidade…','busy')],
  ['cad-sobre','Passo 3: sobre você','features/auth/signup_screen.dart:473',stepAbout],
  ['cad-nascimento','Data de nascimento: calendário','features/auth/birth_date_form_field.dart:42',calendar],
  ['cad-pais','Seletor de país','core/widgets/country_picker_sheet.dart:11',country],
  ['cad-contato','Passo 4: contato','features/auth/signup_screen.dart:492',stepContact],
  ['cad-senha','Passo 5: senha','features/auth/signup_screen.dart:531',stepPass],
  ['cad-termos','Passo 6: termos','features/auth/signup_screen.dart:587',stepTerms],
  ['cad-termos-erro','Passo 6: erro nos termos','features/auth/signup_screen.dart:587',stepTermsErr],
  ['email-confirmar','Confirme seu e-mail','features/auth/confirm_email_screen.dart:327',()=>confirmMail()],
  ['email-digitar','Confirme seu e-mail: informar e-mail','features/auth/confirm_email_screen.dart:327',()=>confirmMail({typed:true})],
  ['email-link-expirado','Confirme seu e-mail: link expirado','features/auth/confirm_email_screen.dart:327',()=>confirmMail({expired:true})],
  ['email-sem-app','Confirme seu e-mail: sem app de e-mail','features/auth/confirm_email_screen.dart:327',()=>confirmMail({noApp:true})],
  ['email-reenviado','Confirme seu e-mail: reenviado','features/auth/confirm_email_screen.dart:327',()=>confirmMail({resent:true})],
  ['email-confirmado','E-mail confirmado','features/auth/confirm_email_screen.dart:307',mailOk],
  ['cad-corrigir','Corrigir cadastro','features/auth/edit_pending_signup_screen.dart:220',editPending],
  ['cad-excluir','Excluir cadastro?','features/auth/edit_pending_signup_screen.dart:162',editDelete],
  ['senha-nova','Nova senha','features/auth/reset_password_screen.dart:77',newPass],
  ['senha-nova-expirada','Nova senha: link expirado','features/auth/reset_password_screen.dart:77',newPassExpired],
  ['espera','Lista de espera','features/auth/waitlist_screen.dart:217',()=>waitlist()],
  ['espera-erro','Lista de espera: código inválido','features/auth/waitlist_screen.dart:217',()=>waitlist({code:'NORTE10',err:'Código inválido'})],
  ['espera-liberado','Acesso liberado','features/auth/waitlist_screen.dart:196',released],
  ['onb-carregando','Onboarding: carregando','features/onboarding/onboarding_screen.dart:220',onbLoading],
  ['onb-erro','Onboarding: erro','features/onboarding/onboarding_screen.dart:220',onbError],
  ['onb-salvo','Onboarding: perfil salvo','features/onboarding/onboarding_screen.dart:220',onbSaved],
  ['onb-sair','Sair do cadastro?','features/onboarding/onboarding_screen.dart:169',onbLeave],
  ['documentos-vigentes','Documentos vigentes','features/legal/required_legal_acceptance_gate.dart:121',legalGate],
 ]},
 {g:'Acesso e cadastro de empresa',s:[
  ['emp-corrigir-email','Corrigir e-mail da empresa','features/company/company_email_pending_step.dart:298',emailStep],
  ['emp-dados-registro','Dados da empresa: registro','features/company/company_data_step.dart:172',data1],
  ['emp-dados-perfil','Dados da empresa: perfil no app','features/company/company_data_step.dart:240',data2],
  ['emp-docs-socios','Documentos: informar sócios','features/company/company_documents_step.dart:151',docsBr0],
  ['emp-docs-br','Documentos: Brasil','features/company/company_documents_step.dart:151',docsBr],
  ['emp-docs-faltando','Documentos: o que falta','features/company/company_documents_step.dart:151',docsMissing],
  ['emp-docs-pt-codigo','Documentos: Portugal, código','features/company/company_documents_step.dart:151',docsPtCode],
  ['emp-docs-pt-arquivo','Documentos: Portugal, arquivo','features/company/company_documents_step.dart:151',docsPtFile],
  ['emp-revisao','Revise e envie','features/company/company_terms_step.dart:90',review],
  ['emp-termos-indisponiveis','Revise: termos indisponíveis','features/company/company_terms_step.dart:90',reviewNoTerms],
  ['emp-carregando','Cadastro da empresa: carregando','features/company/company_step_frame.dart:135',companyLoading],
  ['emp-erro','Cadastro da empresa: erro','features/company/company_step_frame.dart:135',companyError],
  ['emp-aviso-sessao','Escolha: sessão terminou','features/company/company_picker_screen.dart:26',picker('A sessão desta empresa terminou. Escolha a empresa de novo.')],
  ['emp-aviso-saiu','Escolha: saiu do time','features/company/company_picker_screen.dart:26',picker('Você não faz mais parte do time de Box Sul.')],
  ['emp-aviso-inativa','Escolha: empresa inativa','features/company/company_picker_screen.dart:26',picker('A empresa não está ativa no momento.')],
  ['convite-aceitar','Convite para o time','features/company/company_invitation_screen.dart:105',()=>invite()],
  ['convite-entrar','Convite: sem conta aberta','features/company/company_invitation_screen.dart:105',()=>invite({signed:false})],
  ['convite-expirado','Convite expirado','features/company/company_invitation_screen.dart:105',()=>invite({expired:true})],
 ]},
 {g:'Modo empresa',s:[
  ['time','Time da empresa','features/company/company_team_screen.dart:327',team],
  ['time-vazio','Time: só o titular','features/company/company_team_screen.dart:327',teamEmpty],
  ['time-erro','Time: erro','features/company/company_team_screen.dart:327',teamError],
  ['time-status','Time: empresa não ativa, erro','features/company/company_team_screen.dart:75',teamStatusError],
  ['time-convidar','Convidar para o time','features/company/company_invite_sheet.dart:21',inviteSheet],
  ['time-membro','Ações do membro','features/company/company_team_screen.dart:232',memberActions],
  ['time-convite','Ações do convite','features/company/company_team_screen.dart:256',inviteActions],
  ['time-remover','Remover do time?','features/company/company_team_screen.dart:205',removeMember],
  ['time-cancelar-convite','Cancelar convite?','features/company/company_team_screen.dart:205',cancelInvite],
  ['time-sair','Sair do time?','features/company/company_team_screen.dart:205',leaveTeam],
  ['time-titular','Aviso ao Titular','features/company/company_team_screen.dart:289',ownerNotice],
  ['perfil-empresa','Perfil da empresa','features/company/company_profile_edit_screen.dart:232',companyForm()],
  ['perfil-empresa-carregando','Perfil da empresa: carregando','features/company/company_profile_edit_screen.dart:232',profileLoading],
  ['perfil-empresa-erro','Perfil da empresa: erro','features/company/company_profile_edit_screen.dart:232',profileErr],
  ['perfil-empresa-analise','Perfil da empresa: em análise','features/company/company_profile_edit_screen.dart:369',companyForm(true)],
  ['recebimento','Contas de recebimento','features/company/company_payout_destination_screen.dart:104',payout],
  ['recebimento-vazio','Contas de recebimento: vazio','features/company/company_payout_destination_screen.dart:104',payoutEmpty],
  ['recebimento-erro','Contas de recebimento: erro','features/company/company_payout_destination_screen.dart:104',payoutErr],
  ['conta-pix','Nova conta: Pix','features/company/company_payout_destination_form.dart:27',payPix],
  ['conta-banco','Nova conta: conta bancária','features/company/company_payout_destination_form.dart:27',payBank],
  ['conta-iban','Nova conta: IBAN','features/company/company_payout_destination_form.dart:27',payIban],
  ['conta-remover','Remover conta de recebimento?','features/company/company_payout_destination_screen.dart:64',payRemove],
  ['saque-painel','Financeiro: saque','features/company/company_payout_request_sheet.dart:42',finance({})],
  ['saque-bloqueado','Financeiro: saque bloqueado','features/company/company_payout_request_sheet.dart:42',finance({blocked:true})],
  ['saque-bloqueado-admin','Financeiro: bloqueado (Admin)','features/company/company_payout_request_sheet.dart:42',finance({blocked:true,isOwner:false})],
  ['saque-solicitar','Solicitar saque','features/company/company_payout_request_sheet.dart:99',payoutRequest],
  ['oferta-carregando','Oferta: carregando','features/company/company_offering_screen.dart:47',offerLoading],
  ['oferta-erro','Oferta: erro','features/company/company_offering_screen.dart:47',offerError],
  ['area-indisponivel','Área indisponível','features/company/company_router.dart:111',companyArea],
  ['compra-indisponivel','Compra indisponível para empresa','features/company/company_purchase_unavailable_notice.dart:19',noPurchase],
 ]},
 {g:'Perfil',s:[
  ['perfil-carregando','Meu perfil: carregando','features/profile/profile_screen.dart:59',myLoading],
  ['perfil-erro','Meu perfil: erro','features/profile/profile_screen.dart:59',myError],
  ['perfil-nao-encontrado','Meu perfil: não encontrado','features/profile/profile_screen.dart:59',myNotFound],
  ['perfil-sem-publicacoes','Meu perfil: sem publicações','features/profile/profile_screen.dart:59',noPosts],
  ['foto-erro-abrir','Enquadrar: erro ao abrir','features/profile/avatar_crop_screen.dart:310',cropBase('Não foi possível abrir esta imagem. Escolha outra foto.',true)],
  ['foto-erro-preparar','Enquadrar: erro ao preparar','features/profile/avatar_crop_screen.dart:310',cropBase('Não foi possível preparar esta foto. Tente novamente.')],
  ['seguidores','Seguidores','features/profile/profile_followers_list.dart:24',follow('Seguidores',people)],
  ['seguidores-vazio','Seguidores: vazio','features/profile/profile_followers_list.dart:24',follow('Seguidores',empty('Ainda sem seguidores por aqui.'))],
  ['seguindo-vazio','Seguindo: vazio','features/profile/profile_followers_list.dart:24',follow('Seguindo',empty('Ainda não está seguindo ninguém.'))],
  ['seguidores-erro','Seguidores: erro','features/profile/profile_followers_list.dart:24',follow('Seguidores',btn('Tentar novamente',{sec:true,icon:'sync'}))],
  ['publico-nao-encontrado','Perfil público: não encontrado','features/profile/public_profile_screen.dart:129',pubNotFound],
  ['publico-erro','Perfil público: erro','features/profile/public_profile_screen.dart:129',pubError],
  ['publico-sem-gratuito','Perfil público: sem conteúdo gratuito','features/profile/public_profile_screen.dart:129',noFree],
  ['publico-bloqueado','Perfil bloqueado','features/profile/public_profile_screen.dart:261',blocked],
  ['publico-acoes','Ações do perfil','features/profile/public_profile_screen.dart:538',actions],
  ['denuncia-enviada','Denúncia enviada','features/profile/public_profile_screen.dart:599',reportOk],
  ['denuncia-falha','Falha na denúncia','features/profile/public_profile_screen.dart:599',reportFail],
  ['bloquear','Bloquear usuário?','features/profile/public_profile_screen.dart:622',block],
  ['selo','Selo profissional','features/profile/professional_seal_sheet.dart:10',seal],
  ['area-profissional','Área do perfil profissional','features/profile/professional_area_gate.dart:47',proArea],
  ['area-profissional-erro','Área profissional: erro','features/profile/professional_area_gate.dart:47',proAreaErr],
 ]},
 {g:'Configurações',s:[
  ['dados-carregando','Dados pessoais: carregando','features/profile/edit_profile_screen.dart:190',personalLoading],
  ['dados-erro','Dados pessoais: erro','features/profile/edit_profile_screen.dart:190',personalError],
  ['dados-sem-documento','Dados pessoais: país sem documento','features/profile/edit_profile_screen.dart:190',personalNoDoc],
  ['termos-contratos','Privacidade e termos: contratos','features/profile/visual_privacy_screens.dart:367',contracts],
  ['termos-vazio','Privacidade e termos: sem documentos','features/profile/visual_privacy_screens.dart:367',noDocs],
  ['termos-erro','Privacidade e termos: erro','features/profile/visual_privacy_screens.dart:367',privacyErr],
 ]},
 {g:'Consentimentos e dados autorizados',s:[
  ['dados-equipe','Equipe com acesso','features/consent/data_access_decision.dart:346',teamAccess],
  ['dados-nenhum','Nenhum dado autorizado','features/consent/data_access_decision.dart:346',nothing('Nenhum dado autorizado','','alert')],
  ['dados-sem-acesso','Sem acesso','features/consent/data_access_decision.dart:346',nothing('Nenhum dado adicional','Sem acesso')],
  ['dados-autorizados-erro','Dados autorizados: erro','features/consent/data_access_decision.dart:346',dataErr],
  ['dados-termos','Termos da autorização','features/consent/data_access_decision.dart:475',terms],
  ['ia-pedido','IA do profissional: não autorizada','features/consent/professional_ai_consent_card.dart:134',aiAsk(false)],
  ['ia-marcado','IA do profissional: pronto para autorizar','features/consent/professional_ai_consent_card.dart:134',aiAsk(true)],
  ['ia-autorizada','IA do profissional: autorizada','features/consent/professional_ai_consent_card.dart:134',aiGranted],
  ['ia-revogar','IA do profissional: confirmar revogação','features/consent/professional_ai_consent_card.dart:134',aiConfirm],
  ['ia-sem-termo','IA do profissional: termo indisponível','features/consent/professional_ai_consent_card.dart:134',aiNoTerm],
  ['ia-erro','IA do profissional: erro ao carregar','features/consent/professional_ai_consent_card.dart:134',aiErr],
  ['ia-erro-salvar','IA do profissional: erro ao salvar','features/consent/professional_ai_consent_card.dart:134',()=>toast(aiAsk(false)(),'Não foi possível salvar a decisão. Tente de novo.')],
  ['ia-contexto','O que a IA lê sobre você','features/consent/ai_context_sheet.dart:9',aiContext(card(`<p style="font-size:14.5px;line-height:1.55;white-space:pre-line">Nome: Marina
Idade: 30 anos
Objetivo: correr 10 km
Treinos na semana: 3
Último treino: corrida de 6 km</p>`).replace('class="cbx"','class="cbx" style="margin:0"'))],
  ['ia-contexto-carregando','O que a IA lê: carregando','features/consent/ai_context_sheet.dart:9',aiContext(spin)],
  ['ia-contexto-vazio','O que a IA lê: sem dados','features/consent/ai_context_sheet.dart:9',aiContext(empty('Neste modo a IA não lê dados de aluno.'))],
  ['ia-contexto-erro','O que a IA lê: erro','features/consent/ai_context_sheet.dart:9',aiContext(empty('Não foi possível carregar agora. Tente novamente.'))],
 ]},
 {g:'Sistema',s:[
  ['manutencao','App em manutenção','core/widgets/platform_status_gate.dart:98',maintenance],
  ['pagina-nao-encontrada','Tela não encontrada','routing/member_routes.dart:1262',notFound],
  ['definir-horario','Definir horário','core/widgets/onlyfit_time_picker.dart:11',timePicker],
 ]},
]});
})();
