const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const copyEmailButtons = document.querySelectorAll("[data-copy-email]");
const copyStatus = document.querySelector("[data-copy-status]");
const copyTeamButton = document.querySelector("[data-copy-team]");
const teamEmailLink = document.querySelector("[data-team-email-link]");

const setHeaderState = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 12);
};

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();

if (copyStatus) {
  const copyEmails = async (addresses, successMessage) => {
    try {
      await navigator.clipboard.writeText(addresses);
      copyStatus.textContent = successMessage;
    } catch {
      copyStatus.textContent = `Clipboard unavailable. Copy manually: ${addresses}`;
    }
  };

  copyEmailButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const email = button.dataset.copyEmail;
      if (!email) return;

      await copyEmails(email, `Copied ${email}.`);
    });
  });

  if (copyTeamButton && teamEmailLink) {
    copyTeamButton.addEventListener("click", async () => {
      const recipients = teamEmailLink
        .getAttribute("href")
        .slice("mailto:".length)
        .split(",");
      await copyEmails(recipients.join(", "), `Copied all ${recipients.length} team emails.`);
    });
  }
}
