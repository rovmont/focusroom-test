/* ---------- log ---------- */
function resCls(r){return r==='Completed'?'r-done':r==='Partially completed'?'r-part':r==='Left early'?'r-left':'r-more';}
function kindLabel(k){return k==='solo'?'Solo sprint':k==='study'?'Study session':'Focus room';}
function logPage(){
  const kept=counted(); // entries shared without proof are listed but not counted
  const done=kept.filter(l=>l.result==='Completed').length,rate=kept.length?Math.round(done/kept.length*100):0,st=streak();
  const avgAct=kept.length?Math.round(kept.reduce((a,l)=>a+(l.active||0),0)/kept.length):0;
  const totalMin=kept.reduce((a,l)=>a+(l.min||0),0),totalDrift=kept.reduce((a,l)=>a+(l.driftMin||0),0);
  const week=[];for(let d=-6;d<=0;d++){const x=new Date(today);x.setDate(x.getDate()+d);week.push({d,lab:x.toLocaleDateString('en-PH',{weekday:'short'}),min:kept.filter(l=>l.d===d).reduce((a,l)=>a+l.min,0)});}
  const max=Math.max(50,...week.map(w=>w.min));
  const byKind=k=>{const l=kept.filter(x=>x.kind===k);return l.length?Math.round(l.filter(x=>x.result==='Completed').length/l.length*100):0;};
  const actKind=k=>{const l=kept.filter(x=>x.kind===k);return l.length?Math.round(l.reduce((a,x)=>a+x.active,0)/l.length):0;};
  const freeSum=`<div class="stat" style="padding:18px"><div class="side-title">Summary</div><div style="font-size:12px;color:var(--muted);display:grid;gap:6px"><span>Focus time: <b style="color:var(--ink)">${totalMin} min</b> (${totalDrift} min drift)</span><span>Solo: <b style="color:var(--ink)">${kept.filter(x=>x.kind==='solo').length}</b> · Focus: <b style="color:var(--ink)">${kept.filter(x=>x.kind==='focus').length}</b> · Study: <b style="color:var(--ink)">${kept.filter(x=>x.kind==='study').length}</b></span></div></div>`;
  const chartInner=`<div class="bars">${week.map(w=>`<div class="col ${w.d===0?'today':''}"><em>${w.min||''}</em><div class="b" style="height:${w.min/max*80}%"></div><small>${w.lab}</small></div>`).join('')}</div><div class="divider"></div><div style="font-size:12px;color:var(--muted);display:grid;gap:4px"><span>Solo: <b style="color:var(--ink)">${byKind('solo')}%</b> done · <b style="color:var(--ink)">${actKind('solo')}%</b> active</span><span>Focus: <b style="color:var(--ink)">${byKind('focus')}%</b> done · <b style="color:var(--ink)">${actKind('focus')}%</b> active</span><span>Study: <b style="color:var(--ink)">${byKind('study')}%</b> done · <b style="color:var(--ink)">${actKind('study')}%</b> active</span></div>`;
  const extra=profile.plus
    ?`<div class="stat" style="padding:18px"><div class="side-title" style="justify-content:space-between"><span>This week <span class="plus-badge">Plus</span></span><button type="button" class="tour-skip" onclick="togglePlus(false)">Turn off</button></div>${chartInner}</div>`
    :`<div class="stat locked" style="padding:18px"><div class="side-title">This week <span class="plus-badge">Plus</span></div><div class="blurred">${chartInner}</div><div class="over"><div><b style="display:block;margin-bottom:6px;color:var(--forest)">Weekly trends &amp; breakdown</b><p style="margin:0 0 12px;font-size:12px;color:var(--muted)">FocusRoom Plus · ₱99/mo</p>${btn('Unlock with Plus','togglePlus(true)','btn-primary btn-sm')}</div></div></div>`;
  return `<main class="page shell"><div class="page-top"><div><h2>My log</h2></div></div>
  <div class="log-grid"><section>
   <div class="stats stats4"><div class="stat"><span>Streak</span><strong>${st} day${st===1?'':'s'}</strong><div class="streak-dots">${[-6,-5,-4,-3,-2,-1,0].map(d=>`<i class="${kept.some(l=>l.d===d)?'on':''}" title="${dayLabel(d)}"></i>`).join('')}</div></div><div class="stat"><span>Sessions</span><strong>${kept.length}</strong></div><div class="stat"><span>Completed</span><strong>${rate}%</strong></div><div class="stat"><span>Avg. active</span><strong>${avgAct}%</strong></div></div>
   <div class="side-title">History</div>
   ${[...log].sort((a,b)=>b.d-a.d).map(l=>`<div class="entry"><div class="date">${dayLabel(l.d)}</div><div style="min-width:0"><b>${esc(l.task)}</b><div class="meta">${kindLabel(l.kind)} · ${esc(l.room)} · ${l.min}m · ${l.active}% active${l.driftMin?` · ${l.driftMin}m drift`:''}</div>${l.firstStep?`<div class="note">First step: ${esc(l.firstStep)}</div>`:''}${l.note?`<div class="note">Check-in: “${esc(l.note)}”</div>`:''}${l.recallNote?`<div class="note">Recall: “${esc(l.recallNote)}”</div>`:''}${l.uncounted?'<span class="proof no">Not counted</span>':l.proof?`<span class="proof">${l.proofType==='recall'?'Recall verified':'Proof checked'}${l.proofName?' · '+esc(l.proofName):''}</span>`:''}</div><span class="res-chip ${resCls(l.result)}">${esc(l.result)}</span></div>`).join('')}
  </section><aside style="display:grid;gap:14px">
   ${freeSum}
   ${extra}
  </aside></div></main>`;
}
