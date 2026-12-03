/* ---------- helpers ---------- */
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function fmt(s){s=Math.max(0,s|0);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
function btn(text,fn,cls='btn-primary',extra=''){return `<button class="btn ${cls}" onclick="${fn}" ${extra}>${text}</button>`;}
function dismissToast(dirX,dirY){
  const r=document.getElementById('toastRoot');if(!r)return;
  const el=r.querySelector('.toast');
  if(!el){clearTimeout(toast.h);r.innerHTML='';return;}
  if(el.classList.contains('dismissing'))return;
  clearTimeout(toast.h);
  el.classList.add('dismissing');
  const tx=dirX?dirX*160:0,ty=dirY?dirY*60:(window.innerWidth<=650?-28:24);
  el.style.transform=`translate(calc(-50% + ${tx}px), ${ty}px) scale(.94)`;
  el.style.opacity='0';
  toast.h=setTimeout(()=>{if(r.contains(el))r.innerHTML='';},220);
}
function toast(msg){
  const r=document.getElementById('toastRoot');if(!r)return;
  clearTimeout(toast.h);
  r.innerHTML=`<div class="toast glass dark" role="status" aria-live="polite"><span>${esc(msg)}</span><button type="button" class="toast-x" aria-label="Dismiss notification" onclick="dismissToast()">${ic('close')}</button></div>`;
  const el=r.querySelector('.toast');
  const arm=(ms=3200)=>{if(el.classList.contains('dismissing'))return;clearTimeout(toast.h);toast.h=setTimeout(()=>dismissToast(),ms);};
  arm();
  let sx=0,sy=0,dx=0,dy=0,drag=false;
  el.addEventListener('pointerenter',()=>{if(!el.classList.contains('dismissing'))clearTimeout(toast.h);});
  el.addEventListener('pointerleave',()=>{if(!drag&&!el.classList.contains('dismissing'))arm(1800);});
  el.addEventListener('pointerdown',e=>{
    if(e.target.closest('.toast-x')||el.classList.contains('dismissing'))return;
    drag=true;sx=e.clientX;sy=e.clientY;dx=0;dy=0;
    clearTimeout(toast.h);
    el.classList.add('dragging');
    try{el.setPointerCapture(e.pointerId);}catch(err){}
  });
  el.addEventListener('pointermove',e=>{
    if(!drag)return;
    dx=e.clientX-sx;dy=e.clientY-sy;
    const dist=Math.hypot(dx,dy);
    el.style.transform=`translate(calc(-50% + ${dx}px), ${dy}px)`;
    el.style.opacity=String(Math.max(.18,1-dist/160));
  });
  const end=()=>{
    if(!drag)return;
    drag=false;el.classList.remove('dragging');
    if(Math.abs(dx)>55||Math.abs(dy)>34){dismissToast(Math.abs(dx)>Math.abs(dy)?Math.sign(dx):0,Math.abs(dy)>=Math.abs(dx)?Math.sign(dy):0);}
    else{el.style.transform='';el.style.opacity='';arm(2200);}
  };
  el.addEventListener('pointerup',end);
  el.addEventListener('pointercancel',end);
}
function dayLabel(d){const x=new Date(today);x.setDate(x.getDate()+d);return d===0?'Today':d===-1?'Yesterday':x.toLocaleDateString('en-PH',{weekday:'short',month:'short',day:'numeric'});}
function myAvatar(){return `<span class="avatar ${profile.plus?profile.color:'av-you'}">${esc(profile.plus?(profile.initials||'YOU'):'YOU')}${profile.plus&&profile.acc?`<span class="acc">${ic(profile.acc)}</span>`:''}</span>`;}
function togglePlus(on){profile.plus=(on===undefined?!profile.plus:Boolean(on));if(!profile.plus){profile.color='av-you';profile.acc='';}rerender();toast(profile.plus?'Plus enabled · perks unlocked':'Plus turned off');}
function counted(){return log.filter(l=>!l.uncounted);}
function streak(){const days=new Set(counted().map(l=>l.d));let s=0;for(let d=days.has(0)?0:-1;days.has(d);d--)s++;return s;}
function room(id){return rooms.find(r=>r.id===id);}
function rand(n){return Math.floor(Math.random()*n);}
function isWorking(r){return r.phase==='focus'||r.phase==='work'||r.phase==='solo';}
function phaseLen(r){return isWorking(r)?r.len*60:r.phase==='break'?BREAK_LEN:r.phase==='discuss'?r.disc*60:0;}
function phaseName(r){return {solo:'Solo sprint',focus:'Focus sprint',work:'Work block',break:'Shared break',discuss:'Discussion round',lobby:'Getting ready'}[r.phase];}
function phaseText(r){
  if(r.phase==='lobby')return r.vis==='private'?`Ready · ${r.count} in`:`Starting · ${Math.min(r.count,3)}/3 ready`;
  return `${{solo:'Solo',focus:'Focus',work:'Work block',break:'Break',discuss:'Discussion'}[r.phase]} · ${fmt(r.remain)}`;
}
function campusDomain(){if(!verified||!verified.includes('@'))return 'university.edu.ph';return verified.split('@')[1].toLowerCase();}
function toggleCalm(){calmMode=!calmMode;document.body.classList.toggle('calm-view',calmMode);rerender();toast(calmMode?'Calm view on · peer animations dimmed':'Calm view off');}
function toggleLowBw(){lowBw=!lowBw;document.body.classList.toggle('low-bw',lowBw);if(lowBw)setAmbient('off');rerender();toast(lowBw?'Low-data mode on · reduced effects':'Low-data mode off');}
function rerender(){const y=window.scrollY;render();window.scrollTo(0,y);}
