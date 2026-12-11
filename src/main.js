import { initNavAndScrollBar } from "./core/nav.js";
import { initReveals } from "./core/reveal.js";
import { initPlatformTriggers } from "./sections/platformTriggers.js";
import { initWorkflowBrief } from "./sections/workflowBrief.js";
import { initFooter } from "./sections/footer.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavAndScrollBar();
  initReveals();
  initPlatformTriggers();
  initWorkflowBrief();
  initFooter();
});
