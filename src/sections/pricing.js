import {
  DEFAULT_PRICING_STATE,
  POSITIONING_LENSES,
  describeSelection,
  renderLensPanelHtml,
} from "../data/pricing.js";

function initQuoteBuilder() {
  const root = document.getElementById("quote-builder");
  const form = document.getElementById("brief-form");
  const summaryLine = document.getElementById("quote-summary-line");
  const summaryHint = document.getElementById("quote-summary-hint");
  if (!root || !form) return;

  const state = { ...DEFAULT_PRICING_STATE };
  const buttons = Array.from(root.querySelectorAll(".ledger-opt"));

  const sync = () => {
    buttons.forEach((btn) => {
      const active = state[btn.dataset.group] === btn.dataset.value;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    const info = describeSelection(state);
    if (summaryLine) summaryLine.textContent = info.line;
    if (summaryHint) summaryHint.textContent = info.hint;
    form.dataset.selectionContext = info.context;
  };

  root.addEventListener("click", (event) => {
    const btn = event.target.closest(".ledger-opt");
    if (!btn || !btn.dataset.group || !btn.dataset.value) return;
    if (state[btn.dataset.group] === btn.dataset.value) return;
    state[btn.dataset.group] = btn.dataset.value;
    sync();
  });

  sync();
}

function initPositioningLens() {
  const tablist = document.getElementById("lens-tabs");
  const panel = document.getElementById("lens-panel");
  if (!tablist || !panel) return;

  const tabs = Array.from(tablist.querySelectorAll(".lens-tab"));

  const activate = (id, moveFocus = false) => {
    tabs.forEach((tab) => {
      const selected = tab.dataset.lens === id;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.tabIndex = selected ? 0 : -1;
      if (selected && moveFocus) tab.focus();
    });
    panel.setAttribute("aria-labelledby", `lens-tab-${id}`);
    panel.innerHTML = renderLensPanelHtml(id, true);
  };

  tablist.addEventListener("click", (event) => {
    const tab = event.target.closest(".lens-tab");
    if (!tab || !tab.dataset.lens) return;
    activate(tab.dataset.lens, false);
  });

  tablist.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const currentIdx = tabs.findIndex((t) => t.classList.contains("is-active"));
    if (currentIdx === -1) return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = tabs[(currentIdx + step + tabs.length) % tabs.length];
    if (next && next.dataset.lens) {
      activate(next.dataset.lens, true);
    }
  });

  if (POSITIONING_LENSES.length && !panel.innerHTML.trim()) {
    activate(POSITIONING_LENSES[0].id, false);
  }
}

export function initPricingPage() {
  initQuoteBuilder();
  initPositioningLens();
}
