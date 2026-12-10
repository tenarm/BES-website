import { initNavAndScrollBar } from "./core/nav.js";
import { initReveals } from "./core/reveal.js";
import { initWorkflowBrief } from "./sections/workflowBrief.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavAndScrollBar();
  initReveals();
  initWorkflowBrief();
});
