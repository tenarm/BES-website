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
      { label: "CRM", href: "/crm/" },
      { label: "Sales", href: "/sales/" },
      { label: "Procurement", href: "/procurement/" },
      { label: "Inventory", href: "/inventory/" },
      { label: "Finance", href: "/finance/" },
      { label: "HR &amp; Payroll", href: "/hr-payroll/" },
      { label: "India Pack", href: "/india-pack/" },
      { label: "<em>+ Your Custom App</em>", href: "#start", isCustom: true },
    ],
  },
  {
    id: "industries",
    label: "Industries",
    direction: "up",
    items: [
      { label: "Real Estate", href: "/real-estate-software/" },
      { label: "Medical &amp; Care", href: "/medical-healthcare-software/" },
      { label: "Manufacturing", href: "/manufacturing-software/" },
      { label: "IT &amp; Services", href: "/it-services-software/" },
      { label: "Retail &amp; Trade", href: "/retail-wholesale-software/" },
      { label: "Food &amp; Kitchen", href: "/food-restaurant-software/" },
      { label: "Clothes &amp; Apparel", href: "/clothes-apparel-software/" },
      { label: "Education", href: "/education-software/" },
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
                    <span class="iso-plate-arrow" aria-hidden="true">${item.isCustom ? "↓" : "→"}</span>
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
          <div class="hero-iso-deck" role="region" aria-label="TenArm modules and industry applications">
            <div class="iso-stage">
              <div class="iso-lanes">
${lanesHtml}
              </div>

              <div class="iso-core-plinth">
                <span class="iso-core-title">TenArm Unified Core</span>
                <span class="iso-core-dot" aria-hidden="true"></span>
              </div>
            </div>
          </div>
        </div>`;
}
