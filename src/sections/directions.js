import { DIRECTIONS, computeDirectionState } from "../data/directions.js";

const lerp = (a, b, t) => a + (b - a) * t;

/**
 * Interactive 10-Direction Living Architecture stage placed right below the Hero.
 * Uses frame-rate-independent smoothing, SVG attribute caching, offscreen & visibility pausing,
 * and roving-tabindex keyboard navigation.
 */
export function initDirections() {
  const sectionEl = document.getElementById("directions");
  const rulerEl = document.getElementById("dir-ruler");
  const panelEl = document.getElementById("dir-panel");
  const kickerEl = document.getElementById("dir-kicker");
  const titleEl = document.getElementById("dir-title");
  const bodyEl = document.getElementById("dir-body");
  const toggleBtn = document.getElementById("dir-toggle-play");
  const canvasEl = document.getElementById("dir-canvas");
  if (!sectionEl || !rulerEl || !panelEl || !kickerEl || !titleEl || !bodyEl || !toggleBtn || !canvasEl) {
    return;
  }

  const ringOuterEl = document.getElementById("dir-ring-outer");
  const ringInnerEl = document.getElementById("dir-ring-inner");
  const hubGlowEl = document.getElementById("dir-hub-glow");
  const hubDotEl = document.getElementById("dir-hub-dot");
  const pulseDotEl = document.getElementById("dir-pulse-dot");

  const pathEls = Array.from({ length: 10 }, (_, i) => canvasEl.querySelector(`[data-line-idx="${i}"]`));
  const haloEls = Array.from({ length: 10 }, (_, i) => canvasEl.querySelector(`[data-halo-idx="${i}"]`));
  const dotEls = Array.from({ length: 10 }, (_, i) => canvasEl.querySelector(`[data-dot-idx="${i}"]`));
  const stepBtns = [...rulerEl.querySelectorAll("[data-dir-idx]")];

  const attrCache = new WeakMap();
  const setAttr = (el, name, val) => {
    let map = attrCache.get(el);
    if (!map) {
      map = Object.create(null);
      attrCache.set(el, map);
    }
    if (map[name] === val) return;
    map[name] = val;
    el.setAttribute(name, val);
  };

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let prefersReduced = reducedMotionQuery.matches;
  let activeIdx = 0;
  let isPlaying = !prefersReduced;
  let hoverPaused = false;
  let inViewport = true;
  let pageVisible = !document.hidden;
  let rafId = 0;
  let lastFrameTs = performance.now();
  let lastSwitchTs = performance.now();
  let current = computeDirectionState(0, 0.8);

  const syncTextAndRuler = () => {
    const dir = DIRECTIONS[activeIdx];
    kickerEl.textContent = dir.kicker;
    titleEl.textContent = dir.title;
    bodyEl.textContent = dir.body;

    stepBtns.forEach((btn, idx) => {
      const selected = idx === activeIdx;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", String(selected));
      btn.setAttribute("tabindex", selected ? "0" : "-1");
      if (selected) panelEl.setAttribute("aria-labelledby", btn.id);
    });

    toggleBtn.textContent = isPlaying ? "Pause" : "Play";
    toggleBtn.setAttribute("aria-pressed", String(!isPlaying));
  };

  const applyDomFromState = (state, target) => {
    setAttr(hubGlowEl, "cx", state.hub.x.toFixed(1));
    setAttr(hubGlowEl, "cy", state.hub.y.toFixed(1));
    setAttr(hubGlowEl, "opacity", state.hub.op.toFixed(2));
    setAttr(hubDotEl, "cx", state.hub.x.toFixed(1));
    setAttr(hubDotEl, "cy", state.hub.y.toFixed(1));
    setAttr(hubDotEl, "r", state.hub.r.toFixed(1));
    setAttr(hubDotEl, "opacity", state.hub.op.toFixed(2));

    setAttr(ringOuterEl, "r", state.ringOuter.r.toFixed(1));
    setAttr(ringOuterEl, "stroke-opacity", state.ringOuter.op.toFixed(2));
    setAttr(ringInnerEl, "r", state.ringInner.r.toFixed(1));
    setAttr(ringInnerEl, "stroke-opacity", state.ringInner.op.toFixed(2));

    setAttr(pulseDotEl, "cx", state.pulse.x.toFixed(1));
    setAttr(pulseDotEl, "cy", state.pulse.y.toFixed(1));
    setAttr(pulseDotEl, "opacity", state.pulse.op.toFixed(2));

    for (let i = 0; i < 10; i++) {
      const cn = state.nodes[i];
      const tn = target.nodes[i];
      const cl = state.lines[i];
      const tl = target.lines[i];
      const cx = cn.x.toFixed(1);
      const cy = cn.y.toFixed(1);

      const dEl = dotEls[i];
      setAttr(dEl, "cx", cx);
      setAttr(dEl, "cy", cy);
      setAttr(dEl, "r", cn.r.toFixed(1));
      setAttr(dEl, "fill", tn.crimson ? "#a60212" : "currentColor");
      setAttr(dEl, "fill-opacity", tn.crimson ? "0.95" : "0.75");

      const hEl = haloEls[i];
      setAttr(hEl, "cx", cx);
      setAttr(hEl, "cy", cy);
      setAttr(hEl, "r", (cn.r + 5.5).toFixed(1));
      setAttr(hEl, "stroke-opacity", (cn.halo * 0.45).toFixed(2));

      const pEl = pathEls[i];
      setAttr(
        pEl,
        "d",
        `M ${cl.x1.toFixed(1)} ${cl.y1.toFixed(1)} Q ${cl.cx.toFixed(1)} ${cl.cy.toFixed(1)} ${cl.x2.toFixed(1)} ${cl.y2.toFixed(1)}`
      );
      setAttr(pEl, "stroke", tl.crimson ? "#a60212" : "currentColor");
      setAttr(pEl, "stroke-opacity", cl.op.toFixed(2));
      setAttr(pEl, "stroke-width", tl.crimson ? "1.6" : "1.1");
    }
  };

  const selectDirection = (nextIdx, pauseAuto = true) => {
    activeIdx = ((nextIdx % DIRECTIONS.length) + DIRECTIONS.length) % DIRECTIONS.length;
    if (pauseAuto) isPlaying = false;
    lastSwitchTs = performance.now();
    syncTextAndRuler();

    if (prefersReduced) {
      current = computeDirectionState(activeIdx, 0.8);
      applyDomFromState(current, current);
    }
  };

  rulerEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-dir-idx]");
    if (btn) selectDirection(Number(btn.dataset.dirIdx), true);
  });

  rulerEl.addEventListener("keydown", (e) => {
    const idx = stepBtns.indexOf(document.activeElement);
    if (idx === -1) return;

    let next = null;
    if (e.key === "ArrowRight") next = idx + 1;
    else if (e.key === "ArrowLeft") next = idx - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = DIRECTIONS.length - 1;
    if (next === null) return;

    e.preventDefault();
    selectDirection(next, true);
    stepBtns[activeIdx]?.focus();
  });

  toggleBtn.addEventListener("click", () => {
    isPlaying = !isPlaying;
    lastSwitchTs = performance.now();
    syncTextAndRuler();
  });

  const stageEl = sectionEl.querySelector(".dir-stage");
  if (stageEl) {
    stageEl.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") hoverPaused = true;
    });
    stageEl.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "mouse") {
        hoverPaused = false;
        lastSwitchTs = performance.now();
      }
    });
  }

  const tick = (now) => {
    rafId = 0;
    if (!inViewport || !pageVisible || prefersReduced) return;

    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTs) * 0.001));
    lastFrameTs = now;
    const tSec = now * 0.001;

    if (isPlaying && !hoverPaused && now - lastSwitchTs > 4200) {
      activeIdx = (activeIdx + 1) % DIRECTIONS.length;
      lastSwitchTs = now;
      syncTextAndRuler();
    }

    const target = computeDirectionState(activeIdx, tSec);
    const k = 1 - Math.exp(-7.0 * dt);
    const kPulse = 1 - Math.exp(-19.0 * dt);

    current.hub.x = lerp(current.hub.x, target.hub.x, k);
    current.hub.y = lerp(current.hub.y, target.hub.y, k);
    current.hub.r = lerp(current.hub.r, target.hub.r, k);
    current.hub.op = lerp(current.hub.op, target.hub.op, k);
    current.ringOuter.r = lerp(current.ringOuter.r, target.ringOuter.r, k);
    current.ringOuter.op = lerp(current.ringOuter.op, target.ringOuter.op, k);
    current.ringInner.r = lerp(current.ringInner.r, target.ringInner.r, k);
    current.ringInner.op = lerp(current.ringInner.op, target.ringInner.op, k);
    current.pulse.x = lerp(current.pulse.x, target.pulse.x, kPulse);
    current.pulse.y = lerp(current.pulse.y, target.pulse.y, kPulse);
    current.pulse.op = lerp(current.pulse.op, target.pulse.op, k);

    for (let i = 0; i < 10; i++) {
      const cn = current.nodes[i];
      const tn = target.nodes[i];
      cn.x = lerp(cn.x, tn.x, k);
      cn.y = lerp(cn.y, tn.y, k);
      cn.r = lerp(cn.r, tn.r, k);
      cn.halo = lerp(cn.halo, tn.halo, k);

      const cl = current.lines[i];
      const tl = target.lines[i];
      cl.x1 = lerp(cl.x1, tl.x1, k);
      cl.y1 = lerp(cl.y1, tl.y1, k);
      cl.cx = lerp(cl.cx, tl.cx, k);
      cl.cy = lerp(cl.cy, tl.cy, k);
      cl.x2 = lerp(cl.x2, tl.x2, k);
      cl.y2 = lerp(cl.y2, tl.y2, k);
      cl.op = lerp(cl.op, tl.op, k);
    }

    applyDomFromState(current, target);
    rafId = requestAnimationFrame(tick);
  };

  const syncLoop = () => {
    if (inViewport && pageVisible && !prefersReduced) {
      if (!rafId) {
        const now = performance.now();
        lastFrameTs = now;
        lastSwitchTs = now;
        rafId = requestAnimationFrame(tick);
      }
    } else if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  new IntersectionObserver(
    (entries) => {
      inViewport = Boolean(entries[0]?.isIntersecting);
      syncLoop();
    },
    { threshold: 0.05 }
  ).observe(sectionEl);

  document.addEventListener("visibilitychange", () => {
    pageVisible = !document.hidden;
    syncLoop();
  });

  reducedMotionQuery.addEventListener("change", (e) => {
    prefersReduced = e.matches;
    if (prefersReduced) {
      isPlaying = false;
      current = computeDirectionState(activeIdx, 0.8);
      applyDomFromState(current, current);
      syncTextAndRuler();
    }
    syncLoop();
  });

  syncTextAndRuler();
  syncLoop();
}
