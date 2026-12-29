function formatHyderabadTime() {
  try {
    const time = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
    return `${time.toUpperCase()} IST`;
  } catch {
    return "IST (UTC+5:30)";
  }
}

function copyText(text) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      if (ok) resolve();
      else reject(new Error("Copy failed"));
    } catch (err) {
      document.body.removeChild(area);
      reject(err);
    }
  });
}

function initPhoneCopy() {
  const timers = new WeakMap();
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy-phone]");
    if (!btn) return;
    const phone = btn.dataset.copyPhone;
    if (!phone) return;

    try {
      await copyText(phone);
      const prevTimer = timers.get(btn);
      if (prevTimer) clearTimeout(prevTimer);

      btn.textContent = "Copied ✓";
      btn.classList.add("is-copied");
      const nextTimer = setTimeout(() => {
        btn.textContent = "Copy";
        btn.classList.remove("is-copied");
      }, 2000);
      timers.set(btn, nextTimer);
    } catch {
      btn.previousElementSibling?.focus?.();
    }
  });
}

function initHyderabadClock() {
  const clocks = document.querySelectorAll("[data-hyderabad-clock]");
  if (!clocks.length) return;

  const update = () => {
    if (document.hidden) return;
    const label = formatHyderabadTime();
    clocks.forEach((el) => {
      el.textContent = label;
    });
  };

  update();
  const msToNextMinute = 60_000 - (Date.now() % 60_000) + 100;
  setTimeout(() => {
    update();
    setInterval(update, 60_000);
  }, msToNextMinute);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) update();
  });
}

export function initFooter() {
  const footer = document.getElementById("site-footer");
  const glow = document.getElementById("footer-glow");
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initPhoneCopy();
  initHyderabadClock();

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
    if (e.pointerType !== "mouse") return;
    isInside = true;
    lastX = e.clientX;
    lastY = e.clientY;
    scheduleGlow();
  });

  footer.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    isInside = true;
    lastX = e.clientX;
    lastY = e.clientY;
    scheduleGlow();
  });

  footer.addEventListener("pointerleave", (e) => {
    if (e.pointerType !== "mouse") return;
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
