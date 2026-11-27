/* ---------- feature map ---------- */
const FEATURES={
 must:[
  ['School email sign-in','A non-school email is refused.',"verified=false;consented=false;openModal('verify')"],
  ['Activity tracking consent','Shown at sign-in before any room.',"verified=verified||'juan.delacruz@university.edu.ph';openModal('consent')"],
  ['Solo sprint with 2-min launchpad','Energy pace, first micro-step, drift pause, and optional quiet corner.',"startDemo(()=>go('solo'))"],
  ['Private invite-only classmate rooms','Known peers start immediately without a 3-person wait.',"filterVis='private';startDemo(()=>go('focus'))"],
  ['3-person minimum for open campus rooms','Prevents uninvited 1-on-1 rooms with strangers.',"quickJoin('e')"],
  ['Focus rooms & Study sessions','Silent avatar rooms + host-shared discussion sessions.',"startDemo(()=>go('focus'))"],
  ['Dual-mode proof at wrap-up','Upload work proof OR write a 1-sentence recall check for readings.',"quickJoin('a',()=>openModal('wrap'))"],
  ['Media guard & flag-to-remove','Explicit mic/cam badges plus majority vote removal.',"quickJoin('a',()=>openModal('flag'))"]],
 should:[
  ['Calm view & low-data mode','Hide peer animations or heavy effects to curb distractions.',"quickJoin('a',()=>toggleCalm())"],
  ['Upcoming scheduled blocks','Reserve upcoming campus study slots in advance for free.',"startDemo(()=>go('focus'))"],
  ['Same-school campus filter','Filter rooms strictly to your own .edu domain.',"filterCampus=true;startDemo(()=>go('focus'))"],
  ['Mid-session check-in & reactions','Progress nudge halfway through + silent desk reactions.',"quickJoin('a',()=>openModal('checkin'))"],
  ['Shared results reveal','Everyone’s result appears together after wrap-up.',"quickJoin('a',()=>openModal('wrap'))"],
  ['Course and topic tags','Filter rooms by #tag.',"filterTag='Computer Science';startDemo(()=>go('focus'))"]],
 could:[
  ['Quiet campus corner in Solo','Anonymous ambient desk lights with zero names or chat.',"startDemo(()=>go('solo'))"],
  ['Solo-to-private escalation','Convert a solo sprint into an invite-only classmate room mid-sprint.',"startDemo(()=>go('solo'))"],
  ['Ambient sound and finish chime','Library, café, or rain in solo & focus rooms.',"quickJoin('a')"],
  ['Rotating host & optional camera','Host rotates each block; camera only in labeled rooms.',"quickJoin('d')"],
  ['Resource drawer & private log','Links, streak, drift time, and recall notes.',"go('log')"],
  ['Plus tier','Avatar customization, recurring private rooms, weekly trends.',"go('plus')"]],
 wont:[
  ['Mandatory webcam','Defeats the camera-free idea.'],
  ['1-on-1 rooms with strangers','Safety risk. Open rooms require 3+.'],
  ['Open text or voice chat','Reactions and speaking turns replace it.'],
  ['Public leaderboards','Active time, drift, and streaks stay private.'],
  ['Open sign-up without school email','Breaks campus-verified trust.'],
  ['Recording keystrokes or screens','Tracking only knows that you were active.']]
};
function mapPage(){
  const desc={must:'The product fails without these.',should:'Important, with a workaround.',could:'Added if time allows.',wont:'Left out because they conflict with the purpose.'};
  return `<main class="page shell"><div class="page-top"><div><div class="kicker">MoSCoW prioritization · v3</div><h2>Feature map</h2><p class="page-sub">Every feature in the prototype and where to find it. Tap “Show me” to jump to each one.</p></div>${btn('Replay the tour','startTour()','btn-light')}</div>
  <div class="map">${Object.keys(FEATURES).map(k=>`<section class="col-card"><h3>${TIERS[k]} have</h3><p>${desc[k]}</p>${FEATURES[k].map(f=>`<div class="fitem"><b>${f[0]}</b><small>${f[1]}</small>${f[2]?`<button class="btn btn-light btn-sm" onclick="${f[2]}">Show me</button>`:''}</div>`).join('')}</section>`).join('')}</div></main>`;
}
