import {
  DIRECTIONS,
  computeDirectionState,
  renderDirectionsRulerHtml,
  renderDirectionsSvgHtml,
} from "../data/directions.js";
import {
  PLATFORM_TRIGGERS,
  renderHeroDeckHtml,
  renderThreadPanelHtml,
  renderTriggerButtonsHtml,
} from "../data/platformTriggers.js";
import {
  DEFAULT_PRICING_STATE,
  POSITIONING_LENSES,
  describeSelection,
  renderFinancialBarsHtml,
  renderLensPanelHtml,
  renderLensSrListHtml,
  renderLensTabsHtml,
  renderPricingGroupsHtml,
} from "../data/pricing.js";
import { COMPANY_CONTACT } from "../content/contact.mjs";
import { escapeAttr } from "./html.mjs";

function renderDirectStudioLine({ compact = false } = {}) {
  const cls = compact ? "direct-line is-compact" : "direct-line";
  return `          <div class="${cls}">
            <div class="direct-line-item">
              <span class="direct-line-tag">Direct Line</span>
              <div class="direct-line-phone-row">
                <a class="direct-line-phone" href="${COMPANY_CONTACT.phoneHref}">${COMPANY_CONTACT.phoneDisplay}</a>
                <button
                  type="button"
                  class="copy-pill is-light"
                  data-copy-phone="${COMPANY_CONTACT.phoneDisplay}"
                  aria-label="Copy phone number ${COMPANY_CONTACT.phoneDisplay}"
                >Copy</button>
              </div>
            </div>

            <div class="direct-line-item">
              <span class="direct-line-tag">Office</span>
              <span class="direct-line-office">${COMPANY_CONTACT.officeDisplay}</span>
            </div>
          </div>`;
}

function renderBandHeader(band, { compact = false } = {}) {
  const compactClass = compact ? " is-compact" : "";
  const subHtml = band.sub ? `\n          <p>${band.sub}</p>` : "";
  return `        <div class="sub-band-head${compactClass}" data-reveal>
          <span class="kicker">${band.kicker}</span>
          <h2 class="headline-serif">${band.heading}</h2>${subHtml}`;
}

export function renderHero(hero) {
  if (hero.kind === "tenarm-home") {
    const linesHtml = hero.lines
      .map((line) => `            <span class="line"><span>${line}</span></span>`)
      .join("\n");

    const thesisHtml = hero.thesis
      .map(
        (item) => `            <article class="thesis-card${item.isTenarm ? " is-tenarm" : ""}">
              <span class="thesis-tag">${item.tag}</span>
              <h3>${item.title}</h3>
              <p>${item.body}</p>
            </article>`
      )
      .join("\n");

    return `    <section class="hero">
      <div class="wrap hero-split">
        <div class="hero-copy">
          <span class="kicker hero-kicker">${hero.kicker}</span>

          <h1 class="hero-title">
${linesHtml}
          </h1>

          <p class="hero-sub">
            ${hero.sub}
          </p>

          <div class="hero-cta-group">
            <a href="${hero.primaryCta.href}" class="btn-pill btn-crimson">${hero.primaryCta.label}</a>
            <a href="${hero.secondaryCta.href}" class="btn-pill btn-outline">${hero.secondaryCta.label}</a>
          </div>
        </div>

        <div class="hero-thesis-wrap">
          <div class="hero-thesis" role="region" aria-label="The TenArm worldview">
${thesisHtml}
          </div>
        </div>
      </div>
    </section>`;
  }

  if (hero.kind === "bes-home") {
    const linesHtml = hero.lines
      .map((line) => `            <span class="line"><span>${line}</span></span>`)
      .join("\n");

    return `    <section class="hero">
      <div class="wrap hero-split">
        <div class="hero-copy">
          <span class="kicker hero-kicker">${hero.kicker}</span>

          <h1 class="hero-title">
${linesHtml}
          </h1>

          <p class="hero-sub">
            ${hero.sub}
          </p>

          <div class="hero-cta-group">
            <a href="${hero.primaryCta.href}" class="btn-pill btn-crimson">${hero.primaryCta.label}</a>
            <a href="${hero.secondaryCta.href}" class="btn-pill btn-outline">${hero.secondaryCta.label}</a>
          </div>
        </div>

${renderHeroDeckHtml()}
      </div>
    </section>`;
  }

  return "";
}

