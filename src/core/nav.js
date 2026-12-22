export function initNavAndScrollBar() {
  const topbar = document.getElementById("topbar");
  const bar = document.getElementById("scroll-bar");
  const menuBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const startEl = document.getElementById("start");
  const ctaLink = topbar?.querySelector('a.topbar-cta[href="#start"]');

  // Pure scroll-spy for same-page hash links only (route links stay declaratively active).
  const hashEntries = topbar
    ? [...topbar.querySelectorAll('.topbar-nav a[href^="#"]')]
        .map((link) => {
          const el = document.getElementById(link.getAttribute("href").slice(1));
          return el ? { link, el, top: 0 } : null;
        })
        .filter(Boolean)
    : [];

  let maxScroll = 0;
  let startTop = 0;

  const measure = () => {
    maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    startTop = startEl ? startEl.offsetTop : 0;
    hashEntries.forEach((entry) => {
      entry.top = entry.el.offsetTop;
    });
  };

  let rafPending = false;
  const apply = () => {
    rafPending = false;
    const y = window.scrollY;
    topbar?.classList.toggle("is-scrolled", y > 28);
    if (bar) {
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    const probe = y + window.innerHeight * 0.35;
    const inStart = Boolean(startEl && (probe >= startTop || (maxScroll > 0 && y >= maxScroll - 24)));
    ctaLink?.classList.toggle("is-active", inStart);

    if (hashEntries.length) {
      let active = null;
      if (!inStart) {
        for (const entry of hashEntries) {
          if (probe >= entry.top && (!active || entry.top >= active.top)) active = entry;
        }
      }
      hashEntries.forEach((entry) => entry.link.classList.toggle("is-active", entry === active));
    }
  };

  const schedule = () => {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(apply);
    }
  };

  const setMenuOpen = (open) => {
    if (!menuBtn || !mobileNav) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    mobileNav.hidden = !open;
    topbar?.classList.toggle("is-menu-open", open);
  };

  menuBtn?.addEventListener("click", () => {
    setMenuOpen(menuBtn.getAttribute("aria-expanded") !== "true");
  });

  mobileNav?.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenuOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenuOpen(false);
  });

  const onResize = () => {
    if (window.innerWidth > 760) setMenuOpen(false);
    measure();
    schedule();
  };

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });
  window.addEventListener("hashchange", () => {
    measure();
    schedule();
  });
  if ("ResizeObserver" in window) {
    new ResizeObserver(() => {
      measure();
      schedule();
    }).observe(document.body);
  }

  measure();
  apply();
}
