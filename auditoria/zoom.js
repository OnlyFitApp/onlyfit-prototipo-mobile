/* Tocar na imagem do topo mostra a imagem inteira, ampliada; outro toque fecha.
   Vale para a imagem que identifica algo; banner de anúncio e linha de lista seguem com a ação própria. */
document.addEventListener('click',e=>{
  const open=e.target.closest('.zoomv');if(open){open.remove();return}
  if(e.target.closest('button,a,input,label'))return;
  const img=e.target.closest('[data-zoom],.cover.pic,.kcv,.ndcv');if(!img)return;
  const url=getComputedStyle(img).backgroundImage.match(/url\(.*?\)/);if(!url)return;
  const host=img.closest('.screen')||img.closest('.app').parentElement;
  const v=document.createElement('div');v.className='zoomv';v.setAttribute('role','dialog');v.setAttribute('aria-label','Imagem ampliada');
  v.style.cssText='position:absolute;inset:0;z-index:90;background:#000 center/contain no-repeat;border-radius:inherit;cursor:zoom-out';v.style.backgroundImage=url[0];
  v.innerHTML='<button aria-label="Fechar" style="position:absolute;right:14px;top:52px;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.16);color:#fff;font-size:24px;line-height:1">×</button>';
  host.appendChild(v);
});
