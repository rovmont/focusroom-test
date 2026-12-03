/* ---------- SOLO SESSION MODE (First-Step Launchpad + Quiet Desk) ---------- */
function soloPage(){
  const p=SOLO_PACES.find(x=>x.id===soloDraft.pace)||SOLO_PACES[1];
  return `<main class="page shell">
   <div class="page-top">
    <div><div class="kicker">Solo session · starts immediately</div><h2>Solo sprint launchpad</h2><p class="page-sub">Built for starting hard tasks alone without the dead-end of a plain Pomodoro timer. Pick your energy level, declare a tiny first step, and begin right away.</p></div>
    <div class="top-actions"><div class="mini-card">Verified as<br><strong>${esc(verified||'Campus student')}</strong></div>${btn(ic('zap')+' Start '+p.min+'-min sprint','startSoloSprint()','btn-primary')}</div>
   </div>
   <div class="tabs">
    <button class="tab on" onclick="go('solo')"><b>Solo sprint</b><small>Immediate start, first-step ramp, quiet campus corner</small></button>
    <button class="tab" onclick="go('focus')"><b>Focus rooms</b><small>Silent group rooms · 3+ public or invite-only private</small></button>
    <button class="tab" onclick="go('study')"><b>Study sessions</b><small>Host screen share and turn-based talking</small></button>
   </div>
   <div class="solo-grid">
    <section class="panel solo-card">
     <div class="p-title">1. Match your energy today <span class="solo-tag">Not a rigid timer</span></div>
     <div class="pace-grid">${SOLO_PACES.map(x=>`<button type="button" class="pick ${soloDraft.pace===x.id?'selected':''}" onclick="soloDraft.pace='${x.id}';rerender()"><b>${esc(x.label)} · ${x.min}m</b><small>${esc(x.sub)}</small></button>`).join('')}</div>
     <div class="divider"></div>
     <div class="p-title">2. Declare your task &amp; first 2-minute step</div>
     <div class="form-grid" style="grid-template-columns:minmax(0,1fr) 110px">
      <div><label class="solo-lbl" for="soloTask">Main task</label><input class="field" id="soloTask" maxlength="80" value="${esc(soloDraft.task)}" oninput="soloDraft.task=this.value" placeholder="e.g., Review Chapter 4 notes"></div>
      <div><label class="solo-lbl" for="soloParts">Parts</label><input class="field" id="soloParts" type="number" min="1" max="20" value="${soloDraft.parts}" oninput="soloDraft.parts=Math.max(1,Math.min(20,+this.value||5))"></div>
     </div>
     <label class="solo-lbl" for="soloStep" style="margin-top:14px">First 2-minute micro-step <span style="font-weight:600;color:var(--muted)">(easiest physical action to start)</span></label>
     <input class="field" id="soloStep" maxlength="80" value="${esc(soloDraft.firstStep)}" oninput="soloDraft.firstStep=this.value" placeholder="e.g., Open PDF and read heading 1">
     <div class="chips" style="margin-top:10px">${FIRST_STEP_CHIPS.map(c=>`<button type="button" class="fchip ${soloDraft.firstStep===c?'on':''}" onclick="soloDraft.firstStep='${esc(c)}';rerender()">${esc(c)}</button>`).join('')}</div>
     <div class="divider"></div>
     <div class="p-title">3. Optional quiet campus corner</div>
     <label class="agree" style="margin-top:0"><input type="checkbox" ${soloDraft.corner?'checked':''} onchange="soloDraft.corner=this.checked;rerender()"> <span>Show anonymous campus desk lights (<b>${SOLO_CORNER_COUNT} verified peers</b> in solo sprints now) — zero names, zero tasks, zero chat.</span></label>
     <div class="amb" style="margin-top:14px">Ambient sound <select id="ambSel" onchange="setAmbient(this.value)" aria-label="Ambient sound"><option value="off" ${ambKind==='off'?'selected':''}>Off</option><option value="library" ${ambKind==='library'?'selected':''}>Library hum</option><option value="cafe" ${ambKind==='cafe'?'selected':''}>Café murmur</option><option value="rain" ${ambKind==='rain'?'selected':''}>Rain</option></select></div>
     <div class="form-foot" style="margin-top:20px">
      <div class="media m-none" style="margin:0"><span class="ic-box">${ic('micOff')}</span><span>Mic off · Cam off · Local activity pulse only</span></div>
      ${btn(ic('zap')+' Launch solo sprint','startSoloSprint()','btn-primary')}
     </div>
    </section>
    <aside class="fs-side">
     <div class="panel">
      <div class="p-title">Why this beats a basic Pomodoro</div>
      <div class="solo-why">
       <div><b>2-minute launchpad</b><small>Locks in momentum after your first tiny step so starting feels effortless.</small></div>
       <div><b>Gentle drift recovery</b><small>If you pick up your phone and go idle, the desk pauses drift and offers 1-tap resume instead of failing silently.</small></div>
       <div><b>Flexible proof at wrap-up</b><small>Upload work proof or write a 1-sentence recall check for reading &amp; review sessions.</small></div>
       <div><b>Upgrade to friends anytime</b><small>Convert your solo desk into an invite-only classmate room mid-sprint without losing your timer.</small></div>
      </div>
     </div>
     <div class="panel">
      <div class="p-title">${ic('shield')} Privacy guarantee</div>
      <p class="foot-note" style="margin:0">In Solo Mode, nothing is shared with any room. Activity tracking stays strictly inside this browser tab to power your private Focus Pulse and Focus-vs-Drift summary.</p>
     </div>
    </aside>
   </div>
  </main>`;
}

