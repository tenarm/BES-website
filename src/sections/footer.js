export function initFooter() {
  const footer = document.getElementById("site-footer");
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (!footer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let cachedRect = null;
  let rafId = 0;
  let lastX = 0;
  let lastY = 0;

  const refreshRect = () => {
    cachedRect = footer.getBoundingClientRect();
  };

  const applyGlow = () => {
    rafId = 0;
    if (!cachedRect || !cachedRect.width || !cachedRect.height) return;
    const x = ((lastX - cachedRect.left) / cachedRect.width) * 100;
    const y = ((lastY - cachedRect.top) / cachedRect.height) * 100;
    footer.style.setProperty("--mx", `${x.toFixed(1)}%`);
    footer.style.setProperty("--my", `${y.toFixed(1)}%`);
    footer.style.setProperty("--glow-opacity", "1");
  };

  footer.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "mouse") return;
    refreshRect();
  });

  footer.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    if (!cachedRect) refreshRect();
    lastX = e.clientX;
    lastY = e.clientY;
    if (!rafId) rafId = requestAnimationFrame(applyGlow);
  });

  footer.addEventListener("pointerleave", (e) => {
    if (e.pointerType !== "mouse") return;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    footer.style.setProperty("--glow-opacity", "0");
  });

  window.addEventListener("resize", () => {
    cachedRect = null;
  }, { passive: true });
}
