const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const toast = document.getElementById("toast");
if (menuToggle && mobileMenu) menuToggle.addEventListener("click", () => mobileMenu.classList.toggle("open"));
document.getElementById("loginForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  toast.textContent = "Awaiting backend implementation";
  toast.classList.add("show");
});
document.getElementById("previewButton")?.addEventListener("click", () => {
  localStorage.setItem("natads_preview", "true");
  window.location.href = "dashboard.html";
});
