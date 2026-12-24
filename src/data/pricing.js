export const PRICING_GROUPS = [
  {
    id: "team",
    code: "01 / Team size",
    options: [
      { id: "15", label: "≤ 15" },
      { id: "40", label: "≤ 40" },
      { id: "100", label: "≤ 100" },
      { id: "100plus", label: "100+" },
    ],
  },
  {
    id: "footprint",
    code: "02 / Branches &amp; GSTINs",
    options: [
      { id: "single", label: "1 GSTIN" },
      { id: "few", label: "2–3 GSTINs" },
      { id: "multi", label: "Multi-branch" },
    ],
  },
  {
    id: "fit",
    code: "03 / Fit needed",
    options: [
      { id: "ready", label: "Ready modules" },
      { id: "custom", label: "Ready + custom" },
      { id: "dedicated", label: "Dedicated apps" },
    ],
  },
];

export const DEFAULT_PRICING_STATE = {
  team: "40",
  footprint: "few",
  fit: "custom",
};

const TEAM_LABELS = {
  15: "Up to 15 users",
  40: "Up to 40 users",
  100: "Up to 100 users",
  "100plus": "100+ users",
};

const FOOTPRINT_LABELS = {
  single: "1 GSTIN",
  few: "2–3 GSTINs",
  multi: "Multi-branch",
};

const FIT_LABELS = {
  ready: "Ready modules",
  custom: "Ready + custom workflows",
  dedicated: "Dedicated custom apps",
};

const FIT_HINTS = {
  ready: "Proven standard screens with GST and India Pack—fastest way to start.",
  custom: "Ready base tailored around your real pricing, approvals, and daily rules.",
  dedicated: "Custom apps, integrations, and a private server built for your operations.",
};

export function describeSelection(state) {
  const team = TEAM_LABELS[state.team] || TEAM_LABELS["40"];
  const footprint = FOOTPRINT_LABELS[state.footprint] || FOOTPRINT_LABELS.few;
  const fit = FIT_LABELS[state.fit] || FIT_LABELS.custom;
  const hint = FIT_HINTS[state.fit] || FIT_HINTS.custom;
  return {
    line: `${team} · ${footprint} · ${fit}`,
    hint,
    context: `Team: ${team} | Branches & GSTINs: ${footprint} | Fit: ${fit}`,
  };
}

export const FINANCIAL_COMPARISON = {
  maxLakhs: 35,
  ticks: [
    { label: "₹0", pct: 0 },
    { label: "₹10L", pct: (10 / 35) * 100 },
    { label: "₹20L", pct: (20 / 35) * 100 },
    { label: "₹35L+", pct: 100 },
  ],
  rows: [
    {
      name: "TallyPrime Gold",
      category: "Great for accounting &amp; GST. Daily orders, stock, and follow-ups still stay in Excel and WhatsApp.",
      low: 0.95,
      high: 0.95,
      display: "₹0.95L",
      kind: "accounting",
    },
    {
      name: "TenArm BES",
      category: "One-time custom setup plus monthly care. Add your whole team with no extra charge per login.",
      low: 8.0,
      high: 8.0,
      display: "~₹8.0L",
      kind: "tenarm",
    },
    {
      name: "Zoho One",
      category: "Monthly fee for every employee on payroll (₹1,250/person). Setup and custom work cost extra.",
      low: 13.5,
      high: 13.5,
      display: "~₹13.5L+",
      kind: "peer",
    },
    {
      name: "Odoo Custom",
      category: "Monthly fee per user, plus outside partner charges to set it up and customize it.",
      low: 14.0,
      high: 20.0,
      display: "₹14L – ₹20L",
      kind: "peer",
    },
    {
      name: "Custom Agency Build",
      category: "Built from scratch over 6–12 months—big upfront bill, plus yearly support charges.",
      low: 14.0,
      high: 35.0,
      display: "₹14L – ₹35L+",
      kind: "peer",
    },
  ],
};

export const POSITIONING_LENSES = [
  {
    id: "fit",
    num: "01",
    tab: "Fit",
    question: "Does the software match <em>your</em> work?",
    entries: [
      { label: "TallyPrime + Excel", value: "Built for books and taxes. Your real workflow still happens outside in sheets and chats." },
      { label: "Odoo / Zoho / ERPNext", value: "Good all-round tools, but your staff often has to change how they work to fit fixed screens." },
      { label: "Custom Agency Build", value: "Built to your document—so if you miss a detail early, changes get expensive." },
      { label: "TenArm BES", value: "Shaped around how your team actually runs today—simple screens, zero unnecessary menus.", isTenarm: true },
    ],
  },
  {
    id: "proof",
    num: "02",
    tab: "Before You Pay",
    question: "What do you see <em>before</em> committing?",
    entries: [
      { label: "TallyPrime + Excel", value: "Low upfront bill; the hidden cost shows up later in double entry and missed errors." },
      { label: "Odoo / Zoho / ERPNext", value: "A generic demo first, followed by months of paid setup to make it work." },
      { label: "Custom Agency Build", value: "A long document and an advance deposit before a single screen works." },
      { label: "TenArm BES", value: "A working preview built in your company’s own words—before you commit to the build.", isTenarm: true },
    ],
  },
  {
    id: "speed",
    num: "03",
    tab: "Speed",
    question: "How soon does your team get <em>relief</em>?",
    entries: [
      { label: "TallyPrime + Excel", value: "Fast to start, but manual work piles up as orders and branches grow." },
      { label: "Odoo / Zoho / ERPNext", value: "Standard setup works quickly; custom changes slow down and can break on updates." },
      { label: "Custom Agency Build", value: "Often 6 to 12 months just to build logins, approvals, and basic accounting." },
      { label: "TenArm BES", value: "Accounting, GST, and approvals are already built—so custom flows go live in weeks.", isTenarm: true },
    ],
  },
  {
    id: "support",
    num: "04",
    tab: "Support",
    question: "Who helps you <em>after</em> go-live?",
    entries: [
      { label: "TallyPrime + Excel", value: "Renewals through a dealer; your own team fixes every broken spreadsheet." },
      { label: "Odoo / Zoho / ERPNext", value: "One company sells the software, another partner sets it up and supports it." },
      { label: "Custom Agency Build", value: "Once delivered, even a small change usually needs a fresh quote." },
      { label: "TenArm BES", value: "One team from first preview to daily use—updating workflows smoothly as you grow.", isTenarm: true },
    ],
  },
  {
    id: "longterm",
    num: "05",
    tab: "Long Term",
    question: "Are you still safe <em>five years</em> later?",
    entries: [
      { label: "TallyPrime + Excel", value: "Books stay neat, while sales and stock history live scattered across laptops." },
      { label: "Odoo / Zoho / ERPNext", value: "Heavily patched setups become harder and costlier to upgrade every year." },
      { label: "Custom Agency Build", value: "Risky if the original developers leave or stop supporting the code." },
      { label: "TenArm BES", value: "Your data stays 100% yours on one clean base that grows without starting over.", isTenarm: true },
    ],
  },
];

