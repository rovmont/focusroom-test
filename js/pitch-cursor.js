/* ---------- Pitch Demo Virtual Cursor (?demo=pitch&cursor=1) ----------
   Browsers prohibit moving the real OS pointer, so when ?cursor=1 is active,
   this renders a virtual pointer that glides smoothly to each scripted control.
   Clicking anywhere on the page (or pressing Space / RightArrow) clicks that
   control and advances the cursor to the next cue in pitch_demo_plan.md. */
(function(){
  if(!/[?&]cursor=1/i.test(location.search))return;

  const byText=(sel,txt)=>[...document.querySelectorAll(sel)].find(el=>el.textContent.includes(txt));
  const modalBtn=(cls,txt)=>[...document.querySelectorAll('#modalRoot .modal '+cls)].find(el=>!txt||el.textContent.includes(txt));

  let gmailDemoed=false;
  const STEPS=[
    // Scene 1: Welcome, personal email block, .edu sign-in & 2x2 privacy consent
    {find:()=>document.querySelector('.hero-ctas .btn-primary'),act:el=>{el.click();const em=document.getElementById('email');if(em&&!gmailDemoed){gmailDemoed=true;em.value='juan.delacruz@gmail.com';}}},
    {find:()=>modalBtn('.btn-primary','Send code')},
    {find:()=>document.getElementById('email'),act:el=>{el.value='juan.delacruz@university.edu.ph';el.classList.remove('err');const er=document.getElementById('emailErr');if(er)er.hidden=true;el.blur();}},
    {find:()=>modalBtn('.btn-primary','Send code')},
    {find:()=>modalBtn('.btn-primary','Verify')},
    {find:()=>document.getElementById('agreeChk')},
    {find:()=>document.getElementById('agreeBtn')},

    // Scene 2: Step-by-step Solo Sprint + Launchpad + Drift + Recall Proof
    {find:()=>document.querySelector('.pace-pick:nth-child(2)')},
    {find:()=>document.querySelector('.wiz-pane .fchip:nth-child(2)')},
    {find:()=>document.querySelector('.wiz-pane .btn-primary')},
    {find:()=>document.querySelector('.wiz-pane .btn-primary')},
    {find:()=>document.querySelector('#launchCard .micro-check input')},
    {find:()=>byText('.test-tools button','Simulate drift')},
    {find:()=>document.querySelector('#driftBanner .btn-primary')},
    {find:()=>byText('.test-tools button','End block'),act:el=>{el.click();if(S&&S.room)S.room.remain=2;}},
    {find:()=>document.querySelector('#modalRoot .choices-compact .choice:first-child'),fastFinish:true},
    {find:()=>document.getElementById('recallEntry'),act:el=>{el.value='Solved item 1 cleanly';onRecallInput(el);el.blur();}},
    {find:()=>document.getElementById('wrapShareBtn')},

    // Scene 3: Focus rooms lobby, 2-step create, swipe toast & silent desk
    {find:()=>byText('.nav-link','Focus rooms')},
    {find:()=>byText('.filters .fchip','@')},
    {find:()=>byText('.filters .fchip','@')},
    {find:()=>byText('.filters .fchip','Private')},
    {find:()=>byText('.filters .fchip','All rooms')},
    {find:()=>document.querySelector('.top-actions .btn')},
    {find:()=>modalBtn('.btn-primary','Continue')},
    {find:()=>modalBtn('.btn-primary','Create room')},
    {find:()=>document.querySelector('#toastRoot .toast'),act:()=>dismissToast(1,0)},
    {find:()=>byText('.room','Library Sprint')?.querySelector('.room-footer .btn-primary')},
    {find:()=>modalBtn('.btn-primary','Join room')},
    {find:()=>document.getElementById('desk-0')},
    {find:()=>document.querySelector('.react-grid button:first-child')},
    {find:()=>byText('.head-actions button','Calm')},
    {find:()=>byText('.test-tools button','End block'),act:el=>{el.click();if(S&&S.room)S.room.remain=2;}},
    {find:()=>document.querySelector('#modalRoot .choices-compact .choice:first-child'),fastFinish:true},
    {find:()=>byText('#modalRoot .seg button','recall')},
    {find:()=>document.getElementById('recallEntry'),act:el=>{el.value='Finished OS notes';onRecallInput(el);el.blur();}},
    {find:()=>document.getElementById('wrapShareBtn')},
    {find:()=>modalBtn('.btn-light','Leave'),fastReveal:true},

    // Scene 4: Study sessions & vote-to-remove safety
    {find:()=>byText('.nav-link','Study sessions')},
    {find:()=>byText('.room','OS Scheduling Review')?.querySelector('.room-footer .btn-primary')},
    {find:()=>modalBtn('.btn-primary','Join session')},
    {find:()=>document.querySelector('#qpanel button.btn-outline'),act:el=>{const q=document.getElementById('qText');if(q)q.value='Is SJF preemptive?';el.click();}},
    {find:()=>byText('.st-lower button','Flag participant')},
    {find:()=>document.querySelector('#modalRoot .pick:first-child')},
    {find:()=>modalBtn('.btn-danger','Send flag')},
    {find:()=>document.querySelector('#modalRoot .choices .choice:first-child')},
    {find:()=>modalBtn('.btn-primary','Back'),fastVote:true},

    // Scene 5: My log, My profile customization & Keynote MVP Summary finale
    {find:()=>byText('.nav-link','My log')},
    {find:()=>byText('.nav-link','Profile')},
    {find:()=>document.getElementById('profIni'),act:el=>{el.value='JD';profile.initials='JD';updateAvatarPreview();el.blur();}},
    {find:()=>document.querySelector('.sw.av-blue')},
    {find:()=>byText('.acc-pick button','Headphones')},
    {find:()=>document.querySelector('.brand'),act:()=>{go('summary');}}
  ];

  let idx=0,active=true,busy=false,synthetic=false,lastTarget=null,scrollT=null;

  const cur=document.createElement('div');
  cur.id='pitchCursor';
  cur.className='pitch-cursor';
  cur.setAttribute('aria-hidden','true');
  cur.innerHTML='<svg viewBox="0 0 28 28"><path d="M5 3l17 11-7.2 1.8L11.2 23 5 3z" fill="#0f3b29" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg><span class="pc-ripple"></span>';
  document.body.appendChild(cur);

  function blurField(){
    const ae=document.activeElement;
    if(ae&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))ae.blur();
  }

  function centerOf(el){
    const r=el.getBoundingClientRect();
    return {x:r.left+Math.min(r.width*0.62,r.width-12),y:r.top+Math.min(r.height*0.62,r.height-10)};
  }

  function placeCursor(scrollIfNeeded){
    if(!active||idx>=STEPS.length){cur.style.opacity='0';return;}
    const st=STEPS[idx];
    const el=st.find&&st.find();
    if(!el||!el.isConnected)return;
    const r=el.getBoundingClientRect();
    const outOfView=r.top<74||r.bottom>window.innerHeight-24;
    if(scrollIfNeeded&&outOfView&&el!==lastTarget){
      el.scrollIntoView({behavior:'smooth',block:'center'});
      lastTarget=el;
      clearTimeout(scrollT);
      scrollT=setTimeout(()=>placeCursor(false),320);
      return;
    }
    lastTarget=el;
    const {x,y}=centerOf(el);
    cur.style.opacity='1';
    cur.style.transform=`translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`;
  }

  function pulseClick(){
    cur.classList.remove('clicking');
    void cur.offsetWidth;
    cur.classList.add('clicking');
    setTimeout(()=>cur.classList.remove('clicking'),320);
  }

  function triggerStep(){
    if(!active||busy||idx>=STEPS.length)return;
    const st=STEPS[idx];
    if(st.fastFinish&&modalName!=='wrap'&&S&&S.room&&isWorking(S.room)){S.room.remain=0;sessionTick();}
    if(st.fastReveal&&modalName==='reveal'&&S&&S.results&&!S.results.revealed){S.results.rows.forEach(x=>x.shared=true);S.results.revealed=true;renderModal();}
    if(st.fastVote&&modalName==='vote'&&voteState&&!voteState.done){voteState.done=true;voteState.removed=true;S.peers=S.peers.filter(p=>p.name!==voteState.who);renderModal();}

    const el=st.find&&st.find();
    if(!el)return;
    busy=true;
    placeCursor(false);
    pulseClick();
    setTimeout(()=>{
      synthetic=true;
      try{
        if(st.act)st.act(el);
        else el.click();
      }finally{synthetic=false;}
      blurField();
      idx++;
      busy=false;
      lastTarget=null;
      setTimeout(()=>{blurField();placeCursor(true);},90);
    },120);
  }

  document.addEventListener('click',e=>{
    if(synthetic||!active||idx>=STEPS.length)return;
    e.preventDefault();
    e.stopImmediatePropagation();
    triggerStep();
  },true);

  window.addEventListener('keydown',e=>{
    if(!active)return;
    if(e.key==='Escape'&&!modalName){active=false;cur.remove();return;}
    if(e.key==='ArrowRight'||e.key===' '){
      e.preventDefault();
      e.stopImmediatePropagation();
      blurField();
      triggerStep();
    }
  },true);

  document.addEventListener('focusin',()=>{if(active)setTimeout(blurField,0);},true);

  const obs=new MutationObserver(()=>{if(active)requestAnimationFrame(()=>{blurField();placeCursor(false);});});
  obs.observe(document.body,{childList:true,subtree:true});
  window.addEventListener('scroll',()=>placeCursor(false),{passive:true});
  window.addEventListener('resize',()=>placeCursor(false),{passive:true});
  setTimeout(()=>placeCursor(true),150);
})();
