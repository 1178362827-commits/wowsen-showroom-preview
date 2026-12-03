(() => {
  'use strict';
  const media = {"clips": [{"id": "1917-seat", "model": "1917", "label": "座椅折叠", "start": 106.6, "end": 112.2, "posterTime": 109.65, "description": "从靠背到平整座面，看看实车中的折叠过程。", "poster": {"src": "/wowsen-showroom-preview/assets/features-v53/1917-109.7-ece1b404a86b.webp", "thumb": "/wowsen-showroom-preview/assets/features-v53/1917-109.7-ece1b404a86b-640.webp", "label": "座椅折叠", "category": "内饰", "credit": "1917原始宣传片 · 01:49.7 · 原生3840×2160画面", "sourceTime": 109.65, "sha256": "ece1b404a86bb35bbea1eb6f986f6be92cc460eb1d34d708b94d6aa5c957f16d"}, "hd": {"src": "/wowsen-showroom-preview/assets/features-v53/1917-seat-hd-e8bf4882a677.mp4", "sha256": "e8bf4882a6770d30bc16a2eefa4ffecbdd261aadd9f4a3971048a5886e6ab9a4", "bytes": 3776341}, "uhd": {"src": "/wowsen-showroom-preview/assets/features-v53/1917-seat-uhd-c694c2414434.mp4", "sha256": "c694c2414434c344e205d630becdcfb655cb80cdb870f28492326efdcf262e89", "bytes": 11675346}}, {"id": "fantasy-roof", "model": "fantasy", "label": "升顶开启", "start": 68.8, "end": 72.2, "posterTime": 71.2, "description": "从车内操作到车外展开状态，感受向上的空间。", "poster": {"src": "/wowsen-showroom-preview/assets/features-v53/fantasy-71.2-1bd84316f725.webp", "thumb": "/wowsen-showroom-preview/assets/features-v53/fantasy-71.2-1bd84316f725-640.webp", "label": "升顶开启", "category": "内饰", "credit": "范特西原始宣传片 · 01:11.2 · 原生3840×2160画面", "sourceTime": 71.2, "sha256": "1bd84316f725dec77a8c70d3529246c3a75b459b673089e26e764ddb811e96a8"}, "hd": {"src": "/wowsen-showroom-preview/assets/features-v53/fantasy-roof-hd-24a34a41df72.mp4", "sha256": "24a34a41df726cd2d34bd2b30d4a2ed6584e4cc8d0b8e3d68ebccf43a7528209", "bytes": 3405951}, "uhd": {"src": "/wowsen-showroom-preview/assets/features-v53/fantasy-roof-uhd-9599120e2727.mp4", "sha256": "9599120e27279c3e63da97712b856c8a5b01cb01cdf44d2cc9f7103cd5e0f9d5", "bytes": 10377976}}, {"id": "fantasy-tailgate-table", "model": "fantasy", "label": "尾门折叠台", "start": 86.3, "end": 88.7, "posterTime": 87.9, "description": "放下尾门台板，露出其后的收纳空间。", "poster": {"src": "/wowsen-showroom-preview/assets/features-v53/fantasy-87.9-b1dc26543ba8.webp", "thumb": "/wowsen-showroom-preview/assets/features-v53/fantasy-87.9-b1dc26543ba8-640.webp", "label": "尾门折叠台", "category": "内饰", "credit": "范特西原始宣传片 · 01:27.9 · 原生3840×2160画面", "sourceTime": 87.9, "sha256": "b1dc26543ba87f616f64e0955856db6d1cd48d6d27b9a5aaa9ec939c6a3568cb"}, "hd": {"src": "/wowsen-showroom-preview/assets/features-v53/fantasy-tailgate-table-hd-56e733f34aa9.mp4", "sha256": "56e733f34aa9ce64ce8604bfc3c1f8b8a8572c5b9f88773837a8b6a490c61bdd", "bytes": 1816866}, "uhd": {"src": "/wowsen-showroom-preview/assets/features-v53/fantasy-tailgate-table-uhd-d73fcdd3d5aa.mp4", "sha256": "d73fcdd3d5aa40f05aea3c10d1156f7c0f4d64f3c52ad1aaa2e066d4aacd3efc", "bytes": 5595398}}, {"id": "fantasy-rest", "model": "fantasy", "label": "车内休憩", "start": 128.6, "end": 131.8, "posterTime": 129.3, "description": "看看铺好床后的车内空间与夜间照明。", "poster": {"src": "/wowsen-showroom-preview/assets/features-v53/fantasy-129.3-9e2997372213.webp", "thumb": "/wowsen-showroom-preview/assets/features-v53/fantasy-129.3-9e2997372213-640.webp", "label": "车内休憩", "category": "内饰", "credit": "范特西原始宣传片 · 02:09.3 · 原生3840×2160画面", "sourceTime": 129.3, "sha256": "9e29973722134575e081c70b33e979fb95f81e4f6d957adff072bb1826187b9c"}, "hd": {"src": "/wowsen-showroom-preview/assets/features-v53/fantasy-rest-hd-705de80d75ad.mp4", "sha256": "705de80d75ad413d2250340cd033fbe973d34e3b120172814018feeead32ba69", "bytes": 2457663}, "uhd": {"src": "/wowsen-showroom-preview/assets/features-v53/fantasy-rest-uhd-edc78b2e94f1.mp4", "sha256": "edc78b2e94f1f559bf788a4f7db8f513fb6f390a1e28b4a2fe8642ab373b02d1", "bytes": 7847461}}]};
  const names = {'1917':'1917',fantasy:'范特西'};
  const root = document.querySelector('#v52-explorer') || document.querySelector('[data-v42-gallery]');
  if (!root) return;
  const block = document.createElement('section');
  block.className = 'v53-features';
  if (!document.querySelector('#v52-explorer')) block.classList.add('wrap');
  block.setAttribute('aria-label','实车功能影像');
  block.hidden = true;
  root.after(block);
  const dialog = document.createElement('dialog');
  dialog.className = 'v53-film-dialog';
  dialog.setAttribute('aria-labelledby','v53-film-title');
  dialog.innerHTML = `<header><div><p class="eyebrow">WOWSEN / IN USE</p><h3 id="v53-film-title"></h3></div><button type="button" data-close aria-label="关闭实车功能片段">×</button></header>
    <video playsinline controls preload="none" aria-label="实车功能片段"></video>
    <div class="v53-film-controls"><button type="button" data-play>播放</button><button type="button" data-replay>重新播放</button><label>画质 <select aria-label="功能片段画质"><option value="hd">高清 1080P</option><option value="uhd">原生 4K</option></select></label><output aria-live="polite"></output></div>
    <p class="v53-film-source"></p>`;
  document.body.append(dialog);
  const video = dialog.querySelector('video');
  const play = dialog.querySelector('[data-play]');
  const quality = dialog.querySelector('select');
  const output = dialog.querySelector('output');
  let active, opener, selectedModel, request = 0;
  function loadClip(q, time = 0, resume = true) {
    const token = ++request;
    video.pause();
    play.textContent='播放';
    output.textContent = '正在载入…';
    video.onloadedmetadata = () => {
      if (token !== request || !dialog.open) return;
      output.textContent = `${video.videoWidth} × ${video.videoHeight}`;
    };
    video.oncanplay = () => {
      if (token !== request || !dialog.open) return;
      video.oncanplay=null;
      video.currentTime = Math.min(time,Math.max(0,video.duration-.05));
      if (resume) video.play().catch(()=>{play.textContent='播放';});
    };
    video.src = active[q].src;
    video.load();
  }
  function openClip(c, from) {
    opener = from;
    document.querySelectorAll('dialog[open]').forEach(d=>d.close());
    active = c;
    dialog.querySelector('h3').textContent=`${names[c.model]} · ${c.label}`;
    dialog.querySelector('.v53-film-source').textContent=`${names[c.model]}原始宣传片 · ${stamp(c.start)}–${stamp(c.end)}。展示影片中的实车状态，具体配置以车型资料与顾问确认为准。`;
    video.poster=c.poster.src;
    video.muted=true;
    quality.value='hd';
    dialog.showModal();
    loadClip('hd');
  }
  function stamp(t){return `${String(Math.floor(t/60)).padStart(2,'0')}:${(t%60).toFixed(1).padStart(4,'0')}`;}
  function render(model) {
    if(model===selectedModel)return;
    selectedModel=model;
    if(dialog.open)dialog.close();
    const clips = media.clips.filter(c=>c.model===model);
    block.hidden=!clips.length;
    block.replaceChildren();
    if(!clips.length)return;
    const h=document.createElement('div');h.className='v53-feature-heading';
    h.innerHTML='<div><p class="eyebrow">SPACE, IN MOTION</p><h3>看看，空间如何展开。</h3></div><p>实车片段 · 可切换原生4K</p>';
    const grid=document.createElement('div');grid.className='v53-feature-grid';
    grid.dataset.count=clips.length;
    clips.forEach(c=>{
      const button=document.createElement('button');button.type='button';button.className='v53-feature-card';
      button.dataset.feature=c.id;button.setAttribute('aria-label',`观看${names[model]}${c.label}实车片段`);
      const sizes=clips.length===1?'(max-width: 800px) 90vw, 740px':'(max-width: 700px) 90vw, 33vw';
      button.innerHTML=`<span class="v53-feature-image"><img src="${c.poster.thumb}" srcset="${c.poster.thumb} 640w, ${c.poster.src} 3840w" sizes="${sizes}" alt="${names[model]} · ${c.label}" loading="lazy"><span class="v53-feature-play" aria-hidden="true">▶</span><small>${(c.end-c.start).toFixed(1)}s</small></span><span class="v53-feature-copy"><strong>${c.label} <span aria-hidden="true">↗</span></strong><span>${c.description}</span></span>`;
      button.addEventListener('click',()=>openClip(c,button));grid.append(button);
    });
    block.append(h,grid);
  }
  dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
  play.addEventListener('click',()=>{if(video.paused)video.play().catch(()=>{output.textContent='点击视频播放控件重试';});else video.pause();});
  dialog.querySelector('[data-replay]').addEventListener('click',()=>{video.currentTime=0;video.play().catch(()=>{});});
  quality.addEventListener('change',()=>loadClip(quality.value,video.currentTime,!video.paused&&!video.ended));
  video.addEventListener('play',()=>play.textContent='暂停');
  video.addEventListener('pause',()=>play.textContent=video.ended?'再次播放':'播放');
  video.addEventListener('ended',()=>play.textContent='再次播放');
  video.addEventListener('error',()=>{if(dialog.open&&video.getAttribute('src'))output.textContent='片段载入失败，请重新打开或切换画质。';});
  dialog.addEventListener('close',()=>{
    request++;video.onloadedmetadata=null;video.oncanplay=null;video.pause();video.removeAttribute('src');video.load();output.textContent='';
    opener?.focus({preventScroll:true});
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();});
  const exterior=document.querySelector('#exterior');
  if(exterior){
    render(exterior.dataset.exploreModel);
    new MutationObserver(()=>render(exterior.dataset.exploreModel)).observe(exterior,{attributes:true,attributeFilter:['data-explore-model']});
  }else render(root.dataset.v42Gallery);
})();
