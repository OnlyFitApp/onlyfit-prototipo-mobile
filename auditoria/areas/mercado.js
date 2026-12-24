(()=>{
const {bar,iconBtn,link,gap,btn,small,field,textarea,select,search,toggle,check,card,h2,text,media,tabs,chips,empty,menu,confirm,dlg,toast}=OF;
/* O kit junta só um nível de lista; aqui as listas aninhadas são achatadas. */
const flat=x=>Array.isArray(x)?x.flat(9).filter(Boolean):x;
/* .zz zera a margem do .fld: campos soltos no corpo precisam da margem lateral. */
const inset=x=>typeof x==='string'&&x.startsWith('<div class="fld">')?x.replace('<div class="fld">','<div class="fld" style="padding:0 16px;margin-top:14px">'):x;
const page=o=>OF.page({...o,body:[].concat(flat(o.body)||[]).map(inset),foot:flat(o.foot)});
const sheet=(base,o)=>OF.sheet(base,{...o,body:flat(o.body),buttons:flat(o.buttons)});
const group=(t,rows,n)=>OF.group(t,flat(rows),n);
const flds=(...x)=>OF.flds(...flat(x));
const pad=(...x)=>OF.pad(...flat(x));
const ic=OF.icon;
const {hero,chipsLine}=OF;
/* Linha com botão à direita vira <div>: botão dentro de botão quebra a linha em duas. */
const row=(t,o={})=>{const h=OF.row(t,o);return String(o.right||'').includes('<button')?h.replace(/^<button class="zr/,'<div class="zr').replace(/<\/button>$/,'</div>'):h};
/* Ações lado a lado. list: [[rótulo, ícone, principal]] */
const acts=(list,side=16)=>`<div class="nacts" style="padding:0 ${side}px;margin-top:14px">${list.map(([l,i,ok])=>`<button class="${ok?'ok':''}" style="min-height:48px;border-radius:24px">${i?ic(i):''}${l}</button>`).join('')}</div>`;

/* ---------- apoio ---------- */
const note=(t,red)=>`<p style="padding:0 16px;margin-top:10px;font-size:14px;line-height:1.45;color:${red?'var(--red)':'var(--mute)'}">${t}</p>`;
const img=(f,s='')=>`background:url(../img/${f}) center/cover;${s}`;
const offer=([pic,name,by,price,extra=''])=>`<button><div class="pic" style="background-image:url(../img/${pic});background-size:cover"></div><span class="name">${name}</span><span class="by">${by}</span>${extra}<span class="price">${price}</span></button>`;
const grid=list=>`<div class="mkt" style="margin-top:12px"><div class="grid2">${list.map(offer).join('')}</div></div>`;
const PRODS=[['nutrition-editorial.jpg','Whey Baunilha 900 g','Studio Norte','R$ 149,90'],['training.webp','Kit de elásticos','Studio Norte','R$ 79,90'],['running.jpg','Plano de corrida 10 km','Rafael Moura','R$ 89,00'],['protocol-editorial.jpg','Protocolo de sono','Marina Duarte','R$ 59,00']];
const more=(t='Ver mais')=>pad(btn(t,{sec:true}));
const spin=t=>`<div class="empty"><span class="kspin" role="progressbar" aria-label="Carregando"></span>${t?`<div style="margin-top:14px">${t}</div>`:''}</div>`;
const fail=(t,a='Tentar novamente')=>`<div class="empty"><b>${t}</b><button class="go sec2">${a}</button></div>`;
const skel=(n=3,h=64)=>`<div style="padding:0 16px;margin-top:14px;display:grid;gap:10px" role="status" aria-label="Carregando">${Array.from({length:n},()=>`<div style="height:${h}px;border-radius:16px;background:rgb(var(--w)/.07)"></div>`).join('')}</div>`;
const skelGrid=(n=4)=>`<div style="padding:0 16px;margin-top:14px;display:grid;grid-template-columns:1fr 1fr;gap:12px" role="status" aria-label="Carregando">${Array.from({length:n},()=>`<div style="aspect-ratio:3/4;border-radius:16px;background:rgb(var(--w)/.07)"></div>`).join('')}</div>`;
const stars=n=>`<span style="display:inline-flex;gap:2px;color:var(--star)" aria-label="Estrelas ${n}">${[1,2,3,4,5].map(i=>`<span>${i<=n?'★':'☆'}</span>`).join('')}</span>`;
const steps=n=>`<div style="display:flex;gap:6px;padding:4px 16px 0" role="progressbar" aria-valuenow="${n}" aria-valuemax="3">${[1,2,3].map(i=>`<i style="flex:1;height:4px;border-radius:2px;background:${i<=n?'linear-gradient(90deg,var(--g1),var(--g2))':'rgb(var(--w)/.12)'}"></i>`).join('')}</div>`;
const total=rows=>`<div class="cbx" style="margin-top:14px">${rows.map(([l,v,b])=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:5px 0;${b?'font:600 17px Sora,sans-serif;border-top:1px solid var(--line);margin-top:6px;padding-top:11px':'font-size:15px;color:var(--mute)'}"><span>${l}</span><span>${v}</span></div>`).join('')}</div>`;
const ib=(label,icon,s='')=>`<button aria-label="${label}" style="width:44px;height:44px;flex:none;display:grid;place-items:center;${s}">${ic(icon)}</button>`;
const seg=(list,sel)=>`<div class="filw" role="group" style="flex-wrap:wrap">${list.map((t,i)=>`<button class="type" aria-pressed="${i===sel}"><span>${t}</span></button>`).join('')}</div>`;
const opts=(list,sel=-1)=>`<div class="qops" role="radiogroup">${list.map((t,i)=>`<button role="radio" aria-checked="${i===sel}" style="text-align:left"><span><b>${t}</b></span><i></i></button>`).join('')}</div>`;

/* ================= Mercado: vitrine ================= */
const cartIc=iconBtn('cart','Ver carrinho');
/* Carrinho ao lado da busca, com o mesmo fundo dela. */
const cartSb=`<button class="pcart" aria-label="Ver carrinho">${ic('cart')}</button>`;
/* Mercado numa tela só, como a loja do TikTok: busca e carrinho no topo, categorias em linha,
   grade com rolagem contínua (sem "Ver mais" e sem seta de voltar). Ordem, preço e avaliação ficam no filtro. */
const CATS=['Tudo','Treinos','Nutrição','Produtos'];
const sold=(n,q)=>`<span class="by">★ ${n} · ${q} vendidos</span>`;
const ALL=[['running.jpg','Plano de corrida 10 km','Rafael Moura','R$ 89,00',sold('4,8','320')],['nutrition-editorial.jpg','Whey Baunilha 900 g','Studio Norte','R$ 149,90',sold('4,7','1,2 mil')],['bodybuilding.jpg','Hipertrofia em 8 semanas','Marina Duarte','R$ 149,90',sold('4,9','540')],['training.webp','Kit de elásticos','Studio Norte','R$ 79,90',sold('4,6','210')],['protocol-editorial.jpg','Protocolo de sono','Marina Duarte','R$ 59,00',sold('4,5','98')],['triathlon.jpg','Primeiro triathlon','Rafael Moura','R$ 119,00',sold('4,8','76')]];
const TREINOS=[ALL[0],ALL[2],ALL[5],['training.webp','Força em casa','Studio Norte','R$ 79,90',sold('4,7','410')]];
const topo=(q='',pad='4px 16px 8px')=>`<div style="display:flex;gap:8px;padding:${pad};flex:none"><div style="flex:1;min-width:0">${search('Buscar no Mercado',{value:q,filter:true}).replace('padding:4px 16px 8px','padding:0')}</div>${cartSb}</div>`;
const tabsM=cat=>`<div class="mcat">${CATS.map((t,n)=>`<button aria-pressed="${n===cat}">${t}</button>`).join('')}</div>`;
const comprasCard=`<button class="mcc"><span class="mct">${['bodybuilding.jpg','training.webp','running.jpg'].map(i=>`<i class="pic" style="background-image:url(../img/${i})"></i>`).join('')}</span><span class="mcn"><b>Minhas compras</b><small>5 ativas</small></span>${I('right')}</button>`;
const mk=(body,{cat=0,q='',card=true}={})=>page({head:topo(q),nav:'merc',body:[card?comprasCard:'',tabsM(cat),gap(12),body]});
/* Banner de anúncio ligado: mesmo banner do app, de ponta a ponta, sem mudança. */
const adHero=`<section class="hro" aria-label="Campanhas"><div class="bans"><div class="pic" role="img" aria-label="Pace It, gel energético sabor tropical" style="background-image:url(../img/campanha-tropical.webp)"></div></div><div class="dots"><button class="on" aria-label="Campanha 1 de 2"><i></i></button><button aria-label="Campanha 2 de 2"><i></i></button></div></section>`;
/* Segundo carrossel do Mercado, como no app: "Em destaque" (patrocinadas primeiro, depois as mais vendidas). Some quando vazio. */
const featured=`<div class="mkt"><div class="h2" style="padding-top:4px"><h2>Em destaque</h2><button>Ver tudo</button></div><div class="rail">${[ALL[0],ALL[2],ALL[1],ALL[5]].map((p,n)=>offer(n?p:[...p,'<span class="mbd"><em>Patrocinado</em></span>']).replace('<button>','<button class="best">')).join('')}</div>${gap(22)}</div>`;
const mkBanner=(dest=true)=>page({head:'',nav:'merc',body:[adHero,topo('','14px 16px 8px'),comprasCard,gap(6),tabsM(0),gap(10),dest?featured:'',grid(ALL)]}).replace('class="app kv zz"','class="app kv zz mh"');
const moreDots=`<div role="status" aria-label="Carregando mais" style="display:flex;justify-content:center;gap:6px;padding:2px 0 24px">${'<i style="width:7px;height:7px;border-radius:50%;background:var(--ink);opacity:.35"></i>'.repeat(3)}</div>`;
const fGroup=(t,list,sel=0)=>`<div><b style="display:block;margin:14px 0 8px;font-size:14px">${t}</b>${OF.chips(list,sel).replace('style="padding:0 16px"','style="padding:0;flex-wrap:wrap"')}</div>`;
const sortSheet=()=>sheet(mk(grid(ALL)),{title:'Filtros',body:[fGroup('Tipo',['Todos','Consultoria','Clube','Desafio']),fGroup('Ordenar por',['Relevância','Mais vendidos','Mais recentes','Menor preço','Maior preço']),fGroup('Preço',['Todos','Até R$ 50','R$ 50 a 100','Acima de R$ 100']),fGroup('Avaliação',['Todas','4 ou mais','4,5 ou mais'])],buttons:[btn('Ver resultados'),gap(10),btn('Limpar',{sec:true,dis:true})]});
const filtrado=(n,t)=>`<div class="count"><span>${t} · ${n} ofertas</span><button>Limpar</button></div>`;
const biz=body=>page({title:'Negócio',body});
const bizId=`<div style="display:flex;align-items:center;gap:13px;padding:8px 16px 0"><span class="av" style="border-radius:16px;width:64px;height:64px">SN</span><b style="flex:1;font:600 21px Sora,sans-serif">Studio Norte</b><span style="color:var(--on)" title="Negócio verificado" aria-label="Negócio verificado">${ic('badge')}</span></div>${text('Treino funcional, pilates e produtos para quem treina cedo.')}`;
/* Página pública do Negócio: a imagem do Negócio ocupa o topo, de borda a borda, com o nome sobre ela. */
const bizHero=(img)=>`<section ${img?'data-zoom':''} style="position:relative;aspect-ratio:1;flex:none;color:#fff;${img?`background:#0b0c0e url(../img/${img}) center/cover`:'background:radial-gradient(120% 90% at 20% 0%,#35c9aa,#2c6d8f 55%,#101820)'}">${img?'':'<span style="position:absolute;inset:0;display:grid;place-items:center;font:700 92px Sora,sans-serif;letter-spacing:-.04em;opacity:.9">SN</span>'}<span style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.45),rgba(0,0,0,0) 30%,rgba(0,0,0,0) 45%,rgba(0,0,0,.82))"></span><button aria-label="Voltar" style="position:absolute;left:14px;top:52px;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.92);color:#12151a">${ic('left')}</button><div style="position:absolute;left:18px;right:18px;bottom:18px"><b style="display:flex;align-items:center;gap:8px;font:700 30px/1.15 Sora,sans-serif;letter-spacing:-.03em">Studio Norte <span title="Negócio verificado" aria-label="Negócio verificado" style="display:inline-flex;color:#4ee0c2">${ic('badge')}</span></b><span style="display:block;margin-top:6px;font-size:14px;line-height:1.45;opacity:.92">Treino funcional, pilates e produtos para quem treina cedo.</span></div></section>`;
const bizPage=(body,img='bodybuilding.jpg')=>page({head:'',body:[bizHero(img),body]}).replace('class="app kv zz"','class="app kv zz mh"');
const bizBody=[h2('Suplementos'),grid(PRODS.slice(0,2)),h2('Outras ofertas'),grid(PRODS.slice(2)),more()];
const physCat=body=>page({title:'Produtos',right:cartIc,body});

/* ================= Produto e carrinho ================= */
const thumbSel=(f,n,on)=>`<button aria-label="Ver mídia ${n}" aria-pressed="${on}" style="width:56px;height:56px;border-radius:12px;${img(f)}border:2px solid ${on?'var(--g1)':'transparent'}"></button>`;
const prodBody=[media('nutrition-editorial.jpg',{ratio:'4/3'}),
 `<div style="display:flex;gap:8px;padding:10px 16px 0">${thumbSel('nutrition-editorial.jpg',1,true)}${thumbSel('diet.webp',2,false)}${thumbSel('training.webp',3,false)}</div>`,
 `<div style="padding:14px 16px 0"><small style="color:var(--mute);font-weight:600">Suplementos</small><h2 style="font:600 22px/1.25 Sora,sans-serif;margin:4px 0">Whey Baunilha 900 g</h2><small style="color:var(--mute)">Studio Norte</small><small style="display:block;color:var(--mute);margin-top:14px">Preço da oferta</small><b style="display:block;font:600 30px Sora,sans-serif">R$ 149,90</b></div>`,
 text('Proteína do soro do leite, 30 porções.',{mute:false}),text('Sabor baunilha, sem adição de açúcar. Misture uma medida em 200 ml de água ou leite.'),
 group('Avaliações',[row('4,8 · 26 avaliações')])];
