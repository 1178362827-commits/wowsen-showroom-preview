'use strict';
const $=selector=>document.querySelector(selector);
const $$=selector=>[...document.querySelectorAll(selector)];
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const asset=(file,caption)=>({file,caption});
const angles=[asset('studio-quarter','右前侧'),asset('studio-front','正前方'),asset('studio-right','右侧面'),asset('studio-rear','正后方'),asset('studio-left','左侧面'),asset('studio-top','俯视')];
const models={
  wood:{name:'原木序',code:'MUKUREN',url:'/wowsen-showroom-preview/models/mukuren/',cover:'wood-card-v41-18c6e45e91a3',description:'原木色、暖光与日常生活空间。从驾驶舱到休憩区域，近距离感受原木序的真实细节。',facts:[['外观','白色车身，营地主题涂装'],['空间','木色柜体、会客与休憩区域'],['进一步了解','配置、选装与交付请联系顾问']],photos:[angles[0],asset('wood-3','会客空间'),asset('interior-sleep','休憩空间'),asset('wood-2','暖光与木色'),asset('wood-1','厨房与展开桌板'),asset('interior-cockpit','驾驶舱'),...angles.slice(1)]},
  '1917':{name:'1917',code:'1917',url:'/wowsen-showroom-preview/models/1917/',cover:'1917-card-v41-4275a7db4cee',description:'经典的外观姿态与绿色车身。先从正面、侧面和前侧实拍视角，感受1917的外观设计。',facts:[['外观','展示车辆采用绿色车身'],['实拍视角','正面、侧面与前后侧'],['进一步了解','内部配置与体验安排请联系顾问']],photos:[asset('1917-3','后侧视角'),asset('1917-1','正面视角'),asset('1917-2','侧面视角'),asset('1917-4','另一前侧视角')]},
  fantasy:{name:'范特西',code:'FANTASY',url:'/wowsen-showroom-preview/models/fantasy/',cover:'fantasy-card-v41-bbad4e942747',description:'红白双色的车身姿态。浏览侧面、正面与升顶状态，发现范特西的不同面貌。',facts:[['外观','展示车辆采用红白双色车身'],['实拍看点','外观与升顶状态'],['进一步了解','实际配置、价格与交付请联系顾问']],photos:[asset('fantasy-1','侧面外观'),asset('fantasy-3','升顶状态'),asset('fantasy-4','后部外观')]}
};
const scenes={
  lounge:{image:'wood-3',label:'会客空间',title:'坐下来，旅程才刚刚开始。',description:'木色柜体、座椅与桌面围合出日常空间。聊聊天，喝杯茶，让每一次停留都有温度。',galleryIndex:0,points:[{x:73,y:63,title:'属于日常的座位',description:'从实拍中看看座椅、桌面与通道的关系。具体使用布局可在到店时进一步体验。',image:0},{x:29,y:40,title:'看得见的木色细节',description:'木色柜体与暖光，构成原木序的空间氛围。打开细节照片，近距离看看实际材质与纹理。',image:3}]},
  sleep:{image:'interior-sleep',label:'休憩空间',title:'把一天的风景，留给一个好梦。',description:'从原始内饰资料中看看床铺展开后的空间。布局、实际尺寸与使用方式，请结合具体车辆确认。',galleryIndex:1,points:[{x:51,y:72,title:'休憩布局',description:'床铺展开状态的真实照片，展示休憩区域与周围空间的关系。',image:1},{x:25,y:40,title:'床边的日常空间',description:'看看木色柜体、窗边与床铺的实际布局。',image:1}]},
  kitchen:{image:'wood-1',label:'厨房与桌板',title:'停下来，认真吃一顿饭。',description:'厨房、灶具与展开的桌板，让旅途里的日常有了具体的形状。可用设备及选装，请向顾问确认。',galleryIndex:2,points:[{x:52,y:51,title:'厨房工作区',description:'实拍中的灶具与料理台面，适合到店时近距离了解操作和布局。',image:2},{x:63,y:72,title:'展开的桌板',description:'从侧面细节照片看看桌板的展开状态与空间关系。',image:2}]}
};
const spacePhotos=[asset('wood-3','会客空间'),asset('interior-sleep','休憩空间'),asset('wood-1','厨房与桌板'),asset('wood-2','木色与暖光')];
const dialogs=$$('dialog');
function showDialog(dialog){dialogs.forEach(x=>{if(x.open&&x!==dialog)x.close();});if(!dialog.open)dialog.showModal();}
dialogs.forEach(dialog=>{
  dialog.querySelector('.close')?.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});
});
function setImage(img,file,alt){
  const url='assets/'+file+'.webp';const loader=new Image();img.setAttribute('aria-busy','true');
  const requested=String((Number(img.dataset.request)||0)+1);img.dataset.request=requested;
  loader.onload=()=>{if(img.dataset.request!==requested)return;img.src=url;img.alt=alt;img.removeAttribute('aria-busy');img.classList.remove('asset-enter');void img.offsetWidth;if(!reducedMotion)img.classList.add('asset-enter');};
  loader.onerror=()=>{if(img.dataset.request!==requested)return;img.removeAttribute('aria-busy');showToast('图片加载失败，请重试。');};loader.src=url;
}
let toastTimer;
function showToast(text){$('.toast').textContent=text;$('.toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('.toast').classList.remove('visible'),2800);}

// Space exploration: tabs, keyboard navigation and real photograph hotspots.
let currentScene='lounge';
function hideHotspot(){ $('.hotspot-popover').hidden=true;$$('[data-hotspot]').forEach(button=>button.setAttribute('aria-expanded','false')); }
function selectScene(key,focus=false){
  currentScene=key;const scene=scenes[key],index=Object.keys(scenes).indexOf(key);hideHotspot();
  setImage($('#space-image'),scene.image,'原木序 · '+scene.label);$('#space-panel').dataset.scene=key;$('#space-panel').setAttribute('aria-labelledby','tab-'+key);
  $('#scene-title').textContent=scene.title;$('#scene-description').textContent=scene.description;$('#scene-count').textContent='0'+(index+1)+' / 03';
  $$('[role="tab"][data-scene]').forEach(button=>{const selected=button.dataset.scene===key;button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;if(selected&&focus)button.focus();});
  $$('[data-hotspot]').forEach((button,i)=>{const point=scene.points[i];button.style.left=point.x+'%';button.style.top=point.y+'%';button.setAttribute('aria-label','探索'+point.title);});
}
$$('[role="tab"][data-scene]').forEach(button=>{button.addEventListener('click',()=>selectScene(button.dataset.scene));button.addEventListener('keydown',event=>{const keys=Object.keys(scenes);let index=keys.indexOf(currentScene);if(event.key==='ArrowRight')index=(index+1)%keys.length;else if(event.key==='ArrowLeft')index=(index+keys.length-1)%keys.length;else if(event.key==='Home')index=0;else if(event.key==='End')index=keys.length-1;else return;event.preventDefault();selectScene(keys[index],true);});});
$$('[data-hotspot]').forEach(button=>button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')==='true';hideHotspot();if(open)return;const point=scenes[currentScene].points[Number(button.dataset.hotspot)];$('#hotspot-label').textContent=scenes[currentScene].label;$('#hotspot-title').textContent=point.title;$('#hotspot-description').textContent=point.description;$('#hotspot-gallery').dataset.start=String(point.image);$('.hotspot-popover').hidden=false;button.setAttribute('aria-expanded','true');}));
$('.hotspot-close').addEventListener('click',hideHotspot);
$('#space-panel').addEventListener('keydown',event=>{if(event.key==='Escape')hideHotspot();});
$('#hotspot-gallery').addEventListener('click',()=>openGallery('wood',spacePhotos,Number($('#hotspot-gallery').dataset.start),'生活空间'));
$$('[data-open-space]').forEach(button=>button.addEventListener('click',()=>openGallery('wood',spacePhotos,scenes[currentScene].galleryIndex,'生活空间')));

// Discrete, photographed exterior angles. No synthetic 3D or color changes.
let angleIndex=0;
const angleTabs=$('.angle-tabs');
angles.forEach((angle,index)=>{const button=document.createElement('button');button.textContent=angle.caption;button.setAttribute('role','tab');button.setAttribute('aria-selected',String(index===0));button.setAttribute('aria-controls','angle-image');button.tabIndex=index===0?0:-1;button.addEventListener('click',()=>setAngle(index));button.addEventListener('keydown',event=>{let next=index;if(event.key==='ArrowRight')next=index+1;else if(event.key==='ArrowLeft')next=index-1;else if(event.key==='Home')next=0;else if(event.key==='End')next=angles.length-1;else return;event.preventDefault();setAngle(next,true);});angleTabs.append(button);});
function setAngle(index,focus=false){angleIndex=(index+angles.length)%angles.length;const angle=angles[angleIndex];setImage($('#angle-image'),angle.file,'原木序 · '+angle.caption+'外观参考视图');$('#angle-count').textContent=String(angleIndex+1).padStart(2,'0')+' / 06';$('#angle-title').textContent=angle.caption;[...angleTabs.children].forEach((button,i)=>{const selected=i===angleIndex;button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;if(selected&&focus){button.focus();button.scrollIntoView({block:'nearest',inline:'nearest',behavior:reducedMotion?'instant':'smooth'});}});}
$('.angle-prev').addEventListener('click',()=>setAngle(angleIndex-1));$('.angle-next').addEventListener('click',()=>setAngle(angleIndex+1));
$('.angle-stage').addEventListener('keydown',event=>{if(event.target!==$('.angle-stage'))return;if(event.key==='ArrowRight'){event.preventDefault();setAngle(angleIndex+1);}if(event.key==='ArrowLeft'){event.preventDefault();setAngle(angleIndex-1);}});
function attachSwipe(el,action,ignore=()=>false){let start=null;el.addEventListener('pointerdown',event=>{if(ignore()||event.target.closest('button')||!event.isPrimary)return;start={x:event.clientX,y:event.clientY,id:event.pointerId};el.setPointerCapture(event.pointerId);});el.addEventListener('pointerup',event=>{if(!start||start.id!==event.pointerId)return;const dx=event.clientX-start.x,dy=event.clientY-start.y;start=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)action(dx<0?1:-1);});el.addEventListener('pointercancel',()=>{start=null;});}
attachSwipe($('.angle-stage'),step=>setAngle(angleIndex+step));
$$('[data-open-exterior]').forEach(button=>button.addEventListener('click',()=>openGallery('wood',angles,angleIndex,'外观参考视图')));

// Gallery with thumbnails, swipe, keyboard controls and zoom / pointer pan.
let galleryModel='wood',galleryPhotos=[],galleryIndex=0;
const galleryDialog=$('#gallery-dialog'),galleryImage=$('#gallery-image'),galleryWrap=$('.gallery-image-wrap');
let galleryZoom=1;
function applyGalleryZoom(value){galleryZoom=Math.max(1,Math.min(3,value));galleryWrap.classList.toggle('zoomed',galleryZoom>1);galleryImage.style.setProperty('--gallery-zoom',String(galleryZoom));$('#gallery-scale').textContent=Math.round(galleryZoom*100)+'%';$('#gallery-smaller').disabled=galleryZoom<=1;$('#gallery-zoom').disabled=galleryZoom>=3;if(galleryZoom===1)galleryImage.style.transformOrigin='50% 50%';}
function resetZoom(){applyGalleryZoom(1);}
function openGallery(model,photos=models[model].photos,start=0,category='车型图库'){
  galleryModel=model;galleryPhotos=photos;galleryIndex=Math.max(0,Math.min(start,photos.length-1));$('#gallery-series').textContent=models[model].code;$('#gallery-title').textContent=models[model].name+' · '+category;
  const strip=$('.gallery-thumbnails');strip.replaceChildren();photos.forEach((photo,index)=>{const button=document.createElement('button');button.setAttribute('aria-label','查看'+photo.caption);button.setAttribute('aria-current',String(index===galleryIndex));const img=new Image();img.src='assets/'+photo.file+'.webp';img.alt='';img.loading='lazy';button.append(img);button.addEventListener('click',()=>updateGallery(index));strip.append(button);});
  updateGallery(galleryIndex);showDialog(galleryDialog);
}
function updateGallery(index){resetZoom();galleryIndex=(index+galleryPhotos.length)%galleryPhotos.length;const photo=galleryPhotos[galleryIndex];setImage(galleryImage,photo.file,models[galleryModel].name+' · '+photo.caption);$('#gallery-caption').textContent=photo.caption;$('#gallery-counter').textContent=String(galleryIndex+1).padStart(2,'0')+' / '+String(galleryPhotos.length).padStart(2,'0');[...$('.gallery-thumbnails').children].forEach((button,i)=>button.setAttribute('aria-current',String(i===galleryIndex)));}
$('.gallery-prev').addEventListener('click',()=>updateGallery(galleryIndex-1));$('.gallery-next').addEventListener('click',()=>updateGallery(galleryIndex+1));
galleryDialog.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();updateGallery(galleryIndex+1);}if(event.key==='ArrowLeft'){event.preventDefault();updateGallery(galleryIndex-1);}});
function toggleZoom(){applyGalleryZoom(galleryZoom>1?1:1.75);}
$('#gallery-zoom').addEventListener('click',()=>applyGalleryZoom(galleryZoom+.25));
$('#gallery-smaller').addEventListener('click',()=>applyGalleryZoom(galleryZoom-.25));
$('#gallery-reset').addEventListener('click',resetZoom);
let zoomStart=null;galleryWrap.addEventListener('pointerdown',event=>{zoomStart={x:event.clientX,y:event.clientY};});galleryWrap.addEventListener('pointerup',event=>{if(zoomStart&&Math.hypot(event.clientX-zoomStart.x,event.clientY-zoomStart.y)<8)toggleZoom();zoomStart=null;});
galleryWrap.addEventListener('pointermove',event=>{if(!galleryWrap.classList.contains('zoomed'))return;const box=galleryWrap.getBoundingClientRect();const x=Math.max(0,Math.min(100,(event.clientX-box.left)/box.width*100)),y=Math.max(0,Math.min(100,(event.clientY-box.top)/box.height*100));galleryImage.style.transformOrigin=x+'% '+y+'%';});
attachSwipe($('.gallery-main'),step=>updateGallery(galleryIndex+step),()=>galleryWrap.classList.contains('zoomed'));
$$('[data-gallery]').forEach(button=>button.addEventListener('click',()=>openGallery(button.dataset.gallery,models[button.dataset.gallery].photos,Number(button.dataset.start)||0)));
$('#gallery-contact').addEventListener('click',()=>openContact(galleryModel));

