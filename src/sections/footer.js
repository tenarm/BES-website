export function initFooter() {
  const footer = document.getElementById("site-footer");
  const glow = document.getElementById("footer-glow");
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (!footer || !glow || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let rafId = 0;
  let lastX = 0;
  let lastY = 0;
  let isInside = false;

  const applyGlow = () => {
    rafId = 0;
    if (!isInside) return;
    const rect = footer.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = lastX - rect.left;
    const y = lastY - rect.top;
    if (x < 0 || x > rect.width || y < 0 || y > rect.height) {
      isInside = false;
      glow.style.opacity = "0";
      return;
    }
    glow.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    glow.style.opacity = "1";
  };

  const scheduleGlow = () => {
    if (!rafId) rafId = requestAnimationFrame(applyGlow);
  };

  footer.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "touch") return;
    isInside = true;
    lastX = e.clientX;
    lastY = e.clientY;
    scheduleGlow();
  });

  footer.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    isInside = true;
    lastX = e.clientX;
    lastY = e.clientY;
    scheduleGlow();
  });

  footer.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "touch") return;
    isInside = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    glow.style.opacity = "0";
  });

  window.addEventListener(
    "scroll",
    () => {
      if (isInside) scheduleGlow();
    },
    { passive: true }
  );
}
