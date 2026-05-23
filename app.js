const navToggle = document.querySelector(".nav__toggle");
const navLinks = document.querySelector(".nav__links");

function setMenuState(isOpen) {
  document.body.classList.toggle("nav-open", isOpen);
  navToggle?.setAttribute("aria-expanded", String(isOpen));
  navToggle?.setAttribute("aria-label", isOpen ? "Menue schliessen" : "Menue oeffnen");
}

navToggle?.addEventListener("click", () => {
  setMenuState(!document.body.classList.contains("nav-open"));
});

navLinks?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    setMenuState(false);
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuState(false);
  }
});

const inquiryForm = document.querySelector(".inquiry-form");
const formStatus = document.querySelector(".form-status");
const accordionToggle = document.querySelector("[data-accordion-toggle]");
const accordionPanel = document.querySelector("[data-accordion-panel]");

function getFormValue(formData, name) {
  return String(formData.get(name) || "").trim();
}

inquiryForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!inquiryForm.checkValidity()) {
    inquiryForm.reportValidity();
    return;
  }

  const formData = new FormData(inquiryForm);
  const name = getFormValue(formData, "Name");
  const email = getFormValue(formData, "E-Mail");
  const projectType = getFormValue(formData, "Projektart");
  const project = getFormValue(formData, "Projekt");
  const deadline = getFormValue(formData, "Deadline/Terminwunsch");
  const budget = getFormValue(formData, "Budgetrahmen");
  const subject = `DM-Studio Anfrage: ${projectType}`;
  const body = [
    `Name: ${name}`,
    `E-Mail: ${email}`,
    `Projektart: ${projectType}`,
    `Projekt: ${project}`,
    `Deadline/Terminwunsch: ${deadline || "-"}`,
    `Budgetrahmen: ${budget || "-"}`,
  ].join("\n");

  window.location.href = `mailto:music@directmusic.at?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  if (formStatus) {
    formStatus.hidden = false;
  }
});

accordionToggle?.addEventListener("click", () => {
  if (!accordionPanel) {
    return;
  }

  const isOpen = accordionToggle.getAttribute("aria-expanded") === "true";
  accordionToggle.setAttribute("aria-expanded", String(!isOpen));
  accordionToggle.querySelector("span")?.replaceChildren(isOpen ? "Details anzeigen" : "Details ausblenden");

  if (isOpen) {
    accordionPanel.classList.remove("is-open");
    window.setTimeout(() => {
      accordionPanel.hidden = true;
    }, 260);
    return;
  }

  accordionPanel.hidden = false;
  window.requestAnimationFrame(() => {
    accordionPanel.classList.add("is-open");
  });
});

(() => {
  const btn = document.querySelector(".mapToggle");
  const panel = document.querySelector("#mapFrame");
  const iframe = panel?.querySelector("iframe");

  if (!btn || !panel || !iframe) return;

  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));

    if (open) {
      panel.hidden = true;
      return;
    }

    if (!iframe.src) iframe.src = iframe.getAttribute("data-src") || "";
    panel.hidden = false;
  });
})();
