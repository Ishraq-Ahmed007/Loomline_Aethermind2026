/* Supplier mobile screens: S1–S3 (Bangla first) */
(function () {
  const SP = window.SP, { ic, chip, esc } = SP;
  const R = window.SCREENS = window.SCREENS || {};
  const A = window.ACTIONS = window.ACTIONS || {};
  const S = () => SP.S;
  const L = (bn, en) => S().slang === "bn" ? bn : en;
  const N = n => S().slang === "bn" ? SP.bnNum(n) : String(n);

  const UPDOCS = [
    { k: "chal", bn: "ডেলিভারি চালান ও সনদপত্র", en: "Delivery challan and certificate" },
    { k: "chem", bn: "রাসায়নিক তালিকা", en: "Chemical inventory" },
    { k: "lab", bn: "ল্যাব টেস্ট রিপোর্ট", en: "Lab test report" },
    { k: "cert", bn: "OEKO-TEX সনদ", en: "OEKO-TEX certificate" }
  ];
  const stLabel = st => ({ Pending: L("অপেক্ষমাণ", "Pending"), Uploaded: L("আপলোড হয়েছে", "Uploaded"), "Needs re-upload": L("আবার আপলোড করুন", "Needs re-upload") })[st];
  const stCls = st => ({ Pending: "warn", Uploaded: "ok", "Needs re-upload": "bad" })[st];

  /* ---------------- S1 Requests ---------------- */
  R.s1 = { title: "S1 Supplier requests", mobnav: true, render() {
    const s = S();
    const reqs = [
      { ex: "Nodi Apparels Ltd.", po: "PO-2026-0412", docs: UPDOCS.map(d => L(d.bn, d.en)), due: L("১০ ডিসেম্বর ২০২৬", "10 Dec 2026"), st: s.s2Sent ? "Uploaded" : "Pending", go: "s2" },
      { ex: "Tarango Knitwear Ltd.", po: "PO-TK-2211", docs: [L("রাসায়নিক তালিকা", "Chemical inventory")], due: L("৮ ডিসেম্বর ২০২৬", "8 Dec 2026"), st: "Needs re-upload", why: L("ছবি ঝাপসা, পৃষ্ঠা ২ পড়া যাচ্ছে না", "Photo is blurry, page 2 can't be read"), go: "s2" },
      { ex: "Nodi Apparels Ltd.", po: "PO-2026-0398", docs: [L("চালান", "Invoice"), L("ল্যাব টেস্ট রিপোর্ট", "Lab test report")], due: L("২৫ নভেম্বর ২০২৬", "25 Nov 2026"), st: "Uploaded", go: "s1" }
    ];
    const pending = reqs.filter(r => r.st !== "Uploaded").length;
    return SP.supplierShell("s1", L("অনুরোধসমূহ", "Requests"), `
      <div data-i style="--i:0">
        <div class="small muted">${L("শুভ সকাল, রাকিব", "Good morning, Rakib")}</div>
        <h2 style="margin-top:2px">${pending ? L(`${N(pending)}টি অনুরোধে আপনার উত্তর দরকার`, `${pending} requests need your reply`) : L("সব অনুরোধের উত্তর দেওয়া হয়েছে", "All requests answered")}</h2>
      </div>
      <div class="filter-chips" style="margin:14px 0" data-i style="--i:1">
        <button class="fchip on">${L("সব", "All")} <span class="n">${N(3)}</span></button><button class="fchip">${L("অপেক্ষমাণ", "Pending")} <span class="n">${N(pending)}</span></button>
      </div>
      <div class="stack-sm">
        ${reqs.map((r, i) => `<a class="req ${r.st === "Needs re-upload" ? "attn" : ""}" href="#${r.go}" style="color:inherit;text-decoration:none" data-i style="--i:${i + 2}">
          <div class="row between"><div><b>${r.ex}</b><div class="small muted">${r.po}</div></div>${chip(stLabel(r.st), stCls(r.st))}</div>
          <div class="docs">${r.docs.map(d => `<span>${d}</span>`).join("")}</div>
          ${r.why ? `<div class="small" style="color:var(--bad)">${ic("alert", "small")} ${r.why}</div>` : ""}
          <div class="row between small"><span class="muted">${ic("clock", "small")} ${L("শেষ তারিখ", "Due")}: ${r.due}</span><span style="color:var(--ac);font-weight:600">${r.st === "Uploaded" ? L("দেখুন", "View") : L("আপলোড করুন", "Upload")} ›</span></div>
        </a>`).join("")}
      </div>
      <p class="small muted" style="margin-top:16px;text-align:center">${L("আপনার নথি শুধু সেই রপ্তানিকারক দেখতে পাবে যাকে আপনি অনুমতি দেবেন।", "Only the exporters you allow can see your documents.")}</p>`);
  }};
  // fix doubled style attr from template above
  const fixStyle = html => html.replace(/style="([^"]*)" data-i style="--i:(\d+)"/g, 'data-i style="$1;--i:$2"');
  const r1 = R.s1.render; R.s1.render = () => fixStyle(r1());

  /* ---------------- S2 Upload documents ---------------- */
  const upFile = {};
  R.s2 = { title: "S2 Upload documents", mobnav: true, render() {
    const s = S();
    if (s.s2Sent) return SP.supplierShell("s2", L("আপলোড", "Upload"), `
      <div class="success">
        <svg class="tick" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="var(--ok)" stroke-width="5"/><path d="M30 52l13 13 27-29" fill="none" stroke="var(--ok)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <h2>${L("নথি পাঠানো হয়েছে", "Documents sent")}</h2>
        <p class="muted">${L("নদী অ্যাপারেলস নথিগুলো দেখবে। আবার আপলোড লাগলে আপনাকে জানানো হবে।", "Nodi Apparels will review them. We'll tell you if anything needs re-upload.")}</p>
        <div class="card pad" style="width:100%;text-align:left;margin-top:8px">${UPDOCS.map(d => `<div class="row" style="padding:6px 0">${ic("check")}<span class="grow">${L(d.bn, d.en)}</span></div>`).join("")}</div>
        <a class="btn primary block lg" href="#s3">${ic("lock")}${L("শেয়ারের অনুমতি দেখুন", "Review sharing permissions")}</a>
        <a class="btn block" href="#s1">${L("অনুরোধে ফিরে যান", "Back to requests")}</a>
        <button class="btn ghost sm" data-act="s2-reset">${L("আবার দেখান (ডেমো)", "Show the upload again (demo)")}</button>
      </div>`, { back: "s1" });
    const done = UPDOCS.filter(d => s.uploads[d.k] === 2).length;
    return SP.supplierShell("s2", L("নথি আপলোড", "Upload documents"), `
      <div class="card pad" style="background:var(--ac-soft);border-color:var(--ac-line)" data-i>
        <div class="small" style="color:var(--ac-ink);font-weight:600">Nodi Apparels Ltd. · PO-2026-0412</div>
        <div class="row between" style="margin-top:8px"><b>${L(`${N(UPDOCS.length)}টির মধ্যে ${N(done)}টি আপলোড হয়েছে`, `${done} of ${UPDOCS.length} uploaded`)}</b><span class="small muted">${L("শেষ তারিখ ১০ ডিসেম্বর", "Due 10 Dec")}</span></div>
        <div class="bar" style="margin-top:8px;background:#fff"><i data-w="${done / UPDOCS.length * 100}%"></i></div>
      </div>
      <div class="stack-sm" style="margin-top:14px">
        ${UPDOCS.map((d, i) => { const st = s.uploads[d.k]; return `<div class="up ${st === 2 ? "done" : ""}" data-i style="--i:${i + 1}">
          <div class="row between"><b>${L(d.bn, d.en)}</b>${st === 2 ? chip(L("আপলোড হয়েছে", "Uploaded"), "ok") : chip(L("দরকার", "Needed"), "out")}</div>
          ${st === 1 ? `<div class="file"><span class="thumb"></span><div class="grow"><div>${esc(upFile[d.k] || "IMG_2041.jpg")}</div><div class="bar" style="margin-top:6px"><i class="uping" style="width:0"></i></div></div><span class="spinner" style="color:var(--ac)"></span></div>`
            : st === 2 ? `<div class="file"><span class="thumb"></span><div class="grow"><div>${esc(upFile[d.k] || "IMG_2041.jpg")}</div><div class="small muted">${L("১.২ এমবি · এইমাত্র", "1.2 MB · just now")}</div></div><button class="icon-btn" data-act="up-remove" data-k="${d.k}" aria-label="Remove">${ic("x")}</button></div>`
            : `<div class="acts"><button class="btn soft" data-act="up-photo" data-k="${d.k}">${ic("camera")}${L("ছবি তুলুন", "Take photo")}</button><label class="btn">${ic("file")}${L("ফাইল বাছাই", "Choose file")}<input type="file" class="sr" accept="image/*,application/pdf" data-act-change="up-file" data-k="${d.k}"></label></div>`}
        </div>`; }).join("")}
      </div>
      <label class="field" style="margin-top:14px"><span>${L("মন্তব্য (ঐচ্ছিক)", "Note (optional)")}</span><textarea class="input" id="s2note" placeholder="${L("রপ্তানিকারকের জন্য কিছু লিখুন", "Write something for the exporter")}">${esc(s.s2Note)}</textarea></label>
      <button class="btn primary block lg" style="margin-top:14px" data-act="s2-submit" ${done < UPDOCS.length ? "disabled" : ""}>${ic("send")}${L("জমা দিন", "Submit")}</button>
      ${done < UPDOCS.length ? `<p class="small muted" style="text-align:center;margin-top:8px">${L("সব নথি আপলোড হলে জমা দিতে পারবেন", "Submit unlocks when every document is uploaded")}</p>` : ""}`, { back: "s1" });
  }};
  const doUpload = k => {
    S().uploads[k] = 1; window.rerender(true);
    requestAnimationFrame(() => document.querySelectorAll(".uping").forEach(b => { b.style.transition = "width 1.1s var(--ease)"; b.style.width = "100%"; }));
    setTimeout(() => { S().uploads[k] = 2; SP.save(); if (location.hash === "#s2") window.rerender(true); }, 1200);
  };
  A["up-photo"] = el => { upFile[el.dataset.k] = "IMG_" + (2040 + Object.keys(upFile).length) + ".jpg"; doUpload(el.dataset.k); };
  A["up-file"] = el => { if (!el.files[0]) return; upFile[el.dataset.k] = el.files[0].name; doUpload(el.dataset.k); };
  A["up-remove"] = el => { S().uploads[el.dataset.k] = 0; SP.save(); window.rerender(true); };
  A["s2-submit"] = () => { const n = document.getElementById("s2note"); S().s2Note = n ? n.value : ""; S().s2Sent = true; SP.save(); window.rerender(false); };
  A["s2-reset"] = () => { S().s2Sent = false; S().uploads = { chal: 0, chem: 0, lab: 0, cert: 0 }; SP.save(); window.rerender(false); };

  /* ---------------- S3 Sharing permissions ---------------- */
  const SHARE = [
    { k: "fibre", bn: "আঁশের গঠন", en: "Fibre composition", v: "১০০% তুলা (জৈব)", ve: "100% cotton (organic)" },
    { k: "cert", bn: "সনদ নম্বর", en: "Certificate number", v: "GOTS-BD-08841", ve: "GOTS-BD-08841" },
    { k: "expiry", bn: "সনদের মেয়াদ", en: "Certificate expiry", v: "১৪/০৩/২০২৭", ve: "14/03/2027" },
    { k: "batch", bn: "ব্যাচ / চালান নম্বর", en: "Batch / challan no.", v: "DL-2611-07", ve: "DL-2611-07" },
    { k: "address", bn: "কারখানার ঠিকানা", en: "Factory address", v: "জামগড়া, আশুলিয়া", ve: "Jamgora, Ashulia" },
    { k: "price", bn: "দাম ও মূল্য", en: "Prices", v: "চালান থেকে", ve: "From invoice", lock: true },
    { k: "customers", bn: "অন্যান্য ক্রেতার নাম", en: "Other customers", v: "৩টি নাম পাওয়া গেছে", ve: "3 names found", lock: true },
    { k: "capacity", bn: "উৎপাদন ক্ষমতা", en: "Production capacity", v: "দৈনিক ১২ টন", ve: "12 t per day", lock: true }
  ];
  R.s3 = { title: "S3 Sharing permissions", mobnav: true, render() {
    const s = S();
    return SP.supplierShell("s3", L("শেয়ার করার অনুমতি", "Sharing permissions"), `
      <div data-i><p>${L("আপনার নথিতে এই তথ্যগুলো পাওয়া গেছে। নদী অ্যাপারেলস কোনটি দেখতে পাবে, তা আপনি ঠিক করুন।", "We found these details in your documents. You decide what Nodi Apparels can see.")}</p></div>
      <div class="card pad" style="margin-top:14px;padding-top:6px;padding-bottom:6px" data-i style="--i:1">
        <div class="small muted" style="padding:8px 0">${L("এই রপ্তানিকারকের সাথে শেয়ার করুন", "Share with this exporter")}</div>
        ${SHARE.map(f => `<div class="tog-row">
          ${f.lock ? `<span class="lock">${ic("lock")}</span>` : ""}
          <div class="grow"><b>${L(f.bn, f.en)}</b><span>${L(f.v, f.ve)}</span></div>
          <label class="switch"><input type="checkbox" ${s.share[f.k] ? "checked" : ""} data-act-change="share" data-k="${f.k}" aria-label="${f.en}"><span></span></label>
        </div>`).join("")}
      </div>
      <p class="small muted" style="margin-top:10px">${ic("lock", "small")} ${L("দাম, অন্য ক্রেতা ও ক্ষমতার তথ্য সংবেদনশীল, তাই শুরুতে বন্ধ থাকে।", "Prices, other customers and capacity are sensitive, so they start switched off.")}</p>
      <button class="btn primary block lg" style="margin-top:14px" data-act="share-save">${ic("check")}${L("সংরক্ষণ করুন", "Save")}</button>`, { back: "s2" });
  }};
  const r3 = R.s3.render; R.s3.render = () => fixStyle(r3());
  A["share"] = el => {
    const k = el.dataset.k; S().share[k] = el.checked; SP.save();
    if (el.checked && SHARE.find(f => f.k === k).lock) SP.toast(L("সংবেদনশীল তথ্য শেয়ার চালু হয়েছে", "Sensitive field is now shared"), "alert");
  };
  A["share-save"] = () => { SP.toast(L("অনুমতি সংরক্ষিত হয়েছে", "Permissions saved")); setTimeout(() => location.hash = "s1", 500); };
})();