export function renderSubHero(page, basePath) {
  const crumbParts = ['<a href="/">TenArm</a><span class="breadcrumb-sep" aria-hidden="true">/</span>'];
  if (page.parentCrumb) {
    const [parentHref, parentLabel] = page.parentCrumb;
    crumbParts.push(`<a href="${parentHref}">${parentLabel}</a><span class="breadcrumb-sep" aria-hidden="true">/</span>`);
  }
  crumbParts.push(`<span class="breadcrumb-current" aria-current="page">${page.breadcrumbLabel}</span>`);

  const hero = page.hero;
  const heroLeft = `        <div class="breadcrumb">${crumbParts.join("")}</div>
        <h1 class="headline-serif subhero-title">${hero.h1}</h1>
        <p class="subhero-lead">${hero.lead}</p>
        <div class="cta-row">
          <a href="${hero.primaryCta.href}" class="btn-pill btn-crimson">${hero.primaryCta.label}</a>
          <a href="${hero.secondaryCta.href}" class="btn-pill btn-outline">${hero.secondaryCta.label}</a>
        </div>`;

  const inner = hero.art
    ? `      <div class="wrap subhero-grid">
        <div>
${heroLeft}
        </div>
        <div class="subhero-art">
          <img src="${basePath}/${hero.art.file}" alt="${escapeAttr(hero.art.alt)}" width="1024" height="1024" decoding="async" fetchpriority="high" />
        </div>
      </div>`
    : `      <div class="wrap">
${heroLeft}
      </div>`;

  return `    <section class="subhero">
${inner}
    </section>`;
}

export function renderDirectionsSection() {
  const first = DIRECTIONS[0];
  const initialState = computeDirectionState(0, 0.8);
  const srItems = DIRECTIONS.map(
    (d) => `            <li><strong>${d.kicker}:</strong> ${d.title} — ${d.body}</li>`
  ).join("\n");

  return `    <section class="directions-section" id="directions" aria-label="TenArm 10 Guiding Principles">
      <div class="wrap">
        <div class="dir-stage" data-reveal>
          <div class="dir-controls">
            <div class="dir-ruler" id="dir-ruler" role="tablist" aria-label="TenArm Principles">
${renderDirectionsRulerHtml(0)}
            </div>
            <button id="dir-toggle-play" type="button" class="dir-toggle-play" aria-pressed="false">Pause</button>
          </div>

          <div class="dir-split">
            <div class="dir-copy" id="dir-panel" role="tabpanel" aria-labelledby="dir-tab-${first.num}">
              <div class="dir-kicker" id="dir-kicker">${first.kicker}</div>
              <h2 class="headline-serif dir-title" id="dir-title">${first.title}</h2>
              <p class="dir-body" id="dir-body">${first.body}</p>
            </div>

            <div class="dir-visual">
${renderDirectionsSvgHtml(initialState)}
            </div>
          </div>

          <ol class="sr-only">
${srItems}
          </ol>
        </div>
      </div>
    </section>`;
}

