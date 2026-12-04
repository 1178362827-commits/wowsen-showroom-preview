(() => {
  'use strict';
  const models=[{"id": "mukuren", "name": "原木序", "en": "MUKUREN", "type": "宿营", "description": "原木色生活空间，温暖每一次停留。", "cover": "/wowsen-showroom-preview/assets/wood-studio.webp", "source": "https://www.wowsen.cn/list_31/"}, {"id": "1917", "name": "1917", "en": "1917", "type": "宿营", "description": "绿色车身，经典的外观姿态。", "cover": "/wowsen-showroom-preview/assets/collection-studio/1917-00a0582a28-640.webp", "source": "https://www.wowsen.cn/list_28/59.html"}, {"id": "fantasy", "name": "范特西", "en": "FANTASY", "type": "宿营", "description": "红白双色，让出发多一点想象。", "cover": "/wowsen-showroom-preview/assets/collection-studio/fantasy-8d5a205f6b-640.webp", "source": "https://www.wowsen.cn/list_30/"}, {"id": "black-warrior", "name": "福特黑武士", "en": "BLACK WARRIOR", "type": "商务", "description": "从城市出发，拓展多人出行的空间。", "cover": "/wowsen-showroom-preview/assets/black-warrior-card-v43-be466a6c2e1e.png", "source": "https://www.wowsen.cn/wowsen/19.html"}, {"id": "retail", "name": "公路售卖车", "en": "ON THE ROAD", "type": "移动商用", "description": "把热爱与生意，一起带上路。", "cover": "/wowsen-showroom-preview/assets/retail-card-v43-2178a5e89d61.png", "source": "https://www.wowsen.cn/list_27/58.html"}, {"id": "pet-transport", "name": "宠物运输车", "en": "PET TRANSPORT", "type": "移动商用", "description": "专用行车空间，陪伴每一段同行。", "cover": "/wowsen-showroom-preview/assets/pet-transport-card-v43-0adc2cebbc54.png", "source": "https://www.wowsen.cn/list_29/60.html"}];
  const dialog=document.querySelector('#compare-dialog');
  if(!dialog)return;
  const old=dialog.querySelector('.compare-table');
  const selected=new Set(['mukuren','1917','fantasy']);
  const picks=document.createElement('div');picks.className='v53-compare-picks';picks.setAttribute('role','group');picks.setAttribute('aria-label','选择对照车型');
  const status=document.createElement('p');status.className='v53-compare-status';status.setAttribute('role','status');
  const hint=document.createElement('p');hint.className='v53-compare-scroll-hint';hint.textContent='左右滑动，查看所选车型 →';
  old.before(picks,status,hint);
  const title=document.querySelector('#compare-open');title.innerHTML='六款车型，选一选 <span>＋</span>';
  const facts={
    mukuren:['宿营生活','白色车身 · 营地主题涂装','木色内饰、座椅与厨房','互动3D · 外观与内饰图库'],
    '1917':['宿营生活','绿橙双色 · 经典外观','车内座椅与桌面','外观内饰图库 · 座椅折叠片段'],
    fantasy:['宿营生活','红白双色 · 升顶外观','后舱收纳与休憩空间','外观内饰图库 · 升顶与尾门台板片段'],
    'black-warrior':['商务出行','深色车身 · 商务姿态','座舱官方展示画面','官方外观与座舱影像'],
    retail:['移动商用','橙黑车身 · COFFEE涂装','外观与车身细节','多角度外观与细节图库'],
    'pet-transport':['专用运输','白色高顶 · 封闭车身','车身侧面与尾部','多角度外观图库']
  };
  function render(){
    const chosen=models.filter(m=>selected.has(m.id));
    picks.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(selected.has(b.dataset.id))));
    status.textContent=`已选 ${chosen.length} / 3 款。可先取消一款，再加入其他车型。`;
    const table=document.createElement('table');
    const caption=document.createElement('caption');caption.textContent='所选车型的展示内容与用途对照';table.append(caption);
    const head=document.createElement('thead');const tr=document.createElement('tr');tr.innerHTML='<th scope="col">车型</th>';
    chosen.forEach(m=>{const th=document.createElement('th');th.scope='col';const img=document.createElement('img');img.src=m.cover;img.alt='';img.loading='lazy';const span=document.createElement('span');span.textContent=m.name;th.append(img,span);tr.append(th);});head.append(tr);table.append(head);
    const body=document.createElement('tbody');
    ['用途方向','展示车外观','空间看点','可探索内容','进一步了解'].forEach((label,i)=>{
      const row=document.createElement('tr');const th=document.createElement('th');th.scope='row';th.textContent=label;row.append(th);
      chosen.forEach(m=>{const td=document.createElement('td');if(i<4)td.textContent=facts[m.id][i];else{const a=document.createElement('a');a.href=`/wowsen-showroom-preview/models/${m.id}/`;a.textContent=`了解${m.name} ↗`;td.append(a);}row.append(td);});body.append(row);
    });table.append(body);old.replaceChildren(table);
  }
  models.forEach(m=>{const b=document.createElement('button');b.type='button';b.dataset.id=m.id;b.textContent=m.name;b.addEventListener('click',()=>{if(selected.has(m.id)){if(selected.size===1){status.textContent='至少保留一款车型。';return;}selected.delete(m.id);}else{if(selected.size===3){status.textContent='已选择3款，请先取消一款再加入'+m.name+'。';return;}selected.add(m.id);}render();});picks.append(b);});
  render();
})();
