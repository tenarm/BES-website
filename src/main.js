import { initNavAndScrollBar } from "./core/nav.js";
import { initReveals } from "./core/reveal.js";
import { initWorkflowBrief } from "./sections/workflowBrief.js";
import { initFooter } from "./sections/footer.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavAndScrollBar();
  initReveals();
  initWorkflowBrief();
  initFooter();
});
