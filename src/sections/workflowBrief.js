import { INQUIRY_ENDPOINT } from "../config.js";

export function initWorkflowBrief() {
  const form = document.getElementById("brief-form");
  const submitBtn = document.getElementById("brief-submit");
  const errorBox = document.getElementById("brief-error");
  const doneBox = document.getElementById("brief-done");
  const doneCopy = document.getElementById("brief-done-copy");
  const resetBtn = document.getElementById("brief-reset");

  if (!form || !doneBox) return;

  const setError = (msg) => {
    if (!errorBox) return;
    errorBox.textContent = msg;
    errorBox.classList.toggle("is-visible", Boolean(msg));
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    setError("");

    const honeypot = document.getElementById("brief-hp")?.value.trim();
    const org = document.getElementById("brief-org")?.value.trim() || "";
    const contact = document.getElementById("brief-contact")?.value.trim() || "";
    const note = document.getElementById("brief-note")?.value.trim() || "";

    // Silently ignore automated bot submissions that fill the hidden field
    if (honeypot) {
      form.classList.add("is-hidden");
      doneBox.classList.add("is-visible");
      return;
    }

    if (!INQUIRY_ENDPOINT) {
      setError("Form endpoint not connected yet. Paste your Apps Script URL into website/src/config.js.");
      return;
    }

    const defaultLabel = submitBtn ? submitBtn.textContent : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }

    try {
      const host = window.location.hostname || "direct";
      const path = `${window.location.pathname || "/"}${window.location.search || ""}`;
      const payload = new URLSearchParams({
        org,
        contact,
        note,
        source: `${host}${path}`,
      });

      // mode: "no-cors" avoids Apps Script preflight CORS failures on static hosts
      await fetch(INQUIRY_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        body: payload,
      });

      if (doneCopy) {
        const notePart = note ? ` around “${note}”` : "";
        doneCopy.textContent = `Thank you—we received your note for ${org}${notePart}. We’ll reply to ${contact} shortly.`;
      }
      form.reset();
      form.classList.add("is-hidden");
      doneBox.classList.add("is-visible");
    } catch {
      setError("Could not send right now. Please check your connection and try again.");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultLabel;
      }
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      setError("");
      doneBox.classList.remove("is-visible");
      form.classList.remove("is-hidden");
    });
  }
}
