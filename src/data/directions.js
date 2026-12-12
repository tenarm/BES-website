export const DIRECTIONS = [
  {
    num: "01",
    shortLabel: "Adapt to your business",
    kicker: "Direction 01 — Adapt To Your Business",
    title: "Your business. Your rules.",
    body: "Your processes, your priorities, your way of working. Software shaped around your business, not the other way around.",
  },
  {
    num: "02",
    shortLabel: "Connect everything",
    kicker: "Direction 02 — Connect Everything",
    title: "Everything connected.",
    body: "Bring people, processes, information, and operations into one connected environment.",
  },
  {
    num: "03",
    shortLabel: "Simplify complexity",
    kicker: "Direction 03 — Simplify Complexity",
    title: "Complexity, made simple.",
    body: "Turn fragmented workflows and complicated operations into clear, manageable experiences.",
  },
  {
    num: "04",
    shortLabel: "Automate the work",
    kicker: "Direction 04 — Automate The Work",
    title: "Let work move.",
    body: "Automate repetitive tasks, routine decisions, and operational processes to reduce unnecessary effort.",
  },
  {
    num: "05",
    shortLabel: "Empower your people",
    kicker: "Direction 05 — Empower Your People",
    title: "Better tools. Better work.",
    body: "Give people the tools, visibility, and context they need to do their best work.",
  },
  {
    num: "06",
    shortLabel: "Make information useful",
    kicker: "Direction 06 — Make Information Useful",
    title: "Turn information into clarity.",
    body: "Transform business information into useful insights, visibility, and better decisions.",
  },
  {
    num: "07",
    shortLabel: "Stay in control",
    kicker: "Direction 07 — Stay In Control",
    title: "Know what is happening.",
    body: "Create consistent, transparent processes with visibility and accountability across your operations.",
  },
  {
    num: "08",
    shortLabel: "Evolve continuously",
    kicker: "Direction 08 — Evolve Continuously",
    title: "Change without starting over.",
    body: "Adapt workflows, capabilities, and applications as your business evolves.",
  },
  {
    num: "09",
    shortLabel: "Scale with confidence",
    kicker: "Direction 09 — Scale With Confidence",
    title: "Grow without outgrowing your system.",
    body: "Expand your operations without allowing complexity to grow faster than your business.",
  },
  {
    num: "10",
    shortLabel: "Build what comes next",
    kicker: "Direction 10 — Build What Comes Next",
    title: "Your possibilities are not predefined.",
    body: "Extend the platform with new applications and capabilities instead of starting over whenever your needs change.",
  },
];

/**
 * Compute target coordinates for 10 persistent nodes, 10 bezier lines, center hub,
 * boundary rings, and automation pulse bead for any Direction (0..9) at time tSec.
 */
