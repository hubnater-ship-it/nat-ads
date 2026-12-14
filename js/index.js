// Simple mobile menu and offline UI feedback.
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const languageSelect = document.getElementById("languageSelect");
const toast = document.getElementById("toast");

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
}

if (languageSelect) {
  languageSelect.value = localStorage.getItem("natads_lang") || "EN";
  languageSelect.addEventListener("change", () => {
    localStorage.setItem("natads_lang", languageSelect.value);
    showToast("Language preference saved");
  });
}
