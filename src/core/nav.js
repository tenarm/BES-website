export function initNavAndScrollBar() {
  const topbar = document.getElementById("topbar");
  const bar = document.getElementById("scroll-bar");

  const update = () => {
    const y = window.scrollY;
    if (topbar) topbar.classList.toggle("is-scrolled", y > 28);
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
    }
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}
