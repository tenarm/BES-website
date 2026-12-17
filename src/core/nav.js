export function initNavAndScrollBar() {
  const topbar = document.getElementById("topbar");
  const bar = document.getElementById("scroll-bar");
  const startEl = document.getElementById("start");
  const ctaLink = topbar?.querySelector('a.topbar-cta[href="#start"]');
  const navLinks = topbar ? [...topbar.querySelectorAll(".topbar-nav a")] : [];
  const pageActiveLink = navLinks.find((link) => link.classList.contains("is-active")) || null;

  const scrollEntries = navLinks
    .map((link) => {
      const targetId =
        link.dataset.scrollTarget ||
        (link.getAttribute("href")?.startsWith("#") ? link.getAttribute("href").slice(1) : "");
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (!targetEl) return null;
      const untilId = link.dataset.scrollUntil || "";
      const untilEl = untilId ? document.getElementById(untilId) : null;
      return { link, targetEl, untilEl, top: 0, endTop: Infinity };
    })
    .filter(Boolean);

  const metrics = { maxScroll: 0, startTop: 0 };

  const measure = () => {
    const viewH = window.innerHeight;
    metrics.maxScroll = Math.max(0, document.documentElement.scrollHeight - viewH);
    metrics.startTop = startEl ? startEl.offsetTop : 0;
    scrollEntries.forEach((entry) => {
      entry.top = entry.targetEl.offsetTop;
      entry.endTop = entry.untilEl ? entry.untilEl.offsetTop : Infinity;
    });
  };

  let rafPending = false;
  const apply = () => {
    rafPending = false;
    const y = window.scrollY;
    if (topbar) topbar.classList.toggle("is-scrolled", y > 28);
    if (bar) {
      const progress = metrics.maxScroll > 0 ? Math.min(1, Math.max(0, y / metrics.maxScroll)) : 0;
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    const probe = y + window.innerHeight * 0.35;
    const nearBottom = metrics.maxScroll > 0 && y >= metrics.maxScroll - 24;
    const inStart = Boolean(startEl && (probe >= metrics.startTop || nearBottom));

    if (ctaLink) {
      ctaLink.classList.toggle("is-active", inStart);
    }

    if (scrollEntries.length) {
      let activeEntry = null;
      if (!inStart) {
        for (const entry of scrollEntries) {
          if (probe >= entry.top && probe < entry.endTop && (!activeEntry || entry.top >= activeEntry.top)) {
            activeEntry = entry;
          }
        }
      }
      navLinks.forEach((link) => {
        const shouldBeActive = activeEntry ? link === activeEntry.link : !inStart && link === pageActiveLink;
        link.classList.toggle("is-active", shouldBeActive);
      });
    } else if (pageActiveLink) {
      pageActiveLink.classList.toggle("is-active", !inStart);
    }
  };

  const scheduleUpdate = () => {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(apply);
    }
  };

  const onMetricsChange = () => {
    measure();
    scheduleUpdate();
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", onMetricsChange, { passive: true });
  window.addEventListener("hashchange", onMetricsChange);
  if ("ResizeObserver" in window) {
    new ResizeObserver(onMetricsChange).observe(document.body);
  }

  measure();
  apply();
}