const qty=`<label style="display:flex;align-items:center;justify-content:space-between;font:600 15px Manrope,sans-serif">Quantidade<input type="number" value="1" style="width:88px;height:44px;text-align:center;border:0;border-radius:14px;background:rgb(var(--w)/.07);color:var(--ink);font:600 16px Manrope,sans-serif"></label>`;
const prodFoot=[qty,btn('Adicionar ao carrinho',{icon:'cart'})];
const prod=()=>page({title:'Produto',right:cartIc,body:prodBody,foot:prodFoot});

const cartPage=(body,foot)=>page({title:'Carrinho',right:iconBtn('rcpt','Meus pedidos'),body,foot});
const line=(t,pic,q,price)=>`<div class="nitem"><div style="display:flex;gap:12px;align-items:center"><span style="width:72px;height:72px;border-radius:12px;flex:none;${img(pic)}"></span><span style="flex:1;min-width:0"><b style="display:block;font-size:15px;line-height:1.35">${t}</b><b style="display:block;font:600 17px Sora,sans-serif;margin-top:4px">${price}</b></span></div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px">${ib('Remover produto','trash','color:var(--red);margin-left:-12px')}<span style="display:flex;align-items:center;border-radius:22px;background:rgb(var(--w)/.07)">${ib('Diminuir quantidade','minus')}<b style="min-width:24px;text-align:center">${q}</b>${ib('Aumentar quantidade','plus')}</span></div></div>`;
const cartItems=()=>cartPage([steps(1),OF.items(line('Whey Baunilha 900 g','nutrition-editorial.jpg',1,'R$ 149,90'),line('Kit de elásticos','training.webp',2,'R$ 79,90'))],btn('Continuar'));
const delivery=ship=>cartPage([steps(2),h2('Entrega'),chips(['Receber','Retirar'],ship?0:1),
 flds(field('Nome de quem receberá','Marina Duarte'),field('Telefone','(11) 90000-0000',{type:'tel'}),ship?[field('Endereço completo','Rua das Palmeiras, 120'),field('Cidade','Campinas'),field('UF','SP'),field('CEP','13000000')].join(''):'')],
 [btn('Revisar pedido'),btn('Voltar',{sec:true})]);
const summary=[group('',[row('1 × Whey Baunilha 900 g',{v:'R$ 149,90',chevron:false}),row('2 × Kit de elásticos',{v:'R$ 159,80',chevron:false})]),
 group('',[row('Marina Duarte',{s:'Rua das Palmeiras, 120, Campinas, SP, 13000000',chevron:false})]),
 total([['Produtos','R$ 309,70'],['Frete','R$ 18,00'],['Total','R$ 327,70',1]])];
const review=(extra=[],foot=[btn('Ir para pagamento'),btn('Voltar',{sec:true})])=>cartPage([steps(3),summary,extra],foot);
const paidTop=`<div style="text-align:center;padding:20px 16px 0"><span style="display:grid;place-items:center;width:64px;height:64px;margin:0 auto;border-radius:50%;background:linear-gradient(135deg,var(--g1),var(--g2));color:#fff">${ic('check')}</span><b style="display:block;font:600 21px Sora,sans-serif;margin-top:12px">Pagamento confirmado</b></div>`;
const paid=()=>cartPage([paidTop,text('Pedido em separação',{center:true}),group('',[row('Nota fiscal vinculada',{icon:'file',chevron:false}),row('BR123456789BR',{icon:'box',chevron:false})]),pad(btn('Atualizar',{sec:true,icon:'undo'})),summary],btn('Meus pedidos'));

const paySheet=(body,buttons)=>sheet(review(),{title:'Pagamento',body,buttons});
const amount=v=>`<div style="display:flex;justify-content:space-between;align-items:center"><b style="font:600 24px Sora,sans-serif">${v}</b>${ib('Fechar','x')}</div>`;
const saved=`<div class="zb">${row('VISA •••• 4242',{icon:'card',s:'Vence 08/29',chevron:false,right:ic('check')})}${row('Usar outro cartão',{icon:'plus',chevron:false})}</div>`;
const cardForm=()=>flds(field('Número do cartão','',{ph:'1234 1234 1234 1234'}),`<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${field('Validade','',{ph:'MM/AA'})}${field('CVC','',{ph:'CVC'})}</div>`);
const orders=body=>page({title:'Meus pedidos',body});

/* ================= Compras ================= */
const buys=body=>page({title:'Minhas compras',body:[search('Buscar',{filter:true}),body]});
const buyRows=group('',[row('Plano de corrida 10 km',{img:'running.jpg',s:'Rafael Moura · Ativo'}),row('Consultoria mensal',{img:'training.webp',s:'Marina Duarte · Ativa'})]);
const detail=(body,foot)=>page({title:'Detalhe da compra',body,foot});
const head=(pic,t,by)=>`${media(pic,{ratio:'16/9'})}<div style="padding:12px 16px 0"><h2 style="font:600 21px Sora,sans-serif">${t}</h2><small style="color:var(--mute)">${by}</small></div>`;
const clube=head('protocol-editorial.jpg','Clube Treino em Casa','Rafael Moura');
const consHead=head('training.webp','Consultoria mensal','Marina Duarte');
const subDetail=()=>detail([clube,hero('Assinatura','R$ 49,90/mês','Renova em 12/01/2027'),pad(btn('Cancelar renovação',{del:true}))]);
const cons=extra=>detail([consHead,extra,group('Acompanhamento',[row('Formulários',{icon:'clip'}),row('Relatórios',{icon:'file'}),row('Encerrar consultoria',{icon:'x',red:true,chevron:false})])],btn('Falar com Marina Duarte'));
const notice=(icon,t,action='')=>`<div class="cbx" style="margin-top:14px;border:1px solid var(--line)"><div style="display:flex;gap:10px;align-items:flex-start"><span style="color:var(--red)">${ic(icon)}</span><span style="flex:1;font-size:14.5px;line-height:1.45">${t}</span></div>${action?`<div style="margin-top:10px">${btn(action,{sec:true})}</div>`:''}</div>`;
const proposal=()=>detail([consHead,hero('Proposta de renovação','<span style="font-size:22px">Aguardando resposta</span>','Proposta válida até 05/01/2027','<p style="margin-top:10px;font-size:14.5px;line-height:1.45">Mantive o mesmo valor para os próximos três meses.</p>')],[btn('Aceitar proposta'),btn('Recusar proposta',{sec:true})]);
const proto=open=>detail([head('protocol-editorial.jpg','Protocolo de sono','Marina Duarte'),group('Protocolos',[row('Rotina da noite',{icon:'list'}),row('Hábitos',{s:'4 Semanas',right:ic(open?'up':'down')}),open?[`<p style="padding:10px 14px;font-size:14px;color:var(--mute)">Reduza telas depois das 21h.</p>`,row('Apagar as luzes',{s:'22:00 · Quarto escuro e silencioso',chevron:false}),row('Leitura',{s:'21:30',chevron:false})].join(''):''])]);
const onlyPlay=body=>page({title:'Only Play',body});

/* ================= Avaliações ================= */
const revItem=(who,n,t,reply)=>`<div style="padding:14px 16px;border-bottom:1px solid var(--line)"><div style="display:flex;gap:10px;align-items:center"><span class="av" style="width:38px;height:38px;font-size:13px">${who.split(' ').map(w=>w[0]).join('')}</span><span style="flex:1"><b style="display:block;font-size:14.5px">${who}</b>${stars(n)}</span>${ib('Ações da avaliação','more')}</div><p style="margin-top:8px;font-size:15px;line-height:1.45">${t}</p>${reply?`<div style="margin-top:8px;padding:10px 12px;border-radius:12px;background:rgb(var(--w)/.06);font-size:14px"><b style="display:block;font-size:13px">Resposta do vendedor</b>${reply}</div>`:''}</div>`;
const revSum=`<div class="cbx" style="margin-top:8px;display:flex;align-items:center;gap:16px"><b style="font:600 34px Sora,sans-serif">4,8</b><span>${stars(5)}<small style="display:block;color:var(--mute)">26 avaliações</small></span></div>`;
const revPage=body=>page({head:bar('Avaliações<small style="display:block;font:500 12px Manrope,sans-serif;color:var(--mute)">Plano de corrida 10 km</small>'),body});
const revList=(extra=[])=>revPage([revSum,chipsLine(['Todas','5','4','3','Com comentário']),revItem('Bruno Lima',5,'Terminei as oito semanas e baixei meu tempo.','Que notícia boa, Bruno!'),revItem('Carla Reis',4,'Treinos claros. Queria mais alongamento.'),extra]);

/* ================= Checkout ================= */
const offerBase=page({title:'Detalhes',body:head('running.jpg','Plano de corrida 10 km','Rafael Moura')});
const stage=n=>`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;font-size:12px;font-weight:600">${['Pedido','Pagamento','Confirmação'].map((t,i)=>`<span style="color:${i<=n?'var(--ink)':'var(--mute)'}"><i style="display:block;height:4px;border-radius:2px;margin-bottom:6px;background:${i<=n?'linear-gradient(90deg,var(--g1),var(--g2))':'rgb(var(--w)/.12)'}"></i>${t}</span>`).join('')}</div>`;
const coHead=v=>`<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px"><span><b style="display:block;font-size:15px">Plano de corrida 10 km</b><b style="font:600 24px Sora,sans-serif">${v}</b></span>${ib('Fechar','x')}</div>`;
const coSheet=(body,buttons,n=1,v='R$ 89,00')=>sheet(offerBase,{body:[coHead(v),stage(n),body],buttons});
const methods=sel=>`<div style="display:flex;justify-content:center">${seg(['Pix','Cartão'],sel)}</div>`;
const errBox=t=>`<div role="alert" style="display:flex;gap:10px;padding:12px 14px;border-radius:14px;background:rgba(255,143,130,.1);font-size:14px;line-height:1.45"><span style="color:var(--red)">${ic('alert')}</span><span style="flex:1">${t}</span></div>`;
const qr=`<div style="width:180px;height:180px;margin:0 auto;padding:14px;border-radius:16px;background:#fff" role="img" aria-label="QR Code Pix"><div style="height:100%;background:repeating-conic-gradient(#111 0 25%,#fff 0 50%) 0 0/19px 19px"></div></div>`;
const pixCode=`<div style="padding:12px 14px;border-radius:14px;background:rgb(var(--w)/.07)"><small style="color:var(--mute);font-weight:600">Copia e cola PIX</small><p style="margin-top:4px;font-size:13px;word-break:break-all">00020126580014br.gov.bcb.pix0136exemplo-000000000000520400005303986540589.005802BR</p></div>`;
const free=`<div style="text-align:center;padding:10px 0"><span style="color:var(--on)">${ic('badge')}</span><b style="display:block;font:600 22px Sora,sans-serif">Grátis</b></div>`;
const clubBase=x=>page({title:'Detalhes',body:[clube,x]});

/* ================= Cartões e assinatura em atraso ================= */
const cardsPage=page({title:'Meus cartões',body:group('',[row('VISA •••• 4242',{icon:'card',s:'Vence 08/29'})]),foot:btn('Adicionar cartão')});
const overdue=()=>detail([clube,notice('card','Pagamento não confirmado. Você tem até 30/12 para regularizar.','Regularizar pagamento')]);

/* ================= Financeiro e coprodução ================= */
const fin=body=>page({title:'Financeiro',body});
const copro=(body,title='Coproduções',foot)=>page({title,body,foot});
const agreements=group('',[row('Método Base Forte',{s:'Rafael Moura · Em vigor'}),row('Desafio 30 dias',{s:'Marina Duarte · Aguardando aceites'})]);
const wallet=open=>[hero('Disponível','R$ 640,00','Em reserva · R$ 120,00'),
 open?[flds(field('Pix para o CPF cadastrado','',{ph:'0,00'})),pad(btn('Confirmar'))]:pad(btn('Solicitar saque',{sec:true})),
 group('Histórico',[OF.item('Solicitado · R$ 200,00',{sub:'20/12/2026 Em reserva',actions:[['Cancelar']]}).replace('<button class="">','<button style="color:var(--red)">'),row('Venda · R$ 44,50',{s:'18/12/2026',chevron:false}),row('Reembolso · R$ 44,50',{s:'11/12/2026',chevron:false})])];
const cover=`${media('training.webp',{ratio:'16/9'})}<div style="padding:12px 16px 0"><small style="color:var(--mute);font-weight:600">Rafael Moura<br>Produtor</small><h2 style="font:600 22px Sora,sans-serif;margin-top:6px">Método Base Forte</h2></div>`;
const ring=p=>`<div style="width:86px;height:86px;border-radius:50%;background:conic-gradient(var(--g1) ${p/2}%,var(--g2) ${p}%,rgb(var(--w)/.12) 0);display:grid;place-items:center;flex:none"><div style="width:68px;height:68px;border-radius:50%;background:var(--card);display:grid;place-items:center;font:600 16px Sora,sans-serif">${p}%</div></div>`;
const share=(status,exp='')=>`<div class="cbx" style="margin-top:14px;display:flex;align-items:center;gap:14px"><div style="flex:1"><small style="color:var(--mute)">Sua parte</small><b style="display:block;font:600 28px Sora,sans-serif">R$ 35,60</b><small style="display:block;color:var(--mute)">Líquido por venda · R$ 89,00</small><span class="zt" style="margin-top:8px">${status}</span></div>${ring(40)}</div>${exp?note(exp):''}`;
const calc=open=>group('',[row('Cálculo da sua parte',{s:'Simulação sobre o líquido informado',icon:'card',right:ic(open?'up':'down')}),open?[row('@rafaelmoura',{v:'60% ✓',chevron:false}),row('@marinaduarte',{v:'40%',chevron:false})].join(''):'',row('Vigência',{s:'Após todos os aceites · Sem data final',icon:'cal',chevron:false}),row('Condições do acordo',{icon:'file',right:ic(open?'up':'down')}),open?`<p style="padding:10px 14px;font-size:14px;color:var(--mute);line-height:1.45">Regras · Divisão após taxas e afiliados, sem frete. Reembolsos e contestações ajustam o saldo. Renovações mantêm a divisão da compra original.</p>`:'']);
const invite=(status,open,foot,title='Convite de coprodução',exp='Convite válido até 05/01/2027',extra='')=>copro([cover,share(status,exp),calc(open),extra],title,foot);
const manage=foot=>copro(group('',[row('Método Base Forte',{s:'Rafael Moura · Em vigor'})]),'Coprodução',foot);
const editor=period=>copro([text('Sua parte · 60%',{mute:false}),
 group('',[`<div class="zr"><span style="flex:1"><b>@marinaduarte</b></span><input value="40" aria-label="Percentual de @marinaduarte" style="flex:none;width:64px;height:40px;text-align:right;border:0;border-radius:12px;background:rgb(var(--w)/.07);padding:0 8px"><span style="flex:none">%</span>${ib('Remover','x')}</div>`]),
 flds(`<label>Usuário profissional<div class="search"><span>@</span><input aria-label="Usuário profissional" style="flex:1;min-width:0;margin:0;padding:0;background:none">${ib('Buscar','search')}</div></label>`),
 group('',[row('Vigência',{right:ic(period?'up':'down')}),period?[row('Início opcional',{v:'02/01/2027',right:ic('x')}),row('Fim opcional',{right:ic('cal')})].join(''):'']),note('A divisão atual continua até todos aceitarem.')],'Coprodução',btn('Enviar proposta'));
