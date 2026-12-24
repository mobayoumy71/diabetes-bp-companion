"use strict";
/* ---- Notifications: medication reminders exactly on time ----
   Native: @capacitor/local-notifications (daily repeating, allowWhileIdle).
   Web fallback: Notification API + timers while the page is open. */
const LN = () => window.Capacitor?.Plugins?.LocalNotifications || null;
const isNative = () => !!(window.Capacitor?.isNativePlatform?.());
let webTimers = [];
function notifId(str) { let h = 0; for (let i=0;i<str.length;i++) h = (Math.imul(h,31) + str.charCodeAt(i)) | 0;
  return Math.abs(h % 2000000000) + 1; }
async function notifPermission() {
  const ln = LN();
  if (ln) { try { return (await ln.checkPermissions()).display; } catch { return "prompt"; } }
  return ("Notification" in window) ? Notification.permission : "denied";
}
async function requestNotifPermission() {
  const ln = LN();
  if (ln) { try { return (await ln.requestPermissions()).display; } catch { return "denied"; } }
  if ("Notification" in window) return Notification.requestPermission();
  return "denied";
}
async function cancelAllReminders() {
  webTimers.forEach(clearTimeout); webTimers = [];
  const ln = LN();
  if (ln) { try { const pend = await ln.getPending();
    if (pend.notifications.length) await ln.cancel({ notifications: pend.notifications.map(n => ({ id: n.id })) });
  } catch {} }
}
async function scheduleReminders() {
  /* On-device local notifications: no internet needed. We schedule the
     next 14 days as one-shot exact alarms (allowWhileIdle) instead of a
     daily repeat, so marking a dose taken/skipped cancels today's
     reminder, edits take effect immediately, and rescheduling on every
     app open / account switch keeps the window full. The Capacitor
     plugin restores pending notifications after reboot. */
  await cancelAllReminders();
  if (!session) return;
  if ((await notifPermission()) !== "granted") { renderNotifStatus(); return; }
  const L = t(), d = D(), accountKey = session.guest ? "guest" : session.accountId;
  const ln = LN(); const list = []; const now = new Date();
  for (const med of d.meds) for (const time of (med.times?.length ? med.times : ["08:00"])) {
    const [hour, minute] = time.split(":").map(Number);
    if (!Number.isFinite(hour) || !Number.isFinite(minute)) continue;
    const title = L.medReminderTitle, body = L.medReminderBody(med.name, med.dose || "");
    for (let day = 0; day < 14; day++) {
      const at = new Date(now); at.setDate(at.getDate() + day); at.setHours(hour, minute, 0, 0);
      if (at <= now) continue;
      const key = `${todayKey(at)}|${med.id}|${time}`;
      if (day === 0 && ["taken","skipped"].includes(d.checks[key])) continue;
      if (ln) list.push({ id: notifId(`${accountKey}|${key}`), title, body,
        schedule: { at, allowWhileIdle: true }, extra: { medId: med.id, time } });
      else if (day === 0) webTimers.push(setTimeout(() => {
        try { new Notification(title, { body }); } catch {} scheduleReminders(); }, at - now));
    }
  }
  if (ln && list.length) { try { await ln.schedule({ notifications: list }); } catch {} }
  renderNotifStatus();
}
async function scheduleSnoozeReminder(med, minutes = 15) {
  if ((await notifPermission()) !== "granted") return;
  const L = t(), at = new Date(Date.now() + minutes * 60000), ln = LN();
  const title = L.medReminderTitle, body = L.medReminderBody(med.name, med.dose || "");
  if (ln) { try { await ln.schedule({ notifications: [{ id: notifId("snooze|" + med.id + "|" + at.getTime()),
    title, body, schedule: { at, allowWhileIdle: true } }] }); } catch {} }
  else webTimers.push(setTimeout(() => { try { new Notification(title, { body }); } catch {} }, minutes * 60000));
}
async function renderNotifStatus() {
  const el = $("#notifStatus"); if (!el) return;
  const perm = await notifPermission(), L = t();
  el.textContent = perm === "granted" ? L.notifOn : perm === "denied" ? L.notifDenied : L.notifOff;
  const ln = LN(), btn = $("#exactAlarmBtn");
  if (ln?.checkExactNotificationSetting && btn) {
    try { const s = await ln.checkExactNotificationSetting();
      btn.classList.toggle("hidden", s.exact_alarm === "granted");
      if (s.exact_alarm !== "granted") el.textContent += " " + L.exactAlarmNote;
    } catch {}
  }
}
async function sendTestNotification() {
  const perm = await requestNotifPermission();
  if (perm !== "granted") { renderNotifStatus(); toast(t().notifDenied); return; }
  const L = t(), ln = LN();
  if (ln) { try { await ln.schedule({ notifications: [{ id: notifId("test|" + Date.now()),
    title: L.notifTestTitle, body: L.notifTestBody,
    schedule: { at: new Date(Date.now() + 2000), allowWhileIdle: true } }] }); } catch {} }
  else { try { new Notification(L.notifTestTitle, { body: L.notifTestBody }); } catch {} }
  toast(L.notifTestBody); scheduleReminders();
}

