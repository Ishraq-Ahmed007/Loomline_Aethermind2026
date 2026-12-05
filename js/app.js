/* Loomline — hash router, event delegation and motion */
(function () {
  const SP = window.SP, R = window.SCREENS, A = window.ACTIONS;
  const app = document.getElementById("app");
  const DEMO = [["s2", "S2 Upload"], ["e4", "E4 Review"], ["e6", "E6 Chemicals"], ["e5", "E5 Readiness"], ["e9", "E9 Publish"], ["x1", "X1 Passport"]];
  let demoOpen = true; try { demoOpen = sessionStorage.getItem("sp-demo") !== "0"; } catch (e) {}
  const prevRing = {};

  const current = () => { const h = location.hash.slice(1).toLowerCase(); return R[h] ? h : "a1"; };

  function demoBar(id) {
    const i = DEMO.findIndex(d => d[0] === id);
    if (!demoOpen) return `<button class="btn sm demo-min" data-act="demo-open" style="background:var(--ink);color:#fff;border-color:var(--ink);border-radius:99px">${SP.ic("spark")}Demo path</button>`;
    const next = i < 0 ? DEMO[0] : DEMO[i + 1];
    return `<div class="demo" role="navigation" aria-label="Demo path"><span class="lbl">Demo path</span>
      <div class="steps">${DEMO.map(d => `<a href="#${d[0]}" class="${d[0] === id ? "on" : ""}">${d[1]}</a>`).join("")}</div>
      <span class="pos">${i < 0 ? "Demo path · 6 screens" : `${DEMO[i][1]} · ${i + 1} of ${DEMO.length}`}</span>
      ${i > 0 ? `<button class="pv" data-go="${DEMO[i - 1][0]}" aria-label="Previous">${SP.ic("left")}</button>` : ""}
      ${next ? `<button class="nx" data-go="${next[0]}">${i < 0 ? "Start" : "Next"}${SP.ic("arrow")}</button>` : `<button class="nx" data-go="a1">Done</button>`}
      <button class="x" data-act="demo-close" aria-label="Hide demo path">${SP.ic("x")}</button></div>`;
  }

  function render(soft) {
    const id = current(), scr = R[id];
    let html = scr.render();
    html = html.replace(/style="([^"]*)" data-i style="--i:(\d+)"/g, 'data-i style="$1;--i:$2"');
    const y = window.scrollY;
    app.innerHTML = `<div class="view ${soft ? "soft" : ""}" data-screen="${id}">${html}</div>${demoBar(id)}`;
    document.title = `${scr.title} · Loomline`;
    document.body.classList.toggle("has-mobnav", !!scr.mobnav);
    document.body.classList.toggle("demo-on", demoOpen);
    document.body.classList.remove("nav-open");
    if (soft) window.scrollTo(0, y); else window.scrollTo(0, 0);
    fx(soft);
    if (scr.mount) scr.mount();
  }
  window.rerender = soft => render(soft);

  function countUp(el, from, to, pct) {
    const dur = 900, t0 = performance.now();
    const step = now => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(from + (to - from) * e) + (pct ? "%" : ""); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function fx(soft) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll("[data-ring]").forEach((r, idx) => {
      const v = +r.dataset.ring, c = r.querySelector(".val"), C = +c.dataset.c, key = r.style.width + idx;
      const from = soft && prevRing[key] != null ? prevRing[key] : 0;
      c.style.transition = "none"; c.style.strokeDashoffset = C * (1 - from / 100);
      c.getBoundingClientRect();
      requestAnimationFrame(() => { c.style.transition = ""; c.style.strokeDashoffset = C * (1 - v / 100); });
      const b = r.querySelector("b"); if (reduce) b.textContent = v + "%"; else countUp(b, from, v, true);
      prevRing[key] = v;
    });
    document.querySelectorAll("[data-count][data-plain]").forEach(el => { const v = +el.dataset.count; if (soft || reduce) el.textContent = v; else countUp(el, 0, v, false); });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.querySelectorAll("[data-w]").forEach(el => { if (soft) { el.style.transition = "none"; el.style.width = el.dataset.w; el.getBoundingClientRect(); el.style.transition = ""; } else el.style.width = el.dataset.w; });
    }));
    if (!soft) document.querySelectorAll(".reveal .frow").forEach(r => r.style.animation = `rise .45s var(--ease) both ${(+r.style.getPropertyValue("--i") || 0) * 60}ms`);
  }

  /* -------- events -------- */
  document.addEventListener("click", e => {
    const go = e.target.closest("[data-go]");
    if (go && !e.target.closest("[data-act]:not([data-go])")) { e.preventDefault(); const h = "#" + go.dataset.go; if (location.hash === h) render(); else location.hash = h; return; }
    const act = e.target.closest("[data-act]");
    if (!act) return;
    const name = act.dataset.act;
    if (name === "close-modal") { if (act.classList.contains("modal-bg") && e.target !== act) return; SP.closeModal(); return; }
    if (act.tagName === "A" || act.tagName === "BUTTON") e.preventDefault();
    if (name === "nav") { document.body.classList.toggle("nav-open"); return; }
    if (name === "lang") { SP.S.lang = act.dataset.v; SP.save(); render(true); return; }
    if (name === "slang") { SP.S.slang = act.dataset.v; SP.save(); render(true); return; }
    if (name === "toast") { SP.toast(act.dataset.msg, act.dataset.icon || "info"); return; }
    if (name === "demo-close") { demoOpen = false; try { sessionStorage.setItem("sp-demo", "0"); } catch (x) {} render(true); return; }
    if (name === "demo-open") { demoOpen = true; try { sessionStorage.setItem("sp-demo", "1"); } catch (x) {} render(true); return; }
    if (A[name]) A[name](act, e);
  });
  document.addEventListener("change", e => { const el = e.target.closest("[data-act-change]"); if (el && A[el.dataset.actChange]) A[el.dataset.actChange](el, e); });
  document.addEventListener("input", e => { const el = e.target.closest("[data-act-input]"); if (el && A[el.dataset.actInput]) A[el.dataset.actInput](el, e); });
  document.addEventListener("submit", e => { const f = e.target.closest("[data-act-submit]"); if (f) { e.preventDefault(); A[f.dataset.actSubmit] && A[f.dataset.actSubmit](f, e); } });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { SP.closeModal(); document.body.classList.remove("nav-open"); }
    if (e.target.matches("input, textarea, select")) return;
    const i = DEMO.findIndex(d => d[0] === current());
    if (i >= 0 && e.key === "ArrowRight" && e.altKey && DEMO[i + 1]) location.hash = DEMO[i + 1][0];
    if (i > 0 && e.key === "ArrowLeft" && e.altKey) location.hash = DEMO[i - 1][0];
  });
  document.addEventListener("click", e => { if (document.body.classList.contains("nav-open") && !e.target.closest(".side") && !e.target.closest(".menu-btn")) document.body.classList.remove("nav-open"); }, true);

  window.addEventListener("hashchange", () => { SP.closeModal(); render(false); });
  render(false);
})();