export function renderTenarmHomeBands(page) {
  const { vision, shift, besBridge } = page;

  const visionCardsHtml = vision.cards
    .map(
      (card) => `          <article class="vision-card">
            <span class="shift-tag">${card.tag}</span>
            <h3>${card.title}</h3>
            <p>${card.body}</p>
          </article>`
    )
    .join("\n");

  const shiftColsHtml = shift.columns
    .map((col) => {
      const cls = col.isTenarm ? "shift-col is-tenarm" : "shift-col";
      return `          <div class="${cls}">
            <span class="shift-tag">${col.tag}</span>
            <h3>${col.title}</h3>
            <p>
              ${col.body}
            </p>
          </div>`;
    })
    .join("\n\n");

  const bridgePointsHtml = besBridge.points
    .map(
      ([title, desc]) => `          <div class="bridge-point">
            <h3>${title}</h3>
            <p>${desc}</p>
          </div>`
    )
    .join("\n");

  return `    <section class="vision-section" id="vision">
      <div class="wrap">
        <div class="shift-statement" data-reveal>
          <span class="kicker">${vision.kicker}</span>
          <h2 class="headline-serif">
            ${vision.heading}
          </h2>
          <p>
            ${vision.sub}
          </p>
        </div>

        <div class="vision-grid" data-reveal>
${visionCardsHtml}
        </div>
      </div>
    </section>

    <section class="shift-section" id="shift">
      <div class="wrap">
        <div class="shift-statement" data-reveal>
          <span class="kicker">${shift.kicker}</span>
          <h2 class="headline-serif">
            ${shift.heading}
          </h2>
          <p>
            ${shift.sub}
          </p>
        </div>

        <div class="shift-contrast" data-reveal>
${shiftColsHtml}
        </div>
      </div>
    </section>

    <section class="platform-section" id="bes-spotlight">
      <div class="wrap">
        <div class="platform-head" data-reveal>
          <span class="kicker">${besBridge.kicker}</span>
          <h2 class="headline-serif platform-title">
            ${besBridge.heading}
          </h2>
          <p class="platform-lead">
            ${besBridge.lead}
          </p>
        </div>

        <div class="bridge-grid" data-reveal>
${bridgePointsHtml}
        </div>

        <div class="cta-row bridge-cta" data-reveal>
          <a href="${besBridge.primaryCta.href}" class="btn-pill btn-crimson">${besBridge.primaryCta.label}</a>
          <a href="${besBridge.secondaryCta.href}" class="btn-pill btn-outline-dark">${besBridge.secondaryCta.label}</a>
        </div>
      </div>
    </section>`;
}

export function renderBesHomeBands(page) {
  const { outcomes, moments, ease, foundation } = page;

  const outcomeCardsHtml = outcomes.items
    .map(
      (item) => `          <article class="outcome-card">
            <span class="ruled-item-num">${item.tag}</span>
            <h3>${item.title}</h3>
            <p>${item.body}</p>
          </article>`
    )
    .join("\n");

  const easeItemsHtml = ease.items
    .map(
      ([num, title, desc]) => `          <article class="ruled-item">
            <span class="ruled-item-num">${num}</span>
            <h3>${title}</h3>
            <p>${desc}</p>
          </article>`
    )
    .join("\n");

  const foundationRowsHtml = foundation.cards
    .map(
      ([href, title, desc, arrow]) => `          <a class="foundation-row" href="${href}">
            <span class="foundation-title">${title}</span>
            <p class="foundation-desc">${desc}</p>
            <span class="foundation-arrow">${arrow}</span>
          </a>`
    )
    .join("\n");

  return `    <section class="sub-band" id="outcomes">
      <div class="wrap">
        <div class="sub-band-head" data-reveal>
          <span class="kicker">${outcomes.kicker}</span>
          <h2 class="headline-serif">${outcomes.heading}</h2>
          <p>${outcomes.sub}</p>
        </div>

        <div class="outcomes-grid" data-reveal>
${outcomeCardsHtml}
        </div>
      </div>
    </section>

    <section class="platform-section" id="moments">
      <div class="wrap">
        <div class="platform-head" data-reveal>
          <span class="kicker">${moments.kicker}</span>
          <h2 class="headline-serif platform-title">
            ${moments.heading}
          </h2>
          <p class="platform-lead">
            ${moments.lead}
          </p>
        </div>

        <div class="triggers-layout" data-reveal>
          <div class="trigger-list" id="trigger-list" role="tablist" aria-label="Business moments">${renderTriggerButtonsHtml(PLATFORM_TRIGGERS[0].id)}</div>
          <div class="thread-panel" id="thread-panel" role="tabpanel" aria-labelledby="trigger-tab-${PLATFORM_TRIGGERS[0].id}">${renderThreadPanelHtml(PLATFORM_TRIGGERS[0].id, false)}</div>
        </div>

        <p class="domains-whisper" data-reveal>
          ${moments.domainsPrefix}
          <a class="domains-link" href="${moments.domainsLink.href}">${moments.domainsLink.label}</a>
        </p>
      </div>
    </section>

    <section class="sub-band" id="ease">
      <div class="wrap">
        <div class="sub-band-head" data-reveal>
          <span class="kicker">${ease.kicker}</span>
          <h2 class="headline-serif">${ease.heading}</h2>
          <p>${ease.sub}</p>
        </div>

        <div class="ruled-grid-3" data-reveal>
${easeItemsHtml}
        </div>
      </div>
    </section>

    <section class="sub-band is-dark" id="foundation">
      <div class="wrap">
        <div class="sub-band-head" data-reveal>
          <span class="kicker">${foundation.kicker}</span>
          <h2 class="headline-serif">${foundation.heading}</h2>
          <p>${foundation.lead}</p>
        </div>

        <div class="foundation-index" data-reveal>
${foundationRowsHtml}
        </div>
      </div>
    </section>`;
}

