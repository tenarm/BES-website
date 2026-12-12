export function initNavAndScrollBar() {
  const topbar = document.getElementById("topbar");
  const bar = document.getElementById("scroll-bar");
  const directionsEl = document.getElementById("directions");
  const shiftEl = document.getElementById("shift");
  const platformEl = document.getElementById("platform");
  const startEl = document.getElementById("start");
  const shiftLink = topbar?.querySelector('.topbar-nav a[href="#shift"]');
  const platformLink = topbar?.querySelector('.topbar-nav a[href="#platform"]');
  const ctaLink = topbar?.querySelector('a.topbar-cta[href="#start"]');

  const metrics = { maxScroll: 0, whyTop: 0, platformTop: 0, startTop: 0 };

  const measure = () => {
    const viewH = window.innerHeight;
    metrics.maxScroll = Math.max(0, document.documentElement.scrollHeight - viewH);
    const whyEl = directionsEl || shiftEl;
    metrics.whyTop = whyEl ? whyEl.offsetTop : 0;
    metrics.platformTop = platformEl ? platformEl.offsetTop : 0;
    metrics.startTop = startEl ? startEl.offsetTop : 0;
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

    if (shiftLink && platformLink && shiftEl && platformEl) {
      const inPlatform = !inStart && probe >= metrics.platformTop;
      const inShift = !inPlatform && !inStart && probe >= metrics.whyTop;
      shiftLink.classList.toggle("is-active", inShift);
      platformLink.classList.toggle("is-active", inPlatform);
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
