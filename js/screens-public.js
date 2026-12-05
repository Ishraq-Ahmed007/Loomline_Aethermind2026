/* Public & entry screens: A1 landing, A2 sign in, X1 public passport, R1 recycler marketplace */
(function () {
  const SP = window.SP, D = SP.D, { ic, chip, esc, fmt } = SP;
  const R = window.SCREENS = window.SCREENS || {};
  const A = window.ACTIONS = window.ACTIONS || {};
  const S = () => SP.S;

  /* ---------------- A1 Landing ---------------- */
  const JOURNEY = [
    ["Collect documents", "Suppliers send photos of their paperwork from a Bangla app."],
    ["Extract and review", "AI reads Bangla and English, every value with a confidence badge."],
    ["Chemical check", "The dyer’s inventory is checked against restricted lists."],
    ["Label check", "A photo of the care label is compared with the lab report."],
    ["Footprint estimate", "Carbon and water ranges from the factory’s utility bills."],
    ["Publish passport", "A QR code links to an EU-ready Digital Product Passport."],
    ["Second life", "Offcuts are listed for recyclers with verified fibre data."]
  ];
  const heroPic = `<svg viewBox="0 0 560 500" role="img" aria-label="A Bangla challan becomes a verified passport, joined by a stitched thread">
    <g transform="translate(30 60) rotate(-5)">
      <rect width="230" height="300" rx="6" fill="#fffdf6" stroke="#e6e1cf"/>
      <rect x="20" y="22" width="190" height="14" rx="3" fill="#2b2a35" opacity=".85"/>
      <text x="115" y="62" text-anchor="middle" font-family="Noto Sans Bengali" font-size="13" font-weight="600" fill="#2b2a35">ডেলিভারি চালান</text>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="20" y="${84 + i * 26}" width="${[60, 52, 70, 58, 64, 50, 66][i]}" height="8" rx="2" fill="#c9c6bb"/><rect x="${92 + (i % 2) * 8}" y="${84 + i * 26}" width="${[100, 80, 110, 90, 70, 100, 84][i]}" height="8" rx="2" fill="#8d8a99"/>`).join("")}
      <rect x="86" y="132" width="122" height="20" rx="4" fill="none" stroke="#1b7a43" stroke-width="2.5"/>
      <rect x="86" y="184" width="122" height="20" rx="4" fill="none" stroke="#9a6100" stroke-width="2.5"/>
      <rect x="86" y="236" width="122" height="20" rx="4" fill="none" stroke="#be3227" stroke-width="2.5"/>
      <circle cx="186" cy="276" r="22" fill="none" stroke="rgba(160,40,60,.55)" stroke-width="3" stroke-dasharray="2 2"/>
    </g>
    <path class="thread-path" d="M232 230 C 300 130, 330 380, 380 260 S 430 120, 470 170" fill="none" stroke="#2b37a6" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="232" cy="230" r="6" fill="#2b37a6"/>
    <g transform="translate(330 150)">
      <rect width="210" height="300" rx="18" fill="#15172a"/>
      <rect x="8" y="8" width="194" height="284" rx="12" fill="#fff"/>
      <rect x="8" y="8" width="194" height="110" rx="12" fill="#e9eaf6"/><rect x="8" y="100" width="194" height="18" fill="#e9eaf6"/>
      <path d="M78 34c4 5 11 8 27 8s23-3 27-8l26 11c3 2 4 5 3 8l-6 17c-1 3-4 4-7 3l-8-3v50H70V70l-8 3c-3 1-6 0-7-3l-6-17c-1-3 0-6 3-8z" fill="#2b37a6" transform="translate(0 -2) scale(1)"/>
      <rect x="22" y="104" width="166" height="76" rx="8" fill="#fff" stroke="#e6e5df"/>
      <rect x="22" y="104" width="166" height="4" rx="2" fill="#2b37a6"/>
      <text x="34" y="126" font-family="Inter" font-size="8" font-weight="700" fill="#2b37a6" letter-spacing="1">HANSE BASICS</text>
      <text x="34" y="146" font-family="Instrument Serif, Georgia" font-size="17" fill="#15172a">Everyday crew tee</text>
      <path d="M22 160h166" stroke="#c8cdf2" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="34" y="174" font-family="Inter" font-size="8" fill="#7a7d90">Batch DL-2611-07 · v1</text>
      <rect x="22" y="190" width="166" height="34" rx="8" fill="#f9f9f7" stroke="#e6e5df"/>
      <circle cx="40" cy="207" r="9" fill="#e5f3ea"/><path d="M36 207l3 3 5-6" stroke="#1b7a43" stroke-width="2" fill="none"/>
      <text x="56" y="210" font-family="Inter" font-size="9" font-weight="600" fill="#15172a">Chemical check passed</text>
      <rect x="22" y="232" width="166" height="48" rx="8" fill="#f9f9f7" stroke="#e6e5df"/>
      <text x="34" y="252" font-family="Inter" font-size="8" fill="#7a7d90">Carbon per garment</text>
      <text x="34" y="270" font-family="Schibsted Grotesk, Inter" font-size="14" font-weight="800" fill="#15172a">2.1–2.8 kg CO₂e</text>
    </g>
    <g transform="translate(470 120)"><rect x="-30" y="-30" width="60" height="60" rx="10" fill="#fff" stroke="#e6e5df"/><g fill="#15172a"><rect x="-22" y="-22" width="16" height="16"/><rect x="6" y="-22" width="16" height="16"/><rect x="-22" y="6" width="16" height="16"/><rect x="8" y="8" width="5" height="5"/><rect x="15" y="15" width="5" height="5"/><rect x="8" y="17" width="4" height="4"/></g><g fill="#fff"><rect x="-19" y="-19" width="10" height="10"/><rect x="9" y="-19" width="10" height="10"/><rect x="-19" y="9" width="10" height="10"/></g><g fill="#15172a"><rect x="-16" y="-16" width="4" height="4"/><rect x="12" y="-16" width="4" height="4"/><rect x="-16" y="12" width="4" height="4"/></g></g>
  </svg>`;
  R.a1 = { title: "A1 Landing page", render() {
    const tiers = [
      { n: "Supplier", p: "Free", u: "", d: "For spinners, dyers and trims suppliers", f: ["Bangla mobile app", "Photo and PDF uploads", "Sharing controls per field", "Reusable supplier profile"], cta: "Join as supplier", go: "s1" },
      { n: "Exporter", p: "৳9,900", u: "/ month", d: "Starter plan for compliance teams", f: ["Up to 10 active orders", "3 users, all checks", "Chemical, label and footprint checks", "Bangla and English review"], cta: "Start as exporter", go: "e1", feat: true },
      { n: "Per passport", p: "৳1,200", u: "/ passport", d: "Charged only when you publish", f: ["One passport per style and batch", "Unlimited QR prints", "JSON-LD export", "Versioned history"], cta: "See a passport", go: "x1" }
    ];
    const screens = [["A1", "Landing", "a1"], ["A2", "Sign in", "a2"], ["E1", "Orders", "e1"], ["E2", "New order", "e2"], ["E3", "Order workspace", "e3"], ["E4", "Document review", "e4"], ["E5", "Readiness report", "e5"], ["E6", "Chemical check", "e6"], ["E7", "Label check", "e7"], ["E8", "Footprint", "e8"], ["E9", "Publish", "e9"], ["E10", "Waste lot", "e10"], ["S1", "Supplier requests", "s1"], ["S2", "Upload documents", "s2"], ["S3", "Sharing", "s3"], ["X1", "Public passport", "x1"], ["R1", "Recycler market", "r1"]];
    return `
      <header class="land-nav"><a class="brand" href="#a1" style="padding:0">${SP.logo()} Loomline</a>
        <nav><a href="#how">How it works</a><a href="#pricing">Pricing</a><a href="#x1">Sample passport</a><a href="#r1">For recyclers</a></nav>
        <a class="btn primary" href="#a2">Sign in</a></header>
      <section class="hero"><div class="hero-in">
        <div>
          <span class="chip ac nodot" data-i>For Bangladesh’s garment exporters and their suppliers</span>
          <h1 style="margin-top:18px" data-i style="--i:1">From factory paperwork to EU-compliant Digital Product Passports</h1>
          <p class="lead" data-i style="--i:2">Loomline reads your suppliers’ Bangla and English documents, checks them, and publishes a verified Digital Product Passport with a QR code. Then it sells your offcuts to recyclers.</p>
          <p class="bn-line" data-i style="--i:3">সুতো থেকে পাসপোর্ট: আপনার কাগজপত্রই যথেষ্ট।</p>
          <div class="row wrap" style="margin-top:28px" data-i style="--i:4"><a class="btn primary lg" href="#a2">Sign in${ic("arrow")}</a><a class="btn lg" href="#x1">${ic("qr")}Open a sample passport</a></div>
        </div>
        <div class="hero-pic" data-i style="--i:2">${heroPic}</div>
      </div></section>
      <section class="band" id="how"><div class="band-in">
        <h2 style="font-size:clamp(24px,2.6vw,32px)">One purchase order, seven steps, one thread</h2>
        <p class="muted" style="margin-top:8px;max-width:640px">Each order collects its evidence from suppliers, turns it into checked data, and ends as a passport and a second-life listing.</p>
        <div class="journey">${JOURNEY.map(([t, d], i) => `<div class="jstep" data-i style="--i:${i}"><div class="n">${i + 1}</div><h4>${t}</h4><p>${d}</p></div>`).join("")}</div>
      </div></section>
      <section class="band" id="pricing" style="background:var(--surface);border-top:1px solid var(--line);border-bottom:1px solid var(--line)"><div class="band-in">
        <h2 style="font-size:clamp(24px,2.6vw,32px)">Free for suppliers. Exporters pay as they publish.</h2>
        <div class="grid g3" style="margin-top:28px">${tiers.map(x => `<div class="card price ${x.feat ? "feat" : ""}">${x.feat ? '<span class="tag">Most exporters start here</span>' : ""}
          <div><h3>${x.n}</h3><div class="small muted">${x.d}</div></div><div class="amt">${x.p} <small>${x.u}</small></div>
          <ul>${x.f.map(f => `<li>${ic("check")}${f}</li>`).join("")}</ul><a class="btn ${x.feat ? "primary" : ""} block" href="#${x.go}" style="margin-top:auto">${x.cta}</a></div>`).join("")}</div>
        <p class="small muted" style="margin-top:14px">Proposed pilot prices. Recycler marketplace: 4% success fee on completed offcut sales.</p>
      </div></section>
      <footer class="foot"><div class="band-in">
        <div class="row between wrap"><a class="brand" href="#a1" style="color:#fff;padding:0">${SP.logo()} Loomline</a><span>AETHERMIND 2026 · static prototype with sample data</span></div>
        <div style="margin-top:24px;font-weight:600;color:#fff">All screens</div>
        <div class="screen-index">${screens.map(([id, n, go]) => `<a href="#${go}"><b>${id}</b>${n}</a>`).join("")}</div>
        <div class="row wrap" style="margin-top:18px"><button class="btn sm" data-act="reset-demo" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.3)">${ic("refresh")}Reset demo data</button></div>
      </div></footer>`;
  }};
  A["reset-demo"] = () => { SP.reset(); SP.toast("Demo data reset"); window.rerender(true); };

  /* ---------------- A2 Sign in ---------------- */
  let role = "exporter";
  const ROLES = [
    { k: "exporter", t: "Exporter", d: "Compliance team at a garment factory. Create orders, review documents, publish passports.", ic: "factory", go: "e1" },
    { k: "supplier", t: "Supplier", bn: "সরবরাহকারী", d: "Spinner, dyer or trims supplier. Answer requests and upload documents from your phone.", ic: "inbox", go: "s1" },
    { k: "recycler", t: "Recycler", d: "Buy offcut lots with passport-verified fibre data.", ic: "recycle", go: "r1" }
  ];
  R.a2 = { title: "A2 Sign in and choose role", render() {
    return `<div class="auth">
      <div class="auth-art"><div class="weave"></div>
        <a class="brand" href="#a1" style="color:#fff;padding:0;position:relative">${SP.logo()} Loomline</a>
        <div style="position:relative">
          <p style="font-family:var(--f-label);font-size:clamp(28px,3vw,40px);line-height:1.1">Every order is a thread, from yarn to recycler.</p>
          <p style="margin-top:14px;color:#c9ccec" class="bn">সুতো · একটি অর্ডার, একটি সুতো</p>
        </div>
        <div class="small" style="color:#c9ccec;position:relative">Prototype · sample data only</div>
      </div>
      <div class="auth-form">
        <h1 data-i>Sign in</h1><p class="muted" style="margin-top:6px" data-i style="--i:1">Choose how you use Loomline. You can switch later.</p>
        <form class="stack" style="margin-top:24px" data-act-submit="sign-in">
          <div class="stack-sm" role="radiogroup" aria-label="Role">${ROLES.map((r, i) => `<button type="button" class="role ${role === r.k ? "on" : ""}" role="radio" aria-checked="${role === r.k}" data-act="role" data-v="${r.k}" data-i style="--i:${i + 2}">
            <span class="ri">${ic(r.ic)}</span><span><b>${r.t}</b>${r.bn ? ` <span class="bn muted small">· ${r.bn}</span>` : ""}<p>${r.d}</p></span><span class="radio"></span></button>`).join("")}</div>
          <label class="field"><span>Email or phone</span><input class="input" type="text" value="${role === "supplier" ? "01711-456789" : role === "recycler" ? "buying@greenloop.example" : "farhana@nodiapparels.example"}" autocomplete="username"></label>
          <label class="field"><span>Password</span><input class="input" type="password" value="demo-password" autocomplete="current-password"></label>
          <button class="btn primary lg block" type="submit">Continue as ${ROLES.find(r => r.k === role).t.toLowerCase()}${ic("arrow")}</button>
          <p class="small muted" style="text-align:center">Demo: any details work. No account is created.</p>
        </form>
      </div></div>`;
  }};
  A["role"] = el => { role = el.dataset.v; window.rerender(true); };
  A["sign-in"] = () => { location.hash = ROLES.find(r => r.k === role).go; };

  /* ---------------- X1 Public passport (also used in the E9 preview) ---------------- */
  window.renderPassport = embedded => {
    const s = S(), v = s.vis, names = v.suppliers;
    const chain = [
      ["Spinning", names ? "Meghna Spinning Mills" : "Spinning mill", "Narayanganj, Bangladesh", "Organic cotton yarn, Ne 30/1"],
      ["Knitting", names ? "Padma Knit Fabrics" : "Knitting mill", "Gazipur, Bangladesh", "Single jersey, 180 gsm"],
      ["Dyeing", names ? "Rangdhanu Dyeing & Finishing" : "Dye house", "Ashulia, Bangladesh", "Reactive dyes, indigo blue"],
      ["Sewing", names ? "Nodi Apparels" : "Garment factory", "Gazipur, Bangladesh", "Cut, sewn and labelled"]
    ];
    return `<div class="pp">
      ${!s.published ? `<div class="pp-banner">${embedded ? "Preview · not yet published" : "Draft preview · this passport is not published yet"}</div>` : ""}
      <div class="pp-hero">${SP.shirt()}</div>
      <div class="pp-label">
        <div class="brandname">HANSE BASICS</div>
        <h1>Everyday crew-neck T-shirt</h1>
        <div class="meta"><span>Style TS-CN-0412</span>${v.batch ? "<span>Batch DL-2611-07</span>" : ""}<span>Indigo blue</span><span>Made in Bangladesh</span></div>
        <div class="stitchline"></div>
        <div class="row between" style="margin-top:12px"><span class="chip ok nodot">${ic("shield", "small")} Verified passport</span><span class="small muted">v1</span></div>
      </div>
      ${v.fibre ? `<section class="pp-sec"><h3>${ic("shirt")}Materials and origin</h3>
        <div class="fibre"><b>100%</b><div><div style="font-weight:600">Organic cotton</div><div class="sub">Certified organic · no elastane</div></div></div>
        <div class="sub" style="margin-top:10px">Cotton grown in India, spun, knitted, dyed and sewn in Bangladesh.</div></section>` : ""}
      ${v.chain ? `<section class="pp-sec"><h3>${ic("pin")}Supply chain</h3><div class="sub">From yarn to garment, four sites</div>
        <ol class="tl">${chain.map(c => `<li><b>${c[0]} · ${c[1]}</b><span>${c[2]}${v.address ? "" : ""}</span><br><span>${c[3]}</span></li>`).join("")}</ol></section>` : ""}
      ${v.certs || v.chem ? `<section class="pp-sec"><h3>${ic("shield")}Compliance</h3><div class="badges">
        ${v.certs ? `<div class="badge-r"><span class="bi">${ic("leaf")}</span><div><b>GOTS organic</b><span>Certificate GOTS-BD-08841 · valid to 14 Mar 2027</span></div></div>
        <div class="badge-r"><span class="bi">${ic("check")}</span><div><b>OEKO-TEX Standard 100</b><span>Dye house · valid to 31 Jan 2028</span></div></div>` : ""}
        ${v.chem ? `<div class="badge-r"><span class="bi">${ic("flask")}</span><div><b>Chemical check passed</b><span>Dyer’s inventory checked against EU REACH and ZDHC MRSL</span></div></div>` : ""}
      </div></section>` : ""}
      ${v.footprint ? `<section class="pp-sec"><h3>${ic("leaf")}Footprint per garment</h3><div class="sub">Estimated ranges from factory data</div>
        <div class="range"><div class="row between"><span class="small">Carbon</span></div><div class="rv">2.1–2.8 <small>kg CO₂e</small></div><div class="rb"><i style="left:21%;width:7%"></i></div></div>
        <div class="range"><div class="row between"><span class="small">Water</span></div><div class="rv">1,840–2,490 <small>litres</small></div><div class="rb"><i style="left:37%;width:13%"></i></div></div></section>` : ""}
      <section class="pp-sec"><h3>${ic("drop")}Care and repair</h3>
        <div class="care">${SP.careIcons ? SP.careIcons() : ""}</div>
        <div class="sub" style="margin-top:10px">Wash cold and inside out to keep the colour. Small holes can be darned; the shop offers free repairs for 2 years.</div></section>
      <section class="pp-sec"><h3>${ic("recycle")}End of life</h3>
        <div class="sub" style="color:var(--ink-2)">Single-fibre cotton is easy to recycle. Drop it at a textile collection point; do not put it in household waste. Fibre data in this passport helps recyclers turn it into new yarn.</div></section>
      <div class="pp-foot">
        <div class="vb">${SP.logo(20)} Verified by Loomline</div>
        <div>${s.published ? `Published ${s.pubDate}` : "Not yet published"} · Version 1 · ID TS-CN-0412/DL-2611-07</div>
        <div style="margin-top:8px"><a href="javascript:void 0" data-act="jsonld">${ic("download", "small")} Download data (JSON-LD)</a></div>
      </div>
    </div>`;
  };
  R.x1 = { title: "X1 Public passport", render() {
    return `<div class="mob-wrap">
      <div class="mob-aside"><a class="brand" href="#a1" style="padding:0">${SP.logo()} Loomline</a><h3>Public passport</h3><p>What a buyer, EU shopper or auditor sees after scanning the QR code on the care label. No login, works on any phone.</p><a class="btn" href="#e9">${ic("left")}Back to publish</a></div>
      <div class="mob">${window.renderPassport(false)}</div>
      <div class="spacer"></div></div>`;
  }, mount() {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .2 });
    document.querySelectorAll(".tl li").forEach((li, i) => { li.style.transitionDelay = i * 90 + "ms"; io.observe(li); });
  }};

  /* ---------------- R1 Recycler marketplace ---------------- */
  const swatch = (hex, i) => `<svg viewBox="0 0 300 120" preserveAspectRatio="none" style="width:100%;height:100%"><rect width="300" height="120" fill="${hex}"/>
    ${[0, 1, 2, 3, 4, 5].map(k => `<path d="M${-20 + k * 60 + (i % 3) * 7} 130 L${40 + k * 60} -10 L${70 + k * 60} -10 L${10 + k * 60 + (i % 3) * 7} 130z" fill="rgba(255,255,255,${.05 + (k % 3) * .03})"/>`).join("")}
    <path d="M0 96 C 80 70, 160 120, 300 84" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-dasharray="6 5" fill="none"/></svg>`;
  let sel = null;
  R.r1 = { title: "R1 Recycler marketplace", render() {
    const s = S(), f = s.lotFilter;
    const lots = (s.newLot ? [s.newLot] : []).concat(D.lots);
    const fibres = ["All", "Cotton", "Cotton blend", "Polyester", "Viscose"], cities = ["All", "Gazipur", "Narayanganj", "Ashulia", "Chattogram"];
    const fib = l => /^100% cotton/.test(l.fibre) ? "Cotton" : /cotton/.test(l.fibre) ? "Cotton blend" : /polyester/.test(l.fibre) ? "Polyester" : "Viscose";
    const shown = lots.filter(l => (f.fibre === "All" || fib(l) === f.fibre) && (f.city === "All" || l.city === f.city));
    return `<header class="land-nav"><a class="brand" href="#a1" style="padding:0">${SP.logo()} Loomline</a><span class="chip ac nodot">Recycler marketplace</span>
        <nav><a href="#r1">Lots</a><a href="javascript:void 0" data-act="toast" data-msg="${Object.keys(s.requested).length} purchase requests sent">My requests</a></nav><span class="avatar" title="GreenLoop Recycling">GL</span></header>
      <main class="band" style="padding-top:28px"><div class="band-in">
        <div class="page-h" data-i><div><h1>Offcut lots</h1><p>Fabric offcuts from Bangladeshi factories. Passport-verified lots carry fibre data from the order’s checked documents.</p></div><span class="small muted">${shown.length} of ${lots.length} lots · ${fmt(shown.reduce((a, l) => a + l.kg, 0))} kg</span></div>
        <div class="card pad stack-sm" style="margin-bottom:20px" data-i style="--i:1">
          <div class="row wrap" style="gap:10px"><span class="small muted" style="width:64px">Fibre</span><div class="filter-chips">${fibres.map(x => `<button class="fchip ${f.fibre === x ? "on" : ""}" data-act="lot-f" data-k="fibre" data-v="${x}">${x}</button>`).join("")}</div></div>
          <div class="row wrap" style="gap:10px"><span class="small muted" style="width:64px">Location</span><div class="filter-chips">${cities.map(x => `<button class="fchip ${f.city === x ? "on" : ""}" data-act="lot-f" data-k="city" data-v="${x}">${x}</button>`).join("")}</div></div>
        </div>
        <div class="lots">${shown.length ? shown.map((l, i) => `<button class="card lot ${l.mine ? "new" : ""}" data-act="lot-open" data-v="${esc(l.id)}" data-i style="--i:${i + 2}">
          <div class="sw">${swatch(l.hex, i)}${l.verified ? `<span class="chip ok vb nodot">${ic("shield", "small")} Passport-verified</span>` : `<span class="chip vb" style="background:rgba(255,255,255,.9)">Seller declared</span>`}</div>
          <div class="lb"><div class="row between"><b>${esc(l.fibre)}</b>${l.mine ? chip("New", "ac") : s.requested[l.id] ? chip("Request received") : chip("Listed")}</div>
            <div class="small muted">${esc(l.colour)} · ${esc(l.src)}</div>
            <div class="row between"><span class="small">${ic("pin", "small")} ${esc(l.city)} · <b class="mono">${fmt(l.kg)} kg</b></span><span class="price-t">৳${esc(l.price)}<span class="small muted" style="font-weight:500">/kg</span></span></div></div>
        </button>`).join("") : `<div class="card pad muted">No lots match these filters.</div>`}</div>
      </div></main>`;
  }};
  A["lot-f"] = el => { S().lotFilter[el.dataset.k] = el.dataset.v; window.rerender(true); };
  A["lot-open"] = el => {
    const s = S(), lots = (s.newLot ? [s.newLot] : []).concat(D.lots), l = lots.find(x => x.id === el.dataset.v); if (!l) return; sel = l;
    SP.modal(`Lot ${esc(l.id)}`, `<div style="height:140px;border-radius:10px;overflow:hidden">${swatch(l.hex, 1)}</div>
      <div class="grid g2" style="margin-top:16px;gap:12px">
        <div><div class="small muted">Fibre</div><b>${esc(l.fibre)}</b></div><div><div class="small muted">Colour</div><b>${esc(l.colour)}</b></div>
        <div><div class="small muted">Weight</div><b class="mono">${fmt(l.kg)} kg</b></div><div><div class="small muted">Price</div><b>৳${esc(l.price)} per kg · ৳${fmt(l.kg * l.price)}</b></div>
        <div><div class="small muted">Pickup</div><b>${esc(l.city)}</b></div><div><div class="small muted">Material</div><b>${esc(l.src)}</b></div>
      </div>
      ${l.verified ? `<div class="match" style="margin-top:16px;border-color:#bfe2cc;background:var(--ok-soft)"><b style="color:var(--ok)">${ic("shield", "small")} Passport-verified</b><div class="small" style="margin-top:4px">Fibre composition confirmed by certificate and lab report on the source order${l.mine ? " PO-2026-0412" : ""}. Buyer name kept private.</div></div>` : `<div class="match" style="margin-top:16px;border-color:var(--line);background:var(--surface-2)"><b>Seller declared</b><div class="small" style="margin-top:4px">No passport behind this lot; fibre is the seller’s own description.</div></div>`}
      <label class="field" style="margin-top:14px"><span>Quantity you want (kg)</span><input class="input mono" type="number" value="${l.kg}" max="${l.kg}" min="50"></label>
      <div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn ghost" data-act="close-modal">Close</button>
      ${s.requested[l.id] ? `<button class="btn" disabled>${ic("check")}Request sent</button>` : `<button class="btn primary" data-act="lot-req">${ic("send")}Send purchase request</button>`}</div>`);
  };
  A["lot-req"] = () => { if (!sel) return; S().requested[sel.id] = true; SP.save(); SP.closeModal(); window.rerender(true); SP.toast("Purchase request sent to the seller"); };
})();
