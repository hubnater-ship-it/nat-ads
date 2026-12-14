const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const toast = document.getElementById("toast");

function showMessage(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}

if (menuToggle && mobileMenu) menuToggle.addEventListener("click", () => mobileMenu.classList.toggle("open"));

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab)?.classList.add("active");
  });
});

document.getElementById("settingsForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  showMessage("Awaiting backend implementation");
});

document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector("pre code").textContent);
      showMessage("Snippet copied");
    } catch {
      showMessage("Copy is unavailable");
    }
  });
});
