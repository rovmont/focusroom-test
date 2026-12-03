/* ---------- proof check (file upload OR 1-sentence recall for review tasks) ---------- */
const PROOF_KINDS=[['jpg','Photo of handwritten notes'],['pdf','PDF document'],['png','Screenshot of your work']];
function slug(s){return String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,32)||'my-work';}
function uploadProof(){
  const [ext,kind]=PROOF_KINDS[rand(PROOF_KINDS.length)],pr={stage:'upload',pct:0,file:`${slug(S.task)}.${ext}`,kind};S.proof=pr;renderModal();
  const mine=()=>S&&S.proof===pr,show=()=>{if(mine()&&modalName==='wrap')renderModal();};
  const up=()=>{if(!mine())return;pr.pct=Math.min(100,pr.pct+18+rand(16));
    if(pr.pct<100){show();setTimeout(up,220);}else{pr.stage='check';show();setTimeout(()=>{if(!mine())return;pr.stage='done';show();},1500);}};
  setTimeout(up,220);
}
function proofSummary(){const n=wrapPick==='Completed'?S.total:S.done;return `${S.proof.kind} about “${S.task}”. ${n?`It shows ${n} of ${S.total} parts worked through.`:'It shows the task started, with work in progress.'}`;}
function proofBox(){
  if(wrapProofMode==='recall')return recallBox();
  const pr=S.proof,file=pr?`<div class="proof-file"><span class="ic-box">${ic('file')}</span><div style="min-width:0"><b>${esc(pr.file)}</b><small>${pr.kind}</small></div></div>`:'';
  if(!pr)return `<div class="drop"><b>Upload proof</b><div style="margin-top:10px">${btn(ic('upload')+' Upload file','uploadProof()','btn-light btn-sm')}</div></div>`;
  if(pr.stage==='upload')return `<div class="drop">${file}<div class="pbar" style="margin-top:12px"><div class="bar"><div style="width:${pr.pct}%;transition:none"></div></div><span>${pr.pct}%</span></div></div>`;
  if(pr.stage==='check')return `<div class="drop">${file}<div class="proof-sum"><span class="act act-notready"><span class="dots"><i></i><i></i><i></i></span> Verifying…</span></div></div>`;
  return `<div class="drop">${file}<div class="proof-sum"><span>${esc(proofSummary())}</span><span><span class="act act-ready">${ic('check')} Verified</span></span><button class="tour-skip" style="justify-self:start" onclick="uploadProof()">Replace file</button></div></div>`;
}
function recallValid(){return (S.recallNote||'').trim().length>=12;}
function onRecallInput(el){S.recallNote=el.value;const btnEl=document.getElementById('wrapShareBtn'),stEl=document.getElementById('recallStat');const ok=recallValid();if(stEl)stEl.innerHTML=ok?`<span class="act act-ready">${ic('check')} Ready</span>`:`<span class="foot-note">12+ characters required</span>`;if(btnEl)btnEl.disabled=!(wrapPick&&ok);}
function recallBox(){
  const val=S.recallNote||'',ok=recallValid();
  return `<div class="drop" style="text-align:left"><b>One-sentence recall</b>
  <textarea class="field field-sm" id="recallEntry" rows="2" maxlength="160" style="margin-top:8px" placeholder="e.g., Reviewed 3 CPU scheduling rules and solved 2 practice drills." oninput="onRecallInput(this)">${esc(val)}</textarea>
  <div id="recallStat" style="margin-top:8px">${ok?`<span class="act act-ready">${ic('check')} Ready</span>`:`<span class="foot-note">12+ characters required</span>`}</div></div>`;
}
function hasVerifiedProof(){return wrapProofMode==='recall'?recallValid():Boolean(S.proof&&S.proof.stage==='done');}
function shareResult(){if(hasVerifiedProof())finish(true);else{modalName='noproof';renderModal();}}

/* After you share, classmates share one by one. Results are revealed only once everyone has. */
function waitForRoom(){
  const R=S.results,pending=R.rows.filter(x=>!x.shared);R.revealed=!pending.length;
  const step=()=>{if(!S||S.results!==R)return;pending.shift().shared=true;R.revealed=!pending.length;if(modalName==='reveal')renderModal();if(pending.length)setTimeout(step,700+rand(700));};
  if(pending.length)setTimeout(step,900);
}
