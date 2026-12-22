export const PLATFORM_TRIGGERS = [
  {
    id: "order",
    num: "01",
    label: "A custom order lands",
    hint: "Margin safe. Stock locked. Invoice ready.",
    instead: "No WhatsApp approvals, Excel rate cards, or double-sold stock.",
    nodes: [
      {
        module: "CRM",
        outcome: "Buyer terms, dues, and history open before the call.",
        href: "/bes/crm/",
      },
      {
        module: "Sales",
        outcome: "Dealer schemes and margin guardrails enforce themselves.",
        href: "/bes/sales/",
      },
      {
        module: "Inventory",
        outcome: "Branch stock reserves the instant the order confirms.",
        href: "/bes/inventory/",
      },
      {
        module: "Finance & India Pack",
        outcome: "GST invoice and receivables update automatically.",
        href: "/bes/finance/",
      },
    ],
  },
  {
    id: "operations",
    num: "02",
    label: "Stock drops or vendors bill you",
    hint: "Reorder early. Verify at the gate. Pay exact.",
    instead: "No surprise stockouts or paying vendor bills on trust.",
    nodes: [
      {
        module: "Inventory",
        outcome: "Reorder alerts trigger before shelves run dry.",
        href: "/bes/inventory/",
      },
      {
        module: "Procurement",
        outcome: "Approvals arrive with past vendor rates side by side.",
        href: "/bes/procurement/",
      },
      {
        module: "Receiving",
        outcome: "Storekeepers verify truck counts in three taps.",
        href: "/bes/inventory/",
      },
      {
        module: "Finance",
        outcome: "Bills clear only when PO, receipt, and invoice match.",
        href: "/bes/finance/",
      },
    ],
  },
  {
    id: "ask",
    num: "03",
    label: "You need answers right now",
    hint: "Ask TenArm AI plainly. Skip five reports.",
    instead: "No waiting till Friday for someone to pull Excel numbers.",
    nodes: [
      {
        module: "Ask TenArm AI",
        outcome: "Query weekly sales, pipeline, or overdue cash in plain words.",
        href: "/bes/ai/",
      },
      {
        module: "Over-Quote Guard",
        outcome: "Flags quoted demand exceeding free stock privately.",
        href: "/bes/ai/",
      },
      {
        module: "Supplier Watch",
        outcome: "Surfaces late vendors and uncovered low stock early.",
        href: "/bes/ai/",
      },
      {
        module: "Private By Default",
        outcome: "Strictly role-scoped with zero data egress on alerts.",
        href: "/bes/ai/",
      },
    ],
  },
  {
    id: "evolve",
    num: "04",
    label: "You open a branch or new rule",
    hint: "Extend cleanly without rebuilding anything.",
    instead: "No six-month vendor waits or broken spreadsheets.",
    nodes: [
      {
        module: "Align",
        outcome: "Fix one bottleneck first—leave steady teams alone.",
        href: "/bes/how-we-build/",
      },
      {
        module: "Preview",
        outcome: "Test the new flow in your own words before rollout.",
        href: "/bes/how-we-build/",
      },
      {
        module: "Custom Apps",
        outcome: "Tailor proven flows or add fresh apps on one core.",
        href: "/bes/custom-software-vs-erp/",
      },
      {
        module: "Unified Core",
        outcome: "Branches, staff, stock, and ledgers stay aligned at scale.",
        href: "/bes/modules/",
      },
    ],
  },
];

export function renderTriggerButtonsHtml(activeId = PLATFORM_TRIGGERS[0].id) {
  return PLATFORM_TRIGGERS.map((t) => {
    const selected = t.id === activeId;
    return `
      <button
        id="trigger-tab-${t.id}"
        class="trigger-btn ${selected ? "is-active" : ""}"
        data-trigger="${t.id}"
        type="button"
        role="tab"
        aria-selected="${selected ? "true" : "false"}"
        aria-controls="thread-panel"
        tabindex="${selected ? "0" : "-1"}"
      >
        <span class="trigger-num">${t.num}</span>
        <span>
          <span class="trigger-label">${t.label}</span>
          <span class="trigger-hint">${t.hint}</span>
        </span>
      </button>
    `;
  }).join("");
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

export const HERO_DECK_LANES = [
  {
    id: "modules",
    label: "Modules",
    direction: "down",
    items: [
      { label: "TenArm AI", href: "/bes/ai/", isCustom: true },
      { label: "CRM", href: "/bes/crm/" },
      { label: "Sales", href: "/bes/sales/" },
      { label: "Procurement", href: "/bes/procurement/" },
      { label: "Inventory", href: "/bes/inventory/" },
      { label: "Finance", href: "/bes/finance/" },
      { label: "HR &amp; Payroll", href: "/bes/hr-payroll/" },
      { label: "India Pack", href: "/bes/india-pack/" },
      { label: "<em>+ Your Custom App</em>", href: "#start", isCustom: true },
    ],
  },
  {
    id: "industries",
    label: "Industries",
    direction: "up",
    items: [
      { label: "Real Estate", href: "/bes/real-estate-software/" },
      { label: "Medical &amp; Care", href: "/bes/medical-healthcare-software/" },
      { label: "Manufacturing", href: "/bes/manufacturing-software/" },
      { label: "IT &amp; Services", href: "/bes/it-services-software/" },
      { label: "Retail &amp; Trade", href: "/bes/retail-wholesale-software/" },
      { label: "Food &amp; Kitchen", href: "/bes/food-restaurant-software/" },
      { label: "Clothes &amp; Apparel", href: "/bes/clothes-apparel-software/" },
      { label: "Education", href: "/bes/education-software/" },
    ],
  },
];

function renderLanePass(lane, duplicate = false) {
  return lane.items
    .map((item) => {
      const attrs = duplicate ? ' tabindex="-1" aria-hidden="true"' : "";
      const cls = item.isCustom ? "iso-plate is-custom" : "iso-plate";
      return `                <div class="iso-plate-slot">
                  <a class="${cls}" href="${item.href}"${attrs}>
                    <span class="iso-plate-name">${item.label}</span>
                    <span class="iso-plate-arrow" aria-hidden="true">${item.isCustom && item.href === "#start" ? "↓" : "→"}</span>
                  </a>
                </div>`;
    })
    .join("\n");
}

export function renderHeroDeckHtml() {
  const lanesHtml = HERO_DECK_LANES.map(
    (lane) => `            <div class="iso-lane" role="group" aria-label="${lane.label}">
              <div class="iso-lane-head">${lane.label}</div>
              <div class="iso-lane-viewport">
                <div class="iso-track is-${lane.direction}">
${renderLanePass(lane, false)}
${renderLanePass(lane, true)}
                </div>
              </div>
            </div>`
  ).join("\n");

  return `        <div class="hero-deck-wrap">
          <div class="hero-iso-deck" role="region" aria-label="TenArm BES modules and industry applications">
            <div class="iso-stage">
              <div class="iso-lanes">
${lanesHtml}
              </div>

              <div class="iso-core-plinth">
                <span class="iso-core-title">TenArm BES Unified Core</span>
                <span class="iso-core-dot" aria-hidden="true"></span>
              </div>
            </div>
          </div>
        </div>`;
}