// Complete model sheets and consultation that carries the chosen model.
let productModel='wood';
function openProduct(key){productModel=key;const model=models[key];$('#product-dialog').dataset.model=key;setImage($('#product-image'),model.cover,model.name+'车型外观参考图');$('#product-code').textContent=model.code+' / 宿营车';$('#product-title').textContent=model.name;$('#product-description').textContent=model.description;$('#product-official').href=model.url;const facts=$('#product-facts');facts.replaceChildren();model.facts.forEach(([label,value])=>{const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;row.append(dt,dd);facts.append(row);});showDialog($('#product-dialog'));}
$$('[data-product]').forEach(button=>button.addEventListener('click',()=>openProduct(button.dataset.product)));
$('#product-contact').addEventListener('click',()=>openContact(productModel));$('#product-gallery').addEventListener('click',()=>openGallery(productModel));$('#compare-open').addEventListener('click',()=>showDialog($('#compare-dialog')));
const interest=$('#interest'),topic=$('#topic');
function updateEmail(){const name=interest.options[interest.selectedIndex].text,question=topic.value;$('#email-link').href='mailto:909675322@qq.com?subject='+encodeURIComponent('沃森威尔咨询 · '+name+' · '+question)+'&body='+encodeURIComponent('您好，我想了解'+name+'的'+question+'。请与我沟通相关信息。');}
function openContact(model){if(model&&[...interest.options].some(option=>option.value===model))interest.value=model;closeMenu();updateEmail();showDialog($('#contact-dialog'));}
$$('[data-contact]').forEach(button=>button.addEventListener('click',()=>openContact(button.dataset.contact||null)));interest.addEventListener('change',updateEmail);topic.addEventListener('change',updateEmail);updateEmail();
$('#copy-phone').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('19979106446');showToast('公司联系电话已复制：19979106446');}catch{showToast('公司联系电话：19979106446');}});
$('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('909675322@qq.com');showToast('咨询邮箱已复制：909675322@qq.com');}catch{showToast('咨询邮箱：909675322@qq.com');}});
const filmDialog=$('#film-dialog'),film=filmDialog.querySelector('video');
const filmSources={wood:{name:'原木序',code:'MUKUREN',file:'mukuren-promo.mp4',poster:'mukuren-promo-poster.jpg',duration:103.788},'1917':{name:'1917',code:'1917',file:'1917-promo.mp4',poster:'1917-promo-poster.jpg',duration:137.36},fantasy:{name:'范特西',code:'FANTASY',file:'fantasy-promo.mp4',poster:'fantasy-promo-poster.jpg',duration:155.24}};
const filmClock=seconds=>{const total=Math.round(seconds);return `${String(Math.floor(total/60)).padStart(2,'0')}:${String(total%60).padStart(2,'0')}`;};
function openFilm(key='wood'){
 const selected=filmSources[key]?key:'wood',source=filmSources[selected];
 film.pause();filmDialog.dataset.model=selected;$('#film-title').textContent=source.name+' · 完整宣传片';$('#film-series').textContent=source.code+' / ORIGINAL FILM';$('#film-description').textContent=source.name+' · 原声完整影片';$('#film-duration').textContent=filmClock(source.duration);film.poster='assets/'+source.poster;film.setAttribute('aria-label',source.name+'完整宣传片');
 $$('[data-film-switch]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filmSwitch===selected)));
 if(film.getAttribute('src')!=='assets/'+source.file){film.src='assets/'+source.file;film.load();}
 showDialog(filmDialog);film.muted=false;film.volume=.8;film.play().catch(()=>{});
}
$$('[data-film]').forEach(button=>button.addEventListener('click',()=>openFilm(button.dataset.film)));
$$('[data-film-switch]').forEach(button=>button.addEventListener('click',()=>openFilm(button.dataset.filmSwitch)));
$('#product-film').addEventListener('click',()=>openFilm(productModel));
filmDialog.addEventListener('close',()=>film.pause());
film.addEventListener('loadedmetadata',()=>{if(Number.isFinite(film.duration))$('#film-duration').textContent=filmClock(film.duration);});
film.addEventListener('error',()=>showToast('影片暂时无法播放，请切换其他车型或稍后重试。'));

// Navigation, chapter progress and low-motion fallbacks.
const menu=$('.menu'),navigation=$('#navigation');
function closeMenu(){navigation.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','打开导航');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';navigation.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'关闭导航':'打开导航');});navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeMenu();hideHotspot();}});
let ticking=false;const hero=$('.hero'),floating=$('.floating-contact'),chapterLinks=$$('.chapter-links a').filter(a=>!a.closest('.v52-context-nav'));
function updateScroll(){const h=document.documentElement,max=h.scrollHeight-innerHeight;$('.read-progress').style.width=(max>0?scrollY/max*100:0)+'%';floating.classList.toggle('visible',scrollY>hero.offsetHeight*.8);let active='';chapterLinks.forEach(link=>{const href=link.getAttribute('href');const section=href?.startsWith('#')?document.getElementById(href.slice(1)):null;if(section&&section.getBoundingClientRect().top<=180)active=link.getAttribute('href');});chapterLinks.forEach(link=>{if(link.getAttribute('href')===active)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current');});ticking=false;}
addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(updateScroll);},{passive:true});addEventListener('resize',updateScroll);updateScroll();
const track=$('.detail-track');function scrollDetails(step){const card=track.querySelector('.detail-card');track.scrollBy({left:step*(card.getBoundingClientRect().width+28),behavior:reducedMotion?'instant':'smooth'});}
function updateDetailButtons(){$('#detail-prev').disabled=track.scrollLeft<5;$('#detail-next').disabled=track.scrollLeft>=track.scrollWidth-track.clientWidth-5;}
$('#detail-prev').addEventListener('click',()=>scrollDetails(-1));$('#detail-next').addEventListener('click',()=>scrollDetails(1));track.addEventListener('scroll',updateDetailButtons,{passive:true});track.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();scrollDetails(1);}if(event.key==='ArrowLeft'){event.preventDefault();scrollDetails(-1);}});addEventListener('resize',updateDetailButtons);updateDetailButtons();

