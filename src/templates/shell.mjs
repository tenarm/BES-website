import { FOOTER_CONFIG, LAST_MODIFIED, SITE_URL } from "../content/pages.mjs";
import { escapeAttr } from "./html.mjs";
import {
  renderClosingSection,
  renderDirectionsSection,
  renderFaqBand,
  renderHero,
  renderHomeBands,
  renderSubBand,
  renderSubHero,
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
          publisher: { "@id": `${SITE_URL}/#organization` },
        },
        {
          "@type": "SoftwareApplication",
          name: "TenArm Business Platform",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          url: `${SITE_URL}/`,
          description:
            "Custom business applications shaped around how your company operates, built on one unified platform.",
          publisher: { "@id": `${SITE_URL}/#organization` },
        },
      ],
    };
  }

  const crumbItems = [
    { "@type": "ListItem", position: 1, name: "TenArm", item: `${SITE_URL}/` },
  ];

  if (page.parentCrumb) {
    const [parentHref, parentLabel] = page.parentCrumb;
    crumbItems.push({
      "@type": "ListItem",
      position: 2,
      name: parentLabel,
      item: `${SITE_URL}${parentHref}`,
    });
    crumbItems.push({
      "@type": "ListItem",
      position: 3,
      name: page.breadcrumbLabel,
      item: canonical,
    });
  } else {
    crumbItems.push({
      "@type": "ListItem",
      position: 2,
      name: page.breadcrumbLabel,
      item: canonical,
    });
  }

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

function renderFooter(basePath) {
  const columnsHtml = FOOTER_CONFIG.columns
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
    <div class="wrap">
      <div class="footer-top">
        <div class="footer-brand">
          <img src="${basePath}/brand/TENARM_logo_dark.svg" alt="TenArm" />
          <p class="footer-tagline">${FOOTER_CONFIG.tagline}</p>
          <span class="footer-status"><i></i> ${FOOTER_CONFIG.statusText}</span>
        </div>

        <div class="footer-socials">
          <span class="footer-col-title">Socials</span>
          <ul class="footer-links">
            <li>
              <a class="footer-linkedin-badge" href="${FOOTER_CONFIG.linkedinUrl}" target="_blank" rel="noopener noreferrer">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-nav-grid">
${columnsHtml}
      </div>

      <div class="footer-meta">
        <span>© <span id="footer-year">${FOOTER_CONFIG.copyrightYear}</span> TenArm. Software built to evolve with every business.</span>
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
  const basePath = isHome ? "." : "..";
  const versionSuffix = assetVersion ? `?v=${assetVersion}` : "";
  const canonical = isHome ? `${SITE_URL}/` : `${SITE_URL}/${page.slug}/`;
  const logoHref = isHome ? "#top" : "/";
  const logoLabel = isHome ? "TenArm" : "TenArm Home";
  const shiftHref = isHome ? "#shift" : "/#shift";
  const platformHref = isHome ? "#platform" : "/#platform";

  const isModulesSection = page.slug === "modules" || page.parentCrumb?.[0] === "/modules/";
  const isIndustriesSection = page.slug === "industries" || page.parentCrumb?.[0] === "/industries/";
  const modulesLinkAttrs = isModulesSection
    ? ` class="is-active"${page.slug === "modules" ? ' aria-current="page"' : ""}`
    : "";
  const industriesLinkAttrs = isIndustriesSection
    ? ` class="is-active"${page.slug === "industries" ? ' aria-current="page"' : ""}`
    : "";

  const ldJson = JSON.stringify(buildJsonLd(page, canonical), null, 2).replace(/</g, "\\u003c");
  const ogAltTag = page.ogImageAlt
    ? `\n  <meta property="og:image:alt" content="${escapeAttr(page.ogImageAlt)}" />`
    : "";
  const twitterDesc = page.twitterDescription || page.description;

  const mainHtml = isHome
    ? `${renderHero(page.hero, basePath)}

${renderDirectionsSection()}

${renderHomeBands(page)}

${renderClosingSection(page.closing)}`
    : `${renderSubHero(page, basePath)}

${page.bands.map(renderSubBand).join("\n\n")}

${renderFaqBand(page.faqs)}

${renderClosingSection(page.closing)}`;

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

  <header class="topbar" id="topbar">
    <a href="${logoHref}" class="topbar-logo" aria-label="${escapeAttr(logoLabel)}">
      <img src="${basePath}/brand/TENARM_logo_light.svg" alt="TenArm" />
    </a>
    <nav class="topbar-nav" aria-label="Primary">
      <a href="${shiftHref}">Why TenArm</a>
      <a href="/modules/"${modulesLinkAttrs}>Modules</a>
      <a href="/industries/"${industriesLinkAttrs}>Industries</a>
      <a href="${platformHref}">The Platform</a>
    </nav>
    <a href="#start" class="topbar-cta">Talk With Us</a>
  </header>

  <main id="top">
${mainHtml}
  </main>

${renderFooter(basePath)}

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
