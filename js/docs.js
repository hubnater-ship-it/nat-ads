document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", async () => {
    const copied = await window.NatAdsOffline.copyText(button.dataset.copy);
    window.NatAdsOffline.showMessage(copied ? "Copied" : "Copy is unavailable");
  });
});
