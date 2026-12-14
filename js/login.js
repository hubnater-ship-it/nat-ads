document.getElementById("loginForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  window.NatAdsOffline.showOfflineMessage();
});

document.getElementById("previewButton")?.addEventListener("click", () => {
  localStorage.setItem("natads_preview", "true");
  window.location.href = "dashboard.html";
});