const calendar=`${OF.calHead('Janeiro 2027',{off:true})}<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center;font-size:14px">${['D','S','T','Q','Q','S','S'].map(d=>`<small style="color:var(--mute)">${d}</small>`).join('')}${'<span></span>'.repeat(5)}${Array.from({length:31},(_,i)=>`<button aria-pressed="${i===1}" style="display:grid;place-items:center;justify-self:center;width:36px;height:36px;border-radius:50%;${i===1?'background:#3b74a3;color:#fff':''}">${i+1}</button>`).join('')}</div>`;

/* ================= Explorar ================= */
const tabs5=sel=>tabs(['Conteúdo','Desafios','Comunidades','Pessoas','Lugares'],sel);
/* Como no app: busca no topo e as abas logo abaixo, sem título. A aba Lugares rola para aparecer. */
const expPage=(sel,body)=>page({head:`<div style="flex:none;padding-top:44px">${search('Buscar no OnlyFit',{filter:true})}${sel===4?tabs(['Comunidades','Pessoas','Lugares'],2):tabs5(sel)}</div>`,nav:'exp',body});
const exp=body=>expPage(0,body);
const dark=body=>`<div class="app kv zz" style="background:#000;color:#fff">${body}</div>${OF.CHROME().replace('class="status"','class="status" style="color:#fff"')}`;
const dbtn=t=>`<button style="min-height:48px;padding:0 24px;border-radius:24px;background:rgba(255,255,255,.14);color:#fff;font:600 15px Sora,sans-serif;margin-top:16px">${t}</button>`;
const backW=ib('Voltar','left','position:absolute;left:8px;top:52px;color:#fff;z-index:2');
const center=x=>`<div style="flex:1;display:grid;place-content:center;justify-items:center;text-align:center;padding:32px;gap:8px">${x}</div>`;

/* ================= Lugares ================= */
const places=body=>expPage(4,body);
const mapBox=(h=270)=>`<div style="position:relative;margin:8px 16px 0;height:${h}px;flex:none;border-radius:16px;overflow:hidden;background-color:var(--card);background-image:linear-gradient(38deg,transparent 46%,rgb(var(--w)/.12) 46% 49%,transparent 49%),linear-gradient(-52deg,transparent 60%,rgb(var(--w)/.1) 60% 63%,transparent 63%),repeating-linear-gradient(0deg,rgb(var(--w)/.05) 0 2px,transparent 2px 46px),repeating-linear-gradient(90deg,rgb(var(--w)/.05) 0 2px,transparent 2px 62px)">${[[24,30],[58,52],[72,22]].map(([x,y])=>`<span style="position:absolute;left:${x}%;top:${y}%;color:var(--g1)">${ic('pin')}</span>`).join('')}${ib('Minha localização','loc','position:absolute;right:10px;top:10px;border-radius:50%;background:var(--sheet)')}<small style="position:absolute;left:10px;bottom:6px;color:var(--mute)">Google</small></div>`;
const resHead=(t,loc)=>`<div style="display:flex;align-items:center;padding:14px 6px 0 16px"><b style="flex:1;font:600 17px Sora,sans-serif">${t}</b>${loc?ib('Minha localização','loc'):''}${ib('Minhas sugestões','hist')}${ib('Sugerir lugar','plus')}</div>`;
const portrait=(s,f)=>`<span style="width:${s}px;height:${s}px;border-radius:14px;flex:none;display:grid;place-items:center;color:var(--on);${f?img(f):'background:linear-gradient(135deg,rgba(44,180,152,.16),rgba(76,137,188,.16))'}">${f?'':ic('pin')}</span>`;
const placeRow=(n,meta,addr,f)=>`<button class="zr" style="text-align:left">${portrait(60,f)}<span style="flex:1;min-width:0"><b>${n}</b><small>${meta}</small><small>${addr}</small></span>${ic('right')}</button>`;
const list=group('',[placeRow('Studio Norte','★ 4,7 · 350 m · Academia','Rua das Palmeiras, 120','training.webp'),placeRow('Arena Sol','★ 4,5 · 1,2 km · Arena','Av. Central, 800'),placeRow('Parque das Águas','2,4 km · Parque','Alameda do Lago, s/n')]);
const lugares=()=>places([mapBox(),resHead('Perto de você'),list]);
const placeHead=full=>`<div style="display:flex;gap:14px;align-items:center;padding:12px 16px 0">${portrait(full?114:94,'training.webp')}<div style="flex:1;min-width:0"><b style="display:block;font:600 19px Sora,sans-serif">Studio Norte</b><small style="color:var(--mute)">Academia</small><small style="display:block;color:var(--on);font-weight:600;padding:10px 0">@studionorte ›</small></div>${full?ib('Denunciar lugar','flag','align-self:flex-start'):''}</div>`;
const placeInfo=(hours=true)=>group('',[row('Rua das Palmeiras, 120 · 350 m',{icon:'pin',chevron:false}),hours?row('Seg a sex, 6h às 22h',{icon:'clock',chevron:false}):'']);
const CHECKIN=[['Fazer check-in','mpin',1],['Como chegar','route']];
const placeBtns=acts(CHECKIN);
const preview=()=>sheet(lugares(),{body:[placeHead(false),placeInfo(),acts(CHECKIN,0),`<div class="zb">${row('Ver página do local')}</div>`]});
const pubTabs=sel=>tabs(['Oficial','Social'],sel);
const placePage=(extra,sel=0)=>page({title:'Local',body:[placeHead(true),`<div style="padding:8px 16px 0">${link('★ 4,7 (38) · Ver avaliações')}</div>`,text('Funcional, pilates e musculação com turmas pequenas.',{mute:false}),placeInfo(),group('',[row('Estrutura',{icon:'grid',right:ic('down')})]),placeBtns,pubTabs(sel),extra]});
const official=[`<div style="display:flex;gap:10px;align-items:center;padding:14px 16px 0">${portrait(40,'training.webp')}<span><b style="display:block;font-size:14.5px">Studio Norte</b><small style="color:var(--mute)">Equipe</small></span></div>`,text('Sala de força renovada.',{mute:false}),`<div style="display:flex;gap:8px;padding:10px 16px 0;overflow:hidden">${['training.webp','crossfit_female.webp'].map(f=>`<span style="width:220px;height:280px;flex:none;border-radius:16px;${img(f)}"></span>`).join('')}</div>`];
const postCard=rev=>`<div style="margin:14px 16px 0;border-radius:16px;overflow:hidden"><div style="height:340px;${img('crossfit_male.webp')}display:flex;align-items:flex-end;color:#fff;padding:12px"><b style="text-shadow:0 1px 4px #000">@brunolima · Treino das 7h</b></div></div>${rev?`<div style="display:flex;justify-content:flex-end;padding:0 10px">${ib('Solicitar retirada de marcação','more')}</div>`:''}`;
const social=rev=>page({title:'Local',body:[pubTabs(1),postCard(rev)]});

const sugForm=(extra='',{cat='Selecionar',addr='',name=''}={})=>[flds(field('Nome do lugar',name),select('Categoria',cat,{icon:'down'}),field('Endereço',addr)),`<small style="color:var(--mute);text-align:right">Google Maps</small>`,extra];
const sugBtns=(dis=true)=>[btn('Usar minha localização',{sec:true,icon:'loc'}),gap(10),btn('Enviar sugestão',{dis})];
const suggest=(body,buttons=sugBtns())=>sheet(lugares(),{title:'Sugerir lugar',body,buttons});
const filled={name:'Studio Leste',cat:'Academia',addr:'Rua das Palmeiras, 120'};
const hist=(sel,body)=>sheet(lugares(),{title:'Minhas sugestões',body:[seg(['Sugestões','Denúncias'],sel),body]});

const rvRow=(who,n,c,reply,dots=true)=>`<div style="padding:12px 0;border-bottom:1px solid var(--line)"><div style="display:flex;align-items:center;gap:8px"><span style="flex:1"><b style="display:block;font-size:14.5px">@${who}</b><small style="color:var(--mute)">12 de dez. de 2026</small></span>${dots?ib('Mais ações','more'):''}</div>${stars(n)}<p style="font-size:14.5px;margin-top:4px">${c}</p>${reply?`<div style="margin-top:8px;padding:10px 12px;border-radius:12px;background:rgb(var(--w)/.06);font-size:14px"><b style="display:block;font-size:13px">Resposta da empresa</b>${reply}</div>`:''}</div>`;
const rate=(n,open)=>`<div style="padding:14px;border-radius:16px;background:rgb(var(--w)/.06);text-align:center"><b style="font:600 16px Sora,sans-serif">Avalie o local</b><div class="stars">${[1,2,3,4,5].map(i=>`<button class="${i<=n?'on':''}" aria-label="Estrelas ${i}" aria-pressed="${i===n}" style="font-size:30px">${i<=n?'★':'☆'}</button>`).join('')}</div><button class="zr" style="text-align:left"><span style="flex:1">Adicionar comentário</span>${ic(open?'up':'down')}</button>${open?flds(textarea('','')):''}${btn('Enviar',{dis:!n})}</div>`;
const rows2=[rvRow('carlareis',5,'Sala ampla e professores atentos.','Obrigado, Carla!'),rvRow('brunolima',4,'Lota no fim da tarde.')].join('');
const rvSheet=({top=rate(0,false),body=rows2}={})=>sheet(placePage(official),{body:[`<div style="display:flex;align-items:center"><b style="flex:1;font:600 21px Sora,sans-serif">Avaliações</b>${ib('Fechar','x')}</div>`,top,select('Ordenar por','Mais recentes',{icon:'down'}),body]});
const rvOne=rvRow('brunolima',4,'Lota no fim da tarde.','',false);

const company=(x=[])=>page({title:'Negócio',body:[group('',[row('Meus locais',{icon:'pin',right:ic('up')})]),x]});
const hoursSheet=body=>sheet(company(),{title:'Horários para o filtro “Aberto agora”',body});
const dayRow=(d,a,b)=>`<div style="display:flex;align-items:center;gap:8px">${small(`${d} ▾`)}<span style="flex:1"></span>${small(a)}${small(b)}${ib('Excluir horário','trash','color:var(--red)')}</div>`;
const mode=(v,map)=>[flds(select('Como você atende?',v,{icon:'down'}),map?select('Adicionar um local ao mapa?',map,{icon:'down'}):''),map?note('Só os locais selecionados serão vinculados. O endereço fiscal não será publicado.'):''];
const linkBtn=`<i style="flex:none" aria-label="Vincular unidade">${ic('plus')}</i>`;
const unitRows=group('',[row('Studio Norte Centro',{s:'Rua das Palmeiras, 120'}),row('Studio Norte Lago',{s:'Alameda do Lago, 45',right:linkBtn})]);
const editUnit=(x=[])=>company([mode('Presencial','Sim'),search('Buscar local'),unitRows,group('',[row('Editar página oficial',{icon:'pen',right:ic('up')})]),x]);
const editForm=(extra='')=>[group('',[row('★ 4,7 (38) · Ver avaliações'),row('Horários para o filtro “Aberto agora”',{icon:'clock',right:ic('down')}),row('Seg a sex, 6h às 22h',{icon:'clock',right:link('Editar horário')}),row('Ver página do local',{icon:'ext'})]),
 media('training.webp',{ratio:'16/9'}),pad(btn('Foto do local',{sec:true,icon:'cam'})),
 flds(textarea('Descrição','Funcional, pilates e musculação com turmas pequenas.'),textarea('Estrutura','Sala de força, vestiário e estacionamento.')),
 `<div style="display:flex;gap:8px;padding:0 16px">${['training.webp','crossfit_female.webp'].map(f=>`<span style="width:110px;height:130px;border-radius:12px;${img(f)}"></span>`).join('')}</div>`,
 flds(field('Legenda sem links','Sala de força renovada.')),`<div style="display:flex;justify-content:flex-end;padding:0 10px">${ib('Remover','trash','color:var(--red)')}</div>`,
 pad(btn('Adicionar fotos',{sec:true,icon:'plus'})),extra,pad(btn('Salvar'))];
const claimBase=x=>page({title:'Local',body:[placeHead(true),placeInfo(false),pad(btn('Como chegar',{sec:true,icon:'route'})),x]});
const PROOF='Como você comprova que representa este lugar?';
const profileBase=page({title:'@studionorte',body:`<div style="text-align:center;padding-top:12px"><span class="av" style="margin:0 auto">SN</span><b style="display:block;margin:10px 0;font:600 19px Sora,sans-serif">Studio Norte</b>${small('Unidades')}</div>`});