export function computeDirectionState(index, tSec) {
  const nodes = [];
  const lines = [];
  let hub = { x: 160, y: 100, r: 5, op: 0 };
  let ringOuter = { r: 68, op: 0 };
  let ringInner = { r: 32, op: 0 };
  let pulse = { x: 160, y: 100, op: 0 };

  const w = (phase, speed = 1.1) => Math.sin(tSec * speed + phase);

  if (index === 0) {
    const flex = (Math.sin(tSec * 1.4) + 1) * 0.5;
    for (let i = 0; i < 10; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const rigidX = 48 + col * 56;
      const rigidY = 66 + row * 68;
      const waveY = 100 + Math.sin(col * 1.15 + tSec * 1.6 + row * 1.8) * (24 + row * 10);
      const x = rigidX + flex * (row === 1 ? 10 : 0);
      const y = rigidY * (1 - flex * 0.65) + waveY * (flex * 0.65);
      nodes.push({ x, y, r: row === 0 ? 4.5 : 4, halo: row === 0 && col === 2 ? 1 : 0, crimson: col === 2 });
    }
    for (let i = 0; i < 10; i++) {
      const next = i % 5 < 4 ? i + 1 : i;
      lines.push({
        x1: nodes[i].x,
        y1: nodes[i].y,
        cx: (nodes[i].x + nodes[next].x) / 2,
        cy: (nodes[i].y + nodes[next].y) / 2 + (i < 5 ? -14 : 14) * flex,
        x2: nodes[next].x,
        y2: nodes[next].y,
        op: i % 5 < 4 ? 0.55 : 0,
        crimson: i === 2 || i === 1,
      });
    }
  } else if (index === 1) {
    hub = { x: 160, y: 100, r: 5.5, op: 1 };
    const pts = [
      [75, 42], [140, 32], [222, 42], [268, 86], [248, 152],
      [184, 172], [116, 168], [60, 138], [52, 86], [198, 108],
    ];
    const linkProgress = 0.35 + 0.65 * ((Math.sin(tSec * 1.1) + 1) * 0.5);
    for (let i = 0; i < 10; i++) {
      const nx = pts[i][0] + w(i, 0.8) * 3;
      const ny = pts[i][1] + w(i + 2, 0.7) * 3;
      nodes.push({ x: nx, y: ny, r: 4.5, halo: i % 3 === 0 ? 0.8 : 0, crimson: i % 2 === 0 });
      const ex = 160 + (nx - 160) * linkProgress;
      const ey = 100 + (ny - 100) * linkProgress;
      lines.push({ x1: 160, y1: 100, cx: (160 + ex) / 2, cy: (100 + ey) / 2, x2: ex, y2: ey, op: 0.45, crimson: i % 2 === 0 });
    }
    ringInner = { r: 34, op: 0.22 };
  } else if (index === 2) {
    const settle = (Math.sin(tSec * 1.15) + 1) * 0.5;
    const spread = 1 - settle * 0.82;
    for (let i = 0; i < 10; i++) {
      const x = 38 + i * 27;
      const scatterY = 100 + (i % 2 === 0 ? -1 : 1) * (34 + (i % 3) * 14) * spread;
      nodes.push({ x, y: scatterY, r: i % 3 === 0 ? 4.8 : 3.5, halo: settle > 0.7 && i === 4 ? 0.9 : 0, crimson: settle > 0.5 && i % 2 === 0 });
    }
    for (let i = 0; i < 9; i++) {
      lines.push({
        x1: nodes[i].x,
        y1: nodes[i].y,
        cx: (nodes[i].x + nodes[i + 1].x) / 2,
        cy: (nodes[i].y + nodes[i + 1].y) / 2,
        x2: nodes[i + 1].x,
        y2: nodes[i + 1].y,
        op: 0.65,
        crimson: settle > 0.55,
      });
    }
    lines.push({ x1: 38, y1: 100, cx: 160, cy: 100, x2: 281, y2: 100, op: settle * 0.5, crimson: true });
  } else if (index === 3) {
    const steps = [
      [48, 100], [104, 100], [160, 100], [216, 100], [272, 100],
      [76, 62], [132, 138], [188, 62], [244, 138], [160, 100],
    ];
    const prog = (tSec * 0.42) % 1;
    const px = 48 + prog * (272 - 48);
    pulse = { x: px, y: 100, op: 1 };
    for (let i = 0; i < 10; i++) {
      const active = i < 5 && Math.abs(steps[i][0] - px) < 28;
      nodes.push({ x: steps[i][0], y: steps[i][1], r: i < 5 ? (active ? 6 : 4.5) : 3, halo: active ? 1 : 0, crimson: active || i < 5 });
    }
    for (let i = 0; i < 4; i++) {
      lines.push({ x1: steps[i][0], y1: 100, cx: (steps[i][0] + steps[i + 1][0]) / 2, cy: 100, x2: steps[i + 1][0], y2: 100, op: 0.85, crimson: true });
    }
    for (let i = 5; i < 10; i++) {
      const baseIdx = Math.min(4, i - 5);
      lines.push({ x1: steps[i][0], y1: steps[i][1], cx: steps[i][0], cy: 100, x2: steps[baseIdx][0], y2: 100, op: 0.25, crimson: false });
    }
    lines.push({ x1: 48, y1: 100, cx: 160, cy: 76, x2: 272, y2: 100, op: 0.14, crimson: false });
  } else if (index === 4) {
    hub = { x: 160, y: 100, r: 6, op: 1 };
    ringInner = { r: 30, op: 0.35 };
    ringOuter = { r: 74, op: 0.22 };
    const roleAngles = [0, 72, 144, 216, 288];
    for (let i = 0; i < 10; i++) {
      const isOuter = i < 5;
      const r = isOuter ? 74 : 40;
      const a = ((roleAngles[i % 5] + (isOuter ? tSec * 12 : -tSec * 8)) * Math.PI) / 180;
      const x = 160 + r * Math.cos(a);
      const y = 100 + r * Math.sin(a) * 0.86;
      nodes.push({ x, y, r: isOuter ? 5.2 : 3.5, halo: isOuter ? 0.55 : 0, crimson: isOuter });
      lines.push({ x1: 160, y1: 100, cx: (160 + x) / 2, cy: (100 + y) / 2, x2: x, y2: y, op: isOuter ? 0.48 : 0.22, crimson: isOuter });
    }
  } else if (index === 5) {
    const align = (Math.sin(tSec * 1.1) + 1) * 0.5;
    const messy = [
      [42, 34], [278, 162], [118, 174], [220, 38], [76, 126],
      [258, 72], [148, 30], [56, 168], [192, 160], [288, 118],
    ];
    for (let i = 0; i < 10; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const gx = 72 + col * 44;
      const gy = 76 + row * 48;
      const x = messy[i][0] * (1 - align) + gx * align;
      const y = messy[i][1] * (1 - align) + gy * align;
      nodes.push({ x, y, r: 4.5, halo: align > 0.75 && i === 2 ? 0.8 : 0, crimson: row === 0 });
      if (col < 4) {
        const nx = messy[i + 1][0] * (1 - align) + (72 + (col + 1) * 44) * align;
        const ny = messy[i + 1][1] * (1 - align) + gy * align;
        lines.push({ x1: x, y1: y, cx: (x + nx) / 2, cy: (y + ny) / 2, x2: nx, y2: ny, op: align * 0.55, crimson: row === 0 });
      } else {
        lines.push({ x1: x, y1: y, cx: x, cy: y, x2: x, y2: y, op: 0, crimson: false });
      }
    }
  } else if (index === 6) {
    hub = { x: 160, y: 100, r: 5.5, op: 1 };
    ringOuter = { r: 72, op: 0.35 };
    const traceIdx = Math.floor(tSec * 2.2) % 10;
    for (let i = 0; i < 10; i++) {
      const a = ((i * 36 - 90) * Math.PI) / 180;
      const x = 160 + 72 * Math.cos(a);
      const y = 100 + 72 * Math.sin(a) * 0.9;
      const lit = i === traceIdx || i === (traceIdx + 9) % 10;
      nodes.push({ x, y, r: lit ? 5.8 : 4, halo: lit ? 1 : 0.25, crimson: true });
      lines.push({ x1: 160, y1: 100, cx: (160 + x) / 2, cy: (100 + y) / 2, x2: x, y2: y, op: lit ? 0.9 : 0.22, crimson: true });
    }
    const aP = ((traceIdx * 36 - 90) * Math.PI) / 180;
    pulse = { x: 160 + 72 * Math.cos(aP), y: 100 + 72 * Math.sin(aP) * 0.9, op: 1 };
  } else if (index === 7) {
    hub = { x: 160, y: 100, r: 6.5, op: 1 };
    ringInner = { r: 22, op: 0.45 };
    for (let i = 0; i < 10; i++) {
      const side = i < 5 ? -1 : 1;
      const slot = i % 5;
      const morph = Math.sin(tSec * 1.35 + slot * 0.7);
      const angle = (-65 + slot * 32 + morph * 14) * (Math.PI / 180);
      const dist = 62 + morph * 16;
      const x = 160 + side * dist * Math.cos(angle);
      const y = 100 + dist * Math.sin(angle);
      nodes.push({ x, y, r: 4.5, halo: 0.35, crimson: slot === 2 });
      lines.push({
        x1: 160,
        y1: 100,
        cx: 160 + side * 24,
        cy: 100 + (y - 100) * 0.25,
        x2: x,
        y2: y,
        op: 0.65,
        crimson: slot === 2 || slot === 1,
      });
    }
  } else if (index === 8) {
    const grow = 0.62 + 0.38 * ((Math.sin(tSec * 1.1) + 1) * 0.5);
    hub = { x: 160, y: 100, r: 6, op: 1 };
    ringInner = { r: 34 * grow, op: 0.4 };
    ringOuter = { r: 84 * grow, op: 0.3 };
    for (let i = 0; i < 10; i++) {
      const a = ((i * 36 - 90) * Math.PI) / 180;
      const r = 84 * grow;
      const x = 160 + r * Math.cos(a);
      const y = 100 + r * Math.sin(a) * 0.92;
      nodes.push({ x, y, r: 3.8 + grow * 1.5, halo: 0.45, crimson: true });
      lines.push({ x1: 160, y1: 100, cx: (160 + x) / 2, cy: (100 + y) / 2, x2: x, y2: y, op: 0.6, crimson: i % 2 === 0 });
    }
  } else {
    hub = { x: 160, y: 100, r: 5.5, op: 1 };
    ringOuter = { r: 54, op: 0.42 };
    const extend = (Math.sin(tSec * 1.2) + 1) * 0.5;
    for (let i = 0; i < 10; i++) {
      const a = ((i * 36 - 90) * Math.PI) / 180;
      const isSprout = i === 1 || i === 3 || i === 7 || i === 9;
      const r = isSprout ? 54 + 34 * extend : 54;
      const x = 160 + r * Math.cos(a);
      const y = 100 + r * Math.sin(a) * 0.92;
      nodes.push({ x, y, r: isSprout ? 5.2 : 3.8, halo: isSprout ? extend : 0, crimson: isSprout });
      lines.push({
        x1: 160,
        y1: 100,
        cx: (160 + x) / 2,
        cy: (100 + y) / 2,
        x2: x,
        y2: y,
        op: isSprout ? 0.9 : 0.3,
        crimson: isSprout,
      });
    }
  }

  return { nodes, lines, hub, ringOuter, ringInner, pulse };
}