function startSoloSprint(){
  const tEl=document.getElementById('soloTask'),sEl=document.getElementById('soloStep'),pEl=document.getElementById('soloParts');
  const task=(tEl?tEl.value:soloDraft.task).trim();
  if(!task){if(tEl){tEl.classList.add('err');tEl.focus();}toast('Enter a task to start your solo sprint');return;}
  const firstStep=(sEl?sEl.value:soloDraft.firstStep).trim()||'Open materials & start part 1';
  const parts=Math.max(1,Math.min(20,+(pEl?pEl.value:soloDraft.parts)||5));
  soloDraft.task=task;soloDraft.firstStep=firstStep;soloDraft.parts=parts;
  const pace=SOLO_PACES.find(x=>x.id===soloDraft.pace)||SOLO_PACES[1];
  const r={id:'solo-'+Date.now(),kind:'solo',vis:'private',name:`${pace.label} (${pace.min}m)`,len:pace.min,phase:'solo',remain:pace.min*60,count:1,capacity:1,desc:'Private solo sprint with first-step launchpad.'};
  S={kind:'solo',room:r,task,firstStep,stepDone:false,corner:soloDraft.corner,total:parts,done:0,peers:[],
    elapsed:0,activeSec:0,driftSec:0,drifting:false,launchpadSec:0,launchpadGoal:15,
    check:null,autoChecked:false,wrapShown:false,ended:false,ready:true,countdown:null,sprintNo:1,results:null,
    checkAt:Math.floor((pace.min*60)/2),started:true};
  track.last=Date.now();track.kind='cursor';
  go('solosession');
  toast('2-minute launchpad active · complete your first small step');
}

