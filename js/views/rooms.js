/* ---------- lobby lists ---------- */
function activeTags(){return filterTags.length?filterTags:(filterTag!=='All'?[filterTag]:[]);}
function toggleTag(t){
  const cur=activeTags();
  filterTag='All';
  filterTags=cur.includes(t)?cur.filter(x=>x!==t):[...cur,t];
  render();
}
function toggleVisFilter(v){filterVis=(filterVis===v?'all':v);render();}
function clearFilters(){filterTag='All';filterTags=[];filterVis='all';filterCampus=false;render();}
function filteredRooms(kind){
  const dom=campusDomain(),tags=activeTags();
  return rooms.filter(r=>r.kind===kind
    &&(!tags.length||r.tags.some(t=>tags.includes(t)))
    &&(filterVis==='all'||r.vis===filterVis)
    &&(!filterCampus||r.campus===dom));
}
function filters(kind,matchCount){
  const dom=campusDomain(),tags=activeTags();
  const activeCount=tags.length+(filterVis!=='all'?1:0)+(filterCampus?1:0);
  const summary=[];
  if(tags.length)summary.push(tags.length===1?'#'+tags[0]:`${tags.length} topics`);
  if(filterVis==='private')summary.push('Private');
  if(filterVis==='public')summary.push('Open 3+');
  if(filterCampus)summary.push('@'+dom);
  return `<div class="filters-stack filters-desktop">
   <div class="filters"><span style="font-size:12px;font-weight:800;color:var(--muted);margin-right:4px">Course / topic ${tier('should')}</span><button class="fchip ${!tags.length?'on':''}" onclick="filterTag='All';filterTags=[];render()">All</button>${TAGS.map(t=>`<button class="fchip ${tags.includes(t)?'on':''}" onclick="toggleTag('${t}')">#${t}</button>`).join('')}</div>
   <div class="filters"><span style="font-size:12px;font-weight:800;color:var(--muted);margin-right:4px">Access</span>
    <button class="fchip ${filterVis==='all'?'on':''}" onclick="filterVis='all';render()">All rooms</button>
    <button class="fchip ${filterVis==='private'?'on':''}" onclick="toggleVisFilter('private')">${ic('lock')} Private (Invite-only)</button>
    <button class="fchip ${filterVis==='public'?'on':''}" onclick="toggleVisFilter('public')">Open campus (3+ min)</button>
    <button class="fchip ${filterCampus?'on':''}" onclick="filterCampus=!filterCampus;render()">${ic('shield')} @${esc(dom)} only</button>
   </div>
  </div>
  <div class="filter-dd ${filtersOpen?'open':''}">
   <button type="button" class="dd-trigger" aria-expanded="${filtersOpen}" onclick="filtersOpen=!filtersOpen;render()">
    <span class="dd-left">${ic('sliders')} <b>Filters</b>${activeCount?`<span class="dd-count">${activeCount}</span>`:''}</span>
    <span class="dd-summary">${summary.length?esc(summary.join(' · ')):'All topics & access'}</span>
    <span class="dd-chev">${ic('chevL')}</span>
   </button>
   ${filtersOpen?`<div class="dd-menu">
    <div class="dd-group">
     <div class="dd-title">Course / topic ${tier('should')}</div>
     <div class="dd-checks">${TAGS.map(t=>`<label class="dd-chk"><input type="checkbox" ${tags.includes(t)?'checked':''} onchange="toggleTag('${t}')"><span>#${esc(t)}</span></label>`).join('')}</div>
    </div>
    <div class="divider" style="margin:12px 0"></div>
    <div class="dd-group">
     <div class="dd-title">Access &amp; campus</div>
     <div class="dd-checks dd-checks-1">
      <label class="dd-chk"><input type="checkbox" ${filterVis==='private'?'checked':''} onchange="toggleVisFilter('private')"><span>${ic('lock')} Private (Invite-only)</span></label>
      <label class="dd-chk"><input type="checkbox" ${filterVis==='public'?'checked':''} onchange="toggleVisFilter('public')"><span>Open campus (3+ min)</span></label>
      <label class="dd-chk"><input type="checkbox" ${filterCampus?'checked':''} onchange="filterCampus=!filterCampus;render()"><span>${ic('shield')} @${esc(dom)} only</span></label>
     </div>
    </div>
    <div class="dd-foot">
     <button type="button" class="btn btn-light btn-sm" onclick="clearFilters()" ${activeCount?'':'disabled'}>Reset</button>
     <button type="button" class="btn btn-primary btn-sm" onclick="filtersOpen=false;render()">Show ${matchCount} room${matchCount===1?'':'s'}</button>
    </div>
   </div>`:''}
  </div>`;
}
function roomCard(r){
  const st=r.kind==='study',priv=r.vis==='private';
  let foot;
  if(r.phase==='lobby'&&!priv){
    foot=r.mine&&r.count<3?`<div class="members">${r.count}/3 ready</div><div style="display:flex;gap:6px;flex-wrap:wrap">${btn('Copy invite',`copyInvite('${r.id}')`,'btn-light btn-sm')}${btn('+1 (demo)',`simJoin('${r.id}')`,'btn-outline btn-sm')}</div>`
      :r.mine?`<div class="members">${r.count} ready</div>${btn('Enter',`openJoin('${r.id}')`,'btn-primary btn-sm')}`
      :`<div class="members">${3-r.count} more needed</div>${btn('Join',`openJoin('${r.id}')`,'btn-primary btn-sm')}`;
  }else if(r.phase==='lobby'&&priv){
    foot=`<div class="members">${r.count} in</div><div style="display:flex;gap:6px;flex-wrap:wrap">${btn('Copy invite',`copyInvite('${r.id}')`,'btn-light btn-sm')}${btn('Enter',`openJoin('${r.id}')`,'btn-primary btn-sm')}</div>`;
  }else{
    foot=`<div class="members">${r.count}/${r.capacity} students</div>${btn(st?'Join session':'Join room',`openJoin('${r.id}')`,'btn-primary btn-sm')}`;
  }
  return `<article class="room ${r.phase==='lobby'?'waiting':''}"><div class="room-head"><div class="room-icon ${st?'speak':''}">${st?ic('screen'):ic('clock')}</div><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end">${priv?`<span class="phase-chip p-priv">${ic('lock')} Private</span>`:''}<span class="phase-chip p-${r.phase}" data-phase="${r.id}">${phaseText(r)}</span></div></div>
  <h3>${esc(r.name)}</h3>${r.subject?`<div class="subject">${esc(r.subject)}</div>`:''}${r.desc?`<p>${esc(r.desc)}</p>`:''}
  <div class="chips" style="margin-top:8px">${r.tags.map(t=>`<span class="chip tag">#${esc(t)}</span>`).join('')}<span class="chip">${st?`${r.len}m + ${r.disc}m`:`${r.len}m + 5m`}</span><span class="chip chip-mode ${st?'study':''}">${st?ic('mic')+' Mic turns'+(r.video?' · cam optional':''):ic('micOff')+' Avatar only'}</span></div>
  <div class="room-footer">${foot}</div></article>`;
}
function scheduleStrip(kind){
  const slots=upcomingSlots.filter(s=>s.kind===kind);
  if(!slots.length)return '';
  return `<section class="sched-box"><div class="section-head" style="margin-top:26px">${ic('calendar')} Upcoming ${kind==='study'?'sessions':'blocks'}</div>
   <div class="sched-grid">${slots.map(s=>`<div class="sched-card"><div><div class="sched-time">${esc(s.time)} · ${s.len}m</div><b>${esc(s.name)}</b><div class="chips" style="margin:6px 0 0">${s.tags.map(t=>`<span class="chip tag">#${esc(t)}</span>`).join('')}</div></div><div class="sched-foot"><span class="foot-note">${s.spots+(s.reserved?1:0)} reserved</span>${btn(s.reserved?ic('check')+' Reserved':'Reserve',`toggleSlot('${s.id}')`,s.reserved?'btn-light btn-sm':'btn-outline btn-sm')}</div></div>`).join('')}</div></section>`;
}
function toggleSlot(id){const s=upcomingSlots.find(x=>x.id===id);if(!s)return;s.reserved=!s.reserved;toast(s.reserved?`Reserved · ${s.name}`:'Reservation removed');render();}
function listPage(kind){
  const list=filteredRooms(kind);
  const title=kind==='focus'?'Focus rooms':'Study sessions';
  return `<main class="page shell"><div class="page-top"><div><h2>${title}</h2></div>
  <div class="top-actions">${btn(ic('plus')+' Create room',`openCreate('${kind}')`,'btn-dark')}</div></div>
  ${filters(kind,list.length)}
  <div class="room-grid" style="margin-top:16px">${list.length?list.map(roomCard).join(''):'<div class="empty">No rooms match these filters.</div>'}</div>
  ${scheduleStrip(kind)}</main>`;
}
function copyInvite(id){const r=room(id);const txt='Join my FocusRoom: '+r.name+' (school email required · invite-only link)';try{navigator.clipboard.writeText(txt).then(()=>toast('Invite copied'),()=>toast('Invite: '+r.name));}catch(e){toast('Invite copied');}}
function simJoin(id){const r=room(id);r.count++;toast(r.count>=3?'Room ready to start':`${r.count} of 3 in`);render();}
