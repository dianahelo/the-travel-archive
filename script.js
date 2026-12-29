const journals = {
 italy:{country:"ITALY",title:"Italia",description:"An exchange semester, spontaneous weekends and the places that started feeling like mine.",trips:[
 {name:"VERONA",date:"SEPTEMBER 2025 — FEBRUARY 2026",title:"A semester in Verona",note:"The everyday kind of magic. Familiar streets, little cafés, late walks and a city that slowly became part of my routine.",image:"https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=1200&q=88",caption:"a place that started feeling like home"},
 {name:"ROMA",date:"WITH ANTON",title:"Postcards from Roma",note:"A few days of getting lost on purpose, looking up at every corner and collecting little moments along the way.",image:"https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1200&q=88",caption:"all roads, all the little detours"},
 {name:"DOLOMITES",date:"ITALY · MOUNTAIN DAYS",title:"A little higher up",note:"Big mountains, tiny people, fresh air and the kind of views that make you forget to check your phone.",image:"https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=88",caption:"somewhere between the clouds"}]},
 switzerland:{country:"SWITZERLAND",title:"Schweiz",description:"Two different trips, two different company lists, and one country worth remembering.",trips:[
 {name:"WITH FAMILY",date:"SWITZERLAND · WINTER 2025",title:"A family kind of escape",note:"Mountain views, little towns and the joy of getting to experience somewhere beautiful together.",image:"https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&q=88",caption:"together, somewhere in the Alps"},
 {name:"WITH FRIENDS",date:"SWITZERLAND · FRIENDS TRIP",title:"The days with no real plan",note:"Long conversations, shared snacks, winding paths and the best kind of travel: the one you get to share.",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=88",caption:"the best views come with good company"}]}
};
const overlay=document.getElementById("journalOverlay"),tabs=document.getElementById("journalTabs"),spread=document.getElementById("journalSpread");let activeJournal=null;
function renderTrip(index){const trip=activeJournal.trips[index];[...tabs.children].forEach((b,i)=>b.classList.toggle("active",i===index));spread.innerHTML=`<span class="spread-index">TRAVEL NOTES / ${String(index+1).padStart(2,"0")}</span><div class="spread-photo draggable" tabindex="0" aria-label="Photograph, drag to rearrange"><img src="${trip.image}" alt="${trip.title}"><div class="memory-date" style="text-align:center;margin-top:12px">${trip.caption}</div></div><div class="spread-note draggable" tabindex="0"><small>${trip.name} &nbsp; / &nbsp; ${trip.date}</small><h3 style="font:36px/1.08 'Playfair Display',serif;margin:0">${trip.title}</h3><p>${trip.note}</p><span class="hand">wish you were here ♡</span></div><div class="scrap-ticket">ADMIT ONE<br><b>${trip.name}</b><br>GOOD FOR A MEMORY</div><div class="scrap-doodle">✳</div><div class="scrap-caption">keep this one.</div>`;enableDragging()}
function openJournal(key){activeJournal=journals[key];document.getElementById("journalEyebrow").textContent=activeJournal.country+" / TRAVEL JOURNAL";document.getElementById("journalTitle").textContent=activeJournal.title;document.getElementById("journalDescription").textContent=activeJournal.description;document.getElementById("journalFooterCountry").textContent=activeJournal.country+" · THE TRAVEL ARCHIVE";tabs.innerHTML="";activeJournal.trips.forEach((trip,i)=>{const b=document.createElement("button");b.textContent=trip.name;b.addEventListener("click",()=>renderTrip(i));tabs.appendChild(b)});renderTrip(0);overlay.classList.add("open");overlay.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeJournal(){overlay.classList.remove("open");overlay.setAttribute("aria-hidden","true");document.body.style.overflow=""}
document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>openJournal(b.dataset.open)));document.getElementById("closeJournal").addEventListener("click",closeJournal);overlay.addEventListener("click",e=>{if(e.target===overlay)closeJournal()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeJournal()});
function enableDragging(){
 const items=spread.querySelectorAll(".draggable");
 items.forEach(item=>{
  let startX=0,startY=0,originX=0,originY=0,dragging=false;
  item.addEventListener("pointerdown",e=>{
   if(e.target.closest("button"))return;
   dragging=true;item.setPointerCapture(e.pointerId);
   startX=e.clientX;startY=e.clientY;
   const t=getComputedStyle(item).transform;
   const m=t!=="none"?new DOMMatrix(t):new DOMMatrix();
   originX=m.m41;originY=m.m42;
   item.classList.add("is-dragging");
  });
  item.addEventListener("pointermove",e=>{
   if(!dragging)return;
   item.style.translate=(originX+e.clientX-startX)+"px "+(originY+e.clientY-startY)+"px";
  });
  const stop=()=>{dragging=false;item.classList.remove("is-dragging")};
  item.addEventListener("pointerup",stop);item.addEventListener("pointercancel",stop);
 });
}


/* Stamps are little movable objects: drag to rearrange, click to open. */
document.querySelectorAll(".stamp").forEach(stamp=>{
 let downX=0,downY=0,baseX=0,baseY=0,moved=false,dragging=false;
 stamp.addEventListener("pointerdown",e=>{
  if(e.button!==0)return;
  downX=e.clientX;downY=e.clientY;moved=false;dragging=true;
  const m=new DOMMatrix(getComputedStyle(stamp).transform);
  baseX=m.m41;baseY=m.m42;
  stamp.setPointerCapture(e.pointerId);
  stamp.style.zIndex="5";
 });
 stamp.addEventListener("pointermove",e=>{
  if(!dragging)return;
  const dx=e.clientX-downX,dy=e.clientY-downY;
  if(Math.abs(dx)+Math.abs(dy)>4)moved=true;
  if(moved)stamp.style.translate=(baseX+dx)+"px "+(baseY+dy)+"px";
 });
 const finish=()=>{dragging=false;stamp.style.zIndex="";if(moved){stamp.dataset.dragged="true";setTimeout(()=>delete stamp.dataset.dragged,80)}};
 stamp.addEventListener("pointerup",finish);stamp.addEventListener("pointercancel",finish);
 stamp.addEventListener("click",e=>{if(stamp.dataset.dragged==="true"){e.preventDefault();e.stopImmediatePropagation()}},true);
});
