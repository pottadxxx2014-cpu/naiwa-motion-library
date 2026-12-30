'use strict';
const el=id=>document.getElementById(id), film=el('view');
const pad=(n,w=2)=>String(n).padStart(w,'0');
const norm=q=>q.toUpperCase().replace(/\s/g,'').replace(/^([ABCRWMD])([1-9])$/,(_,c,n)=>c+'0'+n);
const find=c=>clips.find(q=>q.code===norm(c));
const featured='B26 B09 W01 R02 R08 A22 B19 B02 B13 W09 B28 D01'.split(' ');
const aliases={B09:'跳沟双脚落地',R08:'下坡翻滚',R02:'贴掌低爬',B14:'草地坐下',W09:'椅子坐下',W03:'挥舞宝剑',W04:'开枪',W07:'爬楼梯',B24:'流泪',W01:'冲刺'};
const groups={'全部':()=>true,'精选':a=>featured.includes(a.code),'移动':a=>[2,3,6,7].includes(a.group)||['A05','M04','M05','W01','W06','W07','D03'].includes(a.code),
 '日常':a=>[1,4,8,9,10,15].includes(a.group)||['A23','M01','M02'].includes(a.code),
 '双人':a=>['B26','B27','B28','A22','A24','B25'].includes(a.code),
 '地面':a=>[8].includes(a.group)||['R02','R08'].includes(a.code),
 '战斗':a=>a.group===12||['W03','W04','W05','M03'].includes(a.code)};
