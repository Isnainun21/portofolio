/* =========================================================
   main.js — logika halaman (tidak perlu diubah).
   Semua konten ada di js/data.js
   ========================================================= */
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const P = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const ICONS = {
  chev:'<path d="m9 18 6-6-6-6"/>', down:'<path d="m6 9 6 6 6-6"/>', check:'<path d="M20 6 9 17l-5-5"/>',
  ext:'<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  building:'<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l9 5H3z"/>',
  wand:'<path d="m21.6 2.4-1.2-1.2a1.2 1.2 0 0 0-1.7 0L2.4 18.4a1.2 1.2 0 0 0 0 1.7l1.2 1.2a1.2 1.2 0 0 0 1.7 0L21.6 4.1a1.2 1.2 0 0 0 0-1.7zM14 7l3 3M5 6v4M19 14v4M10 2v2M7 8H3M21 16h-4M11 3H9"/>',
  feather:'<path d="M20.2 12.2a6 6 0 0 0-8.5-8.5L5 10.5V19h8.5z"/><path d="M16 8 2 22M17.5 15H9"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>',
  trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.7V17c0 .6-.5 1-1 1.2C7.9 18.8 7 20.2 7 22M14 14.7V17c0 .6.5 1 1 1.2 1.1.6 2 2 2 3.8M18 2H6v7a6 6 0 0 0 12 0z"/>',
  award:'<circle cx="12" cy="8" r="6"/><path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1"/>',
  mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8"/>',
  cap:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  folder:'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9L9.6 3.9A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',
  laptop:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
  palette:'<circle cx="13.5" cy="6.5" r="1.3"/><circle cx="17.5" cy="10.5" r="1.3"/><circle cx="8.5" cy="7.5" r="1.3"/><circle cx="6.5" cy="12.5" r="1.3"/><path d="M12 2a10 10 0 0 0 0 20c.9 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.4-1-.3-.3-.4-.6-.4-1 0-.8.7-1.5 1.5-1.5H16a6 6 0 0 0 6-6c0-5-4.5-9-10-9z"/>',
  code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  cpu:'<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  chart:'<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>',
  linkedin:'<path fill="currentColor" stroke="none" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.32-1.96 2.7V21h-4z"/>',
  github:'<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  ok:'<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" ${P}>${ICONS[n] || ""}</svg>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));

/* ---------- isi data profil ---------- */
$$("[data-p]").forEach(el => el.textContent = PROFILE[el.dataset.p]);
if (PROFILE.photo) $("#photo").firstElementChild.outerHTML = `<img src="${PROFILE.photo}" alt="${esc(PROFILE.name)}">`;
[["#cvBtn", PROFILE.cv], ["#ghBtn", PROFILE.github], ["#igBtn", PROFILE.instagram], ["#inBtn", PROFILE.linkedin]].forEach(([sel, url]) => { if (url) $(sel).href = url; else $(sel).remove(); });
$("#mailBtn").href = "mailto:" + PROFILE.email;
document.title = PROFILE.name + " — Portfolio";
$("#year").textContent = new Date().getFullYear();

/* ---------- sorotan di hero ---------- */
$("#heroHl").innerHTML = (PROFILE.highlights || []).map(([t, l]) => `<div><b>${esc(t)}</b><span>${esc(l)}</span></div>`).join("");

/* ---------- about ---------- */
$("#aboutText").innerHTML = ABOUT.paragraphs.map(p => `<p>${esc(p)}</p>`).join("");
$("#checks").innerHTML = ABOUT.focus.map(f => `<span class="check">${ic("check")}${esc(f)}</span>`).join("");
$("#stats").innerHTML = ABOUT.stats.map(([n, l]) => `<div class="stat"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("");
$("#disc").textContent = SKILLS.length + " Areas";
$("#groups").innerHTML = SKILLS.map(g => `<div class="group"><h4>${ic(g.icon)}${esc(g.title)}</h4><div class="tags">${
  g.items.map(([n, a, c]) => `<span class="tag"><i style="background:${c}22;color:${c}">${a}</i>${esc(n)}</span>`).join("")}</div></div>`).join("");

/* ---------- education ---------- */
const E = EDUCATION;
$("#edu").innerHTML = `
  <div class="edu-top">
    <div class="uni-logo">${E.logo ? `<img src="${E.logo}" alt="">` : esc(E.abbr)}</div>
    <div><h3>${esc(E.university)}</h3><div class="deg">${esc(E.degree)}</div></div>
    <div class="period-pill">${esc(E.period)}</div>
  </div>
  <div class="edu-hl">${ic("cap")}<div>${E.highlight}</div></div>
  ${E.thesis ? `<div class="thesis"><small>${esc(E.thesisLabel || "Undergraduate Thesis")}</small><p>${esc(E.thesis)}</p></div>` : ""}
  <div class="edu-foot"><span>${ic("folder")}${esc(E.note)}</span>
    <button class="btn btn-blue" id="docsBtn">Academic Documents ${ic("down")}</button></div>`;
$("#docsBtn").onclick = () => openModal(`
  <div class="modal-top"><div><h3>Academic Documents</h3><p>${esc(E.university)}</p></div><button class="x">✕</button></div>
  <div class="doc-list">${E.docs.map(([l, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(l)} ${ic("ext")}</a>`).join("")}</div>`);

/* ---------- experience ---------- */
$("#expList").innerHTML = EXPERIENCE.map((x, i) => `
  <div class="tl-item reveal"><span class="tl-dot"></span>
    <button class="xp" data-i="${i}"><span class="xp-ic">${ic(x.icon)}</span>
      <span class="xp-main"><b>${esc(x.role)}</b><span>${esc(x.org)}</span></span>
      <span class="xp-date">${ic("cal")}${esc(x.period)}</span><span class="ext">${ic("ext")}</span></button>
  </div>`).join("");
$$(".xp").forEach(b => b.onclick = () => {
  const x = EXPERIENCE[b.dataset.i];
  openModal(`<div class="modal-top"><div><h3>Experience Details</h3><p>${esc(x.role)}</p></div><button class="x">✕</button></div>
    <table class="mtable"><tr><th>Organization / Agency</th><th>Period</th><th>Key Responsibilities &amp; Deliverables</th></tr>
    <tr><td>${esc(x.org)}</td><td>${esc(x.period)}</td><td><ul>${x.tasks.map(t => `<li>${esc(t)}</li>`).join("")}</ul></td></tr></table>`);
});

/* ---------- organizations ---------- */
$("#orgList").innerHTML = ORGS.map(o => `
  <div class="tl-item reveal"><span class="tl-dot"></span>
    <div class="org ${o.featured ? "featured" : ""}">
      <div class="org-logo" style="color:${o.color}">${o.logo ? `<img src="${o.logo}" alt="">` : esc(o.abbr)}</div>
      <div class="org-main"><small>${esc(o.category)}</small><b>${esc(o.name)}</b><span>${esc(o.role)}</span></div>
      <div class="org-right"><span class="yr">${esc(o.year)}</span>
        <a class="ig" href="${o.instagram}" target="_blank" rel="noopener">${ic("instagram")}Instagram</a></div>
    </div>
  </div>`).join("");

/* ---------- portfolio ---------- */
const cats = ["All Projects", ...new Set(WORKS.map(w => w.cat))];
$("#workTabs").innerHTML = cats.map((c, i) => `<button class="tab ${i ? "" : "active"}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
$("#gallery").innerHTML = WORKS.map((w, i) => `
  <div class="work" data-c="${esc(w.cat)}" data-i="${i}">
    ${w.image ? `<img src="${w.image}" alt="${esc(w.title)}" loading="lazy">` : `<div class="ph">Project screenshot</div>`}
    <div class="cap-txt"><small>${esc(w.cat)}</small><b>${esc(w.title)}</b></div>
  </div>`).join("");
$$("#workTabs .tab").forEach(t => t.onclick = () => {
  $$("#workTabs .tab").forEach(x => x.classList.toggle("active", x === t));
  $$(".work").forEach(w => w.classList.toggle("hide", t.dataset.c !== cats[0] && w.dataset.c !== t.dataset.c));
});
$$(".work").forEach(el => el.onclick = () => {
  const w = WORKS[el.dataset.i], url = w.link || w.image;
  openModal(`<div class="modal-top"><div><h3>${esc(w.title)}</h3><p>${esc(w.cat)}</p></div><button class="x">✕</button></div>
    <div class="preview">${w.image ? `<img src="${w.image}" alt="">` : "Preview"}</div>
    <div class="modal-actions">${url ? `<a class="btn btn-light" href="${url}" target="_blank" rel="noopener">Open in New Tab</a>` : ""}
    <button class="btn btn-blue x2">Close</button></div>`);
});

/* ---------- credentials ---------- */
$("#credTabs").innerHTML = CREDENTIALS.map((c, i) =>
  `<button class="tab ${i ? "" : "active"}" data-i="${i}">${String(i + 1).padStart(2, "0")} — ${esc(c.tab)}</button>`).join("");
function showCred(i) {
  const c = CREDENTIALS[i];
  $("#credBox").innerHTML = `
    <div class="cred-head"><span class="ico">${ic(c.icon)}</span><h3>${esc(c.title)}</h3></div>
    <div class="cred-grid">${c.items.map(x => `<div class="cred"><small class="${x.highlight ? "hl" : ""}">${esc(x.rank)}</small>
      <b>${esc(x.title)}</b><span>${esc(x.issuer)} · ${esc(x.year)}</span></div>`).join("")}</div>
    <a class="btn btn-black" href="${c.link}" target="_blank" rel="noopener">${esc(c.button)} ${ic("chev")}</a>`;
}
showCred(0);
$$("#credTabs .tab").forEach(t => t.onclick = () => {
  $$("#credTabs .tab").forEach(x => x.classList.toggle("active", x === t)); showCred(t.dataset.i);
});

/* ---------- ikon statis ---------- */
$$("[data-ic]").forEach(el => el.innerHTML = ic(el.dataset.ic));

/* ---------- modal & toast ---------- */
function openModal(html) {
  $("#modalBox").innerHTML = html; $("#modal").classList.add("open");
  $$("#modalBox .x, #modalBox .x2").forEach(b => b.onclick = closeModal);
}
function closeModal() { $("#modal").classList.remove("open"); }
$("#modal").onclick = e => { if (e.target.id === "modal") closeModal(); };
addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
function toast(msg) {
  const t = $("#toast"); t.innerHTML = ic("ok") + esc(msg); t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2300);
}

$("#copyBtn").onclick = async () => {
  try { await navigator.clipboard.writeText(PROFILE.email); }
  catch (e) { const a = document.createElement("textarea"); a.value = PROFILE.email; document.body.append(a); a.select(); document.execCommand("copy"); a.remove(); }
  toast("Email copied");
};
$("#waForm").onsubmit = e => {
  e.preventDefault();
  const text = `Hello, I'm ${$("#fName").value}.\n\n*${$("#fSub").value}*\n${$("#fMsg").value}`;
  window.open(`https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  toast("Opening WhatsApp…");
};

/* ---------- bahasa ---------- */
let lang = "en";
const EN = {}; $$("[data-i18n]").forEach(el => EN[el.dataset.i18n] = el.textContent);
$("#langBtn").onclick = () => {
  lang = lang === "en" ? "id" : "en";
  document.documentElement.lang = lang;
  $("#langLabel").textContent = lang === "en" ? "EN" : "ID";
  $$("[data-i18n]").forEach(el => { const k = el.dataset.i18n; el.textContent = lang === "id" && ID[k] ? ID[k] : EN[k]; });
  buildMenu(); tick();
};

/* ---------- navbar: jam, progress, menu HP ---------- */
function tick() {
  const d = new Date(), tz = "Asia/Jakarta";
  const day = d.toLocaleDateString(lang === "id" ? "id-ID" : "en-US", { timeZone: tz, weekday: "short", month: "short", day: "numeric" });
  $("#clock").textContent = `${day} | WIB (UTC+7) ${d.toLocaleTimeString("en-GB", { timeZone: tz, hour12: false })}`;
}
tick(); setInterval(tick, 1000);

function buildMenu() {
  $("#mobileMenu").innerHTML = $("#navLinks").innerHTML + `<a href="#contact">${lang === "id" ? "Kontak" : "Contact"}</a>`;
  $$("#mobileMenu a").forEach(a => a.onclick = () => $("#mobileMenu").classList.remove("open"));
}
buildMenu();
$("#burger").onclick = () => $("#mobileMenu").classList.toggle("open");

/* garis timeline yang terisi biru saat di-scroll */
function timelines() {
  const mid = innerHeight * 0.62;
  $$(".timeline").forEach(tl => {
    const dots = tl.querySelectorAll(".tl-dot"); if (!dots.length) return;
    const r = tl.getBoundingClientRect();
    const c = d => { const b = d.getBoundingClientRect(); return b.top + b.height / 2 - r.top; };
    const top = c(dots[0]), len = c(dots[dots.length - 1]) - top;
    tl.style.setProperty("--t", top + "px"); tl.style.setProperty("--len", len + "px");
    tl.style.setProperty("--fill", Math.max(0, Math.min(len, mid - r.top - top)) + "px");
    dots.forEach(d => d.classList.toggle("on", r.top + c(d) < mid));
  });
}
function onScroll() {
  $("#nav").classList.toggle("scrolled", scrollY > 20);
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
  let cur = ""; $$("main section[id]").forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = s.id; });
  $$("#navLinks a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  timelines();
}
addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll); onScroll();

const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } }), { threshold: .12 });
$$(".reveal").forEach(el => ro.observe(el));

/* ---------- layar pembuka ---------- */
(function () {
  const TZ = { "Asia/Jakarta":"ID","Asia/Pontianak":"ID","Asia/Makassar":"ID","Asia/Jayapura":"ID","Asia/Singapore":"SG","Asia/Kuala_Lumpur":"MY",
    "Asia/Bangkok":"TH","Asia/Manila":"PH","Asia/Tokyo":"JP","Asia/Seoul":"KR","Australia/Sydney":"AU","Europe/London":"GB",
    "Europe/Amsterdam":"NL","Europe/Berlin":"DE","Europe/Paris":"FR","America/New_York":"US","America/Los_Angeles":"US" };
  let code = "ID";
  try {
    code = TZ[Intl.DateTimeFormat().resolvedOptions().timeZone] || (navigator.language || "").split("-")[1] || "ID";
    $("#hiCountry").textContent = new Intl.DisplayNames(["en"], { type: "region" }).of(code.toUpperCase()).toUpperCase();
  } catch (e) {}
  $("#enterBtn").onclick = () => {
    $("#splash").classList.add("hide"); document.body.classList.remove("locked");
    window.dropBadge && window.dropBadge(); setTimeout(onScroll, 50);
  };
})();

/* ---------- badge yang bisa ditarik (fisika pegas) ---------- */
(function () {
  const stage = $("#badgeStage"), badge = $("#badge"), s1 = $("#strap"), s2 = $("#strap2");
  let anchor, rest, pos, vel = { x: 0, y: 0 }, drag = false, off, last;
  function layout() {
    const W = stage.clientWidth, H = stage.clientHeight;
    anchor = { x: W / 2, y: 0 };
    rest = { x: W / 2 - badge.offsetWidth / 2, y: Math.max(48, (H - badge.offsetHeight) / 2 - 10) };
    if (!pos) pos = { ...rest };
  }
  layout(); addEventListener("resize", layout);
  window.dropBadge = () => { layout(); pos.y = -600; vel = { x: 5, y: 0 }; };
  function draw() {
    const cx = pos.x + badge.offsetWidth / 2, cy = pos.y + 6;
    const rot = Math.max(-30, Math.min(30, (cx - anchor.x) * .06 + vel.x * .5));
    badge.style.transform = `translate(${pos.x}px,${pos.y}px) rotate(${rot}deg)`;
    const sag = Math.max(0, 112 - Math.hypot(cx - anchor.x, cy - anchor.y)) * .4;
    const d = `M${anchor.x},${anchor.y} Q${(anchor.x + cx) / 2},${(anchor.y + cy) / 2 + sag} ${cx},${cy}`;
    s1.setAttribute("d", d); s2.setAttribute("d", d);
  }
  (function loop() {
    if (!drag) { vel.x = (vel.x + (rest.x - pos.x) * .05) * .88; vel.y = (vel.y + (rest.y - pos.y) * .05) * .88; pos.x += vel.x; pos.y += vel.y; }
    draw(); requestAnimationFrame(loop);
  })();
  const pt = e => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  badge.addEventListener("pointerdown", e => { drag = true; badge.setPointerCapture(e.pointerId); const p = pt(e); off = { x: p.x - pos.x, y: p.y - pos.y }; last = p; });
  badge.addEventListener("pointermove", e => { if (!drag) return; const p = pt(e); vel = { x: p.x - last.x, y: p.y - last.y }; last = p; pos.x = p.x - off.x; pos.y = p.y - off.y; });
  ["pointerup", "pointercancel"].forEach(t => badge.addEventListener(t, () => drag = false));
})();
