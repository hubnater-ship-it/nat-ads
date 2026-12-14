const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const toast = document.getElementById("toast");
if (menuToggle && mobileMenu) menuToggle.addEventListener("click", () => mobileMenu.classList.toggle("open"));
document.getElementById("apiTest")?.addEventListener("click", () => {
  toast.textContent = "Awaiting backend implementation";
  toast.classList.add("show");
});