let current,category='全部',selection=[],position=1,serial=0,loop=true,cb=0;
const hasRVFC=!!film.requestVideoFrameCallback;
function child(host,tag,label){const a=document.createElement(tag);if(label)a.textContent=label;host.append(a);return a}
function btn(host,text,fn){const b=child(host,'button',text);b.type='button';b.onclick=fn;return b}
function paint(f){
  position=Math.max(1,Math.min(current.n,f));const bar=el('seek');
  bar.value=position;bar.style.setProperty('--pos',((position-1)/(current.n-1)*100)+'%');
  el('frame').value=pad(position,3)+' / '+pad(current.n,3);
  bar.setAttribute('aria-valuetext','第 '+position+' 帧，共 '+current.n+' 帧');
  el('prev').disabled=position===1;el('next').disabled=position===current.n;
  const marker=current.markers.filter(x=>x[0]<=position).at(-1);
  for(const b of el('beats').children)b.classList.toggle('active',Number(b.dataset.f)===marker?.[0]);
}
function seek(f){
  paint(f);
  if(film.readyState>=1)film.currentTime=(current.start+position-1+.09)/current.fps;
}
function stop(){if(cb){if(hasRVFC)film.cancelVideoFrameCallback(cb);else cancelAnimationFrame(cb);cb=0}}
function tick(t,meta){
  cb=0;if(film.paused||film.ended)return;
  if(!film.seeking){
    const f=Math.floor((meta?.mediaTime??film.currentTime)*current.fps+.001)-current.start+1;
    if(f>current.n||(hasRVFC&&f===current.n)){
      if(loop)seek(1);else{advance(1,true);return}
    }else if(f>=1&&f!==position)paint(f);
  }
  run();
}
function run(){stop();if(!film.paused)cb=hasRVFC?film.requestVideoFrameCallback(tick):requestAnimationFrame(tick)}
function play(){if(position>=current.n)seek(1);film.play().catch(()=>{if(film.paused)el('start').textContent='▶ 播放'})}
function pauseAt(f){film.pause();stop();seek(f)}
function toggle(){if(film.paused)play();else film.pause()}
function advance(dir,autoplay=true){
  let all=selection.includes(current)?selection:clips;
  const next=all[(all.indexOf(current)+dir+all.length)%all.length];
  load(next,autoplay)
}
function syncList(){
  for(const b of el('items').querySelectorAll('[data-code]'))b.setAttribute('aria-current',b.dataset.code===current.code?'true':'false');
  const a=el('motion-'+current.code),list=el('items');if(!a)return;
  const delta=a.getBoundingClientRect().top-list.getBoundingClientRect().top;
  if(delta<0||delta+a.offsetHeight>list.clientHeight)list.scrollTop+=delta-list.clientHeight/2+a.offsetHeight/2;
}
function display(){
  const s=norm(el('query').value);
  selection=clips.filter(a=>groups[category](a)&&norm(a.code+a.name+a.category+a.source+(aliases[a.code]||'')).includes(s));
  if(category==='精选')selection.sort((a,b)=>featured.indexOf(a.code)-featured.indexOf(b.code));
  el('matches').textContent=selection.length;el('items').replaceChildren();
  for(const b of el('filters').children)b.setAttribute('aria-pressed',String(category===b.textContent));
  for(const a of selection){
    const button=btn(el('items'),null,()=>{
      load(a,true);
      if(matchMedia('(max-width:840px)').matches)document.querySelector('.stage').scrollIntoView({block:'start'});
    });
    button.id='motion-'+a.code;button.dataset.code=a.code;
    const i=clips.indexOf(a),icon=child(button,'span');icon.className='thumb';
    icon.style.backgroundPosition=(i%10*100/9)+'% '+Math.floor(i/10)*100/7+'%';
    const meta=child(button,'article');child(meta,'b',a.name);child(meta,'small',a.code+'    ·    '+(a.n/a.fps).toFixed(2)+' s');
    child(button,'i','▶')
  }
  if(!selection.length)btn(el('items'),'没有找到，显示全部动作',()=>{category='全部';el('query').value='';display()});
  if(current)syncList()
}
function load(a,autoplay){
  if(!a)return;
  const id=++serial,different=a.group!==current?.group;
  film.pause();stop();current=a;el('error').hidden=true;
  el('title').textContent=a.name;el('id').textContent=a.code;el('group').textContent=a.category+'　/　第 '+pad(a.group)+' 组';
  el('kind').textContent=a.kind;el('source').textContent=a.source+'　·　'+a.fps+' fps';
  el('cue').textContent=a.caption;el('reason').textContent=a.reason;
  document.title=a.name+' · 奶蛙动作库';
  el('beats').replaceChildren();
  for(const [f,m]of a.markers){
    const b=btn(el('beats'),null,()=>pauseAt(f));b.dataset.f=f;
    child(b,'span',pad(f));child(b,'strong',m)
  }
  el('beats').scrollLeft=0;el('seek').max=a.n;paint(1);
  syncList();
  try{history.replaceState(null,'','#'+a.code)}catch{}
  const ready=()=>{
    if(id!==serial)return;
    film.playbackRate=Number(el('speed').value);seek(position);if(autoplay)play()
  };
  film.onloadedmetadata=ready;
  if(different){film.src='media/'+pad(a.group)+'.mp4';film.load()}
  else if(film.readyState>=1)ready();
}
for(const key of Object.keys(groups))btn(el('filters'),key,()=>{category=key;el('query').value='';display();el('items').scrollTop=0});
el('query').oninput=()=>{category='全部';display();el('items').scrollTop=0};
el('query').onkeydown=e=>{if(e.key==='Enter'&&selection.length){load(selection[0],true);el('query').blur()}};
el('shuffle').onclick=()=>{const items=(selection.length>1?selection:clips).filter(t=>t!==current);load(items[Math.floor(Math.random()*items.length)],true)};
el('start').onclick=film.onclick=toggle;
el('next').onclick=()=>pauseAt(position+1);el('prev').onclick=()=>pauseAt(position-1);
el('back').onclick=()=>advance(-1);el('forward').onclick=()=>advance(1);
el('speed').onchange=()=>film.playbackRate=Number(el('speed').value);
el('loop').onclick=()=>{loop=!loop;el('loop').setAttribute('aria-pressed',String(loop));el('loop').textContent=loop?'单段循环':'顺序连播'};
el('seek').oninput=e=>pauseAt(Number(e.target.value));
el('full').onclick=()=>{if(film.requestFullscreen)film.requestFullscreen().catch(()=>{});else film.webkitEnterFullscreen?.()};
el('info').onclick=el('credits').onclick=()=>el('about').showModal();
film.onplay=()=>{el('start').textContent='Ⅱ 暂停';run()};
film.onpause=()=>{stop();el('start').textContent='▶ 播放'};
film.onended=()=>{if(loop){seek(1);play()}else advance(1,true)};
film.onerror=()=>el('error').hidden=false;
window.onkeydown=e=>{
  if(e.target.matches('input,select,textarea')||el('about').open||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key===' '){e.preventDefault();toggle()}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();pauseAt(position+(e.key==='ArrowLeft'?-1:1))}
};
const boot=()=>load(find(location.hash.slice(1))||find('B26'),!matchMedia('(prefers-reduced-motion: reduce)').matches);
window.onhashchange=boot;display();boot();
