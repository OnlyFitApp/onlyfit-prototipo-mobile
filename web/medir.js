/* Mede todas as telas em 1440, 1024, 820 e 390 px: rolagem lateral, texto cortado e contraste. No console de web/tela.html: import('./medir.js') e depois await medir('area'). */
window.medir=async so=>{
  const r=[],lum=c=>{const a=c.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*a[0]+.7152*a[1]+.0722*a[2]},cor=s=>(s.match(/[\d.]+/g)||[]).map(Number);
  const ks=[...T].filter(([k])=>!so||k.startsWith(so+'/'));
  for(const w of [1440,1024,820,390])for(const claro of w===1440?[true,false]:[true]){
    const f=document.createElement('iframe');f.style.cssText=`position:fixed;left:0;top:0;width:${w}px;height:900px;opacity:0;pointer-events:none`;f.src='tela.html?m='+Date.now();document.body.append(f);
    await new Promise(o=>f.onload=o);const d=f.contentDocument;while(!d.querySelector('.em'))await new Promise(o=>setTimeout(o,100));await d.fonts.ready;await new Promise(o=>setTimeout(o,400));
    d.body.classList.toggle('claro',claro);
    for(const [k,s] of ks){
      try{d.body.innerHTML=s.h()}catch(e){r.push(`${k}: ${e.message}`);continue}
      const ex=d.documentElement.scrollWidth-w,todos=[...d.body.querySelectorAll('*')],rola=e=>e.closest('.tabs,.chips.one,.snav>nav,[style*="overflow"]');
      if(ex>1){const el=todos.filter(e=>e.getBoundingClientRect().right>w+1&&!rola(e)).pop();r.push(`${k} ${w}px: sobra ${ex}px ${el?el.className||el.tagName:''}`)}
      for(const e of todos)if(e.matches('.r>.x')&&e.scrollWidth>e.clientWidth+1){r.push(`${k} ${w}px: texto da linha não cabe "${e.textContent.trim().slice(0,30)}"`);break}
      for(const e of todos){
        const t=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(!t||e.closest('.sr'))continue;
        const cs=f.contentWindow.getComputedStyle(e),b=e.getBoundingClientRect();if(!b.width)continue;
        const cart=e.closest('.k,.kc,.o,.md,.pv');if(cart&&!rola(e)&&b.right>cart.getBoundingClientRect().right+1){r.push(`${k} ${w}px: sai do cartão "${e.textContent.trim().slice(0,30)}"`);break}
        if(w===1440){let p=e,bg=null,img=false;while(p&&!bg&&!img){const c=f.contentWindow.getComputedStyle(p);if(c.backgroundImage!=='none')img=true;else{const v=cor(c.backgroundColor);if(v.length===3||v[3]>=.99)bg=v}p=p.parentElement}
          if(bg&&!e.closest(':disabled')){const x=lum(cor(cs.color)),y=lum(bg),q=(Math.max(x,y)+.05)/(Math.min(x,y)+.05);if(q<4.3){r.push(`${k} ${claro?'claro':'escuro'}: contraste ${q.toFixed(1)} "${e.textContent.trim().slice(0,30)}"`);break}}}
      }
    }f.remove();
  }
  return {telas:ks.length,problemas:[...new Set(r)]};
};
