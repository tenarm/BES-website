import { PLATFORM_TRIGGERS, renderThreadPanelHtml } from "../data/platformTriggers.js";

function initHeroDeckFocus() {
  document.querySelectorAll('.hero-iso-deck .iso-plate[href="#start"]').forEach((link) => {
    link.addEventListener("click", () => {
      const noteEl = document.getElementById("brief-note");
      if (noteEl) {
        requestAnimationFrame(() => noteEl.focus({ preventScroll: true }));
      }
    });
  });
}

export function initPlatformTriggers() {
  initHeroDeckFocus();

  const listEl = document.getElementById("trigger-list");
  const panelEl = document.getElementById("thread-panel");
  if (!listEl || !panelEl) return;

  const buttons = [...listEl.querySelectorAll(".trigger-btn[data-trigger]")];
  if (!buttons.length) return;

  let activeId = buttons.find((b) => b.classList.contains("is-active"))?.dataset.trigger || PLATFORM_TRIGGERS[0].id;

  const activateTrigger = (nextId, focusButton = false) => {
    if (!nextId || nextId === activeId) return;
    activeId = nextId;

    buttons.forEach((btn) => {
      const selected = btn.dataset.trigger === activeId;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", selected ? "true" : "false");
      btn.setAttribute("tabindex", selected ? "0" : "-1");
      if (selected) {
        panelEl.setAttribute("aria-labelledby", btn.id);
        if (focusButton) btn.focus();
      }
    });

    panelEl.innerHTML = renderThreadPanelHtml(activeId, true);
  };

  listEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".trigger-btn[data-trigger]");
    if (btn) activateTrigger(btn.dataset.trigger);
  });

  listEl.addEventListener("keydown", (e) => {
    const idx = buttons.indexOf(document.activeElement);
    if (idx === -1) return;

    let nextIdx = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") nextIdx = (idx + 1) % buttons.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") nextIdx = (idx - 1 + buttons.length) % buttons.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = buttons.length - 1;

    if (nextIdx === null) return;
    e.preventDefault();
    activateTrigger(buttons[nextIdx].dataset.trigger, true);
  });
}
