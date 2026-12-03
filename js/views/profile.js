/* ---------- profile ---------- */
function profilePage(){
  const colors=['av-you','av-blue','av-peach','av-lilac','av-sun','av-rose','av-sea'];
  const accs=[['','None'],['headphones','Headphones'],['coffee','Coffee'],['book','Books'],['leaf','Sprout']];
  return `<main class="page shell">
   <div class="page-top"><div><h2>My profile</h2></div></div>
   <div class="plus-grid">
    <section class="panel prof-card">
     <div class="side-title">Student account</div>
     <div class="prof-head">
      <div class="big-av">${myAvatar()}</div>
      <div class="prof-meta">
       <span class="kind-badge ${verified?'k-focus':'k-priv'}">${ic('shield')} ${verified?'Campus verified':'Not signed in'}</span>
       <strong class="prof-email">${esc(verified||'Sign in with your .edu email')}</strong>
       <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        ${btn(verified?'Switch email':'Sign in',"verified=false;consented=false;openModal('verify')",'btn-light btn-sm')}
        ${btn('Activity tracking',"openModal('privacy')",'btn-light btn-sm')}
       </div>
      </div>
     </div>
     <div class="divider"></div>
     <div class="side-title">Preferences</div>
     <div class="pref-list">
      <label class="pref-row"><span>Default ambient sound</span><select class="field field-sm" style="width:auto" onchange="setAmbient(this.value)"><option value="off" ${ambKind==='off'?'selected':''}>Off</option><option value="library" ${ambKind==='library'?'selected':''}>Library hum</option><option value="cafe" ${ambKind==='cafe'?'selected':''}>Café murmur</option><option value="rain" ${ambKind==='rain'?'selected':''}>Rain</option></select></label>
      <label class="pref-row"><span>Finish chime</span><input type="checkbox" ${chimeOn?'checked':''} onchange="chimeOn=this.checked;toast(chimeOn?'Finish chime on':'Finish chime off')"></label>
      <label class="pref-row"><span>Calm view (hide peer motion)</span><input type="checkbox" ${calmMode?'checked':''} onchange="toggleCalm()"></label>
      <label class="pref-row"><span>Low-data mode</span><input type="checkbox" ${lowBw?'checked':''} onchange="toggleLowBw()"></label>
     </div>
    </section>
    <section class="panel prof-card ${profile.plus?'':'locked'}">
     <div class="side-title" style="justify-content:space-between"><span>Avatar customization <span class="plus-badge">Plus</span></span>${profile.plus?`<button type="button" class="btn btn-light btn-sm" onclick="togglePlus(false)">Turn off Plus</button>`:''}</div>
     <div class="${profile.plus?'':'blurred'}" style="display:grid;gap:16px">
      <div><label class="solo-lbl" for="profIni">Display initials</label><input class="field field-sm" id="profIni" maxlength="3" style="max-width:120px;text-transform:uppercase;font-weight:800" value="${esc(profile.initials||'YOU')}" oninput="profile.initials=(this.value.toUpperCase().replace(/[^A-Z0-9]/g,'')||'YOU');updateAvatarPreview()"></div>
      <div><div class="solo-lbl">Color</div><div class="swatches">${colors.map(c=>`<button type="button" class="sw ${c} ${profile.color===c?'on':''}" aria-label="${c}" onclick="profile.color='${c}';render()"></button>`).join('')}</div></div>
      <div><div class="solo-lbl">Accessory</div><div class="acc-pick">${accs.map(([a,l])=>`<button type="button" class="${profile.acc===a?'on':''}" onclick="profile.acc='${a}';render()">${a?ic(a)+' ':''}${l}</button>`).join('')}</div></div>
     </div>
     ${profile.plus?'':`<div class="over"><div><b style="display:block;margin-bottom:6px;color:var(--forest)">Custom initials, colors &amp; badges</b><p style="margin:0 0 12px;font-size:12px;color:var(--muted)">FocusRoom Plus · ₱99/mo</p>${btn('Unlock with Plus','togglePlus(true)','btn-primary btn-sm')}</div></div>`}
    </section>
   </div>
  </main>`;
}
function updateAvatarPreview(){const el=document.querySelector('.prof-head .big-av');if(el)el.innerHTML=myAvatar();}
