import { INQUIRY_ENDPOINT } from "../config.js";

export function initWorkflowBrief() {
  const form = document.getElementById("brief-form");
  const submitBtn = document.getElementById("brief-submit");
  const errorBox = document.getElementById("brief-error");
  const doneBox = document.getElementById("brief-done");
  const doneCopy = document.getElementById("brief-done-copy");
  const resetBtn = document.getElementById("brief-reset");
  const orgInput = document.getElementById("brief-org");
  const contactInput = document.getElementById("brief-contact");
  const phoneInput = document.getElementById("brief-phone");
  const noteInput = document.getElementById("brief-note");
  const hpInput = document.getElementById("brief-hp");

  if (!form || !doneBox) return;

  const setError = (msg) => {
    if (!errorBox) return;
    errorBox.textContent = msg;
    errorBox.classList.toggle("is-visible", Boolean(msg));
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    setError("");

    const honeypot = hpInput?.value.trim();
    const org = orgInput?.value.trim() || "";
    const contact = contactInput?.value.trim() || "";
    const phone = phoneInput?.value.trim() || "";
    const rawNote = noteInput?.value.trim() || "";
    const context = form.dataset.selectionContext?.trim() || "";
    const note = [context, rawNote].filter(Boolean).join("\n");

    // Silently ignore automated bot submissions that fill the hidden field
    if (honeypot) {
      form.classList.add("is-hidden");
      doneBox.classList.add("is-visible");
      return;
    }

    if (!org || !contact) {
      setError("Please share your name/company and email address.");
      (org ? contactInput : orgInput)?.focus();
      return;
    }

    if (!INQUIRY_ENDPOINT) {
      setError("Form endpoint not connected yet.");
      return;
    }

    const defaultLabel = submitBtn ? submitBtn.textContent : "";
    form.setAttribute("aria-busy", "true");
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }

    try {
      const host = window.location.hostname || "direct";
      const path = `${window.location.pathname || "/"}${window.location.search || ""}`;
      const payload = new URLSearchParams({
        org,
        contact: phone ? `${contact} | Phone: ${phone}` : contact,
        phone,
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
        const replyPart = phone ? `${contact} (or ${phone})` : contact;
        doneCopy.textContent = `Thank you—we received your note for ${org}${notePart}. We’ll reply to ${replyPart} shortly.`;
      }
      form.reset();
      form.classList.add("is-hidden");
      doneBox.classList.add("is-visible");
    } catch {
      setError("Could not send right now. Please check your connection and try again.");
    } finally {
      form.removeAttribute("aria-busy");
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
      orgInput?.focus();
    });
  }
}