/* events */
$$(".bottomnav button").forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));
$$("[data-goto]").forEach(b=>b.onclick=()=>{ switchTab(b.dataset.goto); showLogType(b.dataset.logtype); });
$("#segGlucose").onclick=()=>showLogType("glucose");
$("#segBp").onclick=()=>showLogType("bp");
$("#langSelect").onchange=(e)=>{ state.lang=e.target.value; localStorage.setItem("ittammen_lang_chosen","1"); save(); renderAll(); scheduleReminders(); };
$("#clearDemo").onclick=()=>{ const d=D(); d.glucose=d.glucose.filter(x=>!x.demo); d.bp=d.bp.filter(x=>!x.demo);
  d.meds=d.meds.filter(x=>!x.demo); d.demo=false; save(); renderAll(); toast(t().saved); };
$("#unitToggle").onclick=()=>{ state.unit = state.unit==="mg" ? "mmol" : "mg"; save(); applyI18n(); renderHome(); renderTrends(); };
$$("#gContext .chip").forEach(c=>c.onclick=()=>{ gContextSel=c.dataset.v; syncContextChips(); });

$("#keypad").innerHTML = ["1","2","3","4","5","6","7","8","9",".","0","⌫"].map(k=>`<button type="button" data-k="${k}">${k}</button>`).join("");
$$("#keypad button").forEach(b=>b.onclick=()=>{ const inp=$("#gValue");
  inp.value = b.dataset.k==="⌫" ? inp.value.slice(0,-1) : (inp.value + b.dataset.k).slice(0,6); });

$("#glucoseForm").onsubmit=(e)=>{ e.preventDefault(); const L=t();
  let v = num($("#gValue").value);
  if (state.unit==="mmol") v = v*18;
  if (!Number.isFinite(v) || v<20 || v>600) { $("#gError").textContent=L.invalidGlucose; return; }
  $("#gError").textContent=""; v=Math.round(v);
  const note = [gTagSel, $("#gNote").value.trim()].filter(Boolean).join(" · ");
  if (editingId) { const rec=D().glucose.find(x=>x.id===editingId);
    if (rec) { rec.value=v; rec.context=gContextSel; rec.note=note; } editingId=null; }
  else D().glucose.push({id:uid(),ts:Date.now(),value:v,context:gContextSel,note});
  $("#gValue").value=""; $("#gNote").value=""; gTagSel="";
  save(); renderAll(); toast(L.saved); switchTab("home");
  if (v<70) showLowGuidance(v);
};
function bpAvgPreview() {
  const s1=num($("#bpSys1").value),d1=num($("#bpDia1").value),s2=num($("#bpSys2").value),d2=num($("#bpDia2").value);
  $("#bpAvg").textContent = [s1,d1,s2,d2].every(Number.isFinite)
    ? `${Math.round((s1+s2)/2)}/${Math.round((d1+d2)/2)}` : "—";
}
["bpSys1","bpDia1","bpSys2","bpDia2"].forEach(id=>$("#"+id).addEventListener("input",bpAvgPreview));
$("#bpSession").onchange=(e)=>$("#bpSecond").classList.toggle("hidden",!e.target.checked);
$("#bpForm").onsubmit=(e)=>{ e.preventDefault(); const L=t();
  const session=$("#bpSession").checked;
  let sys=num($("#bpSys1").value), dia=num($("#bpDia1").value);
  const pulse=num($("#bpPulse").value);
  if (session) { const s2=num($("#bpSys2").value), d2=num($("#bpDia2").value);
    if ([sys,dia,s2,d2].every(Number.isFinite)) { sys=Math.round((sys+s2)/2); dia=Math.round((dia+d2)/2); }
    else { $("#bpError").textContent=L.invalidBp; return; } }
  if (![sys,dia].every(Number.isFinite) || sys<=dia || sys<60 || sys>280 || dia<30 || dia>180) {
    $("#bpError").textContent=L.invalidBp; return; }
  $("#bpError").textContent="";
  D().bp.push({id:uid(),ts:Date.now(),sys,dia,pulse:Number.isFinite(pulse)?pulse:null,session});
  ["bpSys1","bpDia1","bpSys2","bpDia2","bpPulse"].forEach(id=>$("#"+id).value=""); bpAvgPreview();
  save(); renderAll(); toast(L.saved); switchTab("home");
};
$("#medForm").onsubmit=(e)=>{ e.preventDefault(); const L=t();
  const name=$("#medName").value.trim();
  if (!name) { $("#medError").textContent=L.medNameRequired; return; }
  $("#medError").textContent="";
  const times=normalizeDigits($("#medTimes").value).split(/[,\s]+/).filter(x=>/^\d{1,2}:\d{2}$/.test(x));
  const stock=num($("#medStock").value);
  D().meds.push({id:uid(),name,dose:$("#medDose").value.trim(),times:times.length?times:["08:00"],
    stock:Number.isFinite(stock)?Math.round(stock):null});
  $("#medName").value="";$("#medDose").value="";$("#medTimes").value="";$("#medStock").value="";
  save(); renderAll(); toast(L.saved); scheduleReminders();
};
$("#quietFrom").onchange=(e)=>{ state.quietFrom=e.target.value; save(); };
$("#quietTo").onchange=(e)=>{ state.quietTo=e.target.value; save(); };

