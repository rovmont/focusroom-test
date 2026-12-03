/* ---------- STUDY SESSION view ---------- */
function screenHtml(){
  const s=S;if(s.host==='You'&&!s.sharing)return `<div class="top"><span>Shared screen · host only</span><span>You're the host</span></div><div class="blank">Share a problem set or slide when the group needs it.</div>`;
  if(s.host==='You')return `<div class="top"><span>Your screen · shared with the room</span><span>simulated</span></div><div class="blank">Your shared window appears here for everyone</div>`;
  const t=S.room.screen;let body;
  if(t==='os')body=`<table><tr><th>Process</th><th>Arrival</th><th>Burst</th><th>Priority</th></tr><tr><td>P1</td><td>0</td><td>7</td><td>3</td></tr><tr><td>P2</td><td>2</td><td>4</td><td>1</td></tr><tr><td>P3</td><td>4</td><td>1</td><td>4</td></tr><tr><td>P4</td><td>5</td><td>4</td><td>2</td></tr></table><div style="margin-top:10px;color:#8fbca6">Draw the Gantt chart for preemptive SJF, then compare average waiting time with FCFS.</div>`;
  else if(t==='stats')body=`<div class="slide"><h4>Hypothesis testing checklist</h4><ol><li>State H₀ and H₁</li><li>Pick one- or two-tailed</li><li>Choose α = 0.05</li><li>Compute the test statistic</li><li>Compare with the critical value</li></ol></div>`;
  else body=`<div class="slide"><h4>Item 14</h4>A patient on digoxin has a heart rate of 54 bpm. What should the nurse do first?<ol><li>Give the dose</li><li>Hold the dose and reassess</li><li>Double the next dose</li><li>Call the pharmacy</li></ol></div>`;
  return `<div class="top"><span>${esc(s.host)} is sharing · host only</span><span>${esc(S.room.subject||'')}</span></div>${body}`;
}
function queueInner(){
  const r=S.room,inQ=S.queue.some(q=>q.name==='You'),disc=r.phase==='discuss';
  const now=S.speaker?`<div class="now-speaking"><div class="who"><span class="act act-speaking">${ic('mic')} Speaking</span>${esc(S.speaker.name)} <span id="spkTime" style="font-weight:700;color:var(--muted);font-variant-numeric:tabular-nums">${fmt(S.spkLeft)}</span></div>${S.speaker.q?`<small>“${esc(S.speaker.q)}”</small>`:''}</div>`
    :`<div class="now-speaking empty"><div class="who" style="font-size:13px">${disc?'Ready for next speaker':'Mics locked during work block'}</div></div>`;
  const list=S.queue.length?`<ol class="qlist">${S.queue.map((q,i)=>`<li class="${q.name==='You'?'you':''}"><span>${i+1}</span><span><b>${esc(q.name)}</b><i>${esc(q.q||'No question')}</i></span></li>`).join('')}</ol>`:'<div class="foot-note">Queue empty</div>';
  const mine=S.speaker&&S.speaker.name==='You'?btn('End my turn','endTurn()','btn-dark btn-sm'):inQ?btn('Lower hand','leaveQueue()','btn-light btn-sm'):`<div style="display:grid;gap:7px"><input class="field field-sm" id="qText" maxlength="90" placeholder="Question (optional)" onkeydown="if(event.key==='Enter')raiseHand()"><button class="btn btn-outline btn-sm" type="button" onclick="raiseHand()">${ic('hand')} Raise hand</button></div>`;
  const hostCtl=S.host==='You'?`<div class="divider" style="margin:4px 0"></div><div style="display:flex;gap:6px;flex-wrap:wrap">${btn('Next speaker','callNext()','btn-light btn-sm',disc?'':'disabled')}</div>`:'';
  return `<div class="p-title" style="margin:0">Discussion queue</div>${now}${list}${mine}${hostCtl}`;
}
function studySession(){
  const r=S.room,lobby=r.phase==='lobby',priv=r.vis==='private';
  const steps=`<div class="steps-line"><span class="sl ${lobby?'on':'done'}">Ready</span><span class="sl ${r.phase==='work'?'on':r.phase==='discuss'?'done':''}">Work ${r.len}m</span><span class="sl ${r.phase==='discuss'?'on':''}">Discussion ${r.disc}m</span></div>`;
  const next=S.host==='You'?(S.peers[0]?.name||'You'):'You';
  return `<main class="page shell"><button class="back" onclick="leaveRoom()">${ic('chevL')}Leave</button>
  <div class="sess-head"><div><div class="meta"><span class="kind-badge k-study">${ic('screen')} ${priv?'Private':'Study session'}</span>${priv?`<span class="kind-badge k-priv">${ic('lock')} Invite-only</span>`:''}${trackPill()}${mediaGuardPills('study',r.video)}</div><h2>${esc(r.name)}</h2></div>
   <div class="head-actions">${viewModeControls()}${priv?btn(ic('link')+' Invite',"copyInvite('"+r.id+"')",'btn-light btn-sm'):''}${r.video?`<button class="btn btn-outline btn-sm" onclick="S.camOn=!S.camOn;refreshDesks();rerender()">${S.camOn?'Camera off':'Camera on'}</button>`:''}</div></div>
  <div class="panel st-strip">${ringHtml(r,'ring')}<div style="display:grid;gap:8px;min-width:0;flex:2">${steps}</div>${goalHtml()}</div>
  ${lobby?`<div class="banner lobby" id="lobbyBanner" style="margin:0 0 16px">${lobbyInner()}</div>`:''}
  ${r.phase==='discuss'?`<div class="banner discuss" style="margin:0 0 16px"><b>Discussion round</b> · one speaker at a time</div>`:''}
  <div class="st-grid"><section class="panel stage"><div class="p-title">Shared screen</div><div class="screen" id="screen">${screenHtml()}</div>
     <div class="host-row">Host: <b>${esc(S.host)}</b> · Next: <b>${esc(next)}</b>
     ${S.host==='You'?btn(S.sharing?'Stop sharing':'Share screen','S.sharing=!S.sharing;rerender()','btn-outline btn-sm'):''}${btn('Pass host','rotateHost()','btn-light btn-sm')}</div></section>
   <aside class="panel qpanel" id="qpanel">${queueInner()}</aside></div>
  <section class="panel people-strip"><div class="p-title">Desks</div><div class="desks" id="desks">${desksHtml()}</div></section>
  <div class="st-lower"><div class="panel">${myTaskPanel()}</div>${mobPanel('Your activity',myActPanel(),true)}${mobPanel('Resources & safety',resPanel()+'<div class="divider"></div>'+safetyPanel(),false)}</div>
  ${shortcuts()}</main>`;
}
function raiseHand(e){e&&e.preventDefault&&e.preventDefault();const q=document.getElementById('qText').value.trim();S.queue.push({name:'You',q});refreshQueue(true);toast(S.room.phase==='discuss'?"You're in the speaking queue":"Your question is queued for the discussion round");}
function leaveQueue(){S.queue=S.queue.filter(q=>q.name!=='You');refreshQueue(true);}
function endTurn(){S.speaker=null;S.spkLeft=0;refreshQueue(true);refreshDesks();}
function callNext(){S.speaker=null;S.spkLeft=0;advanceQueue();refreshQueue(true);refreshDesks();}
function refreshQueue(force){const el=document.getElementById('qpanel');if(!el)return;const sig=JSON.stringify([S.speaker&&S.speaker.name,S.queue.map(q=>q.name),S.room.phase,S.host]);if(force||el._sig!==sig){el._sig=sig;el.innerHTML=queueInner();}else{const t=document.getElementById('spkTime');if(t)t.textContent=fmt(S.spkLeft);}}
function rotateHost(){const order=[...S.peers.filter(p=>!p.left).map(p=>p.name),'You'];const i=order.indexOf(S.host);S.host=order[(i+1)%order.length];S.sharing=false;rerender();toast(`${S.host==='You'?'You are':S.host+' is'} now the host`);}
function advanceQueue(){if(!S.speaker&&S.queue.length){S.speaker=S.queue.shift();S.spkLeft=S.speaker.name==='You'?30:15;if(S.speaker.name==='You')toast("It's your turn. Your mic is on.");refreshDesks();}}
