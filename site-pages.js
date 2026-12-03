'use strict';
(()=>{
 const status=document.querySelector('#page-status');let statusTimer;
 function announce(text){status.textContent=text;clearTimeout(statusTimer);statusTimer=setTimeout(()=>{status.textContent='';},3600);}
 document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{
  const value=button.dataset.copy,label=button.dataset.copyLabel||'内容';
  try{await navigator.clipboard.writeText(value);announce(label+'已复制。');}catch{announce('请手动复制：'+value);}
 }));
 const lightbox=document.querySelector('#page-lightbox'),image=document.querySelector('#lightbox-image'),title=document.querySelector('#lightbox-title');let sourceLink;
 if(lightbox&&typeof lightbox.showModal==='function'){
  document.querySelectorAll('[data-lightbox]').forEach(link=>link.addEventListener('click',event=>{
   if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   event.preventDefault();sourceLink=link;const caption=link.dataset.caption||'车型图片';image.src=link.href;image.alt=caption;title.textContent=caption;lightbox.showModal();
  }));
  document.querySelector('[data-close-lightbox]').addEventListener('click',()=>lightbox.close());
  lightbox.addEventListener('click',event=>{if(event.target!==lightbox)return;const rect=lightbox.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)lightbox.close();});
  lightbox.addEventListener('close',()=>sourceLink?.focus());
 }
 const data=document.querySelector('#site-page-data');
 if(data){try{
  const config=JSON.parse(data.textContent),slug=new URLSearchParams(location.search).get('model'),name=config.models?.[slug];
  if(name){const context=document.querySelector('#contact-interest');context.hidden=false;context.textContent='你正在了解：'+name+'。联系时可说明车型，便于沟通。';const email=document.querySelector('#company-email');email.href='mailto:'+config.companyEmail+'?subject='+encodeURIComponent('沃森威尔车型咨询 · '+name);}
 }catch{/* Static contact information remains usable without contextual enhancement. */}}
})();
