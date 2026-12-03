/* ---------- Apple-Keynote style MVP Summary Bento (v3) ---------- */
function summaryPage(){
  const ini=esc(profile.initials||'JD');
  const col=profile.color||'av-blue';
  const acc=profile.acc||'headphones';
  const orbs=Array.from({length:12},(_,i)=>`<span class="sb-orb ${i%3===0?'hi':''}" style="--d:${(i*0.24).toFixed(2)}s"></span>`).join('');
  const bars=[28,54,22,76,62,96,48];
  const days=['M','T','W','T','F','S','S'];
  return `<main class="sum-stage" aria-label="FocusRoom MVP v3 Summary">
   <button type="button" class="sum-exit" onclick="go('welcome')" aria-label="Back to app">${ic('chevL')} App</button>
   <div class="sum-bento">

    <!-- TOP ROW -->
    <section class="sb-tile sb-glass b-solo" style="--w:3;--fx:-95px;--fy:-78px;--rx:7deg;--ry:-6deg">
     <div class="sb-paces"><span class="sb-ic-inline">${ic('zap')}</span><span>15m</span><span class="on">25m</span><span>50m</span></div>
     <div class="sb-copy"><b>Solo Sprint</b><small>3-step start · 2-min launchpad &amp; drift pulse</small></div>
    </section>

    <section class="sb-tile sb-dark b-edu" style="--w:1;--fx:-20px;--fy:-88px;--rx:9deg;--ry:0deg">
     <div class="sb-shield">${ic('shield')}</div>
     <div class="sb-copy"><b>.edu Verified</b><small>School emails only</small></div>
    </section>

    <section class="sb-tile sb-mint b-nocam" style="--w:1;--fx:20px;--fy:-88px;--rx:9deg;--ry:0deg">
     <div class="sb-pills">
      <span class="sb-pill">${ic('micOff')} Mic: off</span>
      <span class="sb-pill">${ic('camOff')} Cam: off</span>
     </div>
     <div class="sb-copy"><b>Zero Webcam Pressure</b><small>Avatars only by default</small></div>
    </section>

    <section class="sb-tile sb-glass b-rooms" style="--w:3;--fx:95px;--fy:-78px;--rx:7deg;--ry:6deg">
     <div class="sb-room-pills">
      <span class="sb-chip priv">${ic('lock')} Private · instant</span>
      <span class="sb-chip open">Open campus · 3+ min</span>
     </div>
     <div class="sb-copy"><b>Private &amp; Campus Rooms</b><small>Study with blockmates or verified peers</small></div>
    </section>

    <!-- LEFT COLUMN -->
    <section class="sb-tile sb-glass b-corner" style="--w:1;--fx:-110px;--fy:-22px;--rx:0deg;--ry:-8deg">
     <div class="sb-orbs" aria-hidden="true">${orbs}</div>
     <div class="sb-copy"><b>Quiet Campus Corner</b><small>Anonymous peer lights · zero chat</small></div>
    </section>

    <section class="sb-tile sb-mint b-pulse" style="--w:2;--fx:-115px;--fy:16px;--rx:0deg;--ry:-8deg">
     <div class="sb-pulse-card">
      <span class="sb-live"><i class="sb-dot"></i> Typing · 92% active</span>
      <div class="sb-mini-bar"><div></div></div>
      <span class="sb-never">${ic('eyeOff')} No keystrokes · no screens</span>
     </div>
     <div class="sb-copy"><b>Seen Working, Not Watched</b><small>Presence without surveillance</small></div>
    </section>

    <!-- CENTERPIECE HERO -->
    <section class="sb-tile sb-hero b-hero">
     <div class="sb-aurora" aria-hidden="true"></div>
     <div class="sb-sheen" aria-hidden="true"></div>
     <div class="sb-hero-inner">
      <div class="sb-logo-wrap"><img src="logo.png" alt="FocusRoom logo"></div>
      <h1 class="sb-wordmark">FocusRoom</h1>
      <p class="sb-tagline">Campus Verified, Camera Safe.</p>
      <div class="sb-badges"><span>Byte Squad</span><span>MVP v3</span><span>Student-Only</span></div>
     </div>
    </section>

    <!-- RIGHT COLUMN -->
    <section class="sb-tile sb-glass b-avatar" style="--w:2;--fx:115px;--fy:-16px;--rx:0deg;--ry:8deg">
     <div class="sb-avs">
      <span class="avatar av-mint">BT<span class="acc">${ic('coffee')}</span></span>
      <span class="avatar ${col} sb-av-main">${ini}${acc?`<span class="acc">${ic(acc)}</span>`:''}</span>
      <span class="avatar av-rose">MD<span class="acc">${ic('leaf')}</span></span>
     </div>
     <div class="sb-copy"><b>My Profile &amp; Avatars</b><small>Initials, colors &amp; accessories</small></div>
    </section>

    <section class="sb-tile sb-glass b-calm" style="--w:1;--fx:110px;--fy:22px;--rx:0deg;--ry:8deg">
     <div class="sb-toggles">
      <span class="sb-tog on">${ic('eyeOff')} Calm view</span>
      <span class="sb-tog">${ic('sliders')} Low data</span>
     </div>
     <div class="sb-copy"><b>Calm &amp; Low-Data</b><small>Distraction-free on any connection</small></div>
    </section>

    <!-- BOTTOM ROW -->
    <section class="sb-tile sb-glass b-proof" style="--w:3;--fx:-95px;--fy:78px;--rx:-7deg;--ry:-6deg">
     <div class="sb-seg">
      <span>${ic('upload')} File proof</span>
      <span class="on">${ic('edit')} 1-line recall</span>
     </div>
     <div class="sb-verified">${ic('check')} Verified &amp; revealed together</div>
     <div class="sb-copy"><b>Dual-Mode Proof</b><small>Fits problem sets &amp; readings</small></div>
    </section>

    <section class="sb-tile sb-dark b-study" style="--w:1;--fx:-20px;--fy:88px;--rx:-9deg;--ry:0deg">
     <div class="sb-screen">
      <div class="sb-screen-top"><span>Host sharing</span><span class="sb-wave"><i></i><i></i><i></i><i></i></span></div>
      <div class="sb-screen-lines"><span></span><span></span><span class="short"></span></div>
      <div class="sb-q-pill">${ic('hand')} Hand-raise mic queue</div>
     </div>
     <div class="sb-copy"><b>Study Sessions</b><small>Work blocks + turn-based discussion</small></div>
    </section>

    <section class="sb-tile sb-glass b-log" style="--w:1;--fx:20px;--fy:88px;--rx:-9deg;--ry:0deg">
     <div class="sb-bars" aria-hidden="true">${bars.map((h,i)=>`<div class="sb-bcol ${i===5?'hi':''}"><div class="sb-bar" style="--h:${h}%;--bd:${(0.85+i*0.06).toFixed(2)}s"></div><span>${days[i]}</span></div>`).join('')}</div>
     <div class="sb-copy"><b>Private My Log</b><small>Streaks &amp; focus stats · no leaderboards</small></div>
    </section>

    <section class="sb-tile sb-glass b-safety" style="--w:3;--fx:95px;--fy:78px;--rx:-7deg;--ry:6deg">
     <div class="sb-vote">
      <div class="sb-vote-row"><span>${ic('alert')} Flag participant</span><b>Majority</b></div>
      <div class="sb-vote-track"><div></div></div>
     </div>
     <div class="sb-copy"><b>Vote-to-Remove</b><small>Fast, democratic room safety</small></div>
    </section>

   </div>
  </main>`;
}
