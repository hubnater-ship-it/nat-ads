const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const toast = document.getElementById("toast");
if (menuToggle && mobileMenu) menuToggle.addEventListener("click", () => mobileMenu.classList.toggle("open"));
document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      toast.textContent = "Copied";
    } catch {
      toast.textContent = "Copy is unavailable";
    }
    toast.classList.add("show");
  });
});
