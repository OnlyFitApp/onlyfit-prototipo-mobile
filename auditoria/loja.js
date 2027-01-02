/* Conteúdo digital no iPhone do Brasil (OF-214): compra da Apple e cartão ou Pix na mesma tela.
   Regras da Apple: arte oficial sobre preto ou branco, com destaque pelo menos igual ao do outro meio,
   e o aviso depois do toque no meio alternativo, antes do pagamento. O texto do aviso é o oficial da Apple. */
const LOJA=(()=>{
const css=`
.lj{display:grid;gap:10px;width:100%;flex:0 0 100%}
.lj button{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:50px;padding:0 16px;border-radius:25px;white-space:nowrap;font:600 16px -apple-system,BlinkMacSystemFont,"SF Pro Text",sans-serif;color:#000;background:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}
.lj button:active{opacity:.8}
.lj i{display:block;flex:none;width:200px;height:25px;background:var(--iap-b) left center/contain no-repeat}
.lj small{text-align:center;font-size:13px;color:var(--mute)}
.lj .alt{color:#fff;background:#2c2f33}
.lj .alt span{display:flex;align-items:center;gap:9px}.lj .alt svg{width:21px;height:21px}
.lt .lj button{color:#fff;background:#000;box-shadow:none}.lt .lj i{background-image:var(--iap-w)}
.lt .lj .alt{color:#17191b;background:#e6e7e8}
.screen .sheet.avs{display:flex;flex-direction:column;height:calc(100% - 54px);max-height:none;overflow-y:auto;padding:22px 24px 32px;border-radius:14px 14px 0 0;background:#1c1c1e;color:#fff;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",sans-serif}
.avs h3{margin:0 0 16px;font:700 22px/1.27 -apple-system,BlinkMacSystemFont,"SF Pro Display",sans-serif;letter-spacing:0;text-align:left}
.avs section{display:flex;gap:16px;margin-bottom:12px}.avs section>svg{flex:none;width:34px;height:34px;color:#0a84ff}
.avs section b{display:block;font-size:17px;line-height:1.3}.avs section span{display:block;font-size:17px;line-height:1.3;color:#aeaeb2}
.avs .mais{align-self:flex-start;min-height:44px;font-size:17px;color:#0a84ff}
.avs .esp{flex:1}
.avs .prox{display:flex;align-items:center;gap:10px;min-height:44px;font-size:17px;color:inherit}
.avs .prox u{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#0a84ff;color:#fff}.avs .prox u svg{width:14px;height:14px}
.avs .prox[aria-checked=false] u{background:none;box-shadow:inset 0 0 0 1.5px #8e8e93;color:transparent}
.avs .ac{width:100%;min-height:48px;margin-top:8px;border-radius:14px;background:#2c2c2e;color:#0a84ff;font-size:17px;font-weight:600;text-align:center}
.lt .screen .sheet.avs{background:#fff;color:#000}.lt .avs section span{color:#6c6c70}.lt .avs .mais,.lt .avs section>svg{color:#007aff}
.lt .avs .ac{background:#f2f2f7;color:#007aff}.lt .avs .prox u{background:#007aff}.lt .avs .prox[aria-checked=false] u{background:none}`;
if(typeof document!=='undefined'&&document.head){
  const raiz=document.currentScript.src.replace(/auditoria\/loja\.js.*$/,'img/');
  document.head.insertAdjacentHTML('beforeend',`<style>:root{--iap-w:url(${raiz}apple-iap-pt-br-white.png);--iap-b:url(${raiz}apple-iap-pt-br-black.png)}${css}</style>`);
  document.addEventListener('click',e=>{const b=e.target.closest('.avs .prox');if(b)b.setAttribute('aria-checked',b.getAttribute('aria-checked')!=='true')});
}
const svg=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const CARD=svg('<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></g>');
const CONTA=svg('<path fill="currentColor" d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8c0-3.500 3-6 7-6 1 0 2 .2 2.800.5A3 3 0 0 0 10 16v4H3a1 1 0 0 1-1-1Zm11-5h8a1.500 1.500 0 0 1 1.500 1.500v.5h-11v-.5A1.500 1.500 0 0 1 13 14Zm-1.500 3.500h11v2A1.500 1.500 0 0 1 21 21h-8a1.500 1.500 0 0 1-1.500-1.500z"/>');
const INFO=svg('<path fill="currentColor" fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4.500a1.300 1.300 0 1 1 0 2.600 1.300 1.300 0 0 1 0-2.600ZM10 11h3v5h1.200v1.500H9.800V16H11v-3.500h-1z"/>');
const CHK=svg('<path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="m5 12.500 4.500 4.500L19 7.500"/>');
/* a, c: atributos de toque de cada botão (app.html) */
const botoes=({apple,outro,per,a='',c=''})=>`<div class="lj">${per?'<small>Assinatura mensal</small>':''}<button ${a} aria-label="Comprar com a Apple · ${apple}"><i></i>${apple}</button><button class="alt" ${c} aria-label="${per?'Cartão':'Cartão ou Pix'} · ${outro}"><span>${CARD}${per?'Cartão':'Cartão ou Pix'}</span>${outro}</button></div>`;
const aviso=({ok='',no='',mais=''}={})=>`<div class="scrim" ${no}></div><div class="sheet avs" role="dialog" aria-modal="true" aria-label="Aviso de compra externa"><h3>Ao continuar, você fará transações com o desenvolvedor e não com a Apple.</h3><section>${CONTA}<div><b>Contas e compras externas</b><span>Quaisquer contas ou compras feitas nesta transação, incluindo sua privacidade e segurança, serão gerenciadas pelo desenvolvedor “ONLYFIT HEALTH COMMUNITY LTDA”.</span></div></section><section>${INFO}<div><b>Recursos da App Store indisponíveis</b><span>Nesta transação, não serão usados sua conta da App Store, seu método de pagamento armazenado nem outros recursos da Apple. Para pedidos de reembolso, entre em contato com o desenvolvedor.</span></div></section><button class="mais" ${mais}>Saiba mais</button><div class="esp"></div><button class="prox" role="checkbox" aria-checked="true"><u>${CHK}</u>Mostrar isso da próxima vez</button><button class="ac" ${ok}>Continuar</button><button class="ac" ${no}>Cancelar</button></div>`;
return {botoes,aviso};
})();