$("#waterPlus").onclick=()=>{ const d=D(),k=todayKey(); d.habits[k]=d.habits[k]||{water:0}; d.habits[k].water=(d.habits[k].water||0)+1; save(); renderMore(); };
$("#waterMinus").onclick=()=>{ const d=D(),k=todayKey(); d.habits[k]=d.habits[k]||{water:0}; d.habits[k].water=Math.max(0,(d.habits[k].water||0)-1); save(); renderMore(); };
$("#saveHabits").onclick=()=>{ const d=D(),k=todayKey(); d.habits[k]=d.habits[k]||{water:0};
  d.habits[k].steps=$("#stepsInput").value; d.habits[k].weight=$("#weightInput").value;
  save(); renderMore(); toast(t().saved); };
$("#addProfile").onclick=()=>{ const name=$("#newProfile").value.trim();
  if (!name) { toast(t().profileRequired); return; }
  const id=uid(); state.profiles.push({id,name});
  state.data[id]={glucose:[],bp:[],meds:[],checks:{},habits:{},demo:false};
  state.activeProfile=id; $("#newProfile").value=""; save(); renderAll(); };
$$("#reportDays .chip").forEach(c=>c.onclick=()=>{ reportDaysSel=+c.dataset.v;
  $$("#reportDays .chip").forEach(x=>x.classList.toggle("sel",x===c)); updateWaLink();
  if (!$("#reportText").classList.contains("hidden")) $("#reportText").textContent=buildReport(); });
$("#showReport").onclick=()=>{ const el=$("#reportText"); el.textContent=buildReport(); el.classList.remove("hidden"); updateWaLink(); };
$("#printReport").onclick=()=>{ $("#reportText").textContent=buildReport(); $("#reportText").classList.remove("hidden"); window.print(); };
$("#csvExport").onclick=()=>{ const d=D();
  const rows=[["type","date_iso","value","context_or_pulse","note"]];
  d.glucose.forEach(x=>rows.push(["glucose_mgdl",new Date(x.ts).toISOString(),x.value,x.context,(x.note||"").replace(/,/g,";")]));
  d.bp.forEach(x=>rows.push(["bp",new Date(x.ts).toISOString(),`${x.sys}/${x.dia}`,x.pulse||"",""]));
  download("ittammen.csv", rows.map(r=>r.join(",")).join("\n"), "text/csv"); };
$("#largeFont").onchange=(e)=>{ state.largeFont=e.target.checked; save(); applyI18n(); };
$("#hideReadings").onchange=(e)=>{ state.hide=e.target.checked; save(); renderAll(); };
$("#savePin").onclick=()=>{ const pin=normalizeDigits($("#pinSet").value).trim();
  if (pin.length<4) { toast(t().pinWrong); return; }
  state.pin=pin; $("#pinSet").value=""; save(); toast(t().pinSetOk); };
$("#removePin").onclick=()=>{ state.pin=""; save(); toast(t().pinRemoved); };
$("#backupExport").onclick=()=>{ download("ittammen-backup.json", JSON.stringify(state,null,2), "application/json"); toast(t().backupOk); };
$("#backupImport").onchange=(e)=>{ const f=e.target.files[0]; if(!f) return;
  f.text().then(txt=>{ try { const parsed=JSON.parse(txt);
      if (!parsed.data || !parsed.profiles) throw new Error("bad");
      state=parsed; save(); renderAll(); toast(t().restoreOk);
    } catch { toast(t().restoreBad); } }); };
$("#lowClose").onclick=()=>{ $("#lowModal").classList.add("hidden"); clearInterval(lowTimerInt); };
$("#lowStartTimer").onclick=()=>{ let remain=15*60; clearInterval(lowTimerInt);
  const tick=()=>{ $("#lowTimer").textContent=`${t().recheckIn} ${String(Math.floor(remain/60)).padStart(2,"0")}:${String(remain%60).padStart(2,"0")}`;
    if (remain--<=0) { clearInterval(lowTimerInt); $("#lowTimer").textContent="✓"; } };
  tick(); lowTimerInt=setInterval(tick,1000); };


/* ---- Auth screen + account switching ---- */
let authMode = "login";
function showAuth(show) { $("#authOverlay").classList.toggle("hidden", !show); }
function setAuthMode(mode) {
  authMode = mode;
  $("#authTabLogin").classList.toggle("active", mode === "login");
  $("#authTabSignup").classList.toggle("active", mode === "signup");
  $("#authNameRow").classList.toggle("hidden", mode !== "signup");
  $("#authSubmit").textContent = mode === "signup" ? t().createAccount : t().signIn;
  $("#authPassword").autocomplete = mode === "signup" ? "new-password" : "current-password";
  $("#authError").textContent = "";
}
async function enterApp(newSession, profileName, demo) {
  session = newSession; setSession(session);
  state = loadStateFor(session.guest ? null : session.accountId, profileName, demo);
  save(); showAuth(false); switchTab("home"); renderAll();
  await scheduleReminders();
  if ((await notifPermission()) === "prompt") renderNotifStatus();
}
$("#authTabLogin").onclick = () => setAuthMode("login");
$("#authTabSignup").onclick = () => setAuthMode("signup");