/* ================= Embaixadores, notificações ================= */
const net=body=>page({title:'Rede de Embaixadores',body});
const pros=body=>page({title:'Profissionais da rede',body});
const tune=iconBtn('filter','Notificações de ultrapassagem');
const upd=(sel,body,right='')=>page({title:'Atualizações',right,body:[tabs(['Mensagens','Notificações'],sel),body]});
const nRow=(av,t,d,when,isNew)=>row(t,{av,s:`${d?d+'<br>':''}${when}`,right:isNew?'<i style="width:9px;height:9px;border-radius:50%;background:var(--g1);flex:none" aria-label="Nova"></i>':ic('right')});
const ntfList=group('',[nRow('BL','Bruno Lima curtiu sua publicação','','5 min',true),nRow('CR','Carla Reis comentou','“Que treino!”','2 h',true),nRow('MD','Marina Duarte é seu novo contrato','','1 d')]);
const notifs=body=>upd(1,body,tune);

/* ================= Mensagens ================= */
const av=(t,s=48)=>`<span class="av" style="width:${s}px;height:${s}px;font-size:${Math.round(s/3)}px">${t}</span>`;
const inboxTop=(filter=0,q='')=>[search('Pesquisar por nome ou mensagem',{value:q}),chipsLine(['Todas','Meus profissionais','Meus leads','Minhas conexões'],filter)];
const inbox=(body,{filter=0,q='',hint=''}={})=>page({title:'Mensagens',right:iconBtn('pen','Nova conversa'),body:[inboxTop(filter,q),hint?note(hint):'',body]});
const conv=(i,n,p,when,{unread,pro}={})=>`<button class="zr" style="text-align:left">${av(i)}<span style="flex:1;min-width:0"><b>${n} ${pro?`<span style="color:var(--on)" aria-label="Contratado">${ic('badge')}</span>`:''}</b><small style="${unread?'color:var(--ink);font-weight:600':''}">${unread?'<i style="display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--on);margin-right:6px;vertical-align:2px"></i>':''}${p}</small></span><u>${when}</u></button>`;
const convMd=conv('MD','Marina Duarte','Ajustei o treino de quinta.','14:05',{unread:1,pro:1});
const convs=group('',[convMd,conv('BL','Bruno Lima','Foto','ontem'),conv('SN','Studio Norte','Sua vaga está confirmada.','seg')]);
const ibx=()=>inbox(convs);
const mark=t=>`<span style="color:var(--on);font-weight:700">${t}</span>`;
const recip=(sel,body)=>sheet(ibx(),{title:'Nova conversa',body:[seg(['Seguindo','Pessoas'],sel),`<div class="search">${ic('search')}<input placeholder="Buscar seguidos"></div>`,body]});

const chatHead=`<div class="kbar">${ib('Voltar','left')}${av('MD',36)}<b style="margin-left:8px">Marina Duarte<small style="display:block;font:500 12px Manrope,sans-serif;color:var(--on)">Profissional verificado</small></b></div>`;
const composer=(mid='',{val='',state='mic'}={})=>`<div style="flex:none;border-top:1px solid var(--line);padding:8px 10px 26px">${mid}<div style="display:flex;align-items:flex-end;gap:8px">${ib('Anexar mídia','dimg','height:48px')}<div style="flex:1;min-height:48px;display:flex;align-items:center;padding:0 14px;border-radius:24px;background:rgb(var(--w)/.07);font-size:15px;color:${val?'var(--ink)':'var(--mute)'}">${val||'Mensagem…'}</div><button aria-label="${state==='mic'?'Gravar áudio':'Enviar'}" ${state==='busy'?'disabled':''} style="width:48px;height:48px;border-radius:50%;flex:none;display:grid;place-items:center;background:${state==='send'?'linear-gradient(90deg,var(--g1),var(--g2))':'rgb(var(--w)/.07)'};color:${state==='send'?'#fff':'var(--ink)'}">${state==='busy'?'<span class="kspin" style="width:20px;height:20px"></span>':ic(state==='mic'?'dmic':'send')}</button></div></div>`;
const chat=(body,foot=composer())=>`<div class="app kv zz">${chatHead}<div class="scroll" style="display:flex;flex-direction:column;gap:6px;padding:8px 12px 16px">${body}</div>${foot}</div>${OF.CHROME()}`;
const day=t=>`<small style="align-self:center;margin:8px 0;color:var(--mute);font-weight:600">${t}</small>`;
const bub=(me,c,time,{p='10px 14px',plain}={})=>`<div style="align-self:${me?'flex-end':'flex-start'};max-width:78%;flex:none;padding:${plain?'0':p};border-radius:20px 20px ${me?'6px 20px':'20px 6px'};${plain?'':me?'background:#3b74a3;color:#fff;':'background:var(--card2);box-shadow:inset 0 0 0 1px var(--line);'}font-size:15px;line-height:1.4">${c}${time?`<small style="display:block;text-align:right;font-size:11px;opacity:${me?1:.7};margin-top:2px">${time}</small>`:''}</div>`;
/* Miniatura de foto ou vídeo: sem ícone de play. */
const thumb=f=>`<div style="width:240px;height:230px;border-radius:16px;${img(f)}"></div>`;
const voice=(me,playing)=>bub(me,`<div style="display:flex;align-items:center;gap:10px;width:220px"><button aria-label="${playing?'Pausar':'Reproduzir'}" style="width:36px;height:36px;border-radius:50%;flex:none;display:grid;place-items:center;background:${me?'rgba(255,255,255,.2)':'rgb(var(--w)/.1)'};color:inherit">${ic(playing?'pause':'play')}</button><span style="flex:1;height:6px;border-radius:3px;background:${me?'rgba(255,255,255,.28)':'rgb(var(--w)/.14)'}"><i style="display:block;height:100%;width:${playing?45:2}%;border-radius:3px;background:${me?'#fff':'var(--g1)'}"></i></span><small>${playing?'0:07':'0:16'}</small></div>`,'14:07');
const msgs=[day('HOJE, 14:00'),bub(0,'Oi! Como foi o treino de ontem?','14:00'),bub(1,'Fechei todas as séries. Subi 5 kg no agachamento.','14:03'),bub(0,'Ótimo. Ajustei o treino de quinta.','14:05')].join('');
const chatOk=()=>chat(msgs);
const shared=inner=>`<div style="width:250px;border-radius:20px;overflow:hidden;background:var(--card);border:1px solid var(--line)">${inner}</div>`;
const sharedPost=(who,title,pic)=>chat(msgs+bub(0,shared(`<div style="display:flex;gap:10px;align-items:center;padding:12px">${av(who.replace('@','')[0].toUpperCase(),32)}<span style="flex:1"><b style="display:block;font-size:14px">${who}</b><small style="color:var(--mute);font-size:12px">Publicação compartilhada</small></span>${ic('ext')}</div><div style="height:240px;${img(pic)}"></div><div style="padding:12px"><p style="font-size:14px">${title}</p><div style="display:flex;justify-content:space-between;margin-top:8px;font-size:13px"><b style="color:var(--on)">Ver publicação</b><small style="color:var(--mute)">14:08</small></div></div>`),'',{plain:1}));
const recBar=(label,red)=>`<div style="display:flex;align-items:center;gap:10px;padding:14px 16px 34px;border-top:1px solid var(--line)"><i style="width:10px;height:10px;border-radius:50%;background:var(--red)"></i><b>0:07</b><span style="flex:1;text-align:center;color:var(--mute);font-size:14px">${label}</span><span style="${red?'color:var(--red)':''}">${ic('trash')}</span></div>`;
const videoScreen=(mid,ready)=>dark(`${ib('Fechar','x','position:absolute;left:4px;top:52px;color:#fff;z-index:2')}${mid}${ready?`<div style="padding:0 20px 34px"><b style="display:block;font:600 17px Sora,sans-serif;margin-bottom:10px">Vídeo de Marina Duarte</b><span style="display:block;height:4px;border-radius:2px;background:rgba(255,255,255,.25)"><i style="display:block;width:35%;height:100%;background:#fff"></i></span></div>`:''}`);

/* ================= Aquisição ================= */
const home=page({title:'Feed',back:false,nav:'home',body:media('crossfit_female.webp',{ratio:'4/5'})});