export function renderDirectionsRulerHtml(activeIdx = 0) {
  return DIRECTIONS.map((item, idx) => {
    const selected = idx === activeIdx;
    return `            <button
              id="dir-tab-${item.num}"
              type="button"
              class="dir-step-btn${selected ? " is-active" : ""}"
              data-dir-idx="${idx}"
              role="tab"
              aria-selected="${selected}"
              aria-controls="dir-panel"
              tabindex="${selected ? "0" : "-1"}"
              aria-label="${item.num}: ${item.shortLabel}"
            >${item.num}</button>`;
  }).join("\n");
}

export function renderDirectionsSvgHtml(state = computeDirectionState(0, 0.8)) {
  const pathsHtml = state.lines
    .map((l, i) => {
      const stroke = l.crimson ? "#a60212" : "currentColor";
      const width = l.crimson ? "1.6" : "1.1";
      const d = `M ${l.x1.toFixed(1)} ${l.y1.toFixed(1)} Q ${l.cx.toFixed(1)} ${l.cy.toFixed(1)} ${l.x2.toFixed(1)} ${l.y2.toFixed(1)}`;
      return `              <path data-line-idx="${i}" fill="none" stroke-linecap="round" d="${d}" stroke="${stroke}" stroke-opacity="${l.op.toFixed(2)}" stroke-width="${width}" />`;
    })
    .join("\n");

  const nodesHtml = state.nodes
    .map((n, i) => {
      const fill = n.crimson ? "#a60212" : "currentColor";
      const fillOp = n.crimson ? "0.95" : "0.75";
      return `              <circle data-halo-idx="${i}" fill="none" stroke="#a60212" stroke-width="1" cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${(n.r + 5.5).toFixed(1)}" stroke-opacity="${(n.halo * 0.45).toFixed(2)}" />
              <circle data-dot-idx="${i}" cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.r.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" />`;
    })
    .join("\n");

  return `          <svg id="dir-canvas" viewBox="0 0 320 200" class="dir-svg" aria-hidden="true">
            <defs>
              <radialGradient id="dirCrimsonGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#a60212" stop-opacity="0.28" />
                <stop offset="100%" stop-color="#a60212" stop-opacity="0" />
              </radialGradient>
            </defs>

            <circle id="dir-ring-outer" cx="160" cy="100" r="${state.ringOuter.r.toFixed(1)}" fill="none" stroke="currentColor" stroke-opacity="${state.ringOuter.op.toFixed(2)}" stroke-width="1" stroke-dasharray="3 4" />
            <circle id="dir-ring-inner" cx="160" cy="100" r="${state.ringInner.r.toFixed(1)}" fill="none" stroke="#a60212" stroke-opacity="${state.ringInner.op.toFixed(2)}" stroke-width="1" />

            <g id="dir-lines">
${pathsHtml}
            </g>

            <circle id="dir-hub-glow" cx="${state.hub.x.toFixed(1)}" cy="${state.hub.y.toFixed(1)}" r="24" fill="url(#dirCrimsonGlow)" opacity="${state.hub.op.toFixed(2)}" />
            <circle id="dir-hub-dot" cx="${state.hub.x.toFixed(1)}" cy="${state.hub.y.toFixed(1)}" r="${state.hub.r.toFixed(1)}" fill="#a60212" opacity="${state.hub.op.toFixed(2)}" />

            <g id="dir-nodes">
${nodesHtml}
            </g>

            <circle id="dir-pulse-dot" cx="${state.pulse.x.toFixed(1)}" cy="${state.pulse.y.toFixed(1)}" r="4.5" fill="#a60212" opacity="${state.pulse.op.toFixed(2)}" />
          </svg>`;
}
