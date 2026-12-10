export function initFooter() {
  const footer = document.getElementById("site-footer");
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (!footer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  footer.addEventListener("mousemove", (e) => {
    const rect = footer.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    footer.style.setProperty("--mx", `${x.toFixed(1)}%`);
    footer.style.setProperty("--my", `${y.toFixed(1)}%`);
    footer.style.setProperty("--glow-opacity", "1");
  });

  footer.addEventListener("mouseleave", () => {
    footer.style.setProperty("--glow-opacity", "0");
  });
}
