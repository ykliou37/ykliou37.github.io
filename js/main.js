/* Two things only: the colour mode (auto / light / dark) and the background spotlights, which turn with scroll.
   Debug: index.html?shot=<pixels> opens scrolled to that position (for headless screenshots);
   &mode=light|dark|auto forces a mode. */
(function () {
  "use strict";
  const root = document.documentElement, qs = new URLSearchParams(location.search), SHOT = qs.has("shot");
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (SHOT) root.classList.add("shot");
  const scroller = SHOT ? document.body : document.scrollingElement || root;

  /* ---------- colour mode: the button cycles auto -> light -> dark; "auto" follows the system ---------- */
  const sysDark = matchMedia("(prefers-color-scheme: dark)");
  const modeBtn = document.getElementById("modeBtn"), modeLabel = document.getElementById("modeLabel"), meta = document.getElementById("themeColor");
  let pref = root.dataset.pref || "auto";
  function applyMode() {
    const mode = pref === "auto" ? (sysDark.matches ? "dark" : "light") : pref;
    root.dataset.pref = pref; root.dataset.mode = mode;
    modeLabel.textContent = pref[0].toUpperCase() + pref.slice(1);
    modeBtn.setAttribute("aria-label", `Colour mode: ${pref}${pref === "auto" ? " (follows your system, now " + mode + ")" : ""}. Click to change.`);
    if (meta) meta.content = mode === "dark" ? "#0b0d12" : "#fafaf8";
  }
  modeBtn.addEventListener("click", () => {
    pref = { auto: "light", light: "dark", dark: "auto" }[pref] || "auto";
    try { if (pref === "auto") localStorage.removeItem("mode"); else localStorage.setItem("mode", pref); } catch (e) { /* private browsing */ }
    applyMode();
  });
  const onSys = () => { if (pref === "auto") applyMode(); };
  if (sysDark.addEventListener) sysDark.addEventListener("change", onSys); else if (sysDark.addListener) sysDark.addListener(onSys);
  applyMode();

  /* ---------- spotlights: the ring turns with the scroll position and eases to it ---------- */
  const DEG_PER_PX = 0.09;            // one full turn every 4000 px of scrolling
  const ring = document.getElementById("lights");
  let angle = scroller.scrollTop * DEG_PER_PX;
  const draw = () => { ring.style.transform = `rotate(${angle.toFixed(2)}deg)`; };
  if (SHOT) { addEventListener("load", () => { scroller.scrollTop = +qs.get("shot") || 0; angle = scroller.scrollTop * DEG_PER_PX; draw(); }); }
  else if (!REDUCED) {
    (function loop() {
      const target = scroller.scrollTop * DEG_PER_PX, d = target - angle;
      if (Math.abs(d) > 0.01) { angle += d * 0.08; draw(); }
      requestAnimationFrame(loop);
    })();
  }
  draw();
})();
