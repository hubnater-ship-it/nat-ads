document.getElementById("signupForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  window.NatAdsOffline.showOfflineMessage();
});