$("#guestBtn").onclick = async () => { await enterApp({ guest: true }); toast(t().welcomeBack(t().guest)); };
$("#authForm").onsubmit = async (e) => {
  e.preventDefault();
  const L = t(), email = $("#authEmail").value.trim().toLowerCase();
  const password = $("#authPassword").value, name = $("#authName").value.trim();
  const err = (m) => { $("#authError").textContent = m; };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return err(L.authBadEmail);
  if (password.length < 6) return err(L.authShortPass);
  const accounts = loadAccounts(), existing = accounts.find(a => a.email === email);
  if (authMode === "signup") {
    if (!name) return err(L.authNameRequired);
    if (existing) return err(L.authExists);
    const salt = uid() + uid();
    const acc = { id: uid(), name, email, salt, passHash: await hashPassword(password, salt), createdAt: Date.now() };
    accounts.push(acc); saveAccounts(accounts);
    await enterApp({ accountId: acc.id }, name, false);
    toast(L.accountCreated);
  } else {
    if (!existing) return err(L.authNoAccount);
    if ((await hashPassword(password, existing.salt)) !== existing.passHash) return err(L.authWrongPass);
    await enterApp({ accountId: existing.id }, existing.name, false);
    toast(L.welcomeBack(existing.name));
  }
};
$("#logoutBtn").onclick = async () => {
  await cancelAllReminders();
  session = null; setSession(null);
  sessionStorage.removeItem("dbp_unlocked");
  showAuth(true); setAuthMode("login");
};
$("#enableNotif").onclick = async () => {
  const perm = await requestNotifPermission();
  if (perm === "granted") { await scheduleReminders(); toast(t().notifScheduled); }
  else { renderNotifStatus(); toast(t().notifDenied); }
};
$("#testNotif").onclick = sendTestNotification;
$("#exactAlarmBtn").onclick = async () => {
  const ln = LN();
  if (ln?.changeExactNotificationSetting) { try { await ln.changeExactNotificationSetting(); } catch {} }
  setTimeout(renderNotifStatus, 800);
};

/* PIN gate */
if (session && state.pin && sessionStorage.getItem("dbp_unlocked")!=="1") $("#pinOverlay").classList.remove("hidden");
$("#pinUnlock").onclick=()=>{ if (normalizeDigits($("#pinInput").value).trim()===state.pin) {
    sessionStorage.setItem("dbp_unlocked","1"); $("#pinOverlay").classList.add("hidden"); }
  else $("#pinError").textContent=t().pinWrong; };

/* ---- Splash, first-run language, trends periods, med edit, patient, PDF ---- */
let trendDaysSel = 30, historyShown = 60, editingMedId = null;
function patientName() {
  const acc = currentAccount();
  const prof = state.profiles.find(p => p.id === state.activeProfile);
  return (D().patient && D().patient.name) || (acc && acc.name) || (prof && prof.name) || "";
}
function initApp() {
  save(); renderAll(); switchTab("home");
  const splash = $("#splash");
  $("#splashGreeting").textContent = t().welcomePatient(patientName());
  let dismissed = false;
  const dismiss = () => { if (dismissed) return; dismissed = true;
    splash.classList.add("hide"); setTimeout(() => splash.remove(), 400);
    if (!localStorage.getItem("ittammen_lang_chosen")) $("#langFirst").classList.remove("hidden");
    else if (!session) { showAuth(true); setAuthMode("login"); }
  };
  splash.onclick = dismiss;
  setTimeout(dismiss, 2000);
  if (session) scheduleReminders();
}
$$("#langFirstGrid button").forEach(b => b.onclick = () => {
  state.lang = b.dataset.lang; localStorage.setItem("ittammen_lang_chosen", "1");
  save(); $("#langFirst").classList.add("hidden"); renderAll();
  $("#splashGreeting") && ($("#splashGreeting").textContent = t().welcomePatient(patientName()));
  if (!session) { showAuth(true); setAuthMode("login"); }
});
document.addEventListener("visibilitychange", () => { if (!document.hidden && session) scheduleReminders(); });

