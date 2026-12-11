export const PLATFORM_TRIGGERS = [
  {
    id: "order",
    num: "01",
    label: "When a custom order comes in",
    hint: "Your pricing rules, stock, and books stay aligned",
    instead: "No email approvals, Excel rate sheets, or re-typing bills.",
    nodes: [
      {
        module: "CRM",
        outcome: "Customer history & terms ready for the sales rep.",
        href: "/crm/",
      },
      {
        module: "Sales",
        outcome: "Dealer pricing and margin approval checked silently.",
        href: "/sales/",
      },
      {
        module: "Inventory",
        outcome: "Branch stock reserved immediately—zero double-selling.",
        href: "/inventory/",
      },
      {
        module: "Finance & India Pack",
        outcome: "GST invoice and books reconciled in real time.",
        href: "/finance/",
      },
    ],
  },
  {
    id: "operations",
    num: "02",
    label: "When stock or operations hit a limit",
    hint: "Procurement, floor teams, and supplier payments in sync",
    instead: "No chasing WhatsApp approvals or blind vendor payments.",
    nodes: [
      {
        module: "Inventory",
        outcome: "Branch threshold triggers replenishment before work stalls.",
        href: "/inventory/",
      },
      {
        module: "Procurement",
        outcome: "Vendor quote and budget approval routed cleanly.",
        href: "/procurement/",
      },
      {
        module: "Receiving",
        outcome: "Store staff verify physical delivery against the order.",
        href: "/modules/",
      },
      {
        module: "Finance",
        outcome: "Supplier bill paid only when order, receipt & bill agree.",
        href: "/finance/",
      },
    ],
  },
  {
    id: "evolve",
    num: "03",
    label: "When your business invents a new way",
    hint: "Adapt ready examples or launch a brand-new module",
    instead: "No waiting months for rigid software or starting over.",
    nodes: [
      {
        module: "Align",
        outcome: "We map how your floor, managers, and leaders work today.",
        href: "/how-we-build/",
      },
      {
        module: "Prototype",
        outcome: "Test a working preview in your company’s own words.",
        href: "/how-we-build/",
      },
      {
        module: "Custom Module",
        outcome: "Tailor CRM/Sales or build an entirely new domain app.",
        href: "/modules/",
      },
      {
        module: "Unified Core",
        outcome: "Permissions, people, and accounts stay connected at scale.",
        href: "/custom-software-vs-erp/",
      },
    ],
  },
];

export function renderTriggerButtonsHtml(activeId = PLATFORM_TRIGGERS[0].id) {
  return PLATFORM_TRIGGERS.map(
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
}

export function renderThreadPanelHtml(activeId = PLATFORM_TRIGGERS[0].id, animate = true) {
  const item = PLATFORM_TRIGGERS.find((t) => t.id === activeId);
  if (!item) return "";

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

  return `
      <div class="${animate ? "thread-content" : ""}">
        <div class="thread-track">
          ${nodesHtml}
        </div>
        <div class="thread-instead">${item.instead}</div>
      </div>
    `;
}
