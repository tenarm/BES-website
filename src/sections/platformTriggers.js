import {
  PLATFORM_TRIGGERS,
  renderThreadPanelHtml,
  renderTriggerButtonsHtml,
} from "../data/platformTriggers.js";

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

  let activeId = PLATFORM_TRIGGERS[0].id;

  const renderList = () => {
    listEl.innerHTML = renderTriggerButtonsHtml(activeId);

    listEl.querySelectorAll(".trigger-btn[data-trigger]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextId = btn.dataset.trigger;
        if (nextId && nextId !== activeId) {
          activeId = nextId;
          renderList();
          renderPanel(true);
        }
      });
    });
  };

  const renderPanel = (animate = true) => {
    panelEl.innerHTML = renderThreadPanelHtml(activeId, animate);
  };

  renderList();
  renderPanel(false);
}
