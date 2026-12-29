(function(){
 var top=10;
 function movable(el){
  var sx,sy,ox,oy,on=false,moved=false;
  if(el.tagName!=='A')el.tabIndex=0;
  function get(n){return parseFloat(el.style.getPropertyValue(n))||0}
  function set(x,y){el.style.setProperty('--x',x+'px');el.style.setProperty('--y',y+'px')}
  el.addEventListener('pointerdown',function(e){moved=false;if(e.button||e.pointerType==='touch')return;on=true;sx=e.clientX;sy=e.clientY;ox=get('--x');oy=get('--y');el.style.zIndex=++top;el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',function(e){if(!on)return;var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>6)moved=true;if(moved){el.classList.add('dragging');set(ox+dx,oy+dy)}});
  ['pointerup','pointercancel'].forEach(function(t){el.addEventListener(t,function(){on=false;el.classList.remove('dragging')})});
  el.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
  el.addEventListener('dragstart',function(e){e.preventDefault()});
 }
 function fill(slot,src){
  var box=slot.querySelector('.frame'),i=new Image();
  i.alt=slot.dataset.label;i.src=src;
  i.onload=function(){box.textContent='';box.appendChild(i)};
 }
 // looks for photos/<folder>/<name>.jpg (or jpeg, png, webp)
 function find(slot,base){
  var ext=['jpg','jpeg','png','webp','JPG'],n=0;
  (function next(){if(n>=ext.length)return;var i=new Image(),u=base+'.'+ext[n++];i.onload=function(){fill(slot,u)};i.onerror=next;i.src=u})();
 }
 var atlas=document.querySelector('.atlas');
 if(atlas){
  var sh=document.querySelector('[data-shuffle]');
  sh.onclick=function(){atlas.querySelectorAll('.stamp').forEach(function(s){s.style.setProperty('--x',(Math.random()*90-45)+'px');s.style.setProperty('--y',(Math.random()*70-35)+'px');s.style.setProperty('--r',(Math.random()*24-12)+'deg')})};
 }
 document.querySelectorAll('.view').forEach(function(v){
  v.querySelectorAll('.movable').forEach(movable);
  var slots=[].slice.call(v.querySelectorAll('[data-photo]'));
  if(v.dataset.folder&&!window.PREVIEW)slots.forEach(function(s){find(s,'../photos/'+v.dataset.folder+'/'+s.dataset.photo)});
  var input=v.querySelector('input[type=file]'),used=0;
  if(input){
   v.querySelector('[data-try]').onclick=function(){input.click()};
   input.onchange=function(){[].forEach.call(input.files,function(f){fill(slots[used++%slots.length],URL.createObjectURL(f))});input.value=''};
  }
  var track=v.querySelector('.pages'),prev=v.querySelector('[data-prev]'),next=v.querySelector('[data-next]'),count=v.querySelector('[data-count]');
  if(!prev)return;
  function update(){var w=track.clientWidth||1,n=Math.round(track.scrollWidth/w),i=Math.round(track.scrollLeft/w);prev.disabled=i<=0;next.disabled=i>=n-1;count.textContent=(i+1)+' / '+n}
  function flip(d){track.scrollBy({left:d*track.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
  prev.onclick=function(){flip(-1)};next.onclick=function(){flip(1)};
  track.addEventListener('scroll',update);addEventListener('resize',update);addEventListener('hashchange',function(){setTimeout(update,0)});
  var lock=0;
  track.addEventListener('wheel',function(e){if(Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;e.preventDefault();if(Date.now()-lock>600&&Math.abs(e.deltaY)>8){lock=Date.now();flip(e.deltaY>0?1:-1)}},{passive:false});
  addEventListener('keydown',function(e){if(!v.offsetParent)return;if(e.key==='ArrowRight')flip(1);if(e.key==='ArrowLeft')flip(-1)});
  update();
 });
})();
