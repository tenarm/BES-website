export function initNavAndScrollBar() {
  const topbar = document.getElementById("topbar");
  const bar = document.getElementById("scroll-bar");
  const shiftEl = document.getElementById("shift");
  const platformEl = document.getElementById("platform");
  const startEl = document.getElementById("start");
  const shiftLink = topbar?.querySelector('.topbar-nav a[href="#shift"]');
  const platformLink = topbar?.querySelector('.topbar-nav a[href="#platform"]');
  const ctaLink = topbar?.querySelector('a.topbar-cta[href="#start"]');

  const update = () => {
    const y = window.scrollY;
    if (topbar) topbar.classList.toggle("is-scrolled", y > 28);
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
    }

    const probe = y + window.innerHeight * 0.35;
    const nearBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 24;
    const inStart = Boolean(startEl && (probe >= startEl.offsetTop || nearBottom));

    if (ctaLink) {
      ctaLink.classList.toggle("is-active", inStart);
    }

    if (shiftLink && platformLink && shiftEl && platformEl) {
      const inPlatform = !inStart && probe >= platformEl.offsetTop;
      const inShift = !inPlatform && !inStart && probe >= shiftEl.offsetTop;
      shiftLink.classList.toggle("is-active", inShift);
      platformLink.classList.toggle("is-active", inPlatform);
    }
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("hashchange", update);
  update();
}
