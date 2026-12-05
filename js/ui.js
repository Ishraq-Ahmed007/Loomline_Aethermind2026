/* Loomline — shared state, icons and components */
(function () {
  const D = window.SP_DATA;

  /* ---------------- state (in memory + localStorage when available) ---------------- */
  const KEY = "loomline-demo-v1";
  const fresh = () => ({
    lang: "en", slang: "bn",
    fields: {}, fieldVals: {},
    chemReplaced: false, g1: false, g1req: false, g3: false, g5: false,
    published: false, pubDate: "",
    uploads: { chal: 0, chem: 0, lab: 0, cert: 0 }, s2Sent: false, s2Note: "",
    share: { fibre: true, cert: true, expiry: true, batch: true, address: true, price: false, customers: false, capacity: false },
    vis: { fibre: true, chain: true, suppliers: false, certs: true, chem: true, footprint: true, address: false, batch: true },
    lots: null, newLot: null, requested: {},
    label: "idle", lotFilter: { fibre: "All", city: "All" }, chemFilter: "All", e4ready: false
  });
  let S = fresh();
  try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(fresh(), JSON.parse(raw)); } catch (e) {}
  S.e4ready = false; S.label = S.g5 ? "done" : "idle";
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const reset = () => { S = fresh(); window.SP.S = S; save(); };

  const gapItems = () => D.checks.flatMap(g => g.items).filter(i => i.pts);
  const fieldsDone = () => D.fields.every(f => S.fields[f.id]);
  const resolved = id => ({ g1: S.g1, g2: S.chemReplaced, g3: S.g3, g4: fieldsDone(), g5: S.g5 })[id];
  const score = () => 72 + gapItems().reduce((a, i) => a + (resolved(i.id) ? i.pts : 0), 0);
  const openGaps = () => gapItems().filter(i => !resolved(i.id)).length;
  const orderStatus = () => S.published ? "Published" : score() === 100 ? "Ready" : "Gaps found";

  /* ---------------- i18n for exporter chrome ---------------- */
  const T = {
    en: { orders: "Orders", suppliers: "Suppliers", passports: "Passports", lots: "Waste lots", settings: "Settings", workspace: "Workspace", search: "Search orders, suppliers, documents", newOrder: "New order",
      active: "Active orders", published: "Passports published", flags: "Open flags", pending: "Suppliers pending", ordersTitle: "Orders", ordersSub: "Every EU order and how close its passport is to ready.",
      readiness: "Readiness", status: "Status", buyer: "Buyer", ship: "Ship date", resp: "Suppliers responded", style: "Style" },
    bn: { orders: "অর্ডার", suppliers: "সরবরাহকারী", passports: "পাসপোর্ট", lots: "বর্জ্য লট", settings: "সেটিংস", workspace: "ওয়ার্কস্পেস", search: "অর্ডার, সরবরাহকারী, নথি খুঁজুন", newOrder: "নতুন অর্ডার",
      active: "চলমান অর্ডার", published: "প্রকাশিত পাসপোর্ট", flags: "খোলা সমস্যা", pending: "অপেক্ষমাণ সরবরাহকারী", ordersTitle: "অর্ডারসমূহ", ordersSub: "প্রতিটি ইইউ অর্ডার এবং এর পাসপোর্ট কতটা প্রস্তুত।",
      readiness: "প্রস্তুতি", status: "অবস্থা", buyer: "ক্রেতা", ship: "শিপ তারিখ", resp: "সাড়া দিয়েছে", style: "স্টাইল" }
  };
  const t = k => (T[S.lang] && T[S.lang][k]) || T.en[k] || k;

  /* ---------------- helpers ---------------- */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const bnNum = n => String(n).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
  const fmt = n => Number(n).toLocaleString("en-US");
  const today = () => new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  /* ---------------- icons ---------------- */
  const P = {
    orders: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3-5 6-5s5.4 1.6 6 5"/><path d="M16 4.5a3 3 0 0 1 0 6M21 19.5c-.4-2.4-1.8-3.9-3.8-4.5"/>',
    passport: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>',
    recycle: '<path d="M7 19H4.8a1.8 1.8 0 0 1-1.6-2.7l1.6-2.8M11 19h8.2a1.8 1.8 0 0 0 1.6-2.7l-1.2-2.1M14 16l-3 3 3 3M8.3 13.2 6.2 9.6l-3.8 1.1M9.4 5.6l1-1.8a1.8 1.8 0 0 1 3.2 0l3.9 6.8M17.9 7.6l-.4 3.9-3.9-.6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 9 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.3 14H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 9a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
    drop: '<path d="M12 2.7s7 7.2 7 12.3a7 7 0 0 1-14 0c0-5.1 7-12.3 7-12.3z"/>',
    shirt: '<path d="M20.4 6.6 16 4a4 4 0 0 1-8 0L3.6 6.6a1 1 0 0 0-.5 1.2l1.2 3.5a1 1 0 0 0 1.3.6L7 11.3V20a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-8.7l1.4.6a1 1 0 0 0 1.3-.6l1.2-3.5a1 1 0 0 0-.5-1.2z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    factory: '<path d="M2 20h20M4 20V10l5 3V10l5 3V6l6 3v11"/><path d="M8 17h1M13 17h1M18 17h1"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
    tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
    eye: '<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',
    refresh: '<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M3 21v-5h5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/>',
    filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>'
  };
  const ic = (n, cls = "") => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ""}</svg>`;

  const logo = (size = 30) => `<svg class="mk" width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true">
    <rect x="1" y="1" width="30" height="30" rx="8" fill="#2b37a6"/>
    <path d="M7 20c4-9 8 3 12-6 2-4 4-5 6-4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3.2 2.6"/>
    <circle cx="25" cy="10" r="2.4" fill="#fff"/></svg>`;

  /* ---------------- components ---------------- */
  const CHIP = {
    "Draft": "", "Collecting documents": "ac", "In review": "warn", "Gaps found": "bad", "Ready": "ok", "Published": "ok",
    "Requested": "out", "Uploaded": "ac", "Extracting": "ac live", "Needs review": "warn", "Verified": "ok", "Rejected": "bad",
    "Pass": "ok", "Warning": "warn", "Fail": "bad", "Accepted with note": "",
    "Not started": "out", "In progress": "ac live", "Needs attention": "bad", "Done": "ok", "Skipped": "",
    "Listed": "ac", "Request received": "warn", "Sold": "ok",
    "Pending": "warn", "Needs re-upload": "bad"
  };
  const chip = (label, cls) => `<span class="chip ${cls != null ? cls : (CHIP[label] || "")}">${esc(label)}</span>`;
  const conf = c => {
    const m = { high: "High", medium: "Medium", low: "Low", confirmed: "Confirmed", edited: "Edited" };
    const k = c === "confirmed" || c === "edited" ? "done" : c;
    return `<span class="conf ${k}">${k === "done" ? `<svg viewBox="0 0 24 24" class="i">${P.check}</svg>` : ""}${m[c]}</span>`;
  };
  const ringColor = v => v >= 100 ? "var(--ok)" : v >= 80 ? "var(--ac)" : v >= 50 ? "#c78a14" : "var(--bad)";
  const ring = (v, size = 56, stroke = 6, font) => {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r;
    return `<span class="ring" style="width:${size}px;height:${size}px" data-ring="${v}">
      <svg width="${size}" height="${size}"><circle class="trk" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke-width="${stroke}"/>
      <circle class="val" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${ringColor(v)}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c}" data-c="${c}"/></svg>
      <b style="font-size:${font || Math.round(size * .28)}px" data-count="${v}">0%</b></span>`;
  };

  const STEPS = [
    { n: 1, t: "Collect documents", go: "e3" },
    { n: 2, t: "Extract and review", go: "e4" },
    { n: 3, t: "Chemical check", go: "e6" },
    { n: 4, t: "Label check", go: "e7" },
    { n: 5, t: "Footprint estimate", go: "e8" },
    { n: 6, t: "Publish passport", go: "e9" },
    { n: 7, t: "Second life", go: "e10" }
  ];
  const stepStates = () => [
    S.s2Sent ? "Done" : "In progress",
    fieldsDone() ? "Done" : "Needs attention",
    S.chemReplaced ? "Done" : "Needs attention",
    S.g5 ? "Done" : "Needs attention",
    "Done",
    S.published ? "Done" : score() === 100 ? "In progress" : "Not started",
    S.newLot ? "Done" : S.published ? "In progress" : "Not started"
  ];
  const stepper = () => {
    const st = stepStates();
    const cls = { "Done": "done", "In progress": "prog", "Needs attention": "attn", "Not started": "", "Skipped": "skip" };
    let last = 0; st.forEach((s, i) => { if (s === "Done") last = i; });
    const w = (last / 6) * 86;
    return `<div class="stepper"><i class="thread" data-w="${w}%"></i>${STEPS.map((s, i) => `
      <button class="step ${cls[st[i]]}" data-go="${s.go}" title="${s.t}">
        <span class="dot">${st[i] === "Done" ? ic("check") : st[i] === "Needs attention" ? "!" : s.n}</span>
        <span><span class="t">${s.t}</span><br><span class="s">${st[i]}</span></span>
      </button>`).join("")}</div>`;
  };

  /* ---------------- shells ---------------- */
  const navItems = [
    { k: "orders", ic: "orders", go: "e1" },
    { k: "suppliers", ic: "users", go: "e2" },
    { k: "passports", ic: "passport", go: "e9" },
    { k: "lots", ic: "recycle", go: "e10" }
  ];
  const exporterShell = (active, crumbs, body) => `
    <div class="shell">
      <aside class="side" aria-label="Main navigation">
        <a class="brand" href="#a1">${logo()} Loomline</a>
        <nav class="nav">
          ${navItems.map(n => `<a href="#${n.go}" class="${active === n.k ? "on" : ""}">${ic(n.ic)}<span class="${S.lang === "bn" ? "bn" : ""}">${t(n.k)}</span>${n.k === "orders" && openGaps() ? `<span class="badge">${openGaps()}</span>` : ""}</a>`).join("")}
          <div class="nav-label">${t("workspace")}</div>
          <a href="#e3" class="${active === "ws" ? "on" : ""}">${ic("shirt")}<span>PO-2026-0412</span></a>
          <a href="#e5" class="${active === "e5" ? "on" : ""}">${ic("shield")}<span>Readiness report</span></a>
          <a href="#r1">${ic("globe")}<span>Recycler view</span></a>
          <a href="#x1">${ic("qr")}<span>Public passport</span></a>
          <div class="nav-label">${t("settings")}</div>
          <a href="#a2">${ic("settings")}<span>${t("settings")}</span></a>
        </nav>
        <div class="side-foot"><span class="avatar">${D.exporter.initials}</span><div><b>${D.exporter.user}</b><div class="muted small">${D.exporter.name}</div></div></div>
      </aside>
      <div>
        <header class="top">
          <button class="icon-btn menu-btn" data-act="nav" aria-label="Open menu">${ic("menu")}</button>
          <div class="crumbs">${crumbs}</div>
          <div class="search">${ic("search")}<span class="${S.lang === "bn" ? "bn" : ""}">${t("search")}</span></div>
          <div class="seg" role="group" aria-label="Language"><button class="${S.lang === "en" ? "on" : ""}" data-act="lang" data-v="en">EN</button><button class="${S.lang === "bn" ? "on" : ""} bn" data-act="lang" data-v="bn">বাং</button></div>
          <button class="icon-btn" aria-label="Notifications" data-act="toast" data-msg="Rangdhanu Dyeing uploaded 2 documents 12 minutes ago">${ic("bell")}</button>
        </header>
        <main class="main">${body}</main>
      </div>
    </div>`;

  const supplierShell = (active, title, body, opts = {}) => {
    const bn = S.slang === "bn";
    const L = bn ? { req: "অনুরোধ", up: "আপলোড", prof: "প্রোফাইল" } : { req: "Requests", up: "Uploads", prof: "Profile" };
    return `<div class="mob-wrap">
      <div class="mob-aside">
        <a class="brand" href="#a1" style="padding:0">${logo()} Loomline</a>
        <h3>Supplier app</h3>
        <p>Built for phones on factory floors: Bangla first, big touch targets, works with a camera instead of a scanner.</p>
        <p class="small muted">Rangdhanu Dyeing &amp; Finishing · logged in as Md. Rakib Hasan, store officer</p>
      </div>
      <div class="mob ${bn ? "bn" : ""}" lang="${bn ? "bn" : "en"}">
        <header class="mob-h">
          ${opts.back ? `<a class="icon-btn" href="#${opts.back}" aria-label="Back">${ic("left")}</a>` : logo(28)}
          <h1 class="grow">${title}</h1>
          <div class="seg" role="group" aria-label="Language"><button class="${bn ? "on" : ""} bn" data-act="slang" data-v="bn">বাং</button><button class="${!bn ? "on" : ""}" data-act="slang" data-v="en">EN</button></div>
        </header>
        <div class="mob-b">${body}</div>
        <nav class="mob-nav">
          <a href="#s1" class="${active === "s1" ? "on" : ""}">${ic("inbox")}${L.req}</a>
          <a href="#s2" class="${active === "s2" ? "on" : ""}">${ic("upload")}${L.up}</a>
          <a href="#s3" class="${active === "s3" ? "on" : ""}">${ic("user")}${L.prof}</a>
        </nav>
      </div>
      <div class="spacer"></div>
    </div>`;
  };

  /* ---------------- toast / modal ---------------- */
  const toast = (msg, icon = "check") => {
    let box = document.querySelector(".toasts");
    if (!box) { box = document.createElement("div"); box.className = "toasts"; box.setAttribute("role", "status"); document.body.appendChild(box); }
    const el = document.createElement("div"); el.className = "toast"; el.innerHTML = ic(icon) + `<span>${esc(msg)}</span>`;
    box.appendChild(el);
    setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 320); }, 3200);
  };
  const modal = (title, body) => {
    closeModal();
    const bg = document.createElement("div"); bg.className = "modal-bg"; bg.dataset.act = "close-modal";
    bg.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-h"><h2>${title}</h2><button class="icon-btn" data-act="close-modal" aria-label="Close">${ic("x")}</button></div><div class="modal-b">${body}</div></div>`;
    document.body.appendChild(bg);
    const f = bg.querySelector("button, a, input"); if (f) f.focus();
  };
  const closeModal = () => document.querySelectorAll(".modal-bg").forEach(m => m.remove());

  /* ---------------- QR (real code when the library loads, pattern fallback) ---------------- */
  const qrSvg = text => {
    try {
      if (window.qrcode) {
        const q = window.qrcode(0, "M"); q.addData(text); q.make();
        const n = q.getModuleCount(); let d = "";
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
        return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${d}" fill="#15172a"/></svg>`;
      }
    } catch (e) {}
    let d = "", seed = 7;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const fin = (x, y) => `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`;
    for (let r = 0; r < 25; r++) for (let c = 0; c < 25; c++) {
      if ((r < 8 && c < 8) || (r < 8 && c > 16) || (r > 16 && c < 8)) continue;
      if (rnd() > .52) d += `M${c} ${r}h1v1h-1z`;
    }
    return `<svg viewBox="-2 -2 29 29" shape-rendering="crispEdges"><rect x="-2" y="-2" width="29" height="29" fill="#fff"/><path fill-rule="evenodd" d="${fin(0, 0)}${fin(18, 0)}${fin(0, 18)}${d}" fill="#15172a"/></svg>`;
  };
  const passportUrl = () => location.href.split("#")[0] + "#x1";

  /* ---------------- illustrations ---------------- */
  const shirt = (col = "#2b37a6") => `<svg class="shirt" viewBox="0 0 240 220" aria-label="Indigo crew-neck T-shirt">
    <defs><pattern id="knit" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 3h6" stroke="rgba(255,255,255,.07)" stroke-width="1"/></pattern></defs>
    <path d="M84 14c8 10 22 15 36 15s28-5 36-15l52 22c6 3 9 9 7 15l-11 34c-2 6-8 9-14 7l-17-6v120c0 6-5 10-11 10H78c-6 0-11-4-11-10V86l-17 6c-6 2-12-1-14-7L25 51c-2-6 1-12 7-15z" fill="${col}"/>
    <path d="M84 14c8 10 22 15 36 15s28-5 36-15l52 22c6 3 9 9 7 15l-11 34c-2 6-8 9-14 7l-17-6v120c0 6-5 10-11 10H78c-6 0-11-4-11-10V86l-17 6c-6 2-12-1-14-7L25 51c-2-6 1-12 7-15z" fill="url(#knit)"/>
    <path d="M90 16c7 8 18 12 30 12s23-4 30-12" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="3" stroke-dasharray="4 3"/>
    <path d="M67 192h106" stroke="rgba(255,255,255,.3)" stroke-width="2" stroke-dasharray="4 3"/>
    <path d="M150 40v28M90 40v28" stroke="rgba(0,0,0,.08)" stroke-width="6"/>
    <rect x="112" y="38" width="16" height="10" rx="1.5" fill="#fff" opacity=".9"/></svg>`;

  window.SP = { D, get S() { return S; }, set S(v) { S = v; }, save, reset, score, openGaps, orderStatus, fieldsDone, resolved, gapItems,
    t, esc, bnNum, fmt, today, ic, P, logo, chip, conf, ring, stepper, stepStates, STEPS, exporterShell, supplierShell, toast, modal, closeModal, qrSvg, passportUrl, shirt };
})();