// Visitor-controlled interface size; stored on this browser only.
let interfaceScale=1;
try{const saved=Number(localStorage.getItem('wowsen-interface-scale'));if(saved>=.8&&saved<=1.25)interfaceScale=saved;}catch{}
function applyInterfaceScale(value){
  const next=Math.max(.8,Math.min(1.25,Math.round(value*100)/100));
  const point=document.elementFromPoint(innerWidth*.4,innerHeight*.5);
  const anchor=next!==interfaceScale?point?.closest('#vehicle-3d,.space-stage,.angle-stage,.collection-card,.film-window,section'):null;
  const beforeTop=anchor?.getBoundingClientRect().top;
  interfaceScale=next;document.documentElement.style.setProperty('--ui-scale',String(interfaceScale));$('#ui-scale').textContent=Math.round(interfaceScale*100)+'%';$('#ui-smaller').disabled=interfaceScale<=.8;$('#ui-larger').disabled=interfaceScale>=1.25;
  try{localStorage.setItem('wowsen-interface-scale',String(interfaceScale));}catch{}
  if(anchor&&Number.isFinite(beforeTop)){
    const top=anchor.getBoundingClientRect().top;
    const headerBottom=($('.header')?.getBoundingClientRect().height||0)+($('.product-nav')?.getBoundingClientRect().height||0)+16;
    const target=anchor.id==='vehicle-3d'&&beforeTop>=0?Math.max(beforeTop,headerBottom):beforeTop;
    scrollTo({top:Math.max(0,scrollY+top-target),behavior:'instant'});
  }
  requestAnimationFrame(()=>{updateScroll();updateDetailButtons();});
}
function closeDisplayPanel(){$('#display-panel').hidden=true;$('.display-toggle').setAttribute('aria-expanded','false');}
$('.display-toggle').addEventListener('click',()=>{const open=$('#display-panel').hidden;$('#display-panel').hidden=!open;$('.display-toggle').setAttribute('aria-expanded',String(open));});
$('#display-close').addEventListener('click',closeDisplayPanel);$('#ui-smaller').addEventListener('click',()=>applyInterfaceScale(interfaceScale-.05));$('#ui-larger').addEventListener('click',()=>applyInterfaceScale(interfaceScale+.05));$('#ui-reset').addEventListener('click',()=>applyInterfaceScale(1));document.addEventListener('keydown',event=>{if(event.key==='Escape')closeDisplayPanel();});document.addEventListener('click',event=>{if(!event.target.closest('#display-panel,.display-toggle'))closeDisplayPanel();});applyInterfaceScale(interfaceScale);