/* Trends with periods — ALL recordings kept; long periods aggregated per day */
function periodData(days) {
  const d = D(), from = days ? Date.now() - days * DAY : 0;
  return { g: d.glucose.filter(x => x.ts >= from).sort((a,b)=>a.ts-b.ts),
           b: d.bp.filter(x => x.ts >= from).sort((a,b)=>a.ts-b.ts) };
}
function aggregateDaily(rows, pick) {
  const byDay = new Map();
  for (const r of rows) { const k = todayKey(new Date(r.ts));
    if (!byDay.has(k)) byDay.set(k, []); byDay.get(k).push(pick(r)); }
  return [...byDay.entries()].sort().map(([, vals]) => avg(vals));
}
function renderTrendStats(g, b) {
  const L = t(), d = D();
  const cell = (v, label) => `<div class="cell"><b>${state.hide ? "•••" : v}</b><span>${label}</span></div>`;
  const gVals = g.map(x => x.value);
  const tir = g.length ? Math.round(g.filter(x => x.value >= 70 && x.value <= 180).length / g.length * 100) + "%" : "—";
  const cats = {};
  b.forEach(x => { const c = bpCat(x.sys, x.dia)[0]; cats[c] = (cats[c] || 0) + 1; });
  const dist = Object.entries(cats).map(([c,n]) => `${c}: ${n}`).join(" · ") || "—";
  const weights = Object.entries(d.habits).filter(([k,v]) => v.weight && (!trendDaysSel || new Date(k) >= new Date(Date.now()-trendDaysSel*DAY)))
    .map(([,v]) => num(v.weight)).filter(Number.isFinite);
  $("#trendStats").innerHTML =
    cell(g.length, L.reportGlucose + " · " + L.count) +
    cell(g.length ? dispG(avg(gVals)) + " " + unitLabel() : "—", L.average + " · " + L.glucose) +
    cell(g.length ? Math.min(...gVals) + " / " + Math.max(...gVals) : "—", L.minMax + " mg/dL") +
    cell(tir, L.tir) +
    cell(g.filter(x=>x.value<70).length, L.lowEpisodes) +
    cell(g.filter(x=>x.value>180).length, L.highEpisodes) +
    cell(b.length, L.reportBp + " · " + L.count) +
    cell(b.length ? Math.round(avg(b.map(x=>x.sys))) + "/" + Math.round(avg(b.map(x=>x.dia))) : "—", L.average + " · " + L.bp) +
    cell(b.filter(x=>x.pulse).length ? Math.round(avg(b.filter(x=>x.pulse).map(x=>x.pulse))) : "—", L.pulseAvg) +
    cell(weights.length ? avg(weights).toFixed(1) : "—", L.weightAvg) +
    `<div class="cell" style="grid-column:1/-1"><b style="font-size:1rem">${state.hide?"•••":dist}</b><span>${L.bpDist}</span></div>`;
}
const _renderTrendsBase = renderTrends;
renderTrends = function() {
  const L = t(), { g, b } = periodData(trendDaysSel);
  const long = trendDaysSel === 0 || trendDaysSel > 31;
  const gPts = long ? aggregateDaily(g, x => x.value) : g.map(x => x.value);
  $("#glucoseChart").innerHTML = chartSVG(gPts, "#0f766e", 40, 260);
  const sysPts = long ? aggregateDaily(b, x => x.sys) : b.map(x => x.sys);
  const diaPts = long ? aggregateDaily(b, x => x.dia) : b.map(x => x.dia);
  $("#bpChart").innerHTML = sysPts.length < 2 ? `<p class="hint">${L.noData}</p>` :
    chartSVG(sysPts, "#0369a1", 60, 190) + chartSVG(diaPts, "#7dd3fc", 60, 190);
  renderTrendStats(g, b);
  const items = [...g.map(x=>({type:"g",...x})), ...b.map(x=>({type:"b",...x}))].sort((a,b2)=>b2.ts-a.ts);
  $("#historyCount").textContent = L.readingsCount(items.length);
  $("#history").innerHTML = items.length ? items.slice(0, historyShown).map(x => x.type === "g"
    ? `<div class="list-item"><div><strong>${state.hide?"•••":dispG(x.value)+" "+unitLabel()}</strong>
       <span class="badge ${gCat(x.value)[1]}">${gCat(x.value)[0]}</span>
       <div class="meta">${fmtDate(x.ts)} · ${L[x.context==="after"?"afterMeal":x.context]||""} ${x.note?"· "+x.note:""} ${x.demo?"· "+L.demo:""}</div></div>
       <div class="row"><button class="icon-btn" data-edit-g="${x.id}">${L.edit}</button>
       <button class="icon-btn" data-del-g="${x.id}">${L.del}</button></div></div>`
    : `<div class="list-item"><div><strong>${state.hide?"•••/•••":x.sys+"/"+x.dia}</strong>
       <span class="badge ${bpCat(x.sys,x.dia)[1]}">${bpCat(x.sys,x.dia)[0]}</span>
       <div class="meta">${fmtDate(x.ts)}${x.pulse?" · ♥ "+x.pulse:""} ${x.session?"· "+L.session:""} ${x.demo?"· "+L.demo:""}</div></div>
       <div class="row"><button class="icon-btn" data-del-b="${x.id}">${L.del}</button></div></div>`
  ).join("") : `<p class="hint">${L.noData}</p>`;
  $("#historyMore").classList.toggle("hidden", items.length <= historyShown);
  $$("#history [data-del-g]").forEach(bn=>bn.onclick=()=>{ D().glucose=D().glucose.filter(x=>x.id!==bn.dataset.delG); save(); renderAll(); toast(L.deleted); });
  $$("#history [data-del-b]").forEach(bn=>bn.onclick=()=>{ D().bp=D().bp.filter(x=>x.id!==bn.dataset.delB); save(); renderAll(); toast(L.deleted); });
  $$("#history [data-edit-g]").forEach(bn=>bn.onclick=()=>{
    const rec = D().glucose.find(x=>x.id===bn.dataset.editG); if (!rec) return;
    editingId = rec.id; switchTab("log"); showLogType("glucose");
    $("#gValue").value = state.unit==="mmol" ? (rec.value/18).toFixed(1) : rec.value;
    gContextSel = rec.context; syncContextChips();
  });
};
$$("#trendPeriod .chip").forEach(c => c.onclick = () => {
  trendDaysSel = +c.dataset.v; historyShown = 60;
  $$("#trendPeriod .chip").forEach(x => x.classList.toggle("sel", x === c));
  renderTrends();
});
$("#historyMore").onclick = () => { historyShown += 200; renderTrends(); };

