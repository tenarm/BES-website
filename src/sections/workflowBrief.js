export function initWorkflowBrief() {
  const form = document.getElementById("brief-form");
  const doneBox = document.getElementById("brief-done");
  const doneCopy = document.getElementById("brief-done-copy");
  const resetBtn = document.getElementById("brief-reset");

  if (!form || !doneBox) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const org = document.getElementById("brief-org")?.value || "organization";
    const contact = document.getElementById("brief-contact")?.value.trim() || "";
    const note = document.getElementById("brief-note")?.value.trim() || "";

    if (doneCopy) {
      const notePart = note ? ` around “${note}”` : "";
      doneCopy.textContent = `Thank you—we received your note for ${org}${notePart}. We’ll reply to ${contact} with a clean preview tailored around your team.`;
    }
    form.style.display = "none";
    doneBox.classList.add("is-visible");
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      doneBox.classList.remove("is-visible");
      form.style.display = "grid";
    });
  }
}
