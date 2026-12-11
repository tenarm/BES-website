import { PLATFORM_TRIGGERS } from "../data/platformTriggers.js";

export function initPlatformTriggers() {
  const listEl = document.getElementById("trigger-list");
  const panelEl = document.getElementById("thread-panel");
  if (!listEl || !panelEl) return;

  let activeId = PLATFORM_TRIGGERS[0].id;

  const renderList = () => {
    listEl.innerHTML = PLATFORM_TRIGGERS.map(
      (t) => `
      <button
        class="trigger-btn ${t.id === activeId ? "is-active" : ""}"
        data-trigger="${t.id}"
        type="button"
        aria-pressed="${t.id === activeId ? "true" : "false"}"
      >
        <span class="trigger-num">${t.num}</span>
        <span>
          <span class="trigger-label">${t.label}</span>
          <span class="trigger-hint">${t.hint}</span>
        </span>
      </button>
    `
    ).join("");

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
    const item = PLATFORM_TRIGGERS.find((t) => t.id === activeId);
    if (!item) return;

    const nodesHtml = item.nodes
      .map(
        (node) => `
          <a class="thread-node" href="${node.href}">
            <span class="thread-node-dot" aria-hidden="true"></span>
            <div class="thread-node-body">
              <strong>${node.module}</strong>
              <span>${node.outcome}</span>
            </div>
            <span class="thread-node-arrow" aria-hidden="true">→</span>
          </a>
        `
      )
      .join("");

    panelEl.innerHTML = `
      <div class="${animate ? "thread-content" : ""}">
        <div class="thread-track">
          ${nodesHtml}
        </div>
        <div class="thread-instead">${item.instead}</div>
      </div>
    `;
  };

  renderList();
  renderPanel(false);
}
