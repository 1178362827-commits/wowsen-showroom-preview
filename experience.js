'use strict';
// The three original brand films remain independent of the depth opening.
(()=>{
 const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const scenes={wood:{name:'原木序'},'1917':{name:'1917'},fantasy:{name:'范特西'}};
 const preview=q('#scroll-film'),range=q('#film-scrubber');let previewKey='wood',previewPaused=reduced,previewVisible=false;
 const films={wood:{file:'wood-preview',poster:'cinematic/wood-poster-1920.jpg',code:'MUKUREN / 原木序'},'1917':{file:'1917-preview',poster:'cinematic/1917-poster-1920.jpg',code:'1917'},fantasy:{file:'fantasy-preview',poster:'cinematic/fantasy-poster-1920.jpg',code:'FANTASY / 范特西'}};
 function previewSource(){if(!preview.getAttribute('src')){preview.src='assets/cinematic/'+films[previewKey].file+(innerWidth<701?'-960.mp4':'-1440.mp4');preview.load();}}
 function previewPlay(){if(!previewVisible||previewPaused||document.hidden)return;previewSource();preview.play().catch(()=>{});}
 new IntersectionObserver(entries=>{previewVisible=entries.some(e=>e.isIntersecting);if(previewVisible)previewPlay();else preview.pause();},{threshold:.25}).observe(preview);
 qa('[data-preview-film]').forEach(b=>b.addEventListener('click',()=>{previewKey=b.dataset.previewFilm;preview.pause();preview.removeAttribute('src');preview.poster='assets/'+films[previewKey].poster;previewSource();q('#preview-film-name').textContent=films[previewKey].code;qa('[data-preview-film]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));const button=q('#preview-full-film');button.dataset.film=previewKey;button.innerHTML='观看'+scenes[previewKey].name+'完整宣传片 <span>↗</span>';previewPlay();}));
 q('#preview-pause').addEventListener('click',()=>{previewPaused=!previewPaused;q('#preview-pause').setAttribute('aria-pressed',String(previewPaused));q('#preview-pause').setAttribute('aria-label',previewPaused?'播放影像预览':'暂停影像预览');q('#preview-pause').textContent=previewPaused?'▷':'Ⅱ';if(previewPaused)preview.pause();else previewPlay();});
 preview.addEventListener('timeupdate',()=>{if(!Number.isFinite(preview.duration))return;range.value=String(Math.round(preview.currentTime/preview.duration*1000));q('#film-time').textContent=String(Math.floor(preview.currentTime/60)).padStart(2,'0')+':'+String(Math.floor(preview.currentTime%60)).padStart(2,'0');});range.addEventListener('input',()=>{previewSource();if(Number.isFinite(preview.duration))preview.currentTime=Number(range.value)/1000*Math.max(0,preview.duration-.05);});
 preview.addEventListener('error',()=>{q('#film-story-caption').textContent='预览暂未加载，可打开完整宣传片。';});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){preview.pause();}else{previewPlay();}});
 if(!reduced){const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');reveal.unobserve(entry.target);}}),{threshold:.1});qa('.section-heading,.manifesto,.collection-card,.brand-copy,.visit-title').forEach(el=>{el.classList.add('motion-reveal');reveal.observe(el);});}
})();
