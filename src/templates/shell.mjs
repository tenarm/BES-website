import { BES_FOOTER_CONFIG, FOOTER_CONFIG, LAST_MODIFIED, SITE_URL } from "../content/pages.mjs";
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
];

function buildJsonLd(page, canonical) {
  if (!page.slug) {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "TenArm",
          url: `${SITE_URL}/`,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/brand/og-image.png`,
            width: 1200,
            height: 630,
          },
          sameAs: [FOOTER_CONFIG.linkedinUrl],
        },
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: "TenArm",
          description: page.description,
          publisher: { "@id": `${SITE_URL}/#organization` },
        },
      ],
    };
  }

  const crumbItems = [
    { "@type": "ListItem", position: 1, name: "TenArm", item: `${SITE_URL}/` },
  ];

  let pos = 2;
  if (page.section === "bes" && page.slug !== "bes") {
    crumbItems.push({
      "@type": "ListItem",
      position: pos++,
      name: "BES",
      item: `${SITE_URL}/bes/`,
    });
  }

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
    {
      "@type": "WebPage",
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
    {
      "@type": "FAQPage",
      mainEntity: page.faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];

  if (page.softwareAppName) {
    graph.push({
      "@type": "SoftwareApplication",
      name: page.softwareAppName,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: canonical,
      description: page.description,
      publisher: { "@id": `${SITE_URL}/#organization` },
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

function renderTopbar(page, basePath) {
  const isHome = !page.slug;
  const isBesHome = page.slug === "bes";
  const logoHref = isHome ? "#top" : "/";
  const logoLabel = isHome ? "TenArm" : "TenArm Home";

  if (page.section === "bes") {
    const isAiPage = page.slug === "bes/ai";
    const isModulesSection = page.slug === "bes/modules" || (page.parentCrumb?.[0] === "/bes/modules/" && !isAiPage);
    const isIndustriesSection = page.slug === "bes/industries" || page.parentCrumb?.[0] === "/bes/industries/";
    const outcomesHref = isBesHome ? "#outcomes" : "/bes/#outcomes";
    const besHref = isBesHome ? "#top" : "/bes/";

    const besAttrs = isBesHome ? ' class="is-active" aria-current="page"' : "";
    const aiAttrs = isAiPage ? ' class="is-active" aria-current="page"' : "";
    const modulesAttrs = isModulesSection
      ? ` class="is-active"${page.slug === "bes/modules" ? ' aria-current="page"' : ""}`
      : "";
    const industriesAttrs = isIndustriesSection
      ? ` class="is-active"${page.slug === "bes/industries" ? ' aria-current="page"' : ""}`
      : "";

    return `  <header class="topbar" id="topbar">
    <div class="topbar-brand-group">
      <a href="${logoHref}" class="topbar-logo" aria-label="${escapeAttr(logoLabel)}">
        <img src="${basePath}/brand/TENARM_logo_light.svg" alt="TenArm" />
      </a>
      <a href="${besHref}" class="topbar-product-tag" aria-label="TenArm BES Home">BES</a>
    </div>
    <nav class="topbar-nav" aria-label="Primary">
      <a href="${besHref}"${besAttrs}>BES Overview</a>
      <a href="${outcomesHref}"${isBesHome ? ' data-scroll-until="ease"' : ""}>What Changes</a>
      <a href="/bes/ai/"${aiAttrs}>TenArm AI</a>
      <a href="/bes/modules/"${modulesAttrs}>Modules</a>
      <a href="/bes/industries/"${industriesAttrs}>Industries</a>
    </nav>
    <a href="#start" class="topbar-cta">Preview Workflow</a>
  </header>`;
  }

  return `  <header class="topbar" id="topbar">
    <a href="${logoHref}" class="topbar-logo" aria-label="${escapeAttr(logoLabel)}">
      <img src="${basePath}/brand/TENARM_logo_light.svg" alt="TenArm" />
    </a>
    <nav class="topbar-nav" aria-label="Primary">
      <a href="#directions">10 Principles</a>
      <a href="#vision">Vision &amp; Mission</a>
      <a href="#shift" data-scroll-until="bes-spotlight">The Shift</a>
      <a href="/bes/" data-scroll-target="bes-spotlight">TenArm BES</a>
    </nav>
    <a href="#start" class="topbar-cta">Talk With Us</a>
  </header>`;
}

function renderFooter(page, basePath) {
  const isBes = page.section === "bes";
  const config = isBes ? BES_FOOTER_CONFIG : FOOTER_CONFIG;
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

        <div class="footer-socials">
          <span class="footer-col-title">Socials</span>
          <ul class="footer-links">
            <li>
              <a class="footer-linkedin-badge" href="${config.linkedinUrl}" target="_blank" rel="noopener noreferrer">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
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

export function renderPage(page, { assetVersion = "" } = {}) {
  const isHome = !page.slug;
  const isBesHome = page.slug === "bes";
  const depth = page.slug ? page.slug.split("/").filter(Boolean).length : 0;
  const basePath = depth === 0 ? "." : Array(depth).fill("..").join("/");
  const versionSuffix = assetVersion ? `?v=${assetVersion}` : "";
  const canonical = isHome ? `${SITE_URL}/` : `${SITE_URL}/${page.slug}/`;

  const ldJson = JSON.stringify(buildJsonLd(page, canonical), null, 2).replace(/</g, "\\u003c");
  const ogAltTag = page.ogImageAlt
    ? `\n  <meta property="og:image:alt" content="${escapeAttr(page.ogImageAlt)}" />`
    : "";
  const twitterDesc = page.twitterDescription || page.description;

  let mainHtml = "";
  if (isHome) {
    mainHtml = `${renderHero(page.hero)}

${renderDirectionsSection()}

${renderTenarmHomeBands(page)}

${renderClosingSection(page.closing)}`;
  } else if (isBesHome) {
    mainHtml = `${renderHero(page.hero)}

${renderBesHomeBands(page)}

${renderFaqBand(page.faqs)}

${renderClosingSection(page.closing)}`;
  } else {
    mainHtml = `${renderSubHero(page, basePath)}

${page.bands.map(renderSubBand).join("\n\n")}

${renderFaqBand(page.faqs)}

${renderClosingSection(page.closing)}`;
  }

  const preloadModules = [
    `${basePath}/src/core/nav.js`,
    `${basePath}/src/core/reveal.js`,
    `${basePath}/src/sections/workflowBrief.js`,
    `${basePath}/src/sections/footer.js`,
    `${basePath}/src/config.js`,
    ...(isHome
      ? [
          `${basePath}/src/sections/directions.js`,
          `${basePath}/src/data/directions.js`,
        ]
      : []),
    ...(isBesHome
      ? [
          `${basePath}/src/sections/platformTriggers.js`,
          `${basePath}/src/data/platformTriggers.js`,
        ]
      : []),
  ];

  const modulePreloadsHtml = [
    `  <link rel="modulepreload" href="${basePath}/src/main.js${versionSuffix}" />`,
    ...preloadModules.map((href) => `  <link rel="modulepreload" href="${href}" />`),
  ].join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeAttr(page.title)}</title>
  <meta name="description" content="${escapeAttr(page.description)}" />
  <meta name="robots" content="index, follow" />
  <meta name="theme-color" content="#A60212" />
  <link rel="canonical" href="${canonical}" />
  <link rel="icon" type="image/svg+xml" href="${basePath}/brand/TENARM_Favicon.svg" />
  <link rel="apple-touch-icon" href="${basePath}/brand/og-image.png" />

  <meta property="og:type" content="website" />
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

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400..500;1,6..72,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
    rel="stylesheet"
  />
  <script>document.documentElement.classList.add("js");</script>
  <link rel="stylesheet" href="${basePath}/styles/site.min.css${versionSuffix}" />
${modulePreloadsHtml}
</head>
<body>
  <div class="scroll-bar" id="scroll-bar" aria-hidden="true"></div>

${renderTopbar(page, basePath)}

  <main id="top">
${mainHtml}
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
