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
  if(modalName==='verify')c=`<div class="kicker">Step 1 of 3 · campus-only access ${tier('must')}</div><h3 id="modalTitle">Sign in with your school email</h3><p id="modalDesc">FocusRoom only lets in students with a verified school email, such as one ending in <b>.edu.ph</b>.</p>
   <div><label for="email">School email</label><input class="field" id="email" type="text" inputmode="email" autocapitalize="off" spellcheck="false" autocomplete="off" value="juan.delacruz@university.edu.ph" onkeydown="if(event.key==='Enter')checkEmail()"><div id="emailErr" class="err-msg" hidden></div>
   <p class="foot-note" style="margin-top:10px">Demo only. Nothing is sent. Try a Gmail address to see open sign-up refused.</p>
   <div class="form-foot"><button type="button" class="btn btn-light" onclick="closeModal()">Back</button><button class="btn btn-primary" type="button" onclick="checkEmail()">Send code</button></div></div>`;
  if(modalName==='code')c=`<div class="kicker">Step 2 of 3 · verify</div><h3 id="modalTitle">Enter the 6-digit code</h3><p id="modalDesc">We sent a code to <b>${esc(verified)}</b>. For this demo, the code is filled in.</p><div class="code">${'482913'.split('').map(d=>`<span>${d}</span>`).join('')}</div><div class="form-foot"><button class="btn btn-light" onclick="verified=false;openModal('verify')">Change email</button><button class="btn btn-primary" data-autofocus onclick="openModal('consent')">Verify</button></div>`;
  if(modalName==='consent')c=`<div class="kicker">Step 3 of 3 · before you join ${tier('must')}</div><h3 id="modalTitle">FocusRoom tracks your activity during sprints</h3><p id="modalDesc">In group rooms, seeing that others are active builds accountability. In Solo mode, it stays private to power your Focus Pulse and drift recovery.</p>${consentBody()}
   <label class="agree"><input type="checkbox" id="agreeChk" data-autofocus onchange="document.getElementById('agreeBtn').disabled=!this.checked"> I understand that FocusRoom tracks my cursor and typing activity during sessions, only as described above.</label>
   <div class="form-foot"><button class="btn btn-light" onclick="declineConsent()">Not now</button><button class="btn btn-primary" id="agreeBtn" disabled onclick="finishVerify()">Agree and continue</button></div>`;
  if(modalName==='declined')c=`<div class="kicker">Activity tracking</div><h3 id="modalTitle">You can't start sessions without it</h3><p id="modalDesc">Activity status powers FocusRoom's accountability and Solo Focus Pulse, so it can't be turned off completely. You can come back and agree any time.</p><div class="form-foot"><button class="btn btn-light" onclick="closeModal();go('welcome')">Back to home</button><button class="btn btn-primary" data-autofocus onclick="openModal('consent')">Review again</button></div>`;
  if(modalName==='privacy')c=`<div class="kicker">Activity tracking ${tier('must')}</div><h3 id="modalTitle">What FocusRoom tracks</h3><p id="modalDesc">FocusRoom verifies presence without surveillance—never recording what you type or view.</p>${consentBody()}<div class="form-foot"><span></span><button class="btn btn-primary" data-autofocus onclick="closeModal()">Got it</button></div>`;
  if(modalName==='joinFocus'||modalName==='joinStudy'){const r=room(S.pending),st=modalName==='joinStudy',priv=r.vis==='private';
   c=`<div class="kicker">${st?'Joining a study session':'Joining a focus room'}${priv?' · invite-only':''} ${tier('must')}</div><h3 id="modalTitle">${st?'What will you work on in the work block?':'One sprint. One clear task.'}</h3>
   <p id="modalDesc">${esc(r.name)} · ${r.phase==='lobby'?(priv?'private room — starts as soon as you enter':r.mine?'everyone starts together once you are ready':"you'd be student #"+(r.count+1)+', and everyone starts together'):`${phaseName(r).toLowerCase()} with ${fmt(r.remain)} left`}. Your task and progress are visible to the room.</p>
   <div class="form-grid" style="grid-template-columns:minmax(0,1fr) 110px"><div><label for="taskEntry">Your task</label><input class="field" id="taskEntry" data-autofocus maxlength="80" value="Review my course notes" placeholder="e.g., Answer 10 practice problems"></div><div><label for="taskParts">Parts</label><input class="field" id="taskParts" type="number" min="1" max="20" value="5"></div></div>
   <p class="foot-note" style="margin-top:6px">Split the task into parts (pages, problems, sections) so the room sees you move forward.</p>
   ${st?`<label for="qEntry">A question for the discussion round (optional)</label><input class="field" id="qEntry" maxlength="90" placeholder="e.g., Is SJF preemptive by default?"><p class="foot-note" style="margin-top:6px">Adding a question puts you in the speaking queue.</p>`:''}
   <div class="media ${st?'m-mic':'m-none'}" style="margin-top:14px"><span class="ic-box">${st?ic('mic'):ic('micOff')}</span>${st?'Mic in turns · host shares screen'+(r.video?' · camera optional':''):'Avatar only · mics off'} · activity tracked</div>
   <div class="form-foot"><button class="btn btn-light" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="joinRoom('${st?'study':'focus'}')">${st?'Join session':'Join room'}</button></div>`;}
  if(modalName==='checkin')c=`<div class="kicker">Mid-session check-in ${tier('should')}</div><h3 id="modalTitle">How's your task going?</h3><p id="modalDesc"><b>${esc(S.task)}</b> · ${S.done}/${S.total} parts done</p>
   <div class="choices"><button class="choice ${checkPick==='On track'?'selected':''}" data-autofocus onclick="checkPick='On track';renderModal()">${ic('check')} On track</button><button class="choice ${checkPick==='Refocusing'?'selected':''}" onclick="checkPick='Refocusing';renderModal()">${ic('refresh')} Got distracted, refocusing now</button></div>
   <label for="checkNote">One-line progress note (optional)</label><input class="field" id="checkNote" maxlength="90" placeholder="e.g., Finished 3 of 5 problems">
   <p class="foot-note" style="margin-top:8px">The note stays private.${S.kind==='solo'?'':' The room only sees your progress bar.'}</p>
   <div class="form-foot"><button class="btn btn-light" onclick="closeModal()">Later</button><button class="btn btn-primary" onclick="saveCheck()" ${checkPick?'':'disabled'}>Save check-in</button></div>`;
  if(modalName==='react'){const p=S.peers[reactTarget];c=`<div class="kicker">Silent reaction ${tier('should')}</div><h3 id="modalTitle">Send ${esc(p.name)} a reaction</h3><p id="modalDesc">No typing, no chat. It floats over their desk for a second.</p><div class="react-grid">${REACTIONS.map(([e,l],k)=>`<button ${k===0?'data-autofocus':''} onclick="sendReaction(${k})"><span>${ic(e)}</span>${l}</button>`).join('')}</div><div class="form-foot"><span></span><button class="btn btn-light" onclick="closeModal()">Cancel</button></div>`;}
  if(modalName==='flag')c=`<div class="kicker">Safety ${tier('must')}</div><h3 id="modalTitle">Flag a participant</h3><p id="modalDesc">Flag behavior that breaks room rules. The others in the room vote on removal. Open rooms never drop to 1-on-1.</p>
   <label>Who are you concerned about?</label><div class="radio-cards">${S.peers.filter(p=>!p.left).map((p,idx)=>`<button class="pick ${flagPick===p.name?'selected':''}" ${idx===0?'data-autofocus':''} onclick="flagPick='${esc(p.name)}';renderModal()"><b>${esc(p.name)}</b><small>${esc(p.task)}</small></button>`).join('')}</div>
   <label for="flagWhy">What happened?</label><select class="field" id="flagWhy"><option>Disruptive during speaking turns</option><option>Inappropriate task text or reactions</option><option>Harassment</option><option>Not a student / suspicious account</option></select>
   <div class="form-foot"><button class="btn btn-light" onclick="closeModal()">Cancel</button><button class="btn btn-danger" onclick="startVote()" ${flagPick?'':'disabled'}>Send flag</button></div>`;
  if(modalName==='vote'){const v=voteState,others=S.peers.filter(p=>!p.left).length-1;c=`<div class="kicker">Room vote ${tier('must')}</div><h3 id="modalTitle">Remove ${esc(v.who)} from the room?</h3><p id="modalDesc">Reason: ${esc(v.why)}. ${esc(v.who)} can't vote. A majority of the other ${others+1} students removes them.</p>
   <div style="font-size:12px;font-weight:800;color:var(--muted)">${v.yes} of ${others+1} voted to remove</div><div class="vote-bar"><div style="width:${v.yes/(others+1)*100}%"></div></div>
   ${v.done?`<div class="tip" style="margin-top:14px"><b>${v.removed?esc(v.who)+' was removed.':'Not enough votes.'}</b> ${v.removed?'They cannot rejoin this room. The report goes to the moderation team.':'The flag is still saved for review.'}</div><div class="form-foot"><span></span><button class="btn btn-primary" data-autofocus onclick="closeModal();rerender()">Back to the room</button></div>`
   :`${v.mine?'<p class="foot-note" style="margin-top:12px">Your vote is in. Waiting for the others…</p>':`<div class="choices"><button class="choice" data-autofocus onclick="castVote(true)">Vote to remove</button><button class="choice" onclick="castVote(false)">Keep them in the room</button></div>`}`}
   <p class="foot-note">Simulated. A real system would also guard against groups flagging someone unfairly.</p>`;}
  if(modalName==='wrap'){const busy=wrapProofMode==='file'&&S.proof&&S.proof.stage!=='done';const isSolo=S.kind==='solo';
   c=`<div class="kicker">${isSolo?'Solo sprint':S.kind==='study'?'Work block':'Sprint'} wrap-up ${tier('should')}</div><h3 id="modalTitle">How did your task go?</h3><p id="modalDesc"><b>${esc(S.task)}</b> · ${S.done}/${S.total} parts · active ${pct()}% (only you see this)</p>
   <div class="choices choices-compact">${[['Completed','check'],['Partially completed','half'],['Need more time','refresh']].map(([v,i],idx)=>`<button class="choice ${wrapPick===v?'selected':''}" ${idx===0?'data-autofocus':''} onclick="wrapPick='${v}';renderModal()">${ic(i)} ${v}</button>`).join('')}</div>
   <label>Verify your session ${tier('must')}</label>
   <div class="seg" style="margin-bottom:8px"><button type="button" class="${wrapProofMode==='file'?'on':''}" onclick="wrapProofMode='file';renderModal()">${ic('upload')} Upload file</button><button type="button" class="${wrapProofMode==='recall'?'on':''}" onclick="wrapProofMode='recall';renderModal()">${ic('edit')} 1-sentence recall (reviewing)</button></div>
   ${proofBox()}<p class="foot-note" style="margin:6px 0 0">Only you see your file or recall note. Without verification, this ${isSolo?'sprint':S.kind==='study'?'work block':'sprint'} won't count in your log.</p>
   <div class="form-foot"><button class="btn btn-light" onclick="closeModal()">Not yet</button><button class="btn btn-primary" id="wrapShareBtn" onclick="shareResult()" ${wrapPick&&!busy?'':'disabled'}>${busy?'Checking proof…':isSolo?'Save to my log':'Share result with the room'}</button></div>`;}
  if(modalName==='noproof'){const unit=S.kind==='study'?'work block':'sprint';c=`<div class="kicker">Verification missing</div><h3 id="modalTitle">${S.kind==='solo'?'Save without verification?':'Share without proof?'}</h3><p id="modalDesc">Without a file check or 1-sentence recall summary, this ${unit} <b>won't count in your log</b>. It won't add to your streak, session count, or stats${S.kind==='solo'?'':', and the room will see that you shared without proof'}.</p>
   <div class="form-foot"><button class="btn btn-danger" onclick="finish(false)">${S.kind==='solo'?'Save uncounted':'Share without proof'}</button><button class="btn btn-primary" data-autofocus onclick="modalName='wrap';renderModal(true)">Go back</button></div>`;}
  if(modalName==='reveal'){const R=S.results,st=S.kind==='study',av=x=>x.you?myAvatar():`<span class="avatar ${x.color}">${x.ini}</span>`;
   if(!R.revealed){const n=R.rows.filter(x=>x.shared).length;c=`<div class="kicker">Waiting for everyone to share ${tier('should')}</div><h3 id="modalTitle">${n} of ${R.rows.length} have shared</h3><p id="modalDesc">Results appear for everyone at the same time, once the whole room has shared. The session can't end before that.</p>
    <div class="reveal-list waiting">${R.rows.map(x=>`<div class="reveal-row">${av(x)}<div style="min-width:0"><b>${esc(x.name)}</b><small>${esc(x.task)}</small></div>${x.result==='Left early'?'<span class="res-chip r-left">Left early</span>':x.shared?`<span class="act act-ready">${ic('check')} Shared</span>`:'<span class="act act-notready"><span class="dots"><i></i><i></i><i></i></span> Wrapping up</span>'}</div>`).join('')}</div>`;}
   else{const noProof=R.rows.filter(x=>!x.proof&&x.result!=='Left early');c=`<div class="kicker">Results, revealed together ${tier('should')}</div><h3 id="modalTitle">${R.goal[0]} of ${R.goal[1]} finished their task</h3><p id="modalDesc">Everyone's result appears at the same time. Proof files and active time stay private.</p>
    <div class="reveal-list">${R.rows.map((x,i)=>`<div class="reveal-row" style="animation-delay:${i*.12}s">${av(x)}<div style="min-width:0"><b>${esc(x.name)}</b><small>${esc(x.task)}</small>${x.result==='Left early'?'':x.proof?`<span class="proof-tag ok">${ic('check')} Proof verified</span>`:'<span class="proof-tag no">No proof</span>'}</div><span class="res-chip ${resCls(x.result)}">${esc(x.result)}</span></div>`).join('')}</div>
    ${noProof.map(x=>`<div class="tip wont proof-warn">${ic('alert')}<span>${x.you?`<b>You shared without proof</b>, so this ${st?'work block':'sprint'} won't count in your log.`:`<b>${esc(x.name)} chose not to share proof</b> of their progress, so this ${st?'work block':'sprint'} won't count in their log.`}</span></div>`).join('')}
    <div class="form-foot"><button class="btn btn-light" onclick="endAfterReveal()">Leave and see summary</button><button class="btn btn-primary" data-autofocus onclick="closeModal();startPhase('${st?'discuss':'break'}')">${st?'Stay for the discussion':'Stay for the break'}</button></div>`;}}
  if(modalName==='leave')c=`<div class="kicker">Leaving early</div><h3 id="modalTitle">Leave before the ${S.kind==='study'?'work block':'sprint'} ends?</h3><p id="modalDesc">${S.kind==='solo'?'Your log will save this solo sprint as left early.':'Your desk will show <b>Left early</b> to the room, and your log will save this session as left early.'}</p><div class="form-foot"><button class="btn btn-primary" data-autofocus onclick="closeModal()">Stay and keep going</button><button class="btn btn-danger" onclick="endSession(true)">Leave anyway</button></div>`;
  if(modalName==='create'){const k=createKind,priv=createVis==='private';c=`<div class="kicker">New room ${tier('could')}</div><h3 id="modalTitle">Create a ${k==='study'?'study session':'focus room'}</h3><p id="modalDesc">${priv?'Private invite-only room for classmates you know. Starts immediately without a 3-person wait.':'Open campus room. Starts once 3 verified students are in.'}</p>
   <div class="radio-cards"><button type="button" class="pick ${k==='focus'?'selected':''}" data-autofocus onclick="createKind='focus';renderModal()"><b>Focus room</b><small>Silent, avatar only</small></button><button type="button" class="pick ${k==='study'?'selected':''}" onclick="createKind='study';renderModal()"><b>Study session</b><small>Host screen share, turns</small></button></div>
   <label style="margin:12px 0 6px">Who can join?</label>
   <div class="radio-cards"><button type="button" class="pick ${!priv?'selected':''}" onclick="createVis='public';renderModal()"><b>Open campus (3+ min)</b><small>Public lobby · 3+ rule</small></button><button type="button" class="pick ${priv?'selected':''}" onclick="createVis='private';renderModal()"><b>${ic('lock')} Private (Invite-only)</b><small>Known peers · instant start</small></button></div>
   <div><label for="cName" style="margin:12px 0 6px">Room name</label><input class="field field-sm" id="cName" maxlength="40" value="${priv?'Classmates Study Desk':k==='study'?'Calculus Help Session':'Calculus Problem Set'}">
   <div class="form-grid"><div><label for="cSubject" style="margin:10px 0 5px">Subject or topic</label><input class="field field-sm" id="cSubject" maxlength="40" value="Integration by parts"></div><div><label for="cTag" style="margin:10px 0 5px">Course tag</label><select class="field field-sm" id="cTag">${TAGS.map(t=>`<option ${t==='Engineering'?'selected':''}>${t}</option>`).join('')}</select></div></div>
   <div class="form-grid"><div><label for="cLen" style="margin:10px 0 5px">${k==='study'?'Work block':'Sprint length'}</label><select class="field field-sm" id="cLen"><option value="25">25 minutes</option><option value="50">50 minutes</option></select></div><div><label for="cCap" style="margin:10px 0 5px">Room size</label><select class="field field-sm" id="cCap">${[3,4,5,6,7,8].map(n=>`<option ${n===6?'selected':''}>${n}</option>`).join('')}</select></div></div>
   ${k==='study'?`<div class="form-grid"><div><label for="cDisc" style="margin:10px 0 5px">Discussion round</label><select class="field field-sm" id="cDisc"><option value="10">10 minutes</option><option value="15">15 minutes</option></select></div><div><label for="cVideo" style="margin:10px 0 5px">Camera</label><select class="field field-sm" id="cVideo"><option value="0">Off for everyone</option><option value="1">Optional (labeled)</option></select></div></div>`:''}
   <label class="agree" style="margin-top:10px"><input type="checkbox" id="cCampus" checked> <span>Restrict to same school only (<b>@${esc(campusDomain())}</b>)</span></label>
   <div class="foot-note" style="margin-top:6px">${priv?'Invite-only rooms never allow uninvited 1-on-1 strangers.':'Open rooms keep a 3-student minimum.'} No “webcam required” setting. ${tier('wont')}</div>
   <div class="form-foot"><button type="button" class="btn btn-light" onclick="closeModal()">Cancel</button><button class="btn btn-primary" type="button" onclick="createRoom()">Create room</button></div></div>`;}
  // Same dialog still open: swap its content only, so it doesn't replay the pop-in or lose its scroll
  const root=document.getElementById('modalRoot'),body=root.querySelector('.modal-body');
  const wide=['consent','privacy','create','reveal'].includes(modalName);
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
let createKind='focus',createVis='private';
function openCreate(k){createKind=k;openModal('create');}