export function renderPricingGroupsHtml(state = DEFAULT_PRICING_STATE) {
  return PRICING_GROUPS.map((group) => {
    const optionsHtml = group.options
      .map((opt) => {
        const active = state[group.id] === opt.id;
        return `              <button
                type="button"
                class="ledger-opt${active ? " is-active" : ""}"
                data-group="${group.id}"
                data-value="${opt.id}"
                aria-pressed="${active ? "true" : "false"}"
              >${opt.label}</button>`;
      })
      .join("\n");

    return `          <div class="ledger-group" role="group" aria-label="${group.code}">
            <span class="ledger-group-code">${group.code}</span>
            <div class="ledger-options">
${optionsHtml}
            </div>
          </div>`;
  }).join("\n");
}

export function renderFinancialBarsHtml() {
  const { maxLakhs, ticks, rows } = FINANCIAL_COMPARISON;

  const ticksHtml = ticks
    .map(
      (t) =>
        `            <span class="fin-tick" style="left: ${t.pct.toFixed(2)}%">${t.label}</span>`
    )
    .join("\n");

  const rowsHtml = rows
    .map((row) => {
      const basePct = Math.max(2, (row.low / maxLakhs) * 100);
      const spanPct = Math.max(0, ((row.high - row.low) / maxLakhs) * 100);
      const rangeHtml =
        spanPct > 0.5
          ? `<span class="fin-bar-range" style="left: ${basePct.toFixed(2)}%; width: ${spanPct.toFixed(2)}%"></span>`
          : "";

      return `          <div class="fin-row is-${row.kind}">
            <div class="fin-label">
              <strong>${row.name}</strong>
              <span>${row.category}</span>
            </div>
            <div class="fin-track" aria-hidden="true">
              <span class="fin-bar-base" style="width: ${basePct.toFixed(2)}%"></span>
              ${rangeHtml}
            </div>
            <span class="fin-value">${row.display}</span>
          </div>`;
    })
    .join("\n");

  return `        <div class="fin-ledger" data-reveal>
          <div class="fin-axis" aria-hidden="true">
            <span class="fin-axis-spacer"></span>
            <div class="fin-axis-ticks">
${ticksHtml}
            </div>
            <span class="fin-axis-end">3-Yr Total</span>
          </div>
${rowsHtml}
        </div>`;
}

export function renderLensTabsHtml(activeId = POSITIONING_LENSES[0].id) {
  return POSITIONING_LENSES.map((lens, idx) => {
    const selected = lens.id === activeId;
    return `            <button
              id="lens-tab-${lens.id}"
              type="button"
              class="lens-tab${selected ? " is-active" : ""}"
              data-lens="${lens.id}"
              data-lens-idx="${idx}"
              role="tab"
              aria-selected="${selected ? "true" : "false"}"
              aria-controls="lens-panel"
              tabindex="${selected ? "0" : "-1"}"
            >
              <span class="lens-tab-num">${lens.num}</span>
              <span>${lens.tab}</span>
            </button>`;
  }).join("\n");
}

export function renderLensPanelHtml(activeId = POSITIONING_LENSES[0].id, animate = false) {
  const lens = POSITIONING_LENSES.find((item) => item.id === activeId) || POSITIONING_LENSES[0];
  const entriesHtml = lens.entries
    .map(
      (entry) => `            <div class="lens-entry${entry.isTenarm ? " is-tenarm" : ""}">
              <span class="lens-entry-label">${entry.label}</span>
              <p>${entry.value}</p>
            </div>`
    )
    .join("\n");

  return `          <div class="lens-panel-inner${animate ? " is-updating" : ""}">
            <h3 class="headline-serif lens-question">${lens.question}</h3>
            <div class="lens-entries">
${entriesHtml}
            </div>
          </div>`;
}

export function renderLensSrListHtml() {
  return POSITIONING_LENSES.map((lens) => {
    const items = lens.entries
      .map((entry) => `${entry.label}: ${entry.value}`)
      .join(" | ");
    return `            <li><strong>${lens.tab} — ${lens.question.replace(/<\/?em>/g, "")}</strong> ${items}</li>`;
  }).join("\n");
}