export function renderSubBand(band) {
  const bandClass = band.dark ? "sub-band is-dark" : "sub-band";

  if (band.type === "workflow") {
    const stepsHtml = band.steps
      .map(
        ([num, title, desc]) => `          <div class="workflow-step">
            <span class="workflow-step-num">${num}</span>
            <h3>${title}</h3>
            <p>${desc}</p>
          </div>`
      )
      .join("\n");

    return `    <section class="${bandClass}">
      <div class="wrap">
${renderBandHeader(band)}
        </div>

        <div class="workflow-ribbon" data-reveal>
${stepsHtml}
        </div>
      </div>
    </section>`;
  }

  if (band.type === "ruled") {
    const gridClass = band.columns === 2 ? "ruled-grid-2" : "ruled-grid-3";
    const itemsHtml = band.items
      .map(
        ([num, title, desc]) => `          <article class="ruled-item">
            <span class="ruled-item-num">${num}</span>
            <h3>${title}</h3>
            <p>${desc}</p>
          </article>`
      )
      .join("\n");

    return `    <section class="${bandClass}">
      <div class="wrap">
${renderBandHeader(band)}
        </div>

        <div class="${gridClass}" data-reveal>
${itemsHtml}
        </div>
      </div>
    </section>`;
  }

  if (band.type === "moduleIndex") {
    const rowsHtml = band.rows
      .map(
        ([href, title, desc, arrow]) => `          <a class="module-index-row" href="${href}">
            <span class="module-index-title">${title}</span>
            <p class="module-index-desc">${desc}</p>
            <span class="module-index-arrow">${arrow}</span>
          </a>`
      )
      .join("\n");

    return `    <section class="${bandClass}">
      <div class="wrap">
${renderBandHeader(band)}
        </div>

        <div class="module-index" data-reveal>
${rowsHtml}
        </div>
      </div>
    </section>`;
  }

  if (band.type === "quoteRequest") {
    const initial = describeSelection(DEFAULT_PRICING_STATE);
    const idAttr = band.id ? ` id="${band.id}"` : "";
    return `    <section class="${bandClass}"${idAttr}>
      <div class="wrap">
${renderBandHeader(band)}
        </div>

        <div class="quote-builder-shell" id="quote-builder" data-reveal>
          <div class="ledger-controls">
${renderPricingGroupsHtml(DEFAULT_PRICING_STATE)}
            <div class="quote-summary" aria-live="polite">
              <span class="quote-summary-tag">Selected setup</span>
              <strong id="quote-summary-line">${initial.line}</strong>
              <p id="quote-summary-hint">${initial.hint}</p>
            </div>
${renderDirectStudioLine({ compact: true })}
          </div>

          <div class="brief-box quote-form-box">
            <form class="brief-form" id="brief-form" data-selection-context="${escapeAttr(initial.context)}">
              <input class="brief-honeypot" id="brief-hp" name="website_url" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" />
              <div>
                <label class="field-label" for="brief-org">Name &amp; Company</label>
                <input class="field-control" id="brief-org" name="org" type="text" placeholder="Your name · Company" required />
              </div>
              <div class="field-row">
                <div>
                  <label class="field-label" for="brief-contact">Email</label>
                  <input class="field-control" id="brief-contact" name="contact" type="email" autocomplete="email" placeholder="you@company.com" required />
                </div>
                <div>
                  <label class="field-label" for="brief-phone">Phone <span class="field-optional">(optional)</span></label>
                  <input class="field-control" id="brief-phone" name="phone" type="tel" autocomplete="tel" placeholder="+91 98765 43210" aria-describedby="brief-phone-hint" />
                  <span class="field-hint" id="brief-phone-hint">Suggested for faster communication.</span>
                </div>
              </div>
              <div>
                <label class="field-label" for="brief-note">${band.noteLabel}</label>
                <textarea class="field-control" id="brief-note" name="note" placeholder="${escapeAttr(band.notePlaceholder)}"></textarea>
              </div>
              <p class="brief-error" id="brief-error" role="alert"></p>
              <button class="btn-pill btn-crimson" id="brief-submit" type="submit">${band.submitLabel}</button>
              <p class="quote-form-whisper">We reply with a clear quote and a time to preview your workflow—no pushy sales calls.</p>
            </form>

            <div class="brief-done" id="brief-done" aria-live="polite">
              <span class="kicker">Received</span>
              <h3>We’ll share your quote shortly.</h3>
              <p class="brief-done-copy" id="brief-done-copy"></p>
              <button class="btn-pill btn-outline" id="brief-reset" type="button">Update details</button>
            </div>
          </div>
        </div>
      </div>
    </section>`;
  }

  if (band.type === "financialCompare") {
    const idAttr = band.id ? ` id="${band.id}"` : "";
    return `    <section class="${bandClass}"${idAttr}>
      <div class="wrap">
${renderBandHeader(band)}
        </div>

${renderFinancialBarsHtml()}
        <p class="fin-footnote" data-reveal>${band.footnote}</p>
      </div>
    </section>`;
  }

  if (band.type === "positioningLens") {
    const first = POSITIONING_LENSES[0];
    return `    <section class="${bandClass}">
      <div class="wrap">
${renderBandHeader(band)}
        </div>

        <div class="lens-stage" data-reveal>
          <div class="lens-tabs" id="lens-tabs" role="tablist" aria-label="Comparison perspectives">
${renderLensTabsHtml(first.id)}
          </div>
          <div class="lens-panel" id="lens-panel" role="tabpanel" aria-labelledby="lens-tab-${first.id}">
${renderLensPanelHtml(first.id, false)}
          </div>
          <ol class="sr-only">
${renderLensSrListHtml()}
          </ol>
        </div>
      </div>
    </section>`;
  }

  if (band.type === "compare") {
    const colCount = band.headers.length;
    const colsClass = colCount === 3 ? "" : ` is-cols-${colCount}`;
    const lastIdx = colCount - 1;

    const headHtml = band.headers
      .map((header, idx) => {
        const cls = idx === lastIdx ? ' class="is-tenarm-cell"' : "";
        return `            <span${cls}>${header}</span>`;
      })
      .join("\n");

    const rowsHtml = band.rows
      .map((cells) => {
        const cellsHtml = cells
          .map((cell, idx) => {
            if (idx === 0) return `            <strong>${cell}</strong>`;
            const cls = idx === lastIdx ? ' class="is-tenarm-cell"' : "";
            const label = escapeAttr(band.headers[idx]);
            return `            <span${cls} data-label="${label}">${cell}</span>`;
          })
          .join("\n");
        return `          <div class="compare-row${colsClass}">\n${cellsHtml}\n          </div>`;
      })
      .join("\n");

    return `    <section class="${bandClass}">
      <div class="wrap">
${renderBandHeader(band)}
        </div>

        <div class="compare-matrix${colsClass}" data-reveal>
          <div class="compare-row is-head${colsClass}">
${headHtml}
          </div>
${rowsHtml}
        </div>
      </div>
    </section>`;
  }

  if (band.type === "connected") {
    const linksHtml = band.links
      .map(([href, label]) => `            <a class="connected-link" href="${href}">${label}</a>`)
      .join("\n");

    return `    <section class="${bandClass}">
      <div class="wrap">
${renderBandHeader(band, { compact: true })}
          <div class="connected-links">
${linksHtml}
          </div>
        </div>
      </div>
    </section>`;
  }

  throw new Error(`Unknown sub-band type: ${band.type}`);
}

