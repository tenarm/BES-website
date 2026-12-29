import { COMPANY_CONTACT } from "../content/contact.mjs";
import { BES_FOOTER_CONFIG, COMPANY_FOOTER_CONFIG, LAST_MODIFIED, NAV_CONFIG, SITE_URL } from "../content/pages.mjs";
import { escapeAttr } from "./html.mjs";
import {
  renderBesHomeBands,
  renderClosingSection,
  renderDirectionsSection,
  renderFaqBand,
  renderHero,
  renderSubBand,
  renderSubHero,
  renderTenarmHomeBands,
} from "./sections.mjs";

export const STYLESHEET_FILES = [
  "fonts.css",
  "tokens.css",
  "base.css",
  "nav-footer.css",
  "sections/hero.css",
  "sections/directions.css",
  "sections/shift.css",
  "sections/platform-layers.css",
  "sections/brief.css",
  "sections/footer.css",
  "sections/subpage.css",
  "sections/pricing.css",
];

function buildJsonLd(page, canonical) {
  const orgId = `${SITE_URL}/#organization`;
  const softwareFeatureList =
    "CRM, Sales & Quoting, Procurement & Three-Way Matching, Multi-Warehouse Inventory, Finance & General Ledger Accounting, HR & Payroll, GST & India Pack Compliance, AI Operational Alerts";

  const organization = {
    "@type": "Organization",
    "@id": orgId,
    name: "TenArm",
    alternateName: ["TenArm BES", "TenArm ERP", "TenArm ERP Software", "TenArm Business Execution System"],
    url: `${SITE_URL}/`,
    telephone: COMPANY_CONTACT.phoneE164,
    areaServed: ["IN", COMPANY_CONTACT.city, COMPANY_CONTACT.region],
    address: {
      "@type": "PostalAddress",
      addressLocality: COMPANY_CONTACT.city,
      addressRegion: COMPANY_CONTACT.region,
      addressCountry: COMPANY_CONTACT.countryCode,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: COMPANY_CONTACT.phoneE164,
      contactType: "sales",
      areaServed: COMPANY_CONTACT.countryCode,
    },
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/brand/og-image.png`,
      width: 1200,
      height: 630,
    },
    sameAs: [COMPANY_FOOTER_CONFIG.linkedinUrl],
  };

  if (page.layout === "product") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        organization,
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: "TenArm",
          alternateName: "TenArm ERP & Business Software",
          description: page.description,
          publisher: { "@id": orgId },
        },
        {
          "@type": "SoftwareApplication",
          name: page.softwareAppName,
          alternateName: "TenArm ERP",
          applicationCategory: "BusinessApplication",
          applicationSubCategory: "ERP Software (Enterprise Resource Planning)",
          featureList: softwareFeatureList,
          operatingSystem: "Web",
          url: canonical,
          description: page.description,
          ...(page.keywords ? { keywords: page.keywords } : {}),
          publisher: { "@id": orgId },
        },
        {
          "@type": "FAQPage",
          mainEntity: page.faqs.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        },
      ],
    };
  }

  const crumbItems = [
    { "@type": "ListItem", position: 1, name: "TenArm", item: `${SITE_URL}/` },
  ];

  let pos = 2;
  if (page.parentCrumb) {
    const [parentHref, parentLabel] = page.parentCrumb;
    crumbItems.push({
      "@type": "ListItem",
      position: pos++,
      name: parentLabel,
      item: `${SITE_URL}${parentHref}`,
    });
  }

  crumbItems.push({
    "@type": "ListItem",
    position: pos,
    name: page.breadcrumbLabel,
    item: canonical,
  });

  const graph = [
    ...(page.layout === "company" ? [organization] : []),
    {
      "@type": page.layout === "company" ? "AboutPage" : "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: page.title,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbItems,
    },
  ];

  if (page.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: page.faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }

  if (page.softwareAppName) {
    graph.push({
      "@type": "SoftwareApplication",
      name: page.softwareAppName,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "ERP Software (Enterprise Resource Planning)",
      operatingSystem: "Web",
      url: canonical,
      description: page.description,
      ...(page.keywords ? { keywords: page.keywords } : {}),
      publisher: { "@id": orgId },
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

function renderNavLinks(items, activeKey) {
  return items
    .map((item) => {
      const attrs = item.key === activeKey ? ' class="is-active" aria-current="page"' : "";
      return `      <a href="${item.href}"${attrs}>${item.label}</a>`;
    })
    .join("\n");
}

function renderTopbar(page, basePath) {
  const nav = NAV_CONFIG[page.section] || NAV_CONFIG.bes;
  const brandHref = page.layout === "product" ? "#top" : nav.brandHref;
  const linksHtml = renderNavLinks(nav.items, page.navKey);
  const tagHtml = nav.productTag
    ? `\n      <a href="${brandHref}" class="topbar-product-tag" aria-label="TenArm ${nav.productTag}">${nav.productTag}</a>`
    : "";

  return `  <header class="topbar" id="topbar">
    <div class="topbar-brand-group">
      <a href="${brandHref}" class="topbar-logo" aria-label="${escapeAttr(nav.brandLabel)}">
        <img src="${basePath}/brand/TENARM_logo_light.svg" alt="TenArm" />
      </a>${tagHtml}
    </div>
    <nav class="topbar-nav" aria-label="Primary">
${linksHtml}
    </nav>
    <div class="topbar-actions">
      <a href="${nav.cta.href}" class="topbar-cta">${nav.cta.label}</a>
      <button type="button" class="topbar-menu-btn" id="menu-toggle" aria-expanded="false" aria-controls="mobile-nav" aria-label="Toggle menu">
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </button>
    </div>
  </header>

  <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile" hidden>
${linksHtml}
    <a href="${nav.cta.href}" class="mobile-nav-cta">${nav.cta.label}</a>
  </nav>`;
}

function renderFooter(page, basePath) {
  const config = page.section === "company" ? COMPANY_FOOTER_CONFIG : BES_FOOTER_CONFIG;
  const gridClass = config.columns.length === 4 ? "footer-nav-grid is-4col" : "footer-nav-grid";

  const columnsHtml = config.columns
    .map(
      (col) => `        <div>
          <span class="footer-col-title">${col.title}</span>
          <ul class="footer-links">
${col.links.map((link) => `            <li><a href="${link.href}">${link.label}</a></li>`).join("\n")}
          </ul>
        </div>`
    )
    .join("\n\n");

  return `  <footer class="site-footer" id="site-footer">
    <div class="footer-glow" id="footer-glow" aria-hidden="true"></div>
    <div class="wrap">
      <div class="footer-top">
        <div class="footer-brand">
          <img src="${basePath}/brand/TENARM_logo_dark.svg" alt="TenArm" />
          <p class="footer-tagline">${config.tagline}</p>
          <span class="footer-status"><i></i> ${config.statusText}</span>
        </div>

        <div class="footer-dispatch" aria-label="Direct contact and studio location">
          <div class="footer-dispatch-block">
            <span class="footer-col-title">Direct Line</span>
            <div class="footer-phone-row">
              <a class="footer-phone-link" href="${COMPANY_CONTACT.phoneHref}">${COMPANY_CONTACT.phoneDisplay}</a>
              <button
                type="button"
                class="copy-pill"
                data-copy-phone="${COMPANY_CONTACT.phoneDisplay}"
                aria-label="Copy phone number ${COMPANY_CONTACT.phoneDisplay}"
              >Copy</button>
            </div>
          </div>

          <div class="footer-dispatch-split">
            <div class="footer-dispatch-block">
              <span class="footer-col-title">Office · <span class="studio-clock" data-hyderabad-clock>${COMPANY_CONTACT.timeZoneLabel}</span></span>
              <p class="footer-office-city">${COMPANY_CONTACT.officeDisplay}</p>
              <span class="footer-office-coords">${COMPANY_CONTACT.coordinates}</span>
            </div>

            <div class="footer-dispatch-block">
              <span class="footer-col-title">Socials</span>
              <a class="footer-linkedin-badge" href="${config.linkedinUrl}" target="_blank" rel="noopener noreferrer">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="${gridClass}">
${columnsHtml}
      </div>

      <div class="footer-meta">
        <span>© <span id="footer-year">${config.copyrightYear}</span> TenArm. Software built to evolve with every organization.</span>
        <a class="footer-back-top" href="#top">Back to top ↑</a>
      </div>
    </div>

    <div class="footer-monument" aria-hidden="true">
      <div class="footer-monument-wordmark"></div>
    </div>
  </footer>`;
}

function renderMainContent(page, basePath) {
  if (page.layout === "product") {
    return `${renderHero(page.hero)}

${renderBesHomeBands(page)}

${renderFaqBand(page.faqs)}${page.closing ? `\n\n${renderClosingSection(page.closing)}` : ""}`;
  }

  if (page.layout === "company") {
    return `${renderHero(page.hero)}

${renderDirectionsSection()}

${renderTenarmHomeBands(page)}

${renderClosingSection(page.closing)}`;
  }

  return `${renderSubHero(page, basePath)}

${page.bands.map(renderSubBand).join("\n\n")}

${renderFaqBand(page.faqs)}${page.closing ? `\n\n${renderClosingSection(page.closing)}` : ""}`;
}

export function renderPage(page, { assetVersion = "" } = {}) {
  const depth = page.slug ? page.slug.split("/").filter(Boolean).length : 0;
  const basePath = depth === 0 ? "." : Array(depth).fill("..").join("/");
  const versionSuffix = assetVersion ? `?v=${assetVersion}` : "";
  const canonical = page.slug ? `${SITE_URL}/${page.slug}/` : `${SITE_URL}/`;

  const ldJson = JSON.stringify(buildJsonLd(page, canonical), null, 2).replace(/</g, "\\u003c");
  const keywordsTag = page.keywords
    ? `\n  <meta name="keywords" content="${escapeAttr(page.keywords)}" />`
    : "";
  const ogAltTag = page.ogImageAlt
    ? `\n  <meta property="og:image:alt" content="${escapeAttr(page.ogImageAlt)}" />`
    : "";
  const twitterDesc = page.twitterDescription || page.description;

  const jsModules = [
    "src/main.js",
    "src/core/nav.js",
    "src/core/reveal.js",
    "src/sections/workflowBrief.js",
    "src/sections/footer.js",
    "src/config.js",
    ...(page.layout === "company"
      ? ["src/sections/directions.js", "src/data/directions.js"]
      : []),
    ...(page.layout === "product"
      ? ["src/sections/platformTriggers.js", "src/data/platformTriggers.js"]
      : []),
    ...(page.navKey === "pricing"
      ? ["src/sections/pricing.js", "src/data/pricing.js"]
      : []),
  ];

  const importMapHtml = versionSuffix
    ? `\n  <script type="importmap">\n  ${JSON.stringify(
        {
          imports: Object.fromEntries(
            jsModules.map((mod) => [`${basePath}/${mod}`, `${basePath}/${mod}${versionSuffix}`])
          ),
        },
        null,
        2
      ).replace(/\n/g, "\n  ")}\n  </script>`
    : "";

  const modulePreloadsHtml = jsModules
    .map((mod) => `  <link rel="modulepreload" href="${basePath}/${mod}${versionSuffix}" />`)
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeAttr(page.title)}</title>
  <meta name="description" content="${escapeAttr(page.description)}" />${keywordsTag}
  <meta name="robots" content="index, follow" />
  <meta name="theme-color" content="#A60212" />
  <link rel="canonical" href="${canonical}" />
  <link rel="icon" type="image/svg+xml" href="${basePath}/brand/TENARM_Favicon.svg" />
  <link rel="apple-touch-icon" href="${basePath}/brand/og-image.png" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:site_name" content="TenArm" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:title" content="${escapeAttr(page.title)}" />
  <meta property="og:description" content="${escapeAttr(page.description)}" />
  <meta property="og:image" content="${SITE_URL}/brand/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />${ogAltTag}

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeAttr(page.title)}" />
  <meta name="twitter:description" content="${escapeAttr(twitterDesc)}" />
  <meta name="twitter:image" content="${SITE_URL}/brand/og-image.png" />

  <script type="application/ld+json">
  ${ldJson}
  </script>

  <link rel="preload" href="${basePath}/fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="preload" href="${basePath}/fonts/newsreader-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="preload" href="${basePath}/fonts/jetbrains-mono-latin.woff2" as="font" type="font/woff2" crossorigin />
  <script>document.documentElement.classList.add("js");</script>
  <link rel="stylesheet" href="${basePath}/styles/site.min.css${versionSuffix}" />${importMapHtml}
${modulePreloadsHtml}
</head>
<body>
  <div class="scroll-bar" id="scroll-bar" aria-hidden="true"></div>

${renderTopbar(page, basePath)}

  <main id="top">
${renderMainContent(page, basePath)}
  </main>

${renderFooter(page, basePath)}

  <script type="module" src="${basePath}/src/main.js${versionSuffix}"></script>
</body>
</html>
`;
}

export function renderSitemap(pages) {
  const urls = pages
    .map((page) => {
      const loc = page.slug ? `${SITE_URL}/${page.slug}/` : `${SITE_URL}/`;
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}
