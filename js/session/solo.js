/* ---------- SOLO SESSION MODE (Step-by-step Launchpad + Quiet Desk) ---------- */
function pickSoloPace(id){soloDraft.pace=id;soloStep=2;render();}
function nextSoloStep(){
  if(soloStep===2){
    const tEl=document.getElementById('soloTask'),sEl=document.getElementById('soloStep'),pEl=document.getElementById('soloParts');
    const task=(tEl?tEl.value:soloDraft.task).trim();
    if(!task){if(tEl){tEl.classList.add('err');tEl.focus();}toast('Enter a task first');return;}
    soloDraft.task=task;
    soloDraft.firstStep=(sEl?sEl.value:soloDraft.firstStep).trim()||'Open materials & start part 1';
    soloDraft.parts=Math.max(1,Math.min(20,+(pEl?pEl.value:soloDraft.parts)||5));
    soloStep=3;render();
  }
}
function soloPage(){
  const p=SOLO_PACES.find(x=>x.id===soloDraft.pace)||SOLO_PACES[1];
  const steps=[[1,'Pace'],[2,'Task'],[3,'Space']];
  const summary=[];
  if(soloStep>1)summary.push(`${p.label} · ${p.min}m`);
  if(soloStep>2&&soloDraft.task)summary.push(soloDraft.task);

  let pane='';
  if(soloStep===1){
    pane=`<div class="wiz-pane">
     <div class="p-title">Choose your pace</div>
     <div class="pace-grid">${SOLO_PACES.map(x=>`<button type="button" class="pick pace-pick ${soloDraft.pace===x.id?'selected':''}" onclick="pickSoloPace('${x.id}')"><span class="pace-min">${x.min}<small>min</small></span><b>${esc(x.label)}</b></button>`).join('')}</div>
     <div class="form-foot"><span></span>${btn('Continue','soloStep=2;render()','btn-primary')}</div>
    </div>`;
  }else if(soloStep===2){
    pane=`<div class="wiz-pane">
     <div class="p-title">Set your task &amp; first 2-min step</div>
     <div class="form-grid" style="grid-template-columns:minmax(0,1fr) 110px">
      <div><label class="solo-lbl" for="soloTask">Main task</label><input class="field" id="soloTask" maxlength="80" value="${esc(soloDraft.task)}" oninput="soloDraft.task=this.value" onkeydown="if(event.key==='Enter')nextSoloStep()" placeholder="e.g., Review Chapter 4 notes"></div>
      <div><label class="solo-lbl" for="soloParts">Parts</label><input class="field" id="soloParts" type="number" min="1" max="20" value="${soloDraft.parts}" oninput="soloDraft.parts=Math.max(1,Math.min(20,+this.value||5))"></div>
     </div>
     <label class="solo-lbl" for="soloStep" style="margin-top:14px">First 2-minute step</label>
     <input class="field" id="soloStep" maxlength="80" value="${esc(soloDraft.firstStep)}" oninput="soloDraft.firstStep=this.value" onkeydown="if(event.key==='Enter')nextSoloStep()" placeholder="e.g., Open PDF and read heading 1">
     <div class="chips" style="margin-top:10px">${FIRST_STEP_CHIPS.map(c=>`<button type="button" class="fchip ${soloDraft.firstStep===c?'on':''}" onclick="soloDraft.firstStep='${esc(c)}';rerender()">${esc(c)}</button>`).join('')}</div>
     <div class="form-foot">${btn('Back','soloStep=1;render()','btn-light')}${btn('Continue','nextSoloStep()','btn-primary')}</div>
    </div>`;
  }else{
    pane=`<div class="wiz-pane">
     <div class="p-title">Set your space</div>
     <label class="agree" style="margin-top:4px"><input type="checkbox" ${soloDraft.corner?'checked':''} onchange="soloDraft.corner=this.checked;rerender()"> <span>Quiet campus corner (<b>${SOLO_CORNER_COUNT} peers</b> · anonymous lights)</span></label>
     <div class="amb" style="margin-top:16px">Ambient sound <select id="ambSel" onchange="setAmbient(this.value)" aria-label="Ambient sound"><option value="off" ${ambKind==='off'?'selected':''}>Off</option><option value="library" ${ambKind==='library'?'selected':''}>Library hum</option><option value="cafe" ${ambKind==='cafe'?'selected':''}>Café murmur</option><option value="rain" ${ambKind==='rain'?'selected':''}>Rain</option></select></div>
     <div class="media m-none" style="margin:16px 0 0"><span class="ic-box">${ic('micOff')}</span><span>Mic off · Cam off · Private focus pulse</span></div>
     <div class="form-foot">${btn('Back','soloStep=2;render()','btn-light')}${btn(ic('zap')+' Start '+p.min+'-min sprint','startSoloSprint()','btn-primary')}</div>
    </div>`;
  }

  return `<main class="page shell">
   <div class="page-top"><div><h2>Solo sprint</h2></div></div>
   <section class="panel solo-card solo-wizard">
    <div class="wiz-steps" role="list">
     ${steps.map(([n,l])=>`<button type="button" class="wiz-step ${soloStep===n?'on':soloStep>n?'done':''}" ${n>soloStep?'disabled':''} onclick="soloStep=${n};render()"><span>${soloStep>n?ic('check'):n}</span>${l}</button>`).join('')}
    </div>
    ${summary.length?`<div class="wiz-summary">${summary.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div>`:''}
    ${pane}
   </section>
  </main>`;
}

function startSoloSprint(){
  const tEl=document.getElementById('soloTask'),sEl=document.getElementById('soloStep'),pEl=document.getElementById('soloParts');
  const task=(tEl?tEl.value:soloDraft.task).trim();
  if(!task){if(tEl){tEl.classList.add('err');tEl.focus();}toast('Enter a task first');return;}
  const firstStep=(sEl?sEl.value:soloDraft.firstStep).trim()||'Open materials & start part 1';
  const parts=Math.max(1,Math.min(20,+(pEl?pEl.value:soloDraft.parts)||5));
  soloDraft.task=task;soloDraft.firstStep=firstStep;soloDraft.parts=parts;
  const pace=SOLO_PACES.find(x=>x.id===soloDraft.pace)||SOLO_PACES[1];
  const r={id:'solo-'+Date.now(),kind:'solo',vis:'private',name:`${pace.label} (${pace.min}m)`,len:pace.min,phase:'solo',remain:pace.min*60,count:1,capacity:1,desc:''};
  S={kind:'solo',room:r,task,firstStep,stepDone:false,corner:soloDraft.corner,total:parts,done:0,peers:[],
    elapsed:0,activeSec:0,driftSec:0,drifting:false,launchpadSec:0,launchpadGoal:15,
    check:null,autoChecked:false,wrapShown:false,ended:false,ready:true,countdown:null,sprintNo:1,results:null,
    checkAt:Math.floor((pace.min*60)/2),started:true};
  soloStep=1;
  track.last=Date.now();track.kind='cursor';
  go('solosession');
  toast('2-minute launchpad active');
}

function soloSession(){
  const r=S.room,brk=r.phase==='break';
  const launchPct=Math.min(100,Math.round(S.launchpadSec/S.launchpadGoal*100));
  const launchDone=S.launchpadSec>=S.launchpadGoal;
  const st=myState();
  const soloSteps=`<div class="steps-line">
   <span class="sl ${!launchDone&&!brk?'on':'done'}">${launchDone?'Momentum locked':'2m Launchpad'}</span>
   <span class="sl ${launchDone&&!brk?'on':brk?'done':''}">Solo ${r.len}m</span>
   <span class="sl ${brk?'on':''}">Break 5m</span>
  </div>`;
  const driftBanner=S.drifting&&!brk?`<div class="banner break" id="driftBanner"><b>Drift pause (${fmt(idleSecs())})</b> ${btn(ic('play')+' Back on task','backOnTask()','btn-primary btn-sm')}</div>`:'';
  const brkBanner=brk?`<div class="banner break"><b>Solo break</b> · 5 minutes</div>`:'';
  const orbDots=Array.from({length:SOLO_CORNER_COUNT},(_,i)=>`<span class="orb ${i%4===0?'pulse':''}" style="animation-delay:${(i%6)*0.35}s"></span>`).join('');
  return `<main class="page shell">
   <button class="back" onclick="leaveRoom()">${ic('chevL')}Leave</button>
   <div class="sess-head">
    <div>
     <div class="meta">
      <span class="kind-badge k-solo">${ic('zap')} Solo</span>
      ${trackPill()}
      ${mediaGuardPills('solo')}
     </div>
     <h2>${esc(r.name)}</h2>
    </div>
    <div class="head-actions">${viewModeControls()}</div>
   </div>
   <div class="fs-grid">
    <section class="panel fs-main">
     <div class="phase-bar">
      ${ringHtml(r,'ring')}
      <div class="rhythm">
       ${soloSteps}
       <div class="launch-card ${launchDone?'locked':''}" id="launchCard">
        <div class="launch-head">
         <span>${ic('zap')} ${launchDone?'Momentum locked':'2-minute launchpad'}</span>
         <b>${launchDone?'Ready':`${launchPct}%`}</b>
        </div>
        <div class="gbar"><div style="width:${launchPct}%"></div></div>
        <label class="micro-check"><input type="checkbox" ${S.stepDone?'checked':''} onchange="toggleFirstStep(this.checked)"><span>${esc(S.firstStep)}</span></label>
       </div>
       <div class="amb">Ambient <select id="ambSel" onchange="setAmbient(this.value)" aria-label="Ambient sound"><option value="off" ${ambKind==='off'?'selected':''}>Off</option><option value="library" ${ambKind==='library'?'selected':''}>Library hum</option><option value="cafe" ${ambKind==='cafe'?'selected':''}>Café murmur</option><option value="rain" ${ambKind==='rain'?'selected':''}>Rain</option></select><label style="display:flex;gap:5px;align-items:center"><input type="checkbox" id="chimeChk" ${chimeOn?'checked':''} onchange="chimeOn=this.checked"> Chime</label></div>
      </div>
     </div>
     ${driftBanner}${brkBanner}
     <div class="solo-desk-wrap">
      <div class="desk you solo-desk ${S.drifting?'drifting':''}" id="desk-you">
       <div class="dinner">
        <div class="av-wrap a-${st}">${myAvatar()}${S.done>=S.total?'<span class="badge-ic">'+ic('check')+'</span>':''}</div>
        <div class="dname">${esc(profile.initials||'You')}</div>
        <span class="act act-${S.drifting?'idle':S.done>=S.total?'done':st}" id="soloActBadge">${S.drifting?ic('refresh')+' Drifting':S.done>=S.total?ic('check')+' Done':actLabel(st,idleSecs())}</span>
        <div class="dtask" style="min-height:0">${esc(S.task)}</div>
        <div class="pbar"><div class="bar"><div style="width:${Math.round(S.done/S.total*100)}%"></div></div><span>${S.done}/${S.total}</span></div>
        ${S.drifting?`<div style="margin-top:4px">${btn(ic('play')+' Back on task','backOnTask()','btn-primary btn-sm')}</div>`:''}
       </div>
      </div>
      ${S.corner&&!calmMode&&!lowBw?`<div class="corner-box"><div class="corner-head"><span><b>Quiet corner</b> · ${SOLO_CORNER_COUNT} peers</span><button class="tour-skip" onclick="S.corner=false;rerender()">Hide</button></div><div class="orbs" aria-hidden="true">${orbDots}</div></div>`:`<div class="corner-off"><small class="foot-note">${calmMode?'Quiet corner hidden in Calm view':lowBw?'Paused in Low-data mode':'Quiet corner hidden'}</small>${!calmMode&&!lowBw?`<button class="tour-skip" onclick="S.corner=true;rerender()">Show</button>`:''}</div>`}
     </div>
     ${shortcuts()}
    </section>
    <aside class="fs-side">
     <div class="panel">${myTaskPanel()}</div>
     ${mobPanel('Your activity',myActPanel(),true)}
     ${mobPanel('Classmate invite',`${btn(ic('lock')+' Open desk to classmates','escalateSoloToPrivate()','btn-outline btn-sm')}`,false)}
    </aside>
   </div>
  </main>`;
}

function toggleFirstStep(checked){
  S.stepDone=checked;
  if(checked){chime();toast('First step done');}
  rerender();
}

function escalateSoloToPrivate(){
  const r={id:'priv-'+Date.now(),kind:'focus',vis:'private',campus:campusDomain(),name:`${S.task.slice(0,22)} · Private`,len:S.room.len,phase:'focus',remain:S.room.remain,count:1,capacity:5,subject:'Invite-only',desc:'',tags:['Thesis'],mine:true,youCounted:true,resources:[]};
  rooms.unshift(r);
  S.kind='focus';S.room=r;S.peers=[];S.drifting=false;
  copyInvite(r.id);
  go('fsession');
  toast('Private room ready · invite copied');
}