export function renderFaqBand(faqs) {
  const faqRows = faqs
    .map(
      ([question, answer]) => `          <div class="faq-row">
            <h3>${question}</h3>
            <p>${answer}</p>
          </div>`
    )
    .join("\n");

  return `    <section class="sub-band">
      <div class="wrap">
        <div class="sub-band-head" data-reveal>
          <span class="kicker">Before You Switch</span>
          <h2 class="headline-serif">Straight answers.</h2>
        </div>

        <div class="faq-list" data-reveal>
${faqRows}
        </div>
      </div>
    </section>`;
}

export function renderClosingSection(closing) {
  const stepsHtml = closing.steps?.length
    ? `

          <div class="start-steps">
${closing.steps
  .map(
    (step) => `            <div class="start-step">
              <strong>${step.title}</strong>
              <span>${step.copy}</span>
            </div>`
  )
  .join("\n")}
          </div>`
    : "";

  return `    <section class="closing-section" id="start">
      <div class="wrap closing-grid">
        <div data-reveal>
          <span class="kicker">${closing.kicker}</span>
          <h2 class="headline-serif closing-title">${closing.heading}</h2>
          <p class="closing-copy">${closing.copy}</p>${stepsHtml}
${renderDirectStudioLine()}
        </div>

        <div class="brief-box" data-reveal>
          <form class="brief-form" id="brief-form">
            <input class="brief-honeypot" id="brief-hp" name="website_url" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <div>
              <label class="field-label" for="brief-org">Name &amp; Company</label>
              <input class="field-control" id="brief-org" name="org" type="text" placeholder="Your name · Company" required />
            </div>
            <div class="field-row">
              <div>
                <label class="field-label" for="brief-contact">Email</label>
                <input class="field-control" id="brief-contact" name="contact" type="email" autocomplete="email" placeholder="you@company.com" required />
              </div>
              <div>
                <label class="field-label" for="brief-phone">Phone <span class="field-optional">(optional)</span></label>
                <input class="field-control" id="brief-phone" name="phone" type="tel" autocomplete="tel" placeholder="+91 98765 43210" aria-describedby="brief-phone-hint" />
                <span class="field-hint" id="brief-phone-hint">Suggested for faster communication.</span>
              </div>
            </div>
            <div>
              <label class="field-label" for="brief-note">${closing.noteLabel}</label>
              <textarea class="field-control" id="brief-note" name="note" placeholder="${escapeAttr(closing.notePlaceholder)}"></textarea>
            </div>
            <p class="brief-error" id="brief-error" role="alert"></p>
            <button class="btn-pill btn-crimson" id="brief-submit" type="submit">See My Workflow Live</button>
          </form>

          <div class="brief-done" id="brief-done" aria-live="polite">
            <span class="kicker">Received</span>
            <h3>We’ll prepare your preview.</h3>
            <p class="brief-done-copy" id="brief-done-copy"></p>
            <button class="btn-pill btn-outline" id="brief-reset" type="button">Edit note</button>
          </div>
        </div>
      </div>
    </section>`;
}
