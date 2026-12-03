/* ---------- modals ---------- */
let modalReturnFocus=null;
function consentBody(){return `<div class="consent consent-grid">
 <section><h4>Tracked in sprints</h4><ul><li>Typing or cursor motion</li><li>Idle duration</li></ul></section>
 <section><h4>Group rooms see</h4><ul><li>Status: Typing, Cursor, Idle, Away</li><li>Task, parts done &amp; verified result</li></ul></section>
 <section><h4>Private to you</h4><ul><li>Active %, drift time &amp; recall notes</li><li>Uploaded proof files (never shared)</li></ul></section>
 <section class="never"><h4>Never collected or exposed</h4><ul><li>Keystrokes, screens, or open apps</li><li>Email or history to peers (anti-stalking)</li></ul></section>
</div>
<p class="foot-note" style="margin:0">Tracking runs only during active sprints and pauses on breaks. In this demo, everything stays inside this browser tab.</p>`;}
function clearToast(){clearTimeout(toast.h);const tr=document.getElementById('toastRoot');if(tr)tr.innerHTML='';}
function openModal(n){
  if(!modalName&&document.activeElement&&document.activeElement!==document.body)modalReturnFocus=document.activeElement;
  clearToast();
  modalName=n;
  if(n==='wrap'){wrapPick='';wrapProofMode=S?.kind==='solo'&&!S?.proof?'recall':'file';}
  if(n==='flag')flagPick='';
  if(n==='checkin')checkPick='';
  renderModal(true);
}
function closeModal(){
  const ret=modalReturnFocus;modalReturnFocus=null;
  modalName='';
  const root=document.getElementById('modalRoot');
  if(root){root.dataset.m='';root.innerHTML='';}
  if(ret&&ret.isConnected){try{ret.focus({preventScroll:true});}catch(e){}}
}
function renderModal(focusFirst){
  let c='';
  const canClose=!['vote','consent','reveal'].includes(modalName);
  const xBtn=canClose?`<button type="button" class="modal-x" onclick="closeModal()" aria-label="Close dialog">${ic('close')}</button>`:'';
  if(modalName==='verify')c=`<div class="kicker">Step 1 of 3</div><h3 id="modalTitle">Sign in with school email</h3><p id="modalDesc">Verified <b>.edu</b> accounts only.</p>
   <div><label for="email">School email</label><input class="field" id="email" type="text" inputmode="email" autocapitalize="off" spellcheck="false" autocomplete="off" value="juan.delacruz@university.edu.ph" onkeydown="if(event.key==='Enter')checkEmail()"><div id="emailErr" class="err-msg" hidden></div>
   <div class="form-foot"><button type="button" class="btn btn-light" onclick="closeModal()">Back</button><button class="btn btn-primary" type="button" onclick="checkEmail()">Send code</button></div></div>`;
  if(modalName==='code')c=`<div class="kicker">Step 2 of 3</div><h3 id="modalTitle">Enter 6-digit code</h3><p id="modalDesc">Sent to <b>${esc(verified)}</b></p><div class="code">${'482913'.split('').map(d=>`<span>${d}</span>`).join('')}</div><div class="form-foot"><button class="btn btn-light" onclick="verified=false;openModal('verify')">Change email</button><button class="btn btn-primary" data-autofocus onclick="openModal('consent')">Verify</button></div>`;
  if(modalName==='consent')c=`<div class="kicker">Step 3 of 3</div><h3 id="modalTitle">Activity tracking</h3><p id="modalDesc">Tracks typing or cursor rhythm during active sprints only.</p>${consentBody()}
   <label class="agree"><input type="checkbox" id="agreeChk" data-autofocus onchange="document.getElementById('agreeBtn').disabled=!this.checked"> I agree to activity tracking during sprints.</label>
   <div class="form-foot"><button class="btn btn-light" onclick="declineConsent()">Not now</button><button class="btn btn-primary" id="agreeBtn" disabled onclick="finishVerify()">Agree and continue</button></div>`;
  if(modalName==='declined')c=`<div class="kicker">Activity tracking</div><h3 id="modalTitle">Consent required</h3><p id="modalDesc">Activity status is required to join sessions.</p><div class="form-foot"><button class="btn btn-light" onclick="closeModal();go('welcome')">Home</button><button class="btn btn-primary" data-autofocus onclick="openModal('consent')">Review again</button></div>`;
  if(modalName==='privacy')c=`<div class="kicker">Privacy</div><h3 id="modalTitle">What FocusRoom tracks</h3><p id="modalDesc">Presence without surveillance.</p>${consentBody()}<div class="form-foot"><span></span><button class="btn btn-primary" data-autofocus onclick="closeModal()">Got it</button></div>`;
  if(modalName==='joinFocus'||modalName==='joinStudy'){const r=room(S.pending),st=modalName==='joinStudy',priv=r.vis==='private';
   c=`<div class="kicker">${esc(r.name)}${priv?' · Private':''}</div><h3 id="modalTitle">Declare your task</h3>
   <p id="modalDesc">${r.phase==='lobby'?(priv?'Starts immediately':'Waiting for 3 students'):`${phaseName(r)} · ${fmt(r.remain)} left`}</p>
   <div class="form-grid" style="grid-template-columns:minmax(0,1fr) 110px"><div><label for="taskEntry">Task</label><input class="field" id="taskEntry" data-autofocus maxlength="80" value="Review my course notes" placeholder="e.g., Answer 10 practice problems"></div><div><label for="taskParts">Parts</label><input class="field" id="taskParts" type="number" min="1" max="20" value="5"></div></div>
   ${st?`<label for="qEntry">Discussion question (optional)</label><input class="field" id="qEntry" maxlength="90" placeholder="e.g., Is SJF preemptive by default?">`:''}
   <div class="media ${st?'m-mic':'m-none'}" style="margin-top:14px"><span class="ic-box">${st?ic('mic'):ic('micOff')}</span>${st?'Mic in turns'+(r.video?' · cam optional':''):'Avatar only · mics off'}</div>
   <div class="form-foot"><button class="btn btn-light" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="joinRoom('${st?'study':'focus'}')">${st?'Join session':'Join room'}</button></div>`;}
  if(modalName==='checkin')c=`<div class="kicker">Check-in</div><h3 id="modalTitle">How's it going?</h3><p id="modalDesc"><b>${esc(S.task)}</b> · ${S.done}/${S.total}</p>
   <div class="choices"><button class="choice ${checkPick==='On track'?'selected':''}" data-autofocus onclick="checkPick='On track';renderModal()">${ic('check')} On track</button><button class="choice ${checkPick==='Refocusing'?'selected':''}" onclick="checkPick='Refocusing';renderModal()">${ic('refresh')} Refocusing</button></div>
   <label for="checkNote">Private note (optional)</label><input class="field" id="checkNote" maxlength="90" placeholder="e.g., Finished 3 of 5">
   <div class="form-foot"><button class="btn btn-light" onclick="closeModal()">Later</button><button class="btn btn-primary" onclick="saveCheck()" ${checkPick?'':'disabled'}>Save</button></div>`;
  if(modalName==='react'){const p=S.peers[reactTarget];c=`<div class="kicker">Reaction</div><h3 id="modalTitle">${esc(p.name)}</h3><p id="modalDesc" style="margin:0"></p><div class="react-grid">${REACTIONS.map(([e,l],k)=>`<button ${k===0?'data-autofocus':''} onclick="sendReaction(${k})"><span>${ic(e)}</span>${l}</button>`).join('')}</div><div class="form-foot"><span></span><button class="btn btn-light" onclick="closeModal()">Cancel</button></div>`;}
  if(modalName==='flag')c=`<div class="kicker">Safety</div><h3 id="modalTitle">Flag participant</h3><p id="modalDesc">Starts a room removal vote.</p>
   <label>Participant</label><div class="radio-cards">${S.peers.filter(p=>!p.left).map((p,idx)=>`<button class="pick ${flagPick===p.name?'selected':''}" ${idx===0?'data-autofocus':''} onclick="flagPick='${esc(p.name)}';renderModal()"><b>${esc(p.name)}</b><small>${esc(p.task)}</small></button>`).join('')}</div>
   <label for="flagWhy">Reason</label><select class="field" id="flagWhy"><option>Disruptive during speaking turns</option><option>Inappropriate task text</option><option>Harassment</option><option>Suspicious account</option></select>
   <div class="form-foot"><button class="btn btn-light" onclick="closeModal()">Cancel</button><button class="btn btn-danger" onclick="startVote()" ${flagPick?'':'disabled'}>Send flag</button></div>`;
  if(modalName==='vote'){const v=voteState,others=S.peers.filter(p=>!p.left).length-1;c=`<div class="kicker">Room vote</div><h3 id="modalTitle">Remove ${esc(v.who)}?</h3><p id="modalDesc">${esc(v.why)}</p>
   <div style="font-size:12px;font-weight:800;color:var(--muted)">${v.yes} of ${others+1} voted to remove</div><div class="vote-bar"><div style="width:${v.yes/(others+1)*100}%"></div></div>
   ${v.done?`<div class="tip" style="margin-top:14px"><b>${v.removed?esc(v.who)+' removed.':'Not enough votes.'}</b></div><div class="form-foot"><span></span><button class="btn btn-primary" data-autofocus onclick="closeModal();rerender()">Back</button></div>`
   :`${v.mine?'<p class="foot-note" style="margin-top:12px">Waiting for others…</p>':`<div class="choices"><button class="choice" data-autofocus onclick="castVote(true)">Vote to remove</button><button class="choice" onclick="castVote(false)">Keep in room</button></div>`}`}`;}
  if(modalName==='wrap'){const busy=wrapProofMode==='file'&&S.proof&&S.proof.stage!=='done';const isSolo=S.kind==='solo';
   c=`<div class="kicker">Wrap-up</div><h3 id="modalTitle">How did your task go?</h3><p id="modalDesc"><b>${esc(S.task)}</b> · ${S.done}/${S.total} · ${pct()}% active</p>
   <div class="choices choices-compact">${[['Completed','check'],['Partially completed','half'],['Need more time','refresh']].map(([v,i],idx)=>`<button class="choice ${wrapPick===v?'selected':''}" ${idx===0?'data-autofocus':''} onclick="wrapPick='${v}';renderModal()">${ic(i)} ${v}</button>`).join('')}</div>
   <label>Verify session</label>
   <div class="seg" style="margin-bottom:8px"><button type="button" class="${wrapProofMode==='file'?'on':''}" onclick="wrapProofMode='file';renderModal()">${ic('upload')} File</button><button type="button" class="${wrapProofMode==='recall'?'on':''}" onclick="wrapProofMode='recall';renderModal()">${ic('edit')} 1-sentence recall</button></div>
   ${proofBox()}
   <div class="form-foot"><button class="btn btn-light" onclick="closeModal()">Not yet</button><button class="btn btn-primary" id="wrapShareBtn" onclick="shareResult()" ${wrapPick&&!busy?'':'disabled'}>${busy?'Checking…':isSolo?'Save to log':'Share result'}</button></div>`;}
  if(modalName==='noproof'){c=`<div class="kicker">Verification missing</div><h3 id="modalTitle">${S.kind==='solo'?'Save unverified?':'Share without proof?'}</h3><p id="modalDesc">Unverified sessions won't count in your streak or stats.</p>
   <div class="form-foot"><button class="btn btn-danger" onclick="finish(false)">${S.kind==='solo'?'Save uncounted':'Share anyway'}</button><button class="btn btn-primary" data-autofocus onclick="modalName='wrap';renderModal(true)">Go back</button></div>`;}
  if(modalName==='reveal'){const R=S.results,st=S.kind==='study',av=x=>x.you?myAvatar():`<span class="avatar ${x.color}">${x.ini}</span>`;
   if(!R.revealed){const n=R.rows.filter(x=>x.shared).length;c=`<div class="kicker">Wrapping up</div><h3 id="modalTitle">${n} of ${R.rows.length} shared</h3><p id="modalDesc">Results reveal together.</p>
    <div class="reveal-list waiting">${R.rows.map(x=>`<div class="reveal-row">${av(x)}<div style="min-width:0"><b>${esc(x.name)}</b><small>${esc(x.task)}</small></div>${x.result==='Left early'?'<span class="res-chip r-left">Left early</span>':x.shared?`<span class="act act-ready">${ic('check')} Shared</span>`:'<span class="act act-notready"><span class="dots"><i></i><i></i><i></i></span> Waiting</span>'}</div>`).join('')}</div>`;}
   else{const noProof=R.rows.filter(x=>!x.proof&&x.result!=='Left early');c=`<div class="kicker">Results</div><h3 id="modalTitle">${R.goal[0]} of ${R.goal[1]} completed</h3><p id="modalDesc" style="margin:0"></p>
    <div class="reveal-list">${R.rows.map((x,i)=>`<div class="reveal-row" style="animation-delay:${i*.12}s">${av(x)}<div style="min-width:0"><b>${esc(x.name)}</b><small>${esc(x.task)}</small>${x.result==='Left early'?'':x.proof?`<span class="proof-tag ok">${ic('check')} Verified</span>`:'<span class="proof-tag no">No proof</span>'}</div><span class="res-chip ${resCls(x.result)}">${esc(x.result)}</span></div>`).join('')}</div>
    ${noProof.map(x=>`<div class="tip wont proof-warn">${ic('alert')}<span>${x.you?'<b>Unverified</b> · not counted in your log.':`<b>${esc(x.name)}</b> skipped proof · not counted.`}</span></div>`).join('')}
    <div class="form-foot"><button class="btn btn-light" onclick="endAfterReveal()">Leave</button><button class="btn btn-primary" data-autofocus onclick="closeModal();startPhase('${st?'discuss':'break'}')">${st?'Join discussion':'Take break'}</button></div>`;}}
  if(modalName==='leave')c=`<div class="kicker">Leave early</div><h3 id="modalTitle">End session now?</h3><p id="modalDesc">Saved to your log as left early.</p><div class="form-foot"><button class="btn btn-primary" data-autofocus onclick="closeModal()">Stay</button><button class="btn btn-danger" onclick="endSession(true)">Leave</button></div>`;
  if(modalName==='create'){const k=createKind,priv=createVis==='private';
   if(createStep===1){
    c=`<div class="kicker">Step 1 of 2 · New room</div><h3 id="modalTitle">Room type &amp; access</h3><p id="modalDesc" style="margin:0"></p>
     <label>Type</label>
     <div class="radio-cards"><button type="button" class="pick ${k==='focus'?'selected':''}" data-autofocus onclick="createKind='focus';renderModal()"><b>Focus room</b><small>Silent · avatar only</small></button><button type="button" class="pick ${k==='study'?'selected':''}" onclick="createKind='study';renderModal()"><b>Study session</b><small>Screen share · mic turns</small></button></div>
     <label>Access</label>
     <div class="radio-cards"><button type="button" class="pick ${!priv?'selected':''}" onclick="createVis='public';renderModal()"><b>Open campus (3+)</b><small>Public · 3-student min</small></button><button type="button" class="pick ${priv?'selected':''}" onclick="createVis='private';renderModal()"><b>${ic('lock')} Private</b><small>Invite-only · instant</small></button></div>
     <div class="form-foot"><button type="button" class="btn btn-light" onclick="closeModal()">Cancel</button><button type="button" class="btn btn-primary" onclick="createStep=2;renderModal(true)">Continue</button></div>`;
   }else{
    c=`<div class="kicker">Step 2 of 2 · ${k==='study'?'Study session':'Focus room'} · ${priv?'Private':'Open 3+'}</div><h3 id="modalTitle">Room details</h3><p id="modalDesc" style="margin:0"></p>
     <div><label for="cName" style="margin:10px 0 5px">Room name</label><input class="field field-sm" id="cName" data-autofocus maxlength="40" value="${priv?'Classmates Study Desk':k==='study'?'Calculus Help Session':'Calculus Problem Set'}">
     <div class="form-grid"><div><label for="cSubject" style="margin:10px 0 5px">Topic</label><input class="field field-sm" id="cSubject" maxlength="40" value="Integration by parts"></div><div><label for="cTag" style="margin:10px 0 5px">Course</label><select class="field field-sm" id="cTag">${TAGS.map(t=>`<option ${t==='Engineering'?'selected':''}>${t}</option>`).join('')}</select></div></div>
     <div class="form-grid"><div><label for="cLen" style="margin:10px 0 5px">${k==='study'?'Work block':'Sprint'}</label><select class="field field-sm" id="cLen"><option value="25">25 min</option><option value="50">50 min</option></select></div><div><label for="cCap" style="margin:10px 0 5px">Seats</label><select class="field field-sm" id="cCap">${[3,4,5,6,7,8].map(n=>`<option ${n===6?'selected':''}>${n}</option>`).join('')}</select></div></div>
     ${k==='study'?`<div class="form-grid"><div><label for="cDisc" style="margin:10px 0 5px">Discussion</label><select class="field field-sm" id="cDisc"><option value="10">10 min</option><option value="15">15 min</option></select></div><div><label for="cVideo" style="margin:10px 0 5px">Camera</label><select class="field field-sm" id="cVideo"><option value="0">Off</option><option value="1">Optional</option></select></div></div>`:''}
     <label class="agree" style="margin-top:12px"><input type="checkbox" id="cCampus" checked> <span>Same school only (<b>@${esc(campusDomain())}</b>)</span></label>
     ${priv?`<label class="agree" style="margin-top:8px"><input type="checkbox" id="cRecur" ${createRecur?'checked':''} onchange="createRecur=this.checked;if(createRecur&&!profile.plus){profile.plus=true;toast('Plus enabled · recurring room unlocked');renderModal();}"> <span>Recurring room for blockmates <span class="plus-badge">Plus</span></span></label>`:''}
     <div class="form-foot"><button type="button" class="btn btn-light" onclick="createStep=1;renderModal(true)">Back</button><button class="btn btn-primary" type="button" onclick="createRoom()">Create room</button></div></div>`;
   }
  }
  // Same dialog still open: swap its content only, so it doesn't replay the pop-in or lose its scroll
  const root=document.getElementById('modalRoot'),body=root.querySelector('.modal-body');
  const wide=['consent','privacy','reveal'].includes(modalName);
  if(c&&body&&root.dataset.m===modalName){
    root.querySelector('.modal')?.classList.toggle('modal-wide',wide);
    body.innerHTML=`<span class="sheet-handle"></span>${xBtn}${c}`;
    if(focusFirst)focusModal(root);
    return;
  }
  root.dataset.m=modalName;
  root.innerHTML=c?`<div class="overlay" onclick="if(event.target===this&&${canClose})closeModal()"><div class="modal glass ${wide?'modal-wide':''}" role="dialog" aria-modal="true" aria-labelledby="modalTitle" aria-describedby="modalDesc"><div class="modal-body"><span class="sheet-handle"></span>${xBtn}${c}</div></div></div>`:'';
  if(c&&focusFirst!==false)focusModal(root);
}
function focusModal(root){
  if(typeof tourI!=='undefined'&&tourI!=null)return;
  const t=root.querySelector('[data-autofocus], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), .form-foot .btn:not([disabled]), button:not(.modal-x):not([disabled])');
  if(t){try{t.focus({preventScroll:true});}catch(e){}}
}
window.addEventListener('keydown',e=>{
  if(!modalName||e.key!=='Tab')return;
  const m=document.querySelector('#modalRoot .modal');if(!m)return;
  const els=[...m.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el=>el.offsetParent!==null);
  if(!els.length)return;
  const first=els[0],last=els[els.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
});
let createKind='focus',createVis='private',createRecur=false;
function openCreate(k){createKind=k;createStep=1;createRecur=false;openModal('create');}