function soloSession(){
  const r=S.room,brk=r.phase==='break';
  const launchPct=Math.min(100,Math.round(S.launchpadSec/S.launchpadGoal*100));
  const launchDone=S.launchpadSec>=S.launchpadGoal;
  const st=myState();
  const soloSteps=`<div class="steps-line">
   <span class="sl ${!launchDone&&!brk?'on':'done'}">${launchDone?'Momentum locked':'2m Launchpad'}</span>
   <span class="sl ${launchDone&&!brk?'on':brk?'done':''}">Solo ${r.len}m</span>
   <span class="sl ${brk?'on':''}">Wrap-up + 5m break</span>
  </div>`;
  const driftBanner=S.drifting&&!brk?`<div class="banner break" id="driftBanner"><b>Drift pause detected.</b> You stepped away or went idle (${fmt(idleSecs())}). No guilt—pick right back up. ${btn(ic('play')+' Back on task','backOnTask()','btn-primary btn-sm')}</div>`:'';
  const brkBanner=brk?`<div class="banner break"><b>Solo break.</b> Step away from the screen for 5 minutes. Activity tracking is paused until the next sprint.</div>`:'';
  const orbDots=Array.from({length:SOLO_CORNER_COUNT},(_,i)=>`<span class="orb ${i%4===0?'pulse':''}" style="animation-delay:${(i%6)*0.35}s" title="Verified campus peer studying solo"></span>`).join('');
  return `<main class="page shell">
   <button class="back" onclick="leaveRoom()">${ic('chevL')}Leave solo sprint</button>
   <div class="sess-head">
    <div>
     <div class="meta">
      <span class="kind-badge k-solo">${ic('user')} Solo sprint</span>
      ${trackPill()}
      ${mediaGuardPills('solo')}
     </div>
     <h2>${esc(r.name)}</h2>
     <p class="page-sub">Private desk with local Focus Pulse. Nobody sees your task, screen, or stats.</p>
    </div>
    <div class="head-actions">${viewModeControls()}</div>
   </div>
   <div class="fs-grid">
    <section class="panel fs-main">
     <div class="phase-bar">
      ${ringHtml(r,'ring')}
      <div class="rhythm">
       <span class="label">First-step momentum</span>
       ${soloSteps}
       <div class="launch-card ${launchDone?'locked':''}" id="launchCard">
        <div class="launch-head">
         <span>${ic('zap')} ${launchDone?'Momentum locked in':'Launchpad · stay active to lock momentum'}</span>
         <b>${launchDone?'Ready':`${launchPct}%`}</b>
        </div>
        <div class="gbar"><div style="width:${launchPct}%"></div></div>
        <label class="micro-check"><input type="checkbox" ${S.stepDone?'checked':''} onchange="toggleFirstStep(this.checked)"><span>First 2-min step: <b>${esc(S.firstStep)}</b></span></label>
       </div>
       <div class="amb">Ambient sound <select id="ambSel" onchange="setAmbient(this.value)" aria-label="Ambient sound"><option value="off" ${ambKind==='off'?'selected':''}>Off</option><option value="library" ${ambKind==='library'?'selected':''}>Library hum</option><option value="cafe" ${ambKind==='cafe'?'selected':''}>Café murmur</option><option value="rain" ${ambKind==='rain'?'selected':''}>Rain</option></select><label style="display:flex;gap:5px;align-items:center"><input type="checkbox" id="chimeChk" ${chimeOn?'checked':''} onchange="chimeOn=this.checked"> Finish chime</label></div>
      </div>
     </div>
     ${driftBanner}${brkBanner}
     <div class="solo-desk-wrap">
      <div class="desk you solo-desk ${S.drifting?'drifting':''}" id="desk-you">
       <div class="dinner">
        <div class="av-wrap a-${st}">${myAvatar()}${S.done>=S.total?'<span class="badge-ic">'+ic('check')+'</span>':''}</div>
        <div class="dname">Your private desk</div>
        <span class="act act-${S.drifting?'idle':S.done>=S.total?'done':st}" id="soloActBadge">${S.drifting?ic('refresh')+' Drifting · tap Back on task':S.done>=S.total?ic('check')+' Task done':actLabel(st,idleSecs())}</span>
        <div class="dtask" style="min-height:0">${esc(S.task)}</div>
        <div class="pbar"><div class="bar"><div style="width:${Math.round(S.done/S.total*100)}%"></div></div><span>${S.done}/${S.total}</span></div>
        ${S.drifting?`<div style="margin-top:4px">${btn(ic('play')+' Back on task','backOnTask()','btn-primary btn-sm')}</div>`:''}
       </div>
      </div>
      ${S.corner&&!calmMode&&!lowBw?`<div class="corner-box"><div class="corner-head"><span><b>Quiet campus corner</b> · ${SOLO_CORNER_COUNT} verified peers in solo sprints</span><button class="tour-skip" onclick="S.corner=false;rerender()">Hide corner</button></div><div class="orbs" aria-hidden="true">${orbDots}</div><small class="foot-note">Anonymous presence only — no names, no tasks, no chat.</small></div>`:`<div class="corner-off"><small class="foot-note">${calmMode?'Quiet corner hidden in Calm view.':lowBw?'Quiet corner paused in Low-data mode.':'Quiet campus corner hidden.'}</small>${!calmMode&&!lowBw?`<button class="tour-skip" onclick="S.corner=true;rerender()">Show quiet corner</button>`:''}</div>`}
     </div>
     ${shortcuts()}
    </section>
    <aside class="fs-side">
     <div class="panel">${myTaskPanel()}</div>
     ${mobPanel('Your activity & drift',myActPanel(),true)}
     ${mobPanel('Need familiar company?',`<p class="foot-note" style="margin:0 0 10px">Want to study with classmates you know? Turn this solo sprint into an invite-only private room without losing your timer.</p>${btn(ic('lock')+' Open desk to classmates','escalateSoloToPrivate()','btn-outline btn-sm')}`,false)}
    </aside>
   </div>
  </main>`;
}

function toggleFirstStep(checked){
  S.stepDone=checked;
  if(checked){chime();toast('First step complete! Keep rolling.');}
  rerender();
}

function escalateSoloToPrivate(){
  const r={id:'priv-'+Date.now(),kind:'focus',vis:'private',campus:campusDomain(),name:`${S.task.slice(0,22)} · Private`,len:S.room.len,phase:'focus',remain:S.room.remain,count:1,capacity:5,subject:'Invite-only · started from solo',desc:'Private classmate desk. No 3-person wait required.',tags:['Thesis'],mine:true,youCounted:true,resources:[]};
  rooms.unshift(r);
  S.kind='focus';S.room=r;S.peers=[];S.drifting=false;
  copyInvite(r.id);
  go('fsession');
  toast('Converted to private classmate room · invite copied');
}
