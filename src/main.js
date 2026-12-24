import { initNavAndScrollBar } from "./core/nav.js";
import { initReveals } from "./core/reveal.js";
import { initWorkflowBrief } from "./sections/workflowBrief.js";
import { initFooter } from "./sections/footer.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavAndScrollBar();
  initReveals();
  initWorkflowBrief();
  initFooter();

  if (document.getElementById("directions")) {
    import("./sections/directions.js").then(({ initDirections }) => initDirections());
  }

  if (document.getElementById("trigger-list") || document.querySelector(".hero-iso-deck")) {
    import("./sections/platformTriggers.js").then(({ initPlatformTriggers }) => initPlatformTriggers());
  }

  if (document.getElementById("quote-builder") || document.getElementById("lens-tabs")) {
    import("./sections/pricing.js").then(({ initPricingPage }) => initPricingPage());
  }
});
