/* Exporter screens: E1–E10 */
(function () {
  const SP = window.SP, D = SP.D, { ic, chip, conf, ring, esc, fmt } = SP;
  const R = window.SCREENS = window.SCREENS || {};
  const A = window.ACTIONS = window.ACTIONS || {};
  const S = () => SP.S;
  const crumbs = (...parts) => parts.map((p, i) => i === parts.length - 1 ? `<b>${p[0]}</b>` : `<a href="#${p[1]}">${p[0]}</a>${ic("right", "small")}`).join("");
  const docStatus = d => {
    const s = S();
    if (d.go === "e4") return SP.fieldsDone() ? "Verified" : "Needs review";
    if (d.go === "e6") return s.chemReplaced ? "Verified" : "Needs review";
    if (d.go === "e7") return s.g5 ? "Verified" : "Needs review";
    if (d.name.startsWith("OEKO")) return s.g1 ? "Verified" : "Needs review";
    return d.status;
  };

  /* ---------------- E1 Orders dashboard ---------------- */
  R.e1 = { title: "E1 Orders dashboard", render() {
    const s = S(), t = SP.t, bn = s.lang === "bn" ? "bn" : "";
    const stats = [
      { k: t("active"), v: 6, d: "2 shipping this month", ic: "orders" },
      { k: t("published"), v: 14 + (s.published ? 1 : 0), d: s.published ? "+1 today" : "Last: PO-2026-0398", ic: "passport" },
      { k: t("flags"), v: SP.openGaps(), d: "All on PO-2026-0412", ic: "alert", alert: SP.openGaps() > 0 },
      { k: t("pending"), v: 7, d: "Shapla Trims not opened", ic: "users" }
    ];
    const rows = D.orders.map(o => {
      const sc = o.live ? SP.score() : o.score, st = o.live ? SP.orderStatus() : o.status;
      return `<tr class="click" data-go="${o.live ? "e3" : "e3"}">
        <td data-l="PO"><b>${o.po}</b></td><td data-l="${t("style")}">${o.style}</td><td data-l="${t("buyer")}">${o.buyer}</td>
        <td data-l="${t("ship")}" class="nowrap">${o.ship}</td>
        <td data-l="${t("resp")}"><div class="row" style="gap:8px"><div class="bar" style="width:64px"><i data-w="${o.resp[0] / o.resp[1] * 100}%"></i></div><span class="mono small">${o.resp[0]} of ${o.resp[1]}</span></div></td>
        <td data-l="${t("readiness")}">${ring(sc, 42, 4.5, sc === 100 ? 9.5 : 11)}</td>
        <td data-l="${t("status")}">${chip(st)}</td>
        <td data-l="" class="num">${ic("right")}</td></tr>`;
    }).join("");
    return SP.exporterShell("orders", `<b class="${bn}">${t("orders")}</b>`, `
      <div class="page-h" data-i style="--i:0">
        <div><h1 class="${bn}">${t("ordersTitle")}</h1><p class="${bn}">${t("ordersSub")}</p></div>
        <a class="btn primary" href="#e2">${ic("plus")}<span class="${bn}">${t("newOrder")}</span></a>
      </div>
      <div class="grid g4 keep2" style="margin-bottom:20px">
        ${stats.map((x, i) => `<div class="card stat ${x.alert ? "alert" : ""}" data-i style="--i:${i + 1}"><span class="k ${bn}">${ic(x.ic)}${x.k}</span><span class="v" data-count="${x.v}" data-plain>0</span><span class="d">${x.d}</span></div>`).join("")}
      </div>
      <div class="card" data-i style="--i:5">
        <div class="card-h"><h2>Orders for the EU</h2>
          <div class="filter-chips"><button class="fchip on">All <span class="n">6</span></button><button class="fchip" data-act="toast" data-msg="Filter is a static demo">Needs action <span class="n">2</span></button><button class="fchip" data-act="toast" data-msg="Filter is a static demo">Published <span class="n">1</span></button></div>
        </div>
        <div class="scroll"><table class="table stack-t"><thead><tr><th>PO</th><th class="${bn}">${t("style")}</th><th class="${bn}">${t("buyer")}</th><th class="${bn}">${t("ship")}</th><th class="${bn}">${t("resp")}</th><th class="${bn}">${t("readiness")}</th><th class="${bn}">${t("status")}</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
      </div>`);
  }};

  /* ---------------- E2 New order ---------------- */
  const DOCS = ["Yarn certificate", "Chemical inventory", "Lab test report", "Invoice"];
  const supDefaults = { meghna: [1, 0, 0, 1], padma: [0, 0, 1, 1], rangdhanu: [0, 1, 1, 1], shapla: [0, 0, 0, 1] };
  R.e2 = { title: "E2 New order and invite suppliers", render() {
    const o = D.order;
    return SP.exporterShell("suppliers", crumbs(["Orders", "e1"], ["New order"]), `
      <div class="page-h" data-i style="--i:0"><div><h1>New order</h1><p>Create the order once; each supplier gets a request in Bangla on their phone.</p></div></div>
      <form class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:20px" data-act-submit="send-requests" id="newOrder">
        <div class="card pad stack" data-i style="--i:1">
          <h2>Order details</h2>
          <div class="grid g2">
            <label class="field"><span>PO number</span><input class="input" value="${o.po}" required></label>
            <label class="field"><span>Style</span><input class="input" value="${o.style}"></label>
          </div>
          <label class="field"><span>Claimed fibre composition</span><input class="input" value="${o.composition}"></label>
          <div class="grid g2">
            <label class="field"><span>Quantity (pcs)</span><input class="input" inputmode="numeric" value="12,000"></label>
            <label class="field"><span>Ship date</span><input class="input" type="date" value="2027-02-15"></label>
          </div>
          <div class="grid g2">
            <label class="field"><span>Buyer</span><input class="input" value="${o.buyer}"></label>
            <label class="field"><span>Market</span><select class="input"><option>EU (ESPR textiles)</option><option>UK</option><option>USA</option></select></label>
          </div>
          <p class="small muted">${ic("info", "small")} The passport template follows the EU textile DPP fields expected under ESPR.</p>
        </div>
        <div class="card" data-i style="--i:2">
          <div class="card-h"><h2>Suppliers and documents to request</h2><button type="button" class="btn sm ghost" data-act="toast" data-msg="Supplier search is a static demo">${ic("plus")}Add supplier</button></div>
          ${D.suppliers.map(sp => `
            <div class="card-b" style="border-bottom:1px solid var(--line)">
              <div class="row between wrap"><div><b>${sp.name}</b><div class="small muted">${sp.role} · ${sp.city}</div></div><span class="chip ac nodot">${sp.role}</span></div>
              <div class="row wrap" style="margin-top:10px;gap:8px 18px">${DOCS.map((d, i) => `<label class="check"><input type="checkbox" ${supDefaults[sp.id][i] ? "checked" : ""}>${d}</label>`).join("")}</div>
            </div>`).join("")}
          <div class="card-b row between wrap"><span class="small muted">Requests are sent by SMS and in the supplier app, in Bangla.</span><button class="btn primary" type="submit">${ic("send")}Send requests</button></div>
        </div>
      </form>`);
  }};
  A["send-requests"] = () => { SP.toast("Requests sent to 4 suppliers in Bangla"); setTimeout(() => location.hash = "e3", 500); };

  /* ---------------- E3 Order workspace ---------------- */
  R.e3 = { title: "E3 Order workspace", render() {
    const o = D.order, s = S(), sc = SP.score();
    return SP.exporterShell("ws", crumbs(["Orders", "e1"], [o.po]), `
      <div class="card order-h" data-i style="--i:0">
        <div>
          <div class="row wrap" style="gap:8px">${chip(SP.orderStatus())}<span class="small muted">Created ${o.created} · ${o.styleCode}</span></div>
          <h1 style="margin-top:10px">${o.po} · ${o.style}</h1>
          <div class="kv">
            <div><span>Buyer</span><b>${o.buyer}, ${o.country}</b></div>
            <div><span>Quantity</span><b>${fmt(o.qty)} pcs</b></div>
            <div><span>Claimed composition</span><b>${o.composition}</b></div>
            <div><span>Ship date</span><b>${o.ship}</b></div>
            <div><span>Market</span><b>EU</b></div>
          </div>
        </div>
        <div class="row" style="gap:18px">
          ${ring(sc, 96, 9, 24)}
          <div class="stack-sm"><b>Passport readiness</b><div class="small muted">${SP.openGaps() ? SP.openGaps() + " checks need attention" : "All checks pass"}</div><a class="btn sm ${sc === 100 ? "primary" : "soft"}" href="#${sc === 100 ? "e9" : "e5"}">${sc === 100 ? "Publish passport" : "View gap report"}${ic("arrow")}</a></div>
        </div>
      </div>
      <div class="card pad" data-i style="margin-top:16px;--i:1"><div class="row between" style="margin-bottom:18px"><h2>Order journey</h2><span class="small muted">Click a step to open it</span></div>${SP.stepper()}</div>
      <div class="row between" data-i style="margin:26px 0 12px;--i:2"><h2>Suppliers</h2><span class="small muted">3 of 4 responded</span></div>
      <div class="grid g4">
        ${D.suppliers.map((sp, i) => {
          const got = sp.id === "rangdhanu" && s.s2Sent ? 4 : sp.docs[0];
          const st = sp.id === "shapla" ? chip("Not started") : got === sp.docs[1] ? chip("Done") : chip("In progress");
          return `<div class="card sup" data-i style="--i:${i + 3}">
            <div class="row between"><span class="role-t">${sp.role}</span>${st}</div>
            <b>${sp.name}</b>
            <div class="small muted">${ic("pin", "small")} ${sp.city}</div>
            <div class="row" style="gap:8px"><div class="bar grow"><i data-w="${got / sp.docs[1] * 100}%"></i></div><span class="small mono">${got}/${sp.docs[1]} docs</span></div>
            <div class="small muted">${ic("clock", "small")} ${sp.id === "rangdhanu" && s.s2Sent ? "Just now" : sp.last}</div>
          </div>`; }).join("")}
      </div>
      <div class="card" data-i style="margin-top:20px;--i:8">
        <div class="card-h"><h2>Documents</h2><div class="row"><span class="small muted">${D.documents.length} documents · 2 languages</span><a class="btn sm" href="#s1">${ic("send")}Request more</a></div></div>
        ${D.documents.map(d => { const st = docStatus(d); return `
          <div class="doc-row">
            <span class="doc-ic">${ic("file")}</span>
            <div class="grow"><b style="font-weight:600">${d.name}</b><div class="small muted">${d.sup} · ${d.lang}${d.pages ? " · " + d.pages + " p." : ""}</div></div>
            ${chip(st)}
            ${d.go ? `<a class="btn sm" href="#${d.go}">Open</a>` : `<button class="btn sm ghost" data-act="toast" data-msg="${st === "Requested" ? "Reminder sent to Shapla Trims" : "Opened in viewer (demo)"}">${st === "Requested" ? "Remind" : "View"}</button>`}
          </div>`; }).join("")}
      </div>`);
  }};

  /* ---------------- E4 Document review ---------------- */
  let page = 1, editing = null;
  const fState = f => S().fields[f.id];
  const hlCls = f => fState(f) ? "done" : { high: "ok", medium: "warn", low: "bad" }[f.conf];
  const fv = f => S().fieldVals[f.id] || f.value;
  const hl = (id, txt) => { const i = D.fields.findIndex(f => f.id === id), f = D.fields[i]; return `<span class="hl ${hlCls(f)}" data-hl="${id}" data-act="focus-field" data-f="${id}">${txt}<span class="tagn">${i + 1}</span></span>`; };
  const paper = () => page === 1 ? `
    <div class="paper" lang="bn">
      <div class="ph"><b>${hl("sup", "রংধনু ডাইং অ্যান্ড ফিনিশিং লিমিটেড")}</b><span>জামগড়া, আশুলিয়া, সাভার, ঢাকা-১৩৪৯ · ফোন: ০১৭১১-৪৫৬৭৮৯</span></div>
      <div class="ttl">ডেলিভারি চালান ও সনদপত্র</div>
      <dl>
        <dt>চালান নং:</dt><dd><span class="hand">${hl("batch", "DL-2611-07")}</span></dd>
        <dt>তারিখ:</dt><dd>০২/১২/২০২৬</dd>
        <dt>প্রাপক:</dt><dd>নদী অ্যাপারেলস লিমিটেড, গাজীপুর</dd>
        <dt>ক্রয় আদেশ:</dt><dd>PO-2026-0412</dd>
        <dt>কাপড়:</dt><dd>সিঙ্গেল জার্সি নিট, ১৮০ জিএসএম</dd>
        <dt>আঁশের গঠন:</dt><dd>${hl("fibre", "১০০% তুলা (জৈব)")}</dd>
        <dt>রং:</dt><dd>${hl("colour", "ইন্ডিগো ব্লু, শেড IB-204")}</dd>
        <dt>সনদ নং:</dt><dd>${hl("cert", "GOTS-BD-08841")}</dd>
      </dl>
      <p style="margin-top:12px">উপরোক্ত কাপড় আমাদের কারখানায় রং করা হয়েছে এবং ক্রেতার চাহিদা অনুযায়ী সরবরাহ করা হলো।</p>
      <div class="stamp">রংধনু ডাইং<br>আশুলিয়া<br>অনুমোদিত</div>
    </div>` : `
    <div class="paper" lang="bn">
      <div class="ttl">পৃষ্ঠা ২ · পরিমাণ ও সনদের তথ্য</div>
      <dl>
        <dt>রোল সংখ্যা:</dt><dd>১৯৪ রোল</dd>
        <dt>মোট পরিমাণ:</dt><dd>${hl("qty", "৪,৮৫০ কেজি")}</dd>
        <dt>শেড অনুমোদন:</dt><dd>ক্রেতা কর্তৃক অনুমোদিত, ২৮/১১/২০২৬</dd>
        <dt>সনদের মেয়াদ:</dt><dd><span class="hand smudge">${hl("exp", "১৪/০৩/২০২৭")}</span></dd>
      </dl>
      <p style="margin-top:14px">মান নিয়ন্ত্রণ বিভাগ কর্তৃক পরীক্ষিত। কোনো ত্রুটি পাওয়া যায়নি।</p>
      <svg viewBox="0 0 160 50" width="150" style="margin-top:18px" aria-hidden="true"><path d="M6 34c14-22 22-24 24-10s8 8 16-6 14-8 12 6 10 10 20-4 18-6 30 0" fill="none" stroke="#1f3a8a" stroke-width="2"/></svg>
      <div class="small">স্বাক্ষর: মোঃ রাকিব হাসান, স্টোর অফিসার</div>
      <div class="stamp">রংধনু ডাইং<br>আশুলিয়া<br>অনুমোদিত</div>
    </div>`;
  const fieldsPanel = () => {
    const s = S();
    if (!s.e4ready) return `<div class="card-h"><h2>Extracted fields</h2><span class="chip ac live">Reading document…</span></div>
      ${[1, 2, 3, 4, 5, 6].map(() => `<div class="frow" style="display:grid;gap:8px;padding:16px 20px;border-bottom:1px solid var(--line)"><div class="skel" style="height:11px;width:30%"></div><div class="skel" style="height:16px;width:65%"></div></div>`).join("")}`;
    const done = D.fields.filter(f => fState(f)).length;
    return `<div class="card-h"><div><h2>Extracted fields</h2><div class="small muted">${done} of ${D.fields.length} confirmed · read in Bangla, shown in English</div></div>${chip(done === D.fields.length ? "Verified" : "Needs review")}</div>
      <div class="fields reveal">
      ${D.fields.map((f, i) => {
        const st = fState(f);
        const cls = st ? "ok" : f.conf === "low" ? "low" : f.conf === "medium" ? "medium" : "";
        return `<div class="frow ${cls}" style="--i:${i}">
          <div>
            <div class="lab"><span class="mono">${i + 1}</span> ${f.label} ${conf(st || f.conf)} <a href="javascript:void 0" data-act="focus-field" data-f="${f.id}" class="small">p.${f.page}</a></div>
            ${editing === f.id ? `<div class="row" style="margin-top:6px"><input class="input" id="edit-${f.id}" value="${esc(fv(f))}" aria-label="${f.label}"><button class="btn sm primary" data-act="save-field" data-f="${f.id}">Save</button><button class="btn sm ghost" data-act="cancel-edit">Cancel</button></div>`
              : `<div class="val">${esc(fv(f))}</div><div class="small muted bn">Source: “${f.src}”</div>`}
          </div>
          ${editing === f.id ? "" : `<div class="acts">
            <button class="icon-btn" data-act="edit-field" data-f="${f.id}" aria-label="Edit ${f.label}">${ic("edit")}</button>
            ${st ? `<button class="btn sm ghost" data-act="undo-field" data-f="${f.id}">Undo</button>` : `<button class="btn sm ${f.conf === "high" ? "" : "soft"}" data-act="confirm-field" data-f="${f.id}">${ic("check")}Confirm</button>`}
          </div>`}
          ${!st && f.why ? `<div class="why" style="color:${f.conf === "low" ? "var(--bad)" : "var(--warn)"}">${ic("alert", "small")} ${f.why}</div>` : ""}
        </div>`; }).join("")}
      </div>
      <div class="bulk">
        <button class="btn primary" data-act="confirm-high">${ic("check")}Confirm all high-confidence</button>
        <button class="btn danger" data-act="reject-doc">Reject and ask re-upload</button>
        <span class="grow"></span>
        ${SP.fieldsDone() ? `<a class="btn soft" href="#e6">Next: chemical check${ic("arrow")}</a>` : ""}
      </div>`;
  };
  R.e4 = { title: "E4 Document review", render() {
    const s = S();
    return SP.exporterShell("ws", crumbs(["Orders", "e1"], [D.order.po, "e3"], ["Document review"]), `
      <div class="page-h" data-i style="--i:0">
        <div><div class="eyebrow">Step 2 · Extract and review</div><h1 style="margin-top:4px">Delivery challan and certificate</h1><p>Rangdhanu Dyeing &amp; Finishing · Bangla · 2 pages · uploaded from a phone 12 min ago</p></div>
        <div class="row"><a class="btn" href="#e3">${ic("left")}Back to order</a></div>
      </div>
      <div class="review">
        <div class="viewer" data-i style="--i:1">
          <div class="viewer-bar">
            <div class="seg"><button class="${page === 1 ? "on" : ""}" data-act="page" data-v="1">Page 1</button><button class="${page === 2 ? "on" : ""}" data-act="page" data-v="2">Page 2</button></div>
            <span class="chip out nodot bn">বাংলা</span>
            <span class="grow"></span>
            <span class="small muted">${s.e4ready ? "Highlights show where each value was found" : "Reading document…"}</span>
          </div>
          <div class="viewer-stage" id="stage">${!s.e4ready ? '<div class="reading"></div><div class="scanline"></div>' : ""}${paper()}</div>
        </div>
        <div class="card" id="fieldsPanel" data-i style="--i:2">${fieldsPanel()}</div>
      </div>`);
  }, mount() {
    if (!S().e4ready) setTimeout(() => { if (location.hash !== "#e4") return; S().e4ready = true; window.rerender(true); }, 1900);
  }};
  A["page"] = el => { page = +el.dataset.v; window.rerender(true); };
  A["focus-field"] = el => {
    const f = D.fields.find(x => x.id === el.dataset.f); if (!f) return;
    if (page !== f.page) { page = f.page; window.rerender(true); }
    const h = document.querySelector(`[data-hl="${f.id}"]`);
    if (h) { h.classList.remove("focus"); void h.offsetWidth; h.classList.add("focus"); if (innerWidth < 1024) h.scrollIntoView({ behavior: "smooth", block: "center" }); }
  };
  A["confirm-field"] = el => { S().fields[el.dataset.f] = "confirmed"; SP.save(); window.rerender(true); if (SP.fieldsDone()) SP.toast("All fields confirmed. Readiness is now " + SP.score() + "%"); };
  A["undo-field"] = el => { delete S().fields[el.dataset.f]; SP.save(); window.rerender(true); };
  A["edit-field"] = el => { editing = el.dataset.f; window.rerender(true); const i = document.getElementById("edit-" + editing); if (i) { i.focus(); i.select(); } };
  A["cancel-edit"] = () => { editing = null; window.rerender(true); };
  A["save-field"] = el => {
    const id = el.dataset.f, v = document.getElementById("edit-" + id).value.trim();
    const f = D.fields.find(x => x.id === id);
    if (v && v !== f.value) { S().fieldVals[id] = v; S().fields[id] = "edited"; } else S().fields[id] = "confirmed";
    editing = null; SP.save(); window.rerender(true);
  };
  A["confirm-high"] = () => {
    let n = 0; D.fields.forEach(f => { if (f.conf === "high" && !S().fields[f.id]) { S().fields[f.id] = "confirmed"; n++; } });
    SP.save(); window.rerender(true); SP.toast(n ? `${n} high-confidence fields confirmed` : "High-confidence fields are already confirmed");
  };
  A["reject-doc"] = () => SP.modal("Ask for a re-upload", `
    <p>Rangdhanu Dyeing gets this request in Bangla on their phone.</p>
    <label class="field" style="margin-top:14px"><span>Reason</span><select class="input"><option>Photo is blurry or cut off</option><option>Wrong document</option><option>Page missing</option><option>Expiry date not readable</option></select></label>
    <label class="field" style="margin-top:12px"><span>Message (sent in Bangla)</span><textarea class="input bn">অনুগ্রহ করে চালানের দ্বিতীয় পৃষ্ঠার পরিষ্কার ছবি আবার পাঠান।</textarea></label>
    <div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn ghost" data-act="close-modal">Cancel</button><button class="btn primary" data-act="reject-send">${ic("send")}Send request</button></div>`);
  A["reject-send"] = () => { SP.closeModal(); SP.toast("Re-upload request sent to Rangdhanu Dyeing"); };

  /* ---------------- E5 Readiness and gap report ---------------- */
  const effRes = it => {
    if (!it.pts || !SP.resolved(it.id)) return it.res;
    return it.id === "g3" ? "note" : "pass";
  };
  const effReason = it => {
    if (!SP.resolved(it.id)) return it.r;
    return ({ g1: "Renewed certificate uploaded by Rangdhanu: valid to 31 Jan 2028", g2: "Wetting agent replaced with alcohol ethoxylate (CAS 68439-46-3)", g3: "Accepted with note: same company, transliteration of the Bangla name", g4: "All 7 fields on the Bangla challan confirmed", g5: "Corrected label wording sent to Shapla Trims: 100% cotton" })[it.id];
  };
  const RES = { pass: ["Pass", "check"], warn: ["Warning", "alert"], fail: ["Fail", "x"], note: ["Accepted with note", "info"] };
  R.e5 = { title: "E5 Readiness and gap report", render() {
    const sc = SP.score(), all = D.checks.flatMap(g => g.items);
    const cnt = k => all.filter(i => effRes(i) === k).length;
    return SP.exporterShell("e5", crumbs(["Orders", "e1"], [D.order.po, "e3"], ["Readiness report"]), `
      <div class="card score-hero" data-i style="--i:0">
        ${ring(sc, 132, 12, 34)}
        <div class="stack-sm">
          <div class="eyebrow">Readiness for EU passport · ${D.order.po}</div>
          <h1>${sc === 100 ? "Every check passes. Ready to publish." : `${SP.openGaps()} checks stand between you and a publishable passport`}</h1>
          <div class="legend"><span><b>${cnt("pass")}</b> pass</span><span style="color:var(--warn)"><b>${cnt("warn")}</b> warning</span><span style="color:var(--bad)"><b>${cnt("fail")}</b> fail</span><span><b>${cnt("note")}</b> accepted with note</span></div>
          <div class="row wrap" style="margin-top:8px">${sc === 100 ? `<a class="btn primary" href="#e9">${ic("passport")}Go to publish</a>` : `<button class="btn primary" disabled>${ic("lock")}Publish unlocks at 100%</button>`}<a class="btn" href="#e3">Back to order</a></div>
        </div>
      </div>
      <div class="grid g2" style="margin-top:20px;align-items:start">
        ${D.checks.map((g, gi) => {
          const bad = g.items.filter(i => ["warn", "fail"].includes(effRes(i))).length;
          return `<div class="card check-g" data-i style="--i:${gi + 1}">
            <div class="gh"><h3>${g.g}</h3>${bad ? chip(bad + " to fix", "bad") : chip("All clear", "ok")}</div>
            ${g.items.map(it => { const r = effRes(it); return `
              <div class="ck ${r}" id="ck-${it.id}">
                <span class="ico">${ic(RES[r][1])}</span>
                <div><h4>${it.t}</h4><p>${effReason(it)}</p><a class="small" href="#${it.fix || "e3"}">${ic("file", "small")} ${it.doc}</a></div>
                <div class="acts">${chip(RES[r][0])}
                  ${["warn", "fail"].includes(r) ? `
                    ${it.fix ? `<a class="btn sm primary" href="#${it.fix}">Fix</a>` : ""}
                    ${it.req ? `<button class="btn sm primary" data-act="req-supplier" ${S().g1req ? "disabled" : ""}>${S().g1req ? '<span class="spinner"></span>Waiting…' : "Request from supplier"}</button>` : ""}
                    ${it.note ? `<button class="btn sm" data-act="accept-note" data-id="${it.id}">Accept with note</button>` : ""}` : ""}
                </div>
              </div>`; }).join("")}
          </div>`; }).join("")}
      </div>`);
  }};
  A["req-supplier"] = () => {
    S().g1req = true; window.rerender(true); SP.toast("Request sent to Rangdhanu Dyeing in Bangla", "send");
    setTimeout(() => {
      S().g1 = true; S().g1req = false; SP.save();
      if (location.hash === "#e5") { window.rerender(true); const c = document.getElementById("ck-g1"); if (c) c.classList.add("fixed"); }
      SP.toast("Rangdhanu uploaded a renewed certificate, valid to 31 Jan 2028");
    }, 2400);
  };
  A["accept-note"] = el => SP.modal("Accept with note", `
    <p>The warning stays on the audit trail with your note.</p>
    <label class="field" style="margin-top:14px"><span>Note</span><textarea class="input" id="noteTxt">Same company. “Rongdhonu” is an English spelling of the Bangla name রংধনু; trade licence no. matches on both documents.</textarea></label>
    <div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn ghost" data-act="close-modal">Cancel</button><button class="btn primary" data-act="accept-save">Accept with note</button></div>`);
  A["accept-save"] = () => { S().g3 = true; SP.save(); SP.closeModal(); window.rerender(true); const c = document.getElementById("ck-g3"); if (c) c.classList.add("fixed"); SP.toast("Accepted with note. Readiness " + SP.score() + "%"); };

  /* ---------------- E6 Chemical check ---------------- */
  let selChem = 3;
  R.e6 = { title: "E6 Chemical check", render() {
    const s = S(), f = s.chemFilter;
    const rows = D.chemicals.map((c, i) => ({ ...c, i, res: c.res === "flag" && s.chemReplaced ? "replaced" : c.res }));
    const shown = rows.filter(c => f === "All" || (f === "Flagged" ? c.res === "flag" : c.res !== "flag"));
    const flagged = rows.filter(c => c.res === "flag").length;
    const sel = rows[selChem];
    const panel = sel.res === "flag" ? `
      <div class="card-h"><h3 style="color:var(--bad)">${ic("alert")} Restricted substance</h3>${chip("Fail")}</div>
      <div class="card-b stack">
        <div><b>${sel.name}</b><div class="small muted">CAS ${sel.cas} · ${sel.qty} in stock</div></div>
        <dl class="match" style="margin:0">
          <dt style="margin-top:0">Matched list entry</dt><dd>EU REACH Annex XVII, entry 46a: nonylphenol ethoxylates (NPE) in textile articles</dd>
          <dt>Limit</dt><dd>Less than 0.01% by weight in textiles that can be washed in water</dd>
          <dt>Also on</dt><dd>ZDHC MRSL: alkylphenol ethoxylates (APEOs), banned in formulations</dd>
          <dt>Why it matters</dt><dd>NPE breaks down into nonylphenol, which is toxic to aquatic life. Residues wash out of the garment in the EU.</dd>
        </dl>
        <div class="match" style="border-color:var(--line);background:var(--surface-2)"><b>Suggested replacement</b><div class="small" style="margin-top:4px">Alcohol ethoxylate wetting agent (CAS 68439-46-3), not on either list.</div></div>
        <div class="row wrap"><button class="btn primary" data-act="chem-replace">${ic("refresh")}Mark replaced</button><button class="btn" data-act="toast" data-msg="Message sent to Rangdhanu in Bangla" data-icon="send">Ask dyer</button></div>
      </div>` : sel.res === "replaced" ? `
      <div class="card-h"><h3 style="color:var(--ok)">${ic("check")} Replaced</h3>${chip("Pass")}</div>
      <div class="card-b stack"><div><b>Alcohol ethoxylate wetting agent</b><div class="small muted">CAS 68439-46-3 · replaces WA-220 from batch DL-2611-07</div></div>
        <p class="small">The replacement is recorded against the batch and will show on the passport as “Chemical check passed”.</p>
        <a class="btn soft" href="#e5">See readiness ${SP.score()}%${ic("arrow")}</a></div>` : `
      <div class="card-h"><h3>${sel.name}</h3>${chip("Pass")}</div>
      <div class="card-b stack"><div class="small muted">CAS ${sel.cas} · ${sel.sup} · ${sel.qty}</div><p class="small">No match on EU REACH Annex XVII, ZDHC MRSL or the buyer’s restricted list.</p></div>`;
    return SP.exporterShell("ws", crumbs(["Orders", "e1"], [D.order.po, "e3"], ["Chemical check"]), `
      <div class="page-h" data-i style="--i:0"><div><div class="eyebrow">Step 3 · Chemical check</div><h1 style="margin-top:4px">Dye house chemical inventory</h1><p>Rangdhanu Dyeing &amp; Finishing · ${D.chemicals.length} chemicals checked against EU REACH Annex XVII and the ZDHC MRSL</p></div>
        <div class="filter-chips">${["All", "Flagged", "Passed"].map(k => `<button class="fchip ${f === k ? "on" : ""}" data-act="chem-filter" data-v="${k}">${k}<span class="n">${k === "All" ? rows.length : k === "Flagged" ? flagged : rows.length - flagged}</span></button>`).join("")}</div>
      </div>
      <div class="split">
        <div class="card" data-i style="--i:1"><div class="scroll"><table class="table stack-t">
          <thead><tr><th>Chemical</th><th>CAS no.</th><th>Supplier</th><th class="num">Quantity</th><th>Result</th></tr></thead>
          <tbody>${shown.length ? shown.map(c => `<tr class="click ${c.res === "flag" ? "flag" : ""} ${c.i === selChem ? "sel" : ""}" data-act="chem-sel" data-v="${c.i}">
            <td data-l="Chemical"><b style="font-weight:600">${c.res === "replaced" ? "Alcohol ethoxylate wetting agent" : c.name}</b>${c.res === "replaced" ? `<div class="small muted"><s>${c.name}</s></div>` : ""}</td>
            <td data-l="CAS no." class="mono nowrap">${c.res === "replaced" ? "68439-46-3" : c.cas}</td><td data-l="Supplier">${c.sup}</td><td data-l="Quantity" class="num nowrap">${c.qty}</td>
            <td data-l="Result">${c.res === "flag" ? chip("Restricted", "bad") : c.res === "replaced" ? chip("Replaced", "ok") : chip("Pass")}</td></tr>`).join("") : `<tr><td colspan="5" class="muted" style="text-align:center;padding:28px">No flagged chemicals. Nice.</td></tr>`}</tbody>
        </table></div></div>
        <div class="card side-panel" data-i style="--i:2">${panel}</div>
      </div>`);
  }};
  A["chem-filter"] = el => { S().chemFilter = el.dataset.v; window.rerender(true); };
  A["chem-sel"] = el => { selChem = +el.dataset.v; window.rerender(true); if (innerWidth < 1180) document.querySelector(".side-panel").scrollIntoView({ behavior: "smooth" }); };
  A["chem-replace"] = () => { S().chemReplaced = true; SP.save(); window.rerender(true); SP.toast("Marked replaced. Readiness is now " + SP.score() + "%"); };

  /* ---------------- E7 Label check (mobile) ---------------- */
  const labelSvg = `<svg viewBox="0 0 200 250" style="width:100%;height:100%" aria-label="Care label">
    <rect x="18" y="10" width="164" height="230" rx="6" fill="#f4f1e8"/><path d="M18 22h164" stroke="#d8d2c0" stroke-dasharray="4 3"/>
    <text x="100" y="52" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="#222">HANSE BASICS</text>
    <text x="100" y="86" text-anchor="middle" font-family="Inter" font-size="13" fill="#222">95% COTTON</text>
    <text x="100" y="104" text-anchor="middle" font-family="Inter" font-size="13" fill="#222">5% ELASTANE</text>
    <text x="100" y="128" text-anchor="middle" font-family="Inter" font-size="10" fill="#555">95% BAUMWOLLE · 5% ELASTHAN</text>
    <g stroke="#222" fill="none" stroke-width="1.6" transform="translate(34 150)"><path d="M2 6h24l-3 14H5z"/><text x="10" y="17" font-size="7" stroke="none" fill="#222">40</text><path d="M40 20l12-16 12 16z"/><path d="M42 6l20 14M62 6 42 20"/><rect x="76" y="4" width="18" height="18"/><circle cx="85" cy="13" r="6"/><path d="M106 18h24l-4-10h-14z"/></g>
    <text x="100" y="208" text-anchor="middle" font-family="Inter" font-size="10" fill="#555">MADE IN BANGLADESH · RN 0412</text></svg>`;
  R.e7 = { title: "E7 Label check", render() {
    const s = S();
    const body = s.label === "idle" || s.label === "reading" ? `
      <div class="cam">
        <div class="hint">Fit the care label inside the box</div>
        <div class="guide"><div style="position:absolute;inset:6%;transform:rotate(-3deg)">${labelSvg}</div><i class="corner a"></i><i class="corner b"></i><i class="corner c"></i><i class="corner d"></i>${s.label === "reading" ? '<div class="scanline"></div>' : ""}</div>
        <div class="flash" id="flash"></div>
        ${s.label === "reading" ? `<div class="hint" style="top:auto;bottom:34px"><span class="row" style="gap:8px"><span class="spinner"></span>Reading label…</span></div>` : `<button class="shutter" data-act="snap" aria-label="Take photo"></button>`}
      </div>
      <div class="mob-b small muted">Step 4 · We read the composition and care symbols on the sewn-in label and compare them with the lab report and the passport.</div>`
      : `<div class="mob-b stack sheet">
        <div class="row" style="gap:12px"><div style="width:72px;height:90px;flex:none;border-radius:8px;overflow:hidden;background:#101118;padding:4px">${labelSvg}</div>
          <div><b>Label read</b><div class="small muted">Care label · PO-2026-0412 · 4 care symbols found</div>${s.g5 ? chip("Done") : chip("Needs attention")}</div></div>
        <div class="cmp">
          <div class="c ${s.g5 ? "" : "bad"}"><span>Label says</span><b>${s.g5 ? "100% cotton (corrected)" : "95% cotton 5% elastane"}</b>${s.g5 ? ic("check") : ic("x")}</div>
          <div class="c"><span>Lab report says</span><b>100% cotton</b>${ic("check")}</div>
          <div class="c"><span>Passport says</span><b>100% cotton</b>${ic("check")}</div>
        </div>
        ${s.g5 ? `<div class="published" style="background:var(--ok-soft)"><span class="bi" style="color:var(--ok)">${ic("check")}</span><div><b>Correction sent to Shapla Trims</b><div class="small">New labels: “100% COTTON / 100% BAUMWOLLE”. Readiness ${SP.score()}%.</div></div></div>
          <a class="btn primary block" href="#e5">Back to readiness report</a>`
          : `<div class="match"><b style="color:var(--bad)">Mismatch on fibre composition</b><p class="small" style="margin-top:4px">The fabric test found no elastane. The label is wrong, not the garment. EU Textile Labelling Regulation 1007/2011 requires the label to match.</p></div>
          <button class="btn primary block lg" data-act="label-fix">${ic("send")}Send correction to Shapla Trims</button>
          <button class="btn block" data-act="label-retake">${ic("camera")}Retake photo</button>`}
        <div><h4>Care symbols</h4><div class="care" style="margin-top:8px">${careIcons()}</div></div>
      </div>`;
    return `<div class="mob-wrap">
      <div class="mob-aside"><a class="brand" href="#a1" style="padding:0">${SP.logo()} Loomline</a><h3>Label check</h3><p>Exporter staff use this on the sewing floor: photograph the sewn-in label and Loomline compares it with the lab report and the passport.</p><a class="btn" href="#e3">${ic("left")}Back to order</a></div>
      <div class="mob"><header class="mob-h"><a class="icon-btn" href="#e3" aria-label="Back">${ic("left")}</a><h1 class="grow">Label check</h1><span class="small muted">${D.order.po}</span></header>${body}</div>
      <div class="spacer"></div></div>`;
  }};
  const careIcons = () => [
    ["<path d='M3 8h24l-3 14H6z'/><text x='11' y='19' font-size='8' stroke='none' fill='currentColor'>40</text>", "Wash 40°C"],
    ["<path d='M4 22 15 6l11 16z'/><path d='M7 9l16 12M23 9 7 21'/>", "No bleach"],
    ["<rect x='5' y='5' width='20' height='20'/><circle cx='15' cy='15' r='7'/><circle cx='15' cy='15' r='1' fill='currentColor'/>", "Tumble low"],
    ["<path d='M4 22h22l-4-11H10z'/><circle cx='13' cy='17' r='1' fill='currentColor'/><circle cx='17' cy='17' r='1' fill='currentColor'/>", "Iron medium"]
  ].map(([p, l]) => `<div><svg viewBox="0 0 30 30" style="color:var(--ink)">${p}</svg>${l}</div>`).join("");
  window.SP.careIcons = careIcons;
  A["snap"] = () => {
    const fl = document.getElementById("flash"); if (fl) fl.classList.add("go");
    S().label = "reading"; setTimeout(() => window.rerender(true), 250);
    setTimeout(() => { if (location.hash !== "#e7") return; S().label = "result"; window.rerender(true); }, 2000);
  };
  A["label-fix"] = () => { S().g5 = true; S().label = "done"; SP.save(); window.rerender(true); SP.toast("Correction sent to Shapla Trims"); };
  A["label-retake"] = () => { S().label = "idle"; window.rerender(true); };

  /* ---------------- E8 Footprint ---------------- */
  const fpCalc = v => {
    const share = v.share / 100, pcs = D.order.qty;
    const energy = (v.kwh * 0.62 + v.gas * 1.9) * share / pcs; // kg CO2e per garment from factory energy
    const material = 1.35; // cotton fabric cradle-to-gate, kg CO2e per tee (literature range midpoint)
    const co2 = energy + material;
    const water = v.water * 1000 * share / pcs + 2000;
    return { co2lo: co2 * .85, co2hi: co2 * 1.15, wlo: water * .85, whi: water * 1.15, energy, material, order: co2 * pcs / 1000 };
  };
  R.e8 = { title: "E8 Footprint estimate", render() {
    const v = { kwh: 410000, gas: 38000, water: 52000, share: 4 };
    const r = fpCalc(v);
    const inp = (id, l, u, val, help) => `<label class="field"><span>${l}</span><div class="row" style="gap:8px"><input class="input mono" id="${id}" type="number" min="0" value="${val}" data-act-input="fp"><span class="small muted nowrap" style="width:48px">${u}</span></div><span class="small muted" style="font-weight:400">${help}</span></label>`;
    return SP.exporterShell("ws", crumbs(["Orders", "e1"], [D.order.po, "e3"], ["Footprint"]), `
      <div class="page-h" data-i style="--i:0"><div><div class="eyebrow">Step 5 · Footprint estimate</div><h1 style="margin-top:4px">Carbon and water per garment</h1><p>Estimated from the factory’s monthly utility bills and this order’s share of production. Shown as ranges, not false precision.</p></div></div>
      <div class="grid g2" style="align-items:start">
        <div class="card pad stack" data-i style="--i:1">
          <h2>Factory inputs · November 2026</h2>
          ${inp("kwh", "Electricity", "kWh", v.kwh, "From the DESCO / REB bill and captive generator log")}
          ${inp("gas", "Natural gas", "m³", v.gas, "Titas Gas bill, boilers and generators")}
          ${inp("water", "Water", "m³", v.water, "Groundwater meter readings")}
          <label class="field"><span>This order’s share of the month’s production: <b id="shareV">${v.share}%</b></span><input type="range" id="share" min="1" max="30" value="${v.share}" data-act-input="fp" style="accent-color:var(--ac)"><span class="small muted" style="font-weight:400">Based on standard minutes: 12,000 pcs of 61,400 sewing hours</span></label>
        </div>
        <div class="stack" data-i style="--i:2">
          <div class="card pad fp-res">
            <div class="eyebrow">Per garment</div>
            <div><div class="row">${ic("leaf")}<b>Carbon</b></div><div class="big-range mono" id="co2">${r.co2lo.toFixed(1)}–${r.co2hi.toFixed(1)} <small>kg CO₂e</small></div></div>
            <div class="stack-sm"><div class="row between small"><span>Fabric and fibre</span><span class="mono" id="mat">${r.material.toFixed(2)} kg</span></div><div class="bar"><i id="matB" data-w="${r.material / (r.co2hi) * 100}%"></i></div>
              <div class="row between small"><span>Factory energy (this order’s share)</span><span class="mono" id="en">${r.energy.toFixed(2)} kg</span></div><div class="bar"><i id="enB" style="background:#6f78d0" data-w="${r.energy / (r.co2hi) * 100}%"></i></div></div>
            <hr class="stitch">
            <div><div class="row">${ic("drop")}<b>Water</b></div><div class="big-range mono" id="wat">${fmt(Math.round(r.wlo / 10) * 10)}–${fmt(Math.round(r.whi / 10) * 10)} <small>litres</small></div><div class="small muted">Mostly from growing the cotton; dyeing and washing add the rest.</div></div>
            <div class="small muted" id="ord">Whole order: about ${fmt(Math.round(r.order))} t CO₂e</div>
            <button class="btn primary" data-act="toast" data-msg="Footprint attached to the passport draft">${ic("check")}Attach to passport</button>
          </div>
          <details class="how"><summary>How we calculate this</summary><ol>
            <li>Factory energy: electricity × 0.62 kg CO₂e/kWh (Bangladesh grid) + gas × 1.9 kg CO₂e/m³.</li>
            <li>Multiply by the order’s share of the month, divide by 12,000 pieces.</li>
            <li>Add fabric and fibre: about 1.35 kg CO₂e per 180 gsm cotton T-shirt from published averages.</li>
            <li>Water: factory water share plus about 2,000 litres for growing cotton.</li>
            <li>Show ±15% as a range. Real supplier data replaces averages when it arrives.</li>
          </ol><p class="small muted">Prototype numbers for the demo; factors will be sourced and versioned in the product.</p></details>
        </div>
      </div>`);
  }};
  A["fp"] = () => {
    const g = id => +document.getElementById(id).value || 0;
    const v = { kwh: g("kwh"), gas: g("gas"), water: g("water"), share: g("share") };
    const r = fpCalc(v);
    document.getElementById("shareV").textContent = v.share + "%";
    document.getElementById("co2").innerHTML = `${r.co2lo.toFixed(1)}–${r.co2hi.toFixed(1)} <small>kg CO₂e</small>`;
    document.getElementById("wat").innerHTML = `${fmt(Math.round(r.wlo / 10) * 10)}–${fmt(Math.round(r.whi / 10) * 10)} <small>litres</small>`;
    document.getElementById("mat").textContent = r.material.toFixed(2) + " kg";
    document.getElementById("en").textContent = r.energy.toFixed(2) + " kg";
    document.getElementById("matB").style.width = Math.min(100, r.material / r.co2hi * 100) + "%";
    document.getElementById("enB").style.width = Math.min(100, r.energy / r.co2hi * 100) + "%";
    document.getElementById("ord").textContent = `Whole order: about ${fmt(Math.round(r.order))} t CO₂e`;
  };

  /* ---------------- E9 Passport preview and publish ---------------- */
  const VIS = [
    ["fibre", "Fibre composition", "100% organic cotton"],
    ["chain", "Production stages and cities", "Spinning to sewing, 4 sites"],
    ["suppliers", "Supplier company names", "Off: shows stage and city only"],
    ["certs", "Certificates and validity", "GOTS, OEKO-TEX"],
    ["chem", "Chemical check result", "“Chemical check passed”"],
    ["footprint", "Carbon and water ranges", "Per garment"],
    ["batch", "Batch number", "DL-2611-07"],
    ["address", "Factory street addresses", "Buyer and authority view only"]
  ];
  R.e9 = { title: "E9 Passport preview and publish", render() {
    const s = S(), sc = SP.score(), url = SP.passportUrl();
    return SP.exporterShell("passports", crumbs(["Orders", "e1"], [D.order.po, "e3"], ["Publish passport"]), `
      <div class="page-h" data-i style="--i:0"><div><div class="eyebrow">Step 6 · Publish passport</div><h1 style="margin-top:4px">Preview and publish</h1><p>This is exactly what a buyer, shopper or auditor sees after scanning the QR code.</p></div></div>
      <div class="pub">
        <div data-i style="--i:1"><div class="phone"><div class="notch"></div><div class="scr">${window.renderPassport(true)}</div></div></div>
        <div class="stack" data-i style="--i:2">
          ${s.published ? `<div class="published"><span class="seal">PUBLISHED<br>v1</span><div class="grow"><b style="font-size:17px">Published v1 · ${s.pubDate}</b><div class="small">Live at the QR link. Edits create v2; v1 stays on record.</div></div><a class="btn primary" href="#x1">${ic("ext")}Open public page</a></div>` : ""}
          <div class="card pad row" style="gap:20px;flex-wrap:wrap">
            ${ring(sc, 84, 8, 20)}
            <div class="grow"><b>Readiness ${sc}%</b><div class="small muted">${sc === 100 ? "All 12 checks pass or are accepted with a note." : `${SP.openGaps()} checks still open. Fix them before publishing.`}</div></div>
            ${sc === 100 ? (s.published ? `<button class="btn" data-act="toast" data-msg="Nothing changed since v1">Publish v2</button>` : `<button class="btn primary lg" data-act="publish" id="pubBtn">${ic("passport")}Publish</button>`) : `<a class="btn soft" href="#e5">Open gap report</a>`}
          </div>
          <div class="card">
            <div class="card-h"><h3>What the public sees</h3><span class="small muted">Toggle per field</span></div>
            <div class="card-b" style="padding-top:4px;padding-bottom:4px">
              ${VIS.map(([k, l, d]) => `<div class="tog-row"><div class="grow"><b>${l}</b><span>${d}</span></div><span class="small muted">${s.vis[k] ? "Public" : "Private"}</span><label class="switch"><input type="checkbox" ${s.vis[k] ? "checked" : ""} data-act-change="vis" data-k="${k}" aria-label="${l} public"><span></span></label></div>`).join("")}
            </div>
          </div>
          <div class="card pad row" style="gap:20px;align-items:flex-start;flex-wrap:wrap">
            <div class="qr" id="qrBox">${SP.qrSvg(url)}</div>
            <div class="grow stack-sm" style="min-width:220px">
              <b>QR code for the care label and hang-tag</b>
              <div class="small muted">Unique ID TS-CN-0412/DL-2611-07 · links to the public passport</div>
              <code class="small" style="display:block;background:var(--surface-2);padding:6px 8px;border-radius:6px;border:1px solid var(--line)">${esc(url)}</code>
              <div class="row wrap" style="margin-top:8px"><button class="btn sm" data-act="dl-qr">${ic("download")}Download QR</button><button class="btn sm" data-act="jsonld">${ic("code")}Export JSON-LD</button><a class="btn sm ghost" href="#x1">${ic("eye")}Open</a></div>
            </div>
          </div>
        </div>
      </div>`);
  }};
  A["vis"] = el => { S().vis[el.dataset.k] = el.checked; SP.save(); const sc = document.querySelector(".phone .scr"); const top = sc ? sc.scrollTop : 0; window.rerender(true); const n = document.querySelector(".phone .scr"); if (n) n.scrollTop = top; };
  A["publish"] = el => {
    el.disabled = true; el.innerHTML = '<span class="spinner"></span>Publishing…';
    setTimeout(() => { S().published = true; S().pubDate = SP.today(); SP.save(); window.rerender(true); SP.toast("Passport published. The QR code is live."); window.scrollTo({ top: 0, behavior: "smooth" }); }, 1300);
  };
  A["dl-qr"] = () => {
    try {
      const svg = document.querySelector("#qrBox svg").outerHTML.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"');
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" })); a.download = "loomline-PO-2026-0412-qr.svg"; document.body.appendChild(a); a.click(); a.remove();
      SP.toast("QR code downloaded as SVG", "download");
    } catch (e) { SP.toast("Download is blocked in this preview", "info"); }
  };
  const jsonld = () => JSON.stringify({
    "@context": ["https://schema.org", { "dpp": "https://loomline.example/ns/dpp#" }],
    "@type": "Product", "@id": "urn:loomline:TS-CN-0412:DL-2611-07",
    "name": "Everyday crew-neck T-shirt", "brand": { "@type": "Brand", "name": "Hanse Basics" },
    "sku": "TS-CN-0412", "dpp:batch": "DL-2611-07", "countryOfOrigin": "BD",
    "material": [{ "@type": "dpp:Fibre", "name": "Cotton (organic)", "dpp:share": 1.0 }],
    "dpp:supplyChain": [
      { "dpp:stage": "Spinning", "addressLocality": "Narayanganj" }, { "dpp:stage": "Knitting", "addressLocality": "Gazipur" },
      { "dpp:stage": "Dyeing", "addressLocality": "Ashulia" }, { "dpp:stage": "Sewing", "addressLocality": "Gazipur" }],
    "dpp:certificates": [{ "name": "GOTS", "dpp:validUntil": "2027-03-14" }, { "name": "OEKO-TEX Standard 100", "dpp:validUntil": "2028-01-31" }],
    "dpp:chemicalCheck": "passed",
    "dpp:footprint": { "dpp:co2eKgRange": [2.1, 2.8], "dpp:waterLitresRange": [1840, 2490] },
    "dpp:version": 1, "dpp:published": S().published ? S().pubDate : null
  }, null, 2);
  A["jsonld"] = () => SP.modal("Export JSON-LD", `<p class="small muted" style="margin-bottom:10px">Machine-readable passport data for the buyer’s systems and the EU registry.</p><pre class="code">${esc(jsonld())}</pre><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn" data-act="copy-json">${ic("copy")}Copy</button><button class="btn primary" data-act="dl-json">${ic("download")}Download</button></div>`);
  A["copy-json"] = () => { try { navigator.clipboard.writeText(jsonld()).then(() => SP.toast("Copied"), () => SP.toast("Copy is blocked here", "info")); } catch (e) { SP.toast("Copy is blocked here", "info"); } };
  A["dl-json"] = () => { try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([jsonld()], { type: "application/ld+json" })); a.download = "passport-PO-2026-0412.jsonld"; document.body.appendChild(a); a.click(); a.remove(); SP.toast("JSON-LD downloaded", "download"); } catch (e) { SP.toast("Download is blocked in this preview", "info"); } };

  /* ---------------- E10 Create waste lot ---------------- */
  R.e10 = { title: "E10 Create waste lot", render() {
    return SP.exporterShell("lots", crumbs(["Orders", "e1"], [D.order.po, "e3"], ["Waste lot"]), `
      <div class="page-h" data-i style="--i:0"><div><div class="eyebrow">Step 7 · Second life</div><h1 style="margin-top:4px">List this order’s offcuts</h1><p>Fibre and colour come from the verified passport, so recyclers can trust the lot and pay more for it.</p></div></div>
      <form class="grid" style="grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:20px;align-items:start" data-act-submit="list-lot">
        <div class="card pad stack" data-i style="--i:1">
          <div class="row between wrap"><h2>Lot details</h2><span class="chip ok nodot">${ic("shield", "small")} Prefilled from passport v1</span></div>
          <div class="grid g2">
            <label class="field"><span>Fibre composition</span><input class="input" value="100% cotton (organic)" readonly></label>
            <label class="field"><span>Colour</span><input class="input" value="Indigo blue, IB-204" readonly></label>
          </div>
          <label class="field"><span>Material</span><input class="input" id="lotSrc" value="Single jersey knit offcuts, 180 gsm"></label>
          <div class="grid g2">
            <label class="field"><span>Weight (kg)</span><input class="input mono" id="lotKg" type="number" value="1240" min="1" required></label>
            <label class="field"><span>Asking price (BDT per kg)</span><input class="input mono" id="lotPrice" type="number" value="88" min="1" required></label>
          </div>
          <label class="field"><span>Pickup location</span><input class="input" id="lotCity" value="Nodi Apparels, Konabari, Gazipur"></label>
          <div class="field"><span>Photos</span><label class="drop">${ic("image")}<div style="margin-top:6px">Drop photos or <b style="color:var(--ac)">choose files</b></div><input type="file" accept="image/*" multiple class="sr" data-act-change="lot-photos"></label><div class="thumbs" id="thumbs"><div class="ph" style="background:#2b37a6"></div><div class="ph" style="background:repeating-linear-gradient(45deg,#2b37a6 0 6px,#3a47b8 6px 12px)"></div></div></div>
        </div>
        <div class="stack" data-i style="--i:2">
          <div class="card pad stack-sm">
            <b>Estimated value</b>
            <div class="big-range mono" id="lotVal">৳ ${fmt(1240 * 88)}</div>
            <div class="small muted">Loomline success fee 4% on completed sale</div>
            <hr class="stitch">
            <div class="small">Recyclers see: fibre, colour, weight, city, price and the “Passport-verified” badge. Your buyer’s name stays private.</div>
            <button class="btn primary lg block" type="submit" style="margin-top:10px">${ic("recycle")}List lot</button>
          </div>
        </div>
      </form>`);
  }, mount() {
    const upd = () => { const kg = +document.getElementById("lotKg").value || 0, p = +document.getElementById("lotPrice").value || 0; document.getElementById("lotVal").textContent = "৳ " + fmt(kg * p); };
    ["lotKg", "lotPrice"].forEach(id => document.getElementById(id).addEventListener("input", upd));
  }};
  A["lot-photos"] = el => {
    const box = document.getElementById("thumbs"); box.innerHTML = "";
    [...el.files].slice(0, 6).forEach(f => { const img = document.createElement("img"); img.alt = f.name; img.src = URL.createObjectURL(f); box.appendChild(img); });
  };
  A["list-lot"] = () => {
    const g = id => document.getElementById(id).value;
    S().newLot = { id: "L-0990", fibre: "100% cotton", colour: "Indigo blue", hex: "#2b37a6", kg: +g("lotKg") || 1240, city: (g("lotCity").split(",").pop() || "Gazipur").trim(), price: +g("lotPrice") || 88, verified: true, src: g("lotSrc"), mine: true };
    SP.save(); SP.toast("Lot listed on the recycler marketplace"); setTimeout(() => location.hash = "r1", 400);
  };
})();