/* Edit medications (name, dose, times, stock, notes) */
function startEditMed(id) {
  const m = D().meds.find(x => x.id === id); if (!m) return;
  editingMedId = id;
  $("#medName").value = m.name || ""; $("#medDose").value = m.dose || "";
  $("#medTimes").value = (m.times || []).join(", ");
  $("#medStock").value = m.stock ?? ""; $("#medNotes").value = m.notes || "";
  $("#medFormTitle").textContent = t().editMed;
  $("#medSubmit").textContent = t().saveEdit;
  $("#medCancelEdit").classList.remove("hidden");
  try{$("#medForm").scrollIntoView({behavior:"smooth"});}catch{}
}
function cancelEditMed() {
  editingMedId = null;
  ["medName","medDose","medTimes","medStock","medNotes"].forEach(id => $("#"+id).value = "");
  $("#medFormTitle").textContent = t().addMed;
  $("#medSubmit").textContent = t().add;
  $("#medCancelEdit").classList.add("hidden");
}
$("#medCancelEdit").onclick = cancelEditMed;
const _renderMedsBase = renderMeds;
renderMeds = function() {
  const L = t(), d = D();
  $("#medList").innerHTML = d.meds.length ? d.meds.map(m =>
    `<div class="list-item"><div><strong>${m.name}</strong> <span class="meta">${m.dose||""}</span>
     <div class="meta">${(m.times||[]).join(" · ")}${m.stock!==null&&m.stock!==undefined?` · ${L.stockLeft} ${m.stock} ${L.tablets}`:""} ${m.demo?"· "+L.demo:""}</div>
     ${m.notes?`<div class="meta">${m.notes}</div>`:""}
     ${m.stock!==null&&m.stock!==undefined&&m.stock<=7?`<div class="meta" style="color:var(--amber)">${L.lowStock}</div>`:""}</div>
     <div class="row"><button class="icon-btn" data-edit-med="${m.id}">${L.edit}</button>
     <button class="icon-btn" data-del-med="${m.id}">${L.del}</button></div></div>`).join("")
    : `<p class="hint">${L.noMeds}</p>`;
  $$("#medList [data-edit-med]").forEach(bn => bn.onclick = () => startEditMed(bn.dataset.editMed));
  $$("#medList [data-del-med]").forEach(bn => bn.onclick = () => {
    D().meds = D().meds.filter(m => m.id !== bn.dataset.delMed);
    if (editingMedId === bn.dataset.delMed) cancelEditMed();
    save(); renderAll(); toast(L.deleted); scheduleReminders();
  });
};
$("#medForm").onsubmit = (e) => { e.preventDefault(); const L = t();
  const name = $("#medName").value.trim();
  if (!name) { $("#medError").textContent = L.medNameRequired; return; }
  $("#medError").textContent = "";
  const times = normalizeDigits($("#medTimes").value).split(/[,\s]+/).filter(x => /^\d{1,2}:\d{2}$/.test(x));
  const stock = num($("#medStock").value);
  const data = { name, dose: $("#medDose").value.trim(), times: times.length ? times : ["08:00"],
    stock: Number.isFinite(stock) ? Math.round(stock) : null, notes: $("#medNotes").value.trim() };
  if (editingMedId) { const m = D().meds.find(x => x.id === editingMedId);
    if (m) Object.assign(m, data); }
  else D().meds.push({ id: uid(), ...data });
  cancelEditMed(); save(); renderAll(); toast(L.saved); scheduleReminders();
};

/* Patient details */
function renderPatient() {
  const p = D().patient || {};
  $("#patAge").value = p.age || ""; $("#patGender").value = p.gender || "";
  $("#patDiabetes").value = p.diabetes || ""; $("#patDoctor").value = p.doctor || "";
  $("#patPhone").value = p.phone || ""; $("#patNotes").value = p.notes || "";
}
const _renderMoreBase = renderMore;
renderMore = function() { _renderMoreBase(); renderPatient(); };
$("#savePatient").onclick = () => {
  D().patient = { ...(D().patient || {}), age: $("#patAge").value.trim(), gender: $("#patGender").value,
    diabetes: $("#patDiabetes").value, doctor: $("#patDoctor").value.trim(),
    phone: $("#patPhone").value.trim(), notes: $("#patNotes").value.trim() };
  save(); toast(t().saved);
};

/* ---- Doctor report PDF (A4) ----
   Arabic must shape correctly, so each A4 page is drawn on a canvas
   (the browser/Android WebView shapes Arabic perfectly) and embedded
   as a JPEG image in a real PDF. Text is not selectable, but the
   Arabic is always correct and it works fully offline. */