OF.area({id:'mercado',title:'Mercado, mensagens e lugares',groups:[
{g:'Mercado: vitrine',s:[
 ['mercado-banner','Com banner e destaques','market/market_screen.dart:530',()=>mkBanner()],
 ['mercado-banner-sem-destaque','Com banner, sem destaques','market/market_screen.dart:530',()=>mkBanner(false)],
 ['mercado-sem-banner','Sem banner, com destaques','market/market_screen.dart:530',()=>mk([featured,grid(ALL)])],
 ['mercado-sem-carrossel','Sem banner e sem destaques','market/market_screen.dart:530',()=>mk(grid(ALL))],
 ['mercado-carregando','Mercado carregando','market/market_screen.dart:530',()=>mk(skelGrid())],
 ['mercado-erro','Mercado: erro','market/market_screen.dart:540',()=>mk(fail('Algo deu errado. Tente novamente.'))],
 ['mercado-ver-mais','Mercado: rolagem contínua','market/market_screen.dart:560',()=>mk([grid(ALL),moreDots],{card:false})],
 ['mais-vendidos','Mercado: resultado com filtro','market/market_category_listing_screen.dart:18',()=>mk([filtrado(6,'Mais vendidos'),grid(ALL)],{card:false})],
 ['categoria','Mercado: categoria escolhida','market/market_category_listing_screen.dart:18',()=>mk([grid(TREINOS),moreDots],{cat:1})],
 ['categoria-carregando','Categoria carregando','market/market_category_listing_screen.dart:43',()=>mk(skelGrid(),{cat:1})],
 ['categoria-erro','Categoria: erro','market/market_category_listing_screen.dart:46',()=>mk(fail('Algo deu errado. Tente novamente.'),{cat:1})],
 ['categoria-vazia','Categoria sem produto','market/market_category_listing_screen.dart:70',()=>mk(empty('Nenhum produto encontrado'),{cat:1})],
 ['ordenar','Mercado: filtros','market/market_sort_sheet.dart:78',sortSheet],
 ['destaques','Produtos em destaque','market/promoted_products_screen.dart:12',()=>mk([filtrado(4,'Em destaque'),grid(ALL.slice(0,4).map(p=>[...p,'<span class="mbd"><em>Patrocinado</em></span>']))])],
 ['destaques-carregando','Destaques carregando','market/promoted_products_screen.dart:25',()=>mk(skelGrid())],
 ['destaques-erro','Destaques: erro','market/promoted_products_screen.dart:27',()=>mk(fail('Algo deu errado. Tente novamente.'))],
 ['destaques-vazio','Destaques: nenhum','market/promoted_products_screen.dart:40',()=>mk(empty('Nenhum destaque ativo'))],
 ['negocio','Página pública do Negócio','market/public_business_catalog_screen.dart:20',()=>bizPage(bizBody)],
 ['negocio-sem-imagem','Página do Negócio sem imagem','market/public_business_catalog_screen.dart:20',()=>bizPage(bizBody,'')],
 ['negocio-carregando','Negócio carregando','market/public_business_catalog_screen.dart:42',()=>biz(skel(4,90))],
 ['negocio-indisponivel','Negócio indisponível','market/public_business_catalog_screen.dart:50',()=>biz(empty('Este negócio não está disponível.'))],
 ['negocio-vazio','Negócio sem ofertas','market/public_business_catalog_screen.dart:85',()=>bizPage(empty('Nenhuma oferta'))],
 ['negocio-erro','Negócio: erro','market/public_business_catalog_screen.dart:240',()=>biz(fail('Algo deu errado. Tente novamente.'))],
 ['catalogo-fisico','Produtos da oferta','market/physical_offer_catalog_screen.dart:13',()=>physCat([grid(PRODS.slice(0,2)),more()])],
 ['catalogo-fisico-carregando','Produtos da oferta carregando','market/physical_offer_catalog_screen.dart:37',()=>physCat(skelGrid())],
 ['catalogo-fisico-vazio','Produtos da oferta: nenhum','market/physical_offer_catalog_screen.dart:66',()=>physCat(empty('Nenhum produto encontrado'))],
 ['catalogo-fisico-erro','Produtos da oferta: erro','market/physical_offer_catalog_screen.dart:39',()=>physCat(fail('Algo deu errado. Tente novamente.'))],
]},
{g:'Produto e carrinho',s:[
 ['produto','Produto','market/physical_product_detail_screen.dart:25',prod],
 ['produto-adicionado','Produto: adicionado ao carrinho','market/physical_product_detail_screen.dart:58',()=>toast(prod(),'<span style="display:flex;justify-content:space-between">Adicionado ao carrinho <b style="color:var(--on)">Ver carrinho</b></span>')],
 ['produto-esgotado','Produto esgotado','market/physical_product_detail_screen.dart:260',()=>page({title:'Produto',right:cartIc,body:prodBody,foot:[qty,btn('Esgotado',{dis:true,icon:'cart'})]})],
 ['produto-carregando','Produto carregando','market/physical_product_detail_screen.dart:95',()=>page({title:'Produto',body:[skel(1,360),skel(3,54)]})],
 ['produto-indisponivel','Produto indisponível','market/physical_product_detail_screen.dart:103',()=>page({title:'Produto',body:fail('Produto indisponível.')})],
 ['produto-erro','Produto: erro','market/physical_product_detail_screen.dart:99',()=>page({title:'Produto',body:fail('Algo deu errado. Tente novamente.')})],
 ['carrinho','Carrinho com itens','market/physical_cart_screen.dart:506',cartItems],
 ['carrinho-vazio','Carrinho vazio','market/physical_cart_screen.dart:440',()=>cartPage(empty('Seu carrinho está vazio'))],
 ['carrinho-carregando','Carrinho carregando','market/physical_cart_screen.dart:438',()=>cartPage(skel(3,120))],
 ['entrega-receber','Entrega: Receber','market/physical_cart_screen.dart:509',()=>delivery(true)],
 ['entrega-retirar','Entrega: Retirar','market/physical_cart_screen.dart:520',()=>delivery(false)],
 ['revisar','Revisar pedido','market/physical_cart_screen.dart:563',()=>review()],
 ['reservando','Reservando estoque','market/physical_cart_screen.dart:640',()=>review(spin('Reservando estoque'),btn('Voltar',{sec:true}))],
 ['loja-revisar','A loja precisa revisar','market/physical_cart_screen.dart:645',()=>review(notice('store','A loja precisa revisar este pedido.'),[btn('Tentar novamente'),btn('Voltar',{sec:true})])],
 ['reserva-indisponivel','Reserva indisponível','market/physical_cart_screen.dart:625',()=>review(notice('box','Reserva indisponível'),btn('Voltar',{sec:true}))],
 ['pagamento-nao-confirmado','Pagamento não confirmado','market/physical_cart_screen.dart:632',()=>review(notice('card','Pagamento não confirmado.'),btn('Voltar',{sec:true}))],
 ['pedido-erro','Pedido com erro e nova tentativa','market/physical_cart_screen.dart:695',()=>review(note('Algo deu errado. Tente novamente.',true),[btn('Tentar novamente'),btn('Voltar',{sec:true})])],
 ['carrinho-cpf','Cadastre seu CPF','market/physical_cart_screen.dart:706',()=>review('',[btn('Cadastre seu CPF para continuar.'),btn('Voltar',{sec:true})])],
 ['pago','Pagamento confirmado com andamento','market/physical_cart_screen.dart:455',paid],
 ['pago-dialogo','Aviso Pagamento confirmado','market/physical_cart_screen.dart:265',()=>dlg(paid(),{title:'Pagamento confirmado',text:'1 × Whey Baunilha 900 g<br>2 × Kit de elásticos',actions:[['OK']]})],
 ['pagamento-escolha','Folha de pagamento: Pix ou cartão','market/physical_cart_payment_sheet.dart:300',()=>paySheet('',[btn('Pix'),gap(10),btn('Cartão',{sec:true})])],
 ['pagamento-cartao','Folha de pagamento: cartão','market/physical_cart_payment_sheet.dart:280',()=>paySheet([amount('R$ 327,70'),cardForm()],btn('Ir para pagamento'))],
 ['pagamento-salvo','Folha de pagamento: cartão salvo','market/physical_cart_payment_sheet.dart:285',()=>paySheet([amount('R$ 327,70'),saved],btn('Pagar com VISA •••• 4242'))],
 ['pagamento-carregando','Folha de pagamento carregando','market/physical_cart_payment_sheet.dart:276',()=>paySheet(spin(),'')],
 ['pagamento-erro','Folha de pagamento: falhou','market/physical_cart_payment_sheet.dart:270',()=>paySheet([amount('R$ 327,70'),errBox('Pagamento não confirmado.'),cardForm()],btn('Ir para pagamento'))],
 ['pedidos','Meus pedidos','market/physical_cart_orders_screen.dart:15',()=>orders([group('',[row('Studio Norte',{s:'Pagamento confirmado',v:'R$ 327,70'}),row('Arena Sol',{s:'Pagamento pendente',v:'R$ 89,90'}),row('Studio Norte',{s:'Reserva indisponível',v:'R$ 149,90'})]),more()])],
 ['pedidos-vazio','Meus pedidos: vazio','market/physical_cart_orders_screen.dart:75',()=>orders(empty('Seu carrinho está vazio'))],
 ['pedidos-carregando','Meus pedidos carregando','market/physical_cart_orders_screen.dart:100',()=>orders(skel(4))],
 ['pedidos-erro','Meus pedidos: erro','market/physical_cart_orders_screen.dart:96',()=>orders(fail('Algo deu errado. Tente novamente.'))],
]},
{g:'Minhas compras',s:[
 ['compras-carregando','Minhas compras carregando','market/my_purchases.dart:349',()=>buys(skel(4))],
 ['compras-erro','Minhas compras: erro','market/my_purchases.dart:352',()=>buys(fail('Algo deu errado. Tente novamente.'))],
 ['compras-parcial','Minhas compras: lista incompleta','market/my_purchases.dart:390',()=>buys([buyRows,more('Tentar novamente')])],
 ['cancelar-agora','Cancelar agora?','market/purchase_detail_screen.dart:1169',()=>confirm(subDetail(),{title:'Cancelar agora?',text:'O acesso será encerrado imediatamente e não haverá novas cobranças. O cancelamento não gera estorno automático do valor já pago.',ok:'Cancelar agora',cancel:'Manter assinatura'})],
 ['cancelada-aviso','Assinatura cancelada','market/purchase_detail_screen.dart:1205',()=>toast(detail([clube,hero('Assinatura','R$ 49,90/mês','Cancelada · acesso encerrado')]),'Assinatura cancelada e acesso encerrado.')],
 ['apple-pedido','Pedido enviado à Apple','market/purchase_detail_screen.dart:1198',()=>toast(subDetail(),'Pedido enviado à Apple. O acesso segue até 12/01/2027.')],
 ['consultoria-atraso','Consultoria: pagamento em atraso','market/purchase_consultancy_view.dart:204',()=>cons(notice('card','Pagamento não confirmado. Você tem até 30/12 para regularizar.'))],
 ['consultoria-indisponivel','Consultoria indisponível','market/purchase_consultancy_view.dart:215',()=>cons(notice('lock','O acesso a esta consultoria está temporariamente indisponível.'))],
 ['consultoria-cobrar','Consultoria: profissional não falou','market/purchase_consultancy_view.dart:225',()=>cons(notice('chat','Marina Duarte ainda não falou com você.','Cobrar'))],
 ['consultoria-encerrada','Consultoria encerrada','market/purchase_consultancy_view.dart:85',()=>detail([consHead,group('Acompanhamento',[row('Encerrada em',{v:'10/12/2026',chevron:false}),row('Motivo',{v:'Encerrada pelo aluno',chevron:false}),row('Cancelamento da cobrança',{s:'Em processamento automático',chevron:false}),row('Formulários',{icon:'clip'}),row('Relatórios',{icon:'file'})])])],
 ['proposta','Proposta de renovação','market/purchase_detail_screen.dart:646',proposal],
 ['proposta-recusar','Recusar proposta','market/purchase_detail_screen.dart:805',()=>confirm(proposal(),{title:'Recusar proposta',text:'A recusa mantém o acesso atual nas condições do contrato.',ok:'Recusar proposta',cancel:'Cancelar'})],
 ['proposta-erro','Proposta: resposta não registrada','market/purchase_detail_screen.dart:848',()=>toast(proposal(),'Não foi possível registrar a resposta. Tente novamente.')],
 ['recomecar','Recomeçar a compra (Apple)','market/purchase_detail_screen.dart:883',()=>confirm(subDetail(),{text:'Recomece pela App Store. A compra pendente expira automaticamente.',ok:'Recomeçar a compra',del:false,cancel:'Fechar'})],
 ['protocolos','Protocolos da compra','market/purchased_protocol_builder_section.dart:70',()=>proto(false)],
 ['protocolos-habitos','Protocolos: hábitos abertos','market/purchased_protocol_builder_section.dart:120',()=>proto(true)],
 ['protocolos-erro','Protocolos: erro ao abrir','market/purchased_protocol_builder_section.dart:60',()=>toast(proto(false),'Não foi possível concluir. Confira a conexão e tente novamente.')],
 ['onlyplay-carregando','Only Play do protocolo carregando','market/purchased_protocol_builder_section.dart:170',()=>onlyPlay(spin())],
 ['onlyplay-erro','Only Play do protocolo: erro','market/purchased_protocol_builder_section.dart:173',()=>onlyPlay(fail('Não foi possível concluir. Confira a conexão e tente novamente.'))],
 ['compra-indisponivel','Detalhe da compra indisponível','market/purchase_detail_screen.dart:1743',()=>detail([empty('Algo deu errado. Tente novamente.'),pad(btn('Tentar novamente',{icon:'undo'}),gap(10),btn('Ver minhas compras',{sec:true}))])],
]},
{g:'Avaliações',s:[
 ['avaliacao-menu','Ações da avaliação','market/offering_reviews.dart:1269',()=>menu(revList(),'Ações da avaliação',[['Denunciar spam','flag'],['Denunciar abuso','flag'],['Denunciar fraude','flag'],['Denunciar privacidade','flag'],['Denunciar outro motivo','flag']])],
 ['avaliacao-menu-vendedor','Ações da avaliação (vendedor)','market/offering_reviews.dart:1340',()=>menu(revList(),'Ações da avaliação',[['Responder','chat'],['Excluir resposta','trash',true]])],
 ['avaliacao-responder','Responder avaliação','market/offering_reviews.dart:1635',()=>sheet(revList(),{title:'Responder',body:flds(textarea('','')),buttons:btn('Enviar resposta',{dis:true})})],
 ['avaliacao-responder-erro','Responder: falha no envio','market/offering_reviews.dart:1690',()=>sheet(revList(),{title:'Responder',body:[flds(textarea('','Obrigado pelo retorno!')),note('Não foi possível enviar (commerce.review_reply_failed).',true)],buttons:btn('Enviar resposta')})],
 ['avaliacao-excluir-resposta','Excluir resposta','market/offering_reviews.dart:1284',()=>confirm(revList(),{title:'Excluir resposta',ok:'Excluir resposta',cancel:'Cancelar'})],
 ['avaliacao-denuncia-ok','Denúncia enviada','market/offering_reviews.dart:1310',()=>toast(revList(),'Denúncia enviada.')],
 ['avaliacao-denuncia-erro','Denúncia não enviada','market/offering_reviews.dart:1320',()=>toast(revList(),'Não foi possível enviar (social.report_failed).')],
 ['avaliacoes-carregando','Avaliações carregando','market/offering_reviews.dart:461',()=>revPage(skel(4,90))],
 ['avaliacoes-indisponivel','Avaliações: conteúdo indisponível','market/offering_reviews.dart:391',()=>page({title:'Detalhes',body:empty('Este conteúdo não está disponível.')})],
 ['avaliacoes-erro','Avaliações: erro','market/offering_reviews.dart:459',()=>revPage(fail('Algo deu errado. Tente novamente.'))],
 ['avaliacoes-vazio','Avaliações: ainda sem','market/offering_reviews.dart:465',()=>revPage(empty('Ainda sem avaliações'))],
 ['avaliacoes-mais','Avaliações: carregar mais','market/offering_reviews.dart:520',()=>revList(more('Carregar mais'))],
 ['avaliacoes-mais-erro','Avaliações: falha ao carregar mais','market/offering_reviews.dart:510',()=>revList([note('Algo deu errado. Tente novamente.',true),more('Tentar novamente')])],
]},
{g:'Pós-compra e checkout',s:[
 ['confirmado-liberando','Pagamento confirmado: liberando','market/purchase_confirmation_screen.dart:86',()=>page({body:[pad(stage(2)),paidTop,text('Plano de corrida 10 km',{center:true}),spin()],foot:btn('Minhas compras',{sec:true})})],
 ['confirmado-erro','Pagamento confirmado: erro','market/purchase_confirmation_screen.dart:88',()=>page({body:[pad(stage(2)),paidTop,text('Plano de corrida 10 km',{center:true}),text('Algo deu errado. Tente novamente.',{center:true})],foot:btn('Minhas compras',{sec:true})})],
 ['pix-gerado','Pix gerado','payments/checkout_sheet.dart:1041',()=>coSheet([methods(0),qr,pixCode,note('Pague antes do vencimento indicado no QR Code.')],btn('Copiar PIX',{icon:'copy'}))],
 ['pix-copiado','Pix: código copiado','payments/checkout_sheet.dart:1070',()=>coSheet([methods(0),qr,pixCode,note('A confirmação pode levar alguns segundos.')],btn('Copiado',{icon:'check'}))],
 ['pix-gerando','Pix: gerando cobrança','payments/checkout_sheet.dart:1063',()=>coSheet([methods(0),spin('Gerando cobrança…')],'')],
 ['gratis-obter','Checkout gratuito','payments/checkout_sheet.dart:923',()=>coSheet(free,btn('Obter gratuitamente',{icon:'check'}),0,'Grátis')],
 ['gratis-assinar','Assinatura gratuita','payments/checkout_sheet.dart:940',()=>coSheet(free,btn('Assinar gratuitamente',{icon:'check'}),0,'Grátis')],
 ['gratis-confirmando','Checkout gratuito confirmando','payments/checkout_sheet.dart:936',()=>coSheet(free,btn('Confirmando…',{dis:true}),0,'Grátis')],
 ['checkout-carregando','Checkout carregando','payments/checkout_sheet.dart:800',()=>coSheet(spin(),'',0)],
 ['checkout-escolher','Checkout: escolha como pagar','payments/checkout_sheet.dart:815',()=>coSheet([methods(-1),note('Escolha como pagar')],'',0)],
 ['checkout-erro','Checkout: erro','payments/checkout_sheet.dart:835',()=>coSheet(errBox('Algo deu errado. Tente novamente.'),btn('Tentar novamente',{sec:true,icon:'undo'}),0)],
 ['checkout-moeda','Checkout: moeda indisponível','payments/checkout_sheet.dart:735',()=>coSheet(errBox('Venda indisponível nesta moeda no momento.'),btn('Tentar novamente',{sec:true,icon:'undo'}),0)],
 ['checkout-falhou','Checkout: pagamento falhou','payments/checkout_sheet.dart:875',()=>coSheet([methods(1),cardForm(),note('O pagamento falhou. Revise os dados e tente novamente.',true)],btn('Ir para pagamento'))],
 ['checkout-sessao','Checkout: sessão expirada','payments/checkout_sheet.dart:758',()=>sheet(offerBase,{body:[`<div style="display:flex;justify-content:flex-end">${ib('Fechar','x')}</div>`,empty('Sua sessão expirou. Entre novamente.')]})],
 ['oferta-extra','Oferta extra depois da compra','payments/post_purchase_offers.dart:142',()=>sheet(offerBase,{body:[media('nutrition-editorial.jpg',{ratio:'16/9'}),`<b style="font:600 17px Sora,sans-serif">Guia de alimentação do corredor</b><span style="color:var(--mute)">O que comer antes e depois do treino.</span><b style="font:600 22px Sora,sans-serif">R$ 29,90</b>`],buttons:[btn('Adicionar'),gap(10),btn('Agora não',{sec:true})]})],
 ['clube-assinado','Botão Assinado','payments/club_access_gate.dart:60',()=>clubBase(pad(btn('Assinado',{icon:'check'})))],
 ['clube-erro','Acesso ao Clube: erro','payments/club_access_gate.dart:45',()=>clubBase([text('Algo deu errado. Tente novamente.',{center:true}),pad(btn('Tentar novamente',{sec:true}))])],
]},
{g:'Cartões e assinatura em atraso',s:[
 ['adicionar-cartao','Adicionar cartão','payments/saved_cards_screen.dart:178',()=>sheet(cardsPage,{title:'Adicionar cartão',body:cardForm(),buttons:btn('Salvar cartão',{icon:'lock'})})],
 ['adicionar-cartao-erro','Adicionar cartão: falha','payments/saved_cards_screen.dart:235',()=>sheet(cardsPage,{title:'Adicionar cartão',body:[cardForm(),note('Não foi possível salvar o cartão. Tente de novo.',true)],buttons:btn('Salvar cartão',{icon:'lock'})})],
 ['atraso-faixa','Pagamento não confirmado / Regularizar','payments/overdue_subscription_banner.dart:106',overdue],
 ['atraso-pix','Pague o Pix para regularizar','payments/overdue_subscription_banner.dart:154',()=>sheet(overdue(),{title:'Pague o Pix para regularizar',body:[qr,pixCode],buttons:btn('Copiar código Pix',{icon:'copy'})})],
 ['atraso-pix-copiado','Pix de regularização copiado','payments/overdue_subscription_banner.dart:200',()=>sheet(overdue(),{title:'Pague o Pix para regularizar',body:[qr,pixCode],buttons:btn('Código copiado',{icon:'check'})})],
 ['atraso-banco','Confirme o pagamento com seu banco','payments/overdue_subscription_banner.dart:212',()=>sheet(overdue(),{title:'Confirme o pagamento com seu banco',body:`<div style="height:300px;border-radius:16px;display:grid;place-items:center;background:rgb(var(--w)/.05)"><span class="kspin" role="progressbar" aria-label="Carregando"></span></div>`})],
 ['atraso-enviado','Regularização enviada','payments/overdue_subscription_banner.dart:88',()=>toast(overdue(),'Pagamento enviado. A confirmação chega em instantes.')],
 ['atraso-recusado','Regularização recusada','payments/overdue_subscription_banner.dart:92',()=>toast(overdue(),'<span style="display:flex;justify-content:space-between;gap:8px">Cartão recusado. <b style="color:var(--on)">Trocar cartão</b></span>')],
]},
{g:'Financeiro e coprodução',s:[
 ['periodo','Período personalizado do extrato','payments/finance_screen.dart:105',()=>sheet(fin(chips(['7 dias','30 dias','Personalizado'],2)),{title:'Período do extrato',body:[select('Data inicial','01/12/2026',{icon:'cal'}),select('Data final','23/12/2026',{icon:'cal'})],buttons:btn('Aplicar')})],
 ['receber-nao-configurado','Recebimento não configurado','payments/finance_screen.dart:481',()=>fin([empty('Recebimento não configurado','O recebimento exige um negócio cadastrado e aprovado. A classificação na rede não substitui esse cadastro.','Novo negócio'),`<div style="text-align:center">${link('Ajuda e suporte')}</div>`])],
 ['perfil-inativo','Perfil profissional inativo','payments/finance_screen.dart:236',()=>fin([group('',[row('Seu perfil profissional está inativo. Você pode consultar e sacar o que tem a receber.',{icon:'alert',chevron:false})]),flds(select('Negócio','Studio Norte',{icon:'down'}),select('Moeda','BRL',{icon:'down'})),hero('Saldo disponível','R$ 640,00')])],
 ['sem-saldo','Carteira sem saldo','payments/finance_screen.dart:270',()=>fin([flds(select('Negócio','Studio Norte',{icon:'down'})),text('Nenhum saldo registrado nesta carteira.',{center:true})])],
 ['copro-lista','Coproduções','payments/coproduction.dart:545',()=>copro([agreements,wallet(false)])],
 ['copro-vazio','Coproduções: vazio','payments/coproduction.dart:560',()=>copro([text('Nenhum convite por enquanto',{center:true}),wallet(false)])],
 ['copro-carregando','Coproduções carregando','payments/coproduction.dart:540',()=>copro(skel(4))],
 ['copro-gestao','Coprodução da oferta','payments/coproduction.dart:550',()=>manage([btn('Adicionar coprodutor'),btn('Propor encerramento',{sec:true})])],
 ['copro-criar','Criar proposta','payments/coproduction.dart:240',()=>editor(false)],
 ['copro-vigencia','Proposta: vigência','payments/coproduction.dart:300',()=>editor(true)],
 ['copro-data','Proposta: escolher data','payments/coproduction.dart:260',()=>sheet(editor(true),{title:'Início opcional',body:calendar,buttons:[btn('Confirmar'),gap(10),btn('Cancelar',{sec:true})]})],
 ['copro-convite','Convite de coprodução','payments/coproduction.dart:360',()=>invite('Aguardando aceites',false,[btn('Revisar acordo'),btn('Recusar convite',{sec:true})])],
 ['copro-revisar','Revisar e aceitar acordo','payments/coproduction.dart:420',()=>invite('Aguardando aceites',true,[btn('Li e aceito o acordo'),btn('Recusar convite',{sec:true})])],
 ['copro-aceito','Acordo aceito','payments/coproduction.dart:480',()=>invite('Em vigor',false,'','Convite de coprodução','',text('Aceito',{center:true}))],
 ['copro-pendente-dono','Proposta aguardando (produtor)','payments/coproduction.dart:465',()=>invite('Aguardando aceites',false,[btn('Lembrar convidados'),btn('Cancelar',{sec:true})],'Coprodução')],
 ['copro-carteira','Carteira, saque e histórico','payments/coproduction.dart:495',()=>copro(wallet(true))],
 ['copro-recusar','Recusar convite','payments/coproduction.dart:196',()=>confirm(invite('Aguardando aceites',false),{title:'Recusar convite',ok:'Confirmar',cancel:'Cancelar'})],
 ['copro-cancelar','Cancelar proposta','payments/coproduction.dart:199',()=>confirm(manage(),{title:'Cancelar',ok:'Confirmar',cancel:'Cancelar'})],
 ['copro-encerrar','Propor encerramento','payments/coproduction.dart:207',()=>confirm(manage(btn('Adicionar coprodutor')),{title:'Encerrar após todos os aceites?',text:'As vendas anteriores mantêm a divisão.',ok:'Confirmar',cancel:'Cancelar'})],
 ['copro-erro','Coprodução: erro','payments/coproduction.dart:560',()=>copro([text('Confira os dados, a elegibilidade e o saldo. Tente novamente.',{mute:false,center:true}),pad(btn('Tentar novamente'))])],
 ['copro-erro-aviso','Coprodução: erro em ação','payments/coproduction.dart:190',()=>toast(editor(false),'Confira os dados, a elegibilidade e o saldo. Tente novamente.')],
 ['copro-empresa','Coproduções no perfil de empresa','payments/coproduction.dart:535',()=>copro(empty('Acesse seu perfil pessoal'))],
]},
{g:'Explorar',s:[
 ['explorar-carregando','Explorar carregando','explore/explore_screen.dart:1683',()=>exp([skel(1,170),skelGrid()])],
 ['explorar-erro','Explorar: erro','explore/explore_screen.dart:1700',()=>exp(fail('Algo deu errado. Tente novamente.'))],
 ['embaixadores-carregando','Embaixadores carregando','explore/ambassadors_screen.dart:258',()=>page({title:'Embaixadores OnlyFit',body:skelGrid()})],
 ['embaixadores-erro','Embaixadores: erro','explore/ambassadors_screen.dart:290',()=>page({title:'Embaixadores OnlyFit',body:empty('Embaixadores indisponíveis','Não foi possível carregar esta seleção agora.','Tentar novamente')})],
 ['publicacao-indisponivel','Publicação indisponível','explore/explore_feed_screen.dart:361',()=>dark(backW+center(`<b style="font:600 17px Sora,sans-serif">Publicação indisponível</b><span style="color:rgba(255,255,255,.7);font-size:14.5px">Este conteúdo pode ter sido removido pelo profissional.</span>`))],
 ['video-nao-abre','Vídeo não abre','explore/explore_video_screen.dart:150',()=>dark(backW+center(`${ic('vid')}<b style="font:600 16px Sora,sans-serif">Não foi possível abrir este conteúdo.</b>${dbtn('Tentar novamente')}`))],
]},
{g:'Lugares',s:[
 ['lugares','Aba Lugares: mapa e lista','places/explore_places.dart:311',lugares],
 ['lugares-lista','Lugares: lista sem mapa','places/explore_places.dart:560',()=>places([resHead('Resultados',true),list,more()])],
 ['lugares-cartao','Lugares: lugar selecionado no mapa','places/explore_places.dart:590',()=>places([mapBox(155),`<div style="position:relative;margin:10px 16px 0;padding-bottom:12px;border-radius:16px;background:var(--card)">${ib('Fechar','x','position:absolute;right:4px;top:4px;z-index:2')}${placeHead(false)}${placeInfo()}${placeBtns}<div style="padding:10px 16px 0">${link('Ver página do local ›')}</div></div>`,resHead('Perto de você'),list])],
 ['lugares-filtros','Filtro de Lugares','places/place_reviews.dart:60',()=>sheet(lugares(),{title:'Filtrar',body:[['Categoria',['Todos','Academia','Arena','Parque']],['Distância até mim',['Todos','2 km','5 km','10 km']],['Avaliação mínima',['Todos','4 +','4,5 +']],['Funcionamento',['Todos','Aberto agora']],['Ordenar por',['Todos','Mais próximos','Mais bem avaliados','Mais populares']]].map(([t,o])=>`<div><b style="font-size:14px">${t}</b>${chipsLine(o,0).replace('padding:0 16px','padding:0')}</div>`),buttons:[btn('Aplicar filtros'),gap(10),btn('Limpar',{sec:true})]})],
 ['lugares-ponto-filtro','Lugares: ponto selecionado com filtro','places/explore_places.dart:580',()=>places([mapBox(),note('O ponto selecionado aparece mesmo com filtros ativos.'),resHead('Resultados'),list])],
 ['lugares-carregando','Lugares carregando','places/explore_places.dart:680',()=>places([mapBox(),resHead('Perto de você'),skel(3,72)])],
 ['lugares-vazio','Lugares: nenhum','places/explore_places.dart:690',()=>places([mapBox(),resHead('Resultados'),empty('Nenhum lugar encontrado.')])],
 ['lugares-erro','Lugares: erro','places/explore_places.dart:685',()=>places([resHead('Resultados',true),fail('Algo deu errado. Tente novamente.')])],
 ['lugares-localizacao','Lugares: erro de localização','places/explore_places.dart:640',()=>places([resHead('Resultados',true),note('Confira sua localização e tente novamente.',true),list])],
 ['mapa-indisponivel','Mapa indisponível','places/explore_places.dart:550',()=>places([group('',[row('Mapa indisponível',{icon:'map',right:`<i style="flex:none" aria-label="Tentar novamente">${ic('undo')}</i>`})]),resHead('Resultados',true),list])],
 ['lugares-desativado','Lugares indisponível','places/explore_places.dart:266',()=>places(empty('Lugares está indisponível neste momento.'))],
 ['lugares-config-erro','Lugares: falha ao abrir a aba','places/explore_places.dart:300',()=>places(fail('Algo deu errado. Tente novamente.'))],
 ['mapa-erro','Mapa: falha ao carregar lugares','places/place_map.dart:229',()=>places([note('Não foi possível carregar os lugares no mapa.',true),acts([['Tentar novamente','undo'],['Ver lista','list']]),mapBox(),resHead('Perto de você'),list])],
 ['mapa-sem-permissao','Mapa: permitir localização','places/place_map.dart:250',()=>places([`<div style="text-align:center;padding-top:4px">${link('Permitir localização nos ajustes')}</div>`,mapBox(),resHead('Resultados'),list])],
 ['mapa-varios','Lugares neste ponto','places/place_map.dart:150',()=>sheet(lugares(),{title:'Lugares neste ponto',body:`<div class="zb">${row('Studio Norte',{s:'Rua das Palmeiras, 120'})}${row('Arena Sol',{s:'Rua das Palmeiras, 120'})}</div>`})],
 ['lugar-folha','Folha do lugar','places/explore_places.dart:145',preview],
 ['lugar-folha-carregando','Folha do lugar carregando','places/explore_places.dart:180',()=>sheet(lugares(),{body:spin()})],
 ['lugar-folha-erro','Folha do lugar: erro','places/explore_places.dart:186',()=>sheet(lugares(),{body:fail('Não foi possível abrir este lugar.')})],
 ['local','Tela Local','places/explore_places.dart:713',()=>placePage(official)],
 ['local-estrutura','Local: estrutura aberta','places/explore_places.dart:1060',()=>page({title:'Local',body:[placeHead(true),placeInfo(),group('',[row('Estrutura',{icon:'grid',right:ic('up')}),`<p style="padding:10px 14px;font-size:14px;color:var(--mute)">Sala de força, vestiário e estacionamento.</p>`]),placeBtns]})],
 ['local-carregando','Local carregando','places/explore_places.dart:720',()=>page({title:'Local',body:[skel(1,114),skel(3,56)]})],
 ['local-erro','Local: erro','places/explore_places.dart:735',()=>page({title:'Local',body:fail('Algo deu errado. Tente novamente.')})],
 ['local-indisponivel','Local indisponível','places/explore_places.dart:728',()=>page({title:'Local',body:empty('Indisponível')})],
 ['local-mapa-erro','Local: não abriu o mapa','places/explore_places.dart:1090',()=>toast(placePage(official),'Não foi possível abrir o mapa.')],
 ['denunciar-lugar','Denunciar lugar','places/explore_places.dart:965',()=>menu(placePage(official),'Denunciar lugar',[['Duplicado','copy'],['Lugar fechado','lock'],['Endereço incorreto','pin'],['Conteúdo impróprio','flag']])],
 ['denunciar-lugar-ok','Denúncia do lugar recebida','places/explore_places.dart:930',()=>toast(placePage(official),'Denúncia recebida.')],
 ['denunciar-lugar-erro','Denúncia do lugar não enviada','places/explore_places.dart:938',()=>toast(placePage(official),'Não foi possível enviar a denúncia.')],
 ['sugerir','Sugerir lugar','places/suggest_place_sheet.dart:28',()=>suggest(sugForm(`<div style="text-align:center">${link('Marcar ponto no mapa')}</div>`))],
 ['sugerir-categoria','Sugerir lugar: categoria','places/suggest_place_sheet.dart:420',()=>sheet(suggest(sugForm()),{title:'Categoria',body:opts(['Academia','Arena','Box de CrossFit','Estúdio de pilates','Parque','Piscina','Restaurante saudável'])})],
 ['sugerir-parecidos','Sugerir lugar: parecidos pelo nome','places/suggest_place_sheet.dart:400',()=>suggest([flds(field('Nome do lugar','Studio')),`<b style="font-size:14px">Lugares parecidos</b><div class="zb">${row('Studio Norte',{icon:'pin',s:'Rua das Palmeiras, 120'})}</div>`,flds(select('Categoria','Selecionar',{icon:'down'}),field('Endereço'))])],
 ['sugerir-enderecos','Sugerir lugar: endereços sugeridos','places/suggest_place_sheet.dart:450',()=>suggest(sugForm(`<div class="zb">${row('Rua das Palmeiras, 120 · Campinas',{chevron:false})}${row('Rua das Palmeiras, 1200 · Campinas',{chevron:false})}</div>`,{name:'Studio Leste',cat:'Academia',addr:'Rua das Pal'}))],
 ['sugerir-mapa','Marcar ponto no mapa','places/suggest_place_sheet.dart:336',()=>suggest(sugForm([note('Toque no mapa para indicar o ponto exato.'),`<div style="margin:0 -16px">${mapBox(200)}</div>`,note('-22.90556, -47.06083')],filled),sugBtns(false))],
 ['sugerir-sem-mapa','Sugerir lugar: confirmar pela localização','places/suggest_place_sheet.dart:500',()=>suggest(sugForm(note('Digite o endereço e use sua localização para confirmar o ponto.'),{name:'Studio Leste',cat:'Academia'}))],
 ['sugerir-erro','Sugerir lugar: falha no envio','places/suggest_place_sheet.dart:590',()=>suggest(sugForm(note('Não foi possível enviar a sugestão.',true),filled),sugBtns(false))],
 ['lugar-parecido','Lugar parecido já existente','places/suggest_place_sheet.dart:560',()=>suggest([sugForm('',{name:'Studio Norte',cat:'Academia',addr:'Rua das Palmeiras, 122'}),`<div class="zb">${row('Studio Norte',{s:'Rua das Palmeiras, 120'})}</div>`,check('É outra unidade',false)],sugBtns(false))],
 ['lugar-publicado','Lugar publicado','places/suggest_place_sheet.dart:380',()=>suggest('<p style="text-align:center">Lugar publicado</p>',[btn('Ver no mapa'),gap(10),btn('Voltar aos lugares',{sec:true})])],
 ['lugar-revisao','Sugestão enviada para revisão','places/suggest_place_sheet.dart:385',()=>suggest('<p style="text-align:center">Sugestão enviada para revisão.</p>',[btn('Minhas sugestões'),gap(10),btn('Voltar aos lugares',{sec:true})])],
 ['historico','Minhas sugestões','places/place_suggestion_history.dart:100',()=>hist(0,[`<div class="zb">${row('Studio Leste',{s:'Rua das Palmeiras, 120 · Publicado'})}${row('Arena Vento',{s:'Av. Central, 30 · Em análise',chevron:false})}${row('Box Pedra',{s:'Rua Um, 8 · Recusado',chevron:false})}</div>`,btn('Ver mais',{sec:true})])],
 ['historico-denuncias','Minhas denúncias','places/place_suggestion_history.dart:110',()=>hist(1,`<div class="zb">${row('Studio Norte',{s:'Em análise',chevron:false})}${row('Arena Sol',{s:'Endereço corrigido · Resolvida',chevron:false})}</div>`)],
 ['historico-vazio','Minhas sugestões: vazio','places/place_suggestion_history.dart:130',()=>hist(0,empty('Você ainda não sugeriu lugares.'))],
 ['historico-denuncias-vazio','Minhas denúncias: vazio','places/place_suggestion_history.dart:130',()=>hist(1,empty('Você ainda não denunciou lugares.'))],
 ['historico-erro','Minhas sugestões: erro','places/place_suggestion_history.dart:145',()=>hist(0,fail('Algo deu errado. Tente novamente.'))],
 ['local-avaliacoes','Avaliações do local','places/place_reviews.dart:124',()=>rvSheet()],
 ['local-avaliar-comentario','Avaliar o local com comentário','places/place_reviews.dart:330',()=>rvSheet({top:rate(4,true)})],
 ['local-avaliar-enviado','Avaliação do local enviada','places/place_reviews.dart:365',()=>rvSheet({top:rate(0,false)+note('Enviado')})],
 ['local-avaliacao-menu','Denunciar avaliação do local','places/place_reviews.dart:420',()=>menu(rvSheet(),'',[['Denunciar','flag']])],
 ['local-avaliacao-denuncia','Motivo da denúncia','places/place_reviews.dart:455',()=>rvSheet({top:'',body:[rvOne,flds(textarea('Motivo da denúncia','')),btn('Enviar',{dis:true})]})],
 ['local-avaliacao-moderacao','Pedido enviado à moderação','places/place_reviews.dart:460',()=>toast(rvSheet(),'Pedido enviado à moderação')],
 ['local-avaliacao-menu-empresa','Empresa: ações da avaliação','places/place_reviews.dart:425',()=>menu(rvSheet({top:''}),'',[['Responder','chat'],['Solicitar remoção','flag']])],
 ['local-avaliacao-responder','Empresa: responder avaliação','places/place_reviews.dart:455',()=>rvSheet({top:'',body:[rvOne,flds(textarea('Resposta da empresa','')),btn('Enviar',{dis:true})]})],
 ['local-avaliacoes-vazio','Avaliações do local: vazio','places/place_reviews.dart:480',()=>rvSheet({body:text('Ainda sem avaliações',{center:true})})],
 ['local-avaliacoes-erro','Avaliações do local: erro','places/place_reviews.dart:470',()=>rvSheet({body:fail('Não foi possível concluir. Tente novamente.')})],
 ['horarios-semanais','Horários para Aberto agora','places/place_reviews.dart:490',()=>hoursSheet([flds(field('Fuso horário','America/Sao_Paulo')),dayRow('Seg','06:00','22:00'),dayRow('Sáb','08:00','14:00'),btn('Adicionar horário',{sec:true,icon:'plus'}),btn('Salvar horários')])],
 ['horarios-hora','Escolher hora de abertura','places/place_reviews.dart:590',()=>sheet(company(),{title:'Abertura',body:flds(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${field('Hora','06',{type:'number'})}${field('Minuto','00',{type:'number'})}</div>`),buttons:[btn('Confirmar'),gap(10),btn('Cancelar',{sec:true})]})],
 ['horarios-enviado','Horários salvos','places/place_reviews.dart:540',()=>toast(company(),'Enviado')],
 ['horario-ver','Horário de funcionamento (empresa)','places/place_unit_hours.dart:76',()=>claimBase(group('',[row('Seg a sex, 6h às 22h',{icon:'clock',right:link('Editar horário')})]))],
 ['horario-editar','Editar horário','places/place_unit_hours.dart:100',()=>claimBase([flds(field('Horário de funcionamento','Seg a sex, 6h às 22h')),pad(btn('Salvar horário'),gap(8),btn('Cancelar',{sec:true}))])],
 ['horario-erro','Editar horário: falha','places/place_unit_hours.dart:110',()=>claimBase([flds(field('Horário de funcionamento','Seg a sex, 6h às 22h',{err:'Não foi possível atualizar o horário.'})),pad(btn('Salvar horário'),gap(8),btn('Cancelar',{sec:true}))])],
 ['reivindicar','Reivindicar lugar','places/place_claim.dart:97',()=>claimBase(pad(btn('Reivindicar lugar',{sec:true})))],
 ['reivindicar-form','Reivindicação: comprovação','places/place_claim.dart:120',()=>claimBase([flds(textarea(PROOF,'')),pad(btn('Enviar reivindicação',{dis:true}),gap(8),btn('Cancelar',{sec:true}))])],
 ['reivindicar-erro','Reivindicação: falha','places/place_claim.dart:135',()=>claimBase([flds(textarea(PROOF,'Sou responsável pelo contrato do imóvel.')),note('Não foi possível enviar a reivindicação.',true),pad(btn('Enviar reivindicação'),gap(8),btn('Cancelar',{sec:true}))])],
 ['reivindicar-revisao','Reivindicação em revisão','places/place_claim.dart:100',()=>claimBase(text('Reivindicação em revisão.',{center:true}))],
 ['publicacoes-oficial','Publicações: aba Oficial','places/place_publications.dart:125',()=>page({title:'Local',body:[pubTabs(0),official]})],
 ['publicacoes-social','Publicações: aba Social','places/place_publications.dart:150',()=>page({title:'Local',body:[pubTabs(1),postCard(false),more()]})],
 ['publicacoes-empresa','Publicações: empresa dona','places/place_publications.dart:214',()=>social(true)],
 ['publicacoes-vazio','Publicações: nenhuma','places/place_publications.dart:175',()=>page({title:'Local',body:[pubTabs(1),empty('Nenhuma publicação nesta seção.')]})],
 ['publicacoes-erro','Publicações: erro e item indisponível','places/place_publications.dart:165',()=>page({title:'Local',body:[pubTabs(1),text('Uma publicação está indisponível.',{center:true}),fail('Algo deu errado. Tente novamente.')]})],
 ['retirar-marcacao','Solicitar retirada de marcação','places/place_publications.dart:230',()=>sheet(social(true),{title:'Solicitar retirada de marcação',body:flds(textarea('Motivo','')),buttons:[btn('Enviar'),gap(10),btn('Cancelar',{sec:true})]})],
 ['retirar-marcacao-ok','Retirada em análise','places/place_publications.dart:270',()=>toast(social(true),'Pedido em análise')],
 ['retirar-marcacao-erro','Retirada não enviada','places/place_publications.dart:275',()=>toast(social(true),'Não foi possível enviar o pedido.')],
 ['galeria','Galeria e ações do local','places/unit_gallery.dart:19',()=>page({title:'Local',body:[placeBtns,pubTabs(0),official]})],
 ['galeria-vazia','Galeria sem fotos','places/unit_gallery.dart:290',()=>page({title:'Local',body:[pubTabs(0),empty('Ainda não há fotos oficiais.')]})],
 ['editar-pagina','Editar página oficial','places/unit_gallery.dart:334',()=>editUnit(editForm())],
 ['editar-pagina-erro','Editar página: erro','places/unit_gallery.dart:540',()=>editUnit(editForm(note('Confira as fotos e a legenda ou recarregue a página.',true)))],
 ['editar-pagina-salva','Editar página: salva','places/unit_gallery.dart:380',()=>toast(editUnit(),'Alterações salvas')],
 ['meus-locais','Meus locais','places/company_place_management.dart:28',()=>company([mode('Presencial','Sim'),search('Buscar local'),unitRows,group('',[row('Reivindicações da empresa',{right:ic('down')})])])],
 ['reivindicacoes','Reivindicações da empresa','places/company_place_management.dart:50',()=>company(group('Unidades e reivindicações',[row('Lugares',{icon:'pin'}),row('Arena Sol',{s:'Em revisão'}),row('Studio Norte Lago',{s:'Aprovada'}),row('Box Pedra',{s:'Recusada'})]))],
 ['atendimento','Como você atende?','places/company_place_management.dart:118',()=>company([mode('Híbrido','Configurar depois'),pad(btn('Salvar'))])],
 ['atendimento-escolha','Como você atende: opções','places/company_place_management.dart:250',()=>sheet(company(mode('Selecionar')),{title:'Como você atende?',body:opts(['Online','Presencial','Híbrido'])})],
 ['atendimento-mapa','Adicionar local ao mapa: opções','places/company_place_management.dart:265',()=>sheet(company(mode('Presencial','Configurar depois')),{title:'Adicionar um local ao mapa?',body:opts(['Configurar depois','Sim','Não'],0)})],
 ['unidades-busca','Unidades: busca e vincular','places/company_place_management.dart:300',()=>company([mode('Presencial','Sim'),pad(btn('Buscar ou reivindicar local',{sec:true,icon:'search'})),search('Buscar local',{value:'Lago'}),group('',[row('Studio Norte Lago',{s:'Alameda do Lago, 45',right:linkBtn})])])],
 ['unidades-busca-vazia','Unidades: busca sem resultado','places/company_place_management.dart:320',()=>company([mode('Presencial','Sim'),search('Buscar local',{value:'Serra'}),text('Nenhum local encontrado.',{center:true})])],
 ['unidades-perfil','Botão Unidades no perfil','places/profile_place_units.dart:24',()=>profileBase],
 ['unidades-perfil-folha','Folha Unidades','places/profile_place_units.dart:45',()=>sheet(profileBase,{title:'Unidades',body:`<div class="zb">${row('Studio Norte Centro',{s:'Rua das Palmeiras, 120'})}${row('Studio Norte Lago',{s:'Alameda do Lago, 45'})}</div>`})],
]},
{g:'Rede de Embaixadores',s:[
 ['rede-carregando','Rede carregando','ambassadors/ambassador_network_screen.dart:212',()=>net(skel(4))],
 ['rede-erro','Rede: erro','ambassadors/ambassador_network_screen.dart:215',()=>net(fail('Não foi possível carregar esta seleção agora.'))],
 ['rede-nao-profissional','Rede: só para profissionais','ambassadors/ambassador_network_screen.dart:220',()=>net(empty('Este fluxo está disponível somente para perfis profissionais.'))],
 ['rede-pros-vazio','Profissionais da rede: vazio','ambassadors/network_professionals_screen.dart:160',()=>pros([hero('Profissionais na rede','0','0 diretos · 0 via associados'),empty('Nenhum profissional vinculado a esta rede.')])],
 ['rede-pros-carregando','Profissionais da rede carregando','ambassadors/network_professionals_screen.dart:166',()=>pros(skel(5))],
 ['rede-pros-erro','Profissionais da rede: erro','ambassadors/network_professionals_screen.dart:170',()=>pros(fail('Não foi possível carregar os profissionais da rede.'))],
]},
{g:'Atualizações e notificações',s:[
 ['atualizacoes','Atualizações: Mensagens','notifications/notifications_screen.dart:82',()=>upd(0,[inboxTop(),convs])],
 ['atualizacoes-notificacoes','Atualizações: Notificações','notifications/notifications_screen.dart:110',()=>notifs(ntfList)],
 ['notificacoes-vazio','Notificações: vazio','notifications/notifications_screen.dart:368',()=>notifs(`<div class="empty"><div>${ic('bell')}</div><b>Sem atualizações</b>Curtidas, comentários, respostas e comunidades aparecem aqui.</div>`)],
 ['notificacoes-carregando','Notificações carregando','notifications/notifications_screen.dart:197',()=>notifs(skel(5,72))],
 ['notificacoes-erro','Notificações: erro','notifications/notifications_screen.dart:199',()=>notifs(fail('Algo deu errado. Tente novamente.'))],
 ['notificacao-indisponivel','Notificação de publicação indisponível','notifications/notifications_screen.dart:340',()=>toast(notifs(ntfList),'Publicação indisponível')],
 ['notificacao-lida-depois','Notificação marcada depois','notifications/notifications_screen.dart:360',()=>toast(notifs(ntfList),'A notificação será marcada como lida na próxima tentativa.')],
 ['ultrapassagem','Notificações de ultrapassagem','notifications/notifications_screen.dart:418',()=>sheet(notifs(ntfList),{title:'Notificações',body:`<div class="zb">${toggle('Notificações de ultrapassagem',true)}</div>`})],
 ['ultrapassagem-erro','Ultrapassagem: falha','notifications/notifications_screen.dart:475',()=>sheet(notifs(ntfList),{title:'Notificações',body:`<div class="zb">${row('Não foi possível concluir. Tente novamente.',{s:'Tentar novamente',right:ic('undo')})}</div>`})],
 ['ativar-notificacoes','Ativar notificações','notifications/push_pre_prompt.dart:63',()=>sheet(home,{body:`<div style="text-align:center"><div style="color:var(--on)">${ic('bell')}</div><h3 style="font:600 21px Sora,sans-serif;margin:10px 0 8px">Saiba quando falarem com você</h3><p style="color:var(--mute)">Avisamos quando alguém curtir, comentar, responder, te marcar ou mandar mensagem. Você escolhe o que recebe no perfil.</p></div>`,buttons:[btn('Ativar notificações'),gap(10),btn('Agora não',{sec:true})]})],
]},
{g:'Mensagens: caixa de entrada',s:[
 ['mensagens','Mensagens: lista','messages/inbox_screen.dart:36',ibx],
 ['mensagens-filtro','Mensagens: filtro selecionado','messages/inbox_screen.dart:205',()=>inbox(group('',[convMd]),{filter:1})],
 ['mensagens-busca-curta','Busca: menos de 2 letras','messages/inbox_screen.dart:180',()=>inbox(convs,{q:'m',hint:'Digite ao menos 2 caracteres para buscar.'})],
 ['mensagens-carregando','Mensagens carregando','messages/inbox_screen.dart:800',()=>inbox(skel(6))],
 ['mensagens-vazio','Mensagens: nenhuma conversa','messages/inbox_screen.dart:700',()=>inbox(empty('Nenhuma conversa ainda','Quando você trocar mensagens, elas aparecem aqui.'))],
 ['mensagens-filtro-vazio','Mensagens: filtro vazio','messages/inbox_screen.dart:715',()=>inbox(empty('Nada neste filtro','Nenhuma conversa se encaixa no filtro selecionado.'),{filter:2})],
 ['mensagens-erro','Mensagens: erro','messages/inbox_screen.dart:775',()=>inbox(fail('Algo deu errado. Tente novamente.','Tentar de novo'))],
 ['mensagens-vinculos-erro','Mensagens: falha nos vínculos','messages/inbox_screen.dart:265',()=>inbox(fail('Não foi possível carregar seus vínculos.','Tentar de novo'),{filter:1})],
 ['mensagens-busca','Resultados da busca','messages/inbox_screen.dart:307',()=>inbox([group('PESSOAS',[row(`${mark('Mar')}ina Duarte`,{av:'MD',s:'Abrir conversa',right:ic('chat')})]),group('MENSAGENS',[row('Bruno Lima',{av:'BL',s:`↗ Te vejo na ${mark('mar')}gem do lago`,v:'2 d',chevron:false}),row('Studio Norte',{av:'SN',s:`↙ Aula de ${mark('mar')}ço aberta`,v:'3 sem',chevron:false})])],{q:'mar'})],
 ['mensagens-busca-vazia','Busca sem resultado','messages/inbox_screen.dart:730',()=>inbox(empty('Nenhum resultado','Tente outro nome ou outra palavra da conversa.'),{q:'xyz'})],
 ['mensagens-busca-erro','Busca: erro','messages/inbox_screen.dart:320',()=>inbox(fail('Não foi possível buscar agora.','Tentar de novo'),{q:'mar'})],
 ['nova-conversa','Nova conversa','messages/message_recipient_sheet.dart:83',()=>recip(0,[`<div class="zb">${row('Marina Duarte',{av:'MD',s:'@marinaduarte',chevron:false})}${row('Studio Norte',{av:'SN',chevron:false})}</div>`,btn('Carregar mais',{sec:true})])],
 ['nova-conversa-pessoas','Nova conversa: Pessoas','messages/message_recipient_sheet.dart:200',()=>recip(1,text('Digite ao menos 2 caracteres para buscar.',{center:true}))],
 ['nova-conversa-vazio','Nova conversa: nenhuma conta','messages/message_recipient_sheet.dart:250',()=>recip(0,text('Nenhuma conta seguida.',{center:true}))],
 ['nova-conversa-erro','Nova conversa: erro','messages/message_recipient_sheet.dart:245',()=>recip(0,btn('Tentar novamente',{sec:true}))],
]},
{g:'Mensagens: conversa',s:[
 ['conversa','Conversa','messages/chat_screen.dart:114',chatOk],
 ['conversa-vazia','Conversa: Diga olá','messages/chat_screen.dart:250',()=>chat(center('<b style="font:600 21px Sora,sans-serif">Diga olá</b><span style="color:var(--mute);font-size:14.5px">Envie a primeira mensagem para começar a conversa.</span>'))],
 ['conversa-carregando','Conversa carregando','messages/chat_screen.dart:175',()=>chat(center('<span class="kspin" role="progressbar" aria-label="Carregando"></span>'),'')],
 ['conversa-somente-leitura','Conversa somente leitura','messages/chat_screen.dart:220',()=>chat(msgs,`<p style="padding:14px 16px 30px;text-align:center;font-size:14px;color:var(--mute);border-top:1px solid var(--line)">Esta conversa está disponível somente para leitura.</p>`)],
 ['conversa-erro','Conversa: erro','messages/chat_screen.dart:335',()=>chat(fail('Algo deu errado. Tente novamente.','Tentar de novo'),'')],
 ['conversa-envio-aviso','Conversa: aviso de falha no envio','messages/chat_screen.dart:205',()=>toast(chatOk(),'Algo deu errado. Tente novamente.')],
 ['balao-texto','Balões de texto e link','messages/widgets/message_bubble.dart:25',()=>chat(msgs+bub(1,'Veja: <u>https://onlyfit.example/plano</u>','14:06')+`<div style="align-self:flex-end;display:flex;gap:6px;align-items:center;padding:10px 14px;border-radius:20px 20px 6px 20px;border:1px dashed var(--mute);color:var(--ink2);font-size:15px">Até quinta!</div>`)],
 ['balao-imagem','Balão com imagem','messages/widgets/message_bubble.dart:574',()=>chat(msgs+bub(1,thumb('crossfit_female.webp')+'<div style="padding:8px 10px 0">Olha a carga de hoje</div>','14:06',{p:'4px'}))],
 ['balao-video','Balão com vídeo','messages/widgets/message_bubble.dart:640',()=>chat(msgs+bub(0,thumb('crossfit_male.webp'),'14:06',{p:'4px'}))],
 ['balao-anexo-indisponivel','Anexo indisponível','messages/widgets/message_bubble.dart:620',()=>chat(msgs+bub(0,`<button style="display:flex;gap:8px;align-items:center;color:inherit;font-size:14px;min-height:44px">${ic('undo')}Anexo indisponível. Tentar novamente</button>`,'14:06'))],
 ['compartilhado-perfil','Publicação compartilhada','messages/widgets/message_bubble.dart:370',()=>sharedPost('@marinaduarte','Três ajustes para o agachamento.','crossfit_female.webp')],
 ['compartilhado-comunidade','Publicação de comunidade compartilhada','messages/widgets/message_bubble.dart:340',()=>sharedPost('Corredores do Lago','Longão de domingo confirmado.','running.jpg')],
 ['compartilhado-comunidade-fechada','Comunidade sem acesso','messages/widgets/message_bubble.dart:352',()=>sharedPost('Corredores do Lago','Acesse a comunidade para ver','running.jpg')],
 ['compartilhado-indisponivel','Publicação compartilhada indisponível','messages/widgets/message_bubble.dart:540',()=>chat(msgs+bub(0,shared(`<div style="display:flex;gap:10px;padding:14px;align-items:center;font-size:14px">${ic('x')}<span style="flex:1">Esta publicação foi excluída pelo autor.</span><small style="color:var(--mute)">14:08</small></div>`),'',{plain:1}))],
 ['compartilhado-carregando','Publicação compartilhada carregando','messages/widgets/message_bubble.dart:520',()=>chat(msgs+bub(0,shared(spin()),'',{plain:1}))],
 ['voz','Mensagem de voz','messages/widgets/voice_message.dart:38',()=>chat(msgs+voice(0,false)+voice(1,false))],
 ['voz-tocando','Mensagem de voz tocando','messages/widgets/voice_message.dart:180',()=>chat(msgs+voice(0,true))],
 ['compositor-texto','Compositor com texto','messages/widgets/message_composer.dart:270',()=>chat(msgs,composer('',{val:'Combinado!',state:'send'}))],
 ['compositor-anexo','Compositor com anexo','messages/widgets/message_composer.dart:350',()=>chat(msgs,composer(`<div style="display:flex;gap:10px;align-items:center;padding:8px;margin-bottom:8px;border-radius:14px;background:rgb(var(--w)/.07)"><span style="width:56px;height:56px;border-radius:12px;${img('crossfit_female.webp')}"></span><span style="flex:1;font-size:14px">treino.jpg</span>${ib('Remover anexo','x')}</div>`,{state:'send'}))],
 ['compositor-enviando','Compositor enviando','messages/widgets/message_composer.dart:440',()=>chat(msgs,composer('',{state:'busy'}))],
 ['compositor-falha','Envio com falha','messages/widgets/message_composer.dart:300',()=>chat(msgs,composer(`<p style="font-size:14px;color:var(--red);padding:0 4px 4px">Falha ao enviar a mídia. Tente novamente.</p><div style="display:flex;gap:8px;margin-bottom:8px">${small('Tentar de novo')}${small('Cancelar')}</div>`,{state:'send'}))],
 ['gravando','Gravando áudio','messages/widgets/message_composer.dart:390',()=>chat(msgs,recBar('Solte para enviar'))],
 ['gravando-cancelar','Gravação: cancelar','messages/widgets/message_composer.dart:405',()=>chat(msgs,recBar('Cancelar',true))],
 ['microfone-negado','Microfone negado','messages/widgets/message_composer.dart:275',()=>chat(msgs,composer('<p style="font-size:14px;color:var(--red);padding:0 4px 8px">Permita o microfone para gravar áudios.</p>'))],
 ['menu-mensagem','Menu da mensagem','messages/chat_screen.dart:367',()=>menu(chatOk(),'',[['Excluir','trash'],['Denunciar conteúdo','flag'],['Bloquear usuário','x',true]])],
 ['bloquear','Bloquear usuário?','messages/chat_screen.dart:433',()=>confirm(chatOk(),{title:'Bloquear usuário?',text:'Vocês deixarão de ver o conteúdo um do outro.',ok:'Bloquear',cancel:'Cancelar'})],
 ['video','Vídeo em tela cheia','messages/widgets/fullscreen_video_page.dart:142',()=>videoScreen(`<div style="flex:1;display:grid;align-items:center"><div style="width:100%;aspect-ratio:4/5;${img('crossfit_male.webp')}"></div></div>`,true)],
 ['video-carregando','Vídeo carregando','messages/widgets/fullscreen_video_page.dart:170',()=>videoScreen(center('<span class="kspin" role="progressbar" aria-label="Carregando"></span>'))],
 ['video-erro','Vídeo não reproduz','messages/widgets/fullscreen_video_page.dart:155',()=>videoScreen(center('<span>Não foi possível reproduzir o vídeo.</span>'))],
]},
{g:'Aquisição',s:[
 ['como-conheceu','Como você conheceu a OnlyFit?','acquisition/self_report_sheet.dart:51',()=>sheet(home,{title:'Como você conheceu a OnlyFit?',body:`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${['Instagram','Indicação de amigo','Meu profissional','Busca na internet','Loja de apps','Outro'].map(t=>btn(t,{sec:true})).join('')}</div>`,buttons:`<div style="text-align:center">${link('Pular')}</div>`})],
 ['como-conheceu-obrigado','Como conheceu: obrigado','acquisition/self_report_sheet.dart:125',()=>sheet(home,{body:'<p style="text-align:center;padding:20px 0;font:600 19px Sora,sans-serif">Obrigado</p>'})],
]},
]});
})();