function reportStats(days) {
  const d = D(), { g, b } = periodData(days);
  const checks = Object.entries(d.checks).filter(([k]) => !days || new Date(k.split("|")[0]) >= new Date(Date.now()-days*DAY));
  return { g, b,
    gAvg: avg(g.map(x=>x.value)),
    gFast: avg(g.filter(x=>x.context==="fasting").map(x=>x.value)),
    gAfter: avg(g.filter(x=>x.context==="after").map(x=>x.value)),
    tir: g.length ? Math.round(g.filter(x=>x.value>=70&&x.value<=180).length/g.length*100) : null,
    low: g.filter(x=>x.value<70).length, high: g.filter(x=>x.value>180).length,
    bAvg: b.length ? [Math.round(avg(b.map(x=>x.sys))), Math.round(avg(b.map(x=>x.dia)))] : null,
    bMorning: b.filter(x=>new Date(x.ts).getHours()<12), bEvening: b.filter(x=>new Date(x.ts).getHours()>=17),
    pulse: avg(b.filter(x=>x.pulse).map(x=>x.pulse)),
    taken: checks.filter(([,v])=>v==="taken").length, recorded: checks.length };
}
function drawChart(ctx, pts, x, y, w, h, color, min, max, label) {
  ctx.save(); ctx.strokeStyle = "#cbd5e1"; ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = "#334155"; ctx.font = "600 26px system-ui, sans-serif"; ctx.textAlign = "left";
  ctx.fillText(label, x + 8, y - 10);
  if (pts.length >= 2) {
    ctx.beginPath(); ctx.strokeStyle = color; ctx.lineWidth = 3;
    pts.forEach((v,i) => { const px = x + 14 + i*(w-28)/(pts.length-1);
      const py = y + h - 14 - ((Math.max(min,Math.min(max,v))-min)/(max-min))*(h-28);
      i ? ctx.lineTo(px,py) : ctx.moveTo(px,py); });
    ctx.stroke();
  } else { ctx.fillStyle = "#94a3b8"; ctx.fillText("—", x + w/2, y + h/2); }
  ctx.restore();
}
async function buildReportPdf() {
  const L = t(), d = D(), p = d.patient || {}, days = reportDaysSel, s = reportStats(days);
  const W = 1240, H = 1754, M = 80; // A4 at 150dpi
  const pages = [];
  let canvas, ctx, y;
  const rtl = RTL.includes(state.lang);
  const newPage = () => { canvas = document.createElement("canvas"); canvas.width = W; canvas.height = H;
    ctx = canvas.getContext("2d"); ctx.fillStyle = "#ffffff"; ctx.fillRect(0,0,W,H);
    ctx.fillStyle = "#0f766e"; ctx.fillRect(0,0,W,16); y = M + 30; pages.push(canvas); };
  const line = (text, size = 30, bold = false, color = "#17332e", gap = 14) => {
    if (y > H - M - 60) newPage();
    ctx.fillStyle = color; ctx.font = `${bold?"700":"400"} ${size}px system-ui, "Noto Sans Arabic", sans-serif`;
    ctx.textAlign = rtl ? "right" : "left"; ctx.direction = rtl ? "rtl" : "ltr";
    ctx.fillText(String(text), rtl ? W - M : M, y); y += size + gap;
  };
  const heading = (text) => { y += 18; line(text, 36, true, "#0f766e", 18); };
  newPage();
  line("اتطمن — " + L.reportTitle, 44, true, "#0f766e", 20);
  line(`${L.reportGenerated}: ${new Date().toLocaleString(state.lang==="ar"?"ar-EG-u-nu-latn":state.lang)} · ${L.reportDays(days)}`, 26, false, "#5c726c");
  heading(L.patientDetails);
  const genderTxt = p.gender === "male" ? L.male : p.gender === "female" ? L.female : "";
  const diabTxt = {type1:L.type1,type2:L.type2,gestational:L.gestational,none:L.noDiabetes}[p.diabetes] || "";
  line(`${L.reportProfile}: ${patientName()}${p.age?` · ${L.age}: ${p.age}`:""}${genderTxt?` · ${genderTxt}`:""}`);
  if (diabTxt) line(`${L.diabetesType}: ${diabTxt}`);
  if (p.doctor) line(`${L.doctorName}: ${p.doctor}`);
  if (p.phone) line(`${L.phone}: ${p.phone}`);
  if (p.notes) line(`${L.healthNotes}: ${p.notes}`);
  heading(L.reportMeds);
  if (d.meds.length) d.meds.forEach(m => line(`• ${m.name} ${m.dose||""} — ${(m.times||[]).join(", ")}${m.notes?" · "+m.notes:""}`));
  else line(L.noMeds);
  line(`${L.adherence}: ${L.adherenceText(s.taken, s.recorded)}`);
  heading(L.trendStats);
  line(`${L.reportGlucose} (${s.g.length}) · ${L.average}: ${s.gAvg?Math.round(s.gAvg)+" mg/dL":"—"} · ${L.fastingAvg}: ${s.gFast?Math.round(s.gFast):"—"} · ${L.afterAvg}: ${s.gAfter?Math.round(s.gAfter):"—"}`);
  line(`${L.tir}: ${s.tir===null?"—":s.tir+"%"} · ${L.lowEpisodes}: ${s.low} · ${L.highEpisodes}: ${s.high}`);
  const bpTxt = (arr) => arr.length ? `${Math.round(avg(arr.map(x=>x.sys)))}/${Math.round(avg(arr.map(x=>x.dia)))}` : "—";
  line(`${L.reportBp} (${s.b.length}) · ${L.average}: ${s.bAvg?s.bAvg.join("/"):"—"} · ${L.morning}: ${bpTxt(s.bMorning)} · ${L.evening}: ${bpTxt(s.bEvening)} · ${L.pulseAvg}: ${s.pulse?Math.round(s.pulse):"—"}`);
  y += 46;
  const long = days > 31;
  drawChart(ctx, long ? aggregateDaily(s.g,x=>x.value) : s.g.map(x=>x.value), M, y, W-2*M, 300, "#0f766e", 40, 260, L.glucoseTrend + " (mg/dL)");
  y += 380;
  if (y > H - M - 380) newPage();
  y += 40;
  drawChart(ctx, long ? aggregateDaily(s.b,x=>x.sys) : s.b.map(x=>x.sys), M, y, W-2*M, 300, "#0369a1", 60, 190, L.bpTrend + " (sys)");
  y += 330;
  drawChart(ctx, long ? aggregateDaily(s.b,x=>x.dia) : s.b.map(x=>x.dia), M, y, W-2*M, 220, "#38bdf8", 60, 190, L.bpTrend + " (dia)");
  y += 270;
  heading(L.history);
  const items = [...s.g.map(x=>({type:"g",...x})), ...s.b.map(x=>({type:"b",...x}))].sort((a,b)=>b.ts-a.ts);
  for (const x of items) {
    line(x.type === "g"
      ? `${fmtDate(x.ts)} · ${L.glucose} ${x.value} mg/dL · ${L[x.context==="after"?"afterMeal":x.context]||""}${x.note?" · "+x.note:""}`
      : `${fmtDate(x.ts)} · ${L.bp} ${x.sys}/${x.dia}${x.pulse?" · ♥ "+x.pulse:""}`, 26, false, "#17332e", 10);
  }
  y += 24; line(L.disclaimer, 22, false, "#5c726c", 30);
  // Embed page JPEGs into a minimal PDF
  const jpegs = [];
  for (const c of pages) jpegs.push(new Uint8Array(await (await new Promise(r => c.toBlob(r, "image/jpeg", 0.85))).arrayBuffer()));
  return makePdfFromJpegs(jpegs, W, H);
}
function makePdfFromJpegs(jpegs, w, h) {
  const enc = new TextEncoder(); const chunks = []; let len = 0; const offsets = [];
  const push = (data) => { const b = typeof data === "string" ? enc.encode(data) : data; chunks.push(b); len += b.length; };
  const obj = (n, body) => { offsets[n] = len; push(`${n} 0 obj\n`); 
    if (Array.isArray(body)) body.forEach(push); else push(body); push("\nendobj\n"); };
  push("%PDF-1.4\n");
  const pageW = 595.28, pageH = 841.89; // A4 points
  const kids = jpegs.map((_,i) => `${4+i*3} 0 R`).join(" ");
  obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
  obj(2, `<< /Type /Pages /Kids [${kids}] /Count ${jpegs.length} >>`);
  jpegs.forEach((jpg, i) => {
    const pageObj = 4 + i*3, contentObj = pageObj + 1, imgObj = pageObj + 2;
    obj(pageObj, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im${i} ${imgObj} 0 R >> >> /Contents ${contentObj} 0 R >>`);
    const content = `q ${pageW} 0 0 ${pageH} 0 0 cm /Im${i} Do Q`;
    obj(contentObj, [`<< /Length ${content.length} >>\nstream\n`, content, "\nendstream"]);
    obj(imgObj, [`<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`, jpg, "\nendstream"]);
  });
  const xrefAt = len, count = 4 + jpegs.length*3;
  push(`xref\n0 ${count}\n0000000000 65535 f \n`);
  for (let n = 1; n < count; n++) push(String(offsets[n] || 0).padStart(10, "0") + " 00000 n \n");
  push(`trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xrefAt}\n%%EOF`);
  const out = new Uint8Array(len); let pos = 0;
  for (const c of chunks) { out.set(c, pos); pos += c.length; }
  return new Blob([out], { type: "application/pdf" });
}
async function savePdfReport() {
  const L = t(); toast(L.pdfMaking);
  try {
    const blob = await buildReportPdf();
    const name = `ittammen-report-${todayKey()}.pdf`;
    const FS = window.Capacitor?.Plugins?.Filesystem, Share = window.Capacitor?.Plugins?.Share;
    if (isNative() && FS) {
      const b64 = await new Promise((res, rej) => { const r = new FileReader();
        r.onload = () => res(String(r.result).split(",")[1]); r.onerror = rej; r.readAsDataURL(blob); });
      const written = await FS.writeFile({ path: name, data: b64, directory: "DOCUMENTS" });
      if (Share) { try { await Share.share({ title: L.doctorReport, url: written.uri }); } catch {} }
      toast(L.pdfDone);
    } else {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = name; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 3000);
      toast(L.pdfDone);
    }
  } catch (e) { console.error(e); toast(L.pdfFail); }
}
$("#pdfReport").onclick = savePdfReport;

initApp();
