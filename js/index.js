// Save the visitor's language preference locally.
const languageSelect = document.getElementById("languageSelect");

if (languageSelect) {
  languageSelect.value = localStorage.getItem("natads_lang") || "EN";
  languageSelect.addEventListener("change", () => {
    localStorage.setItem("natads_lang", languageSelect.value);
    window.NatAdsOffline.showMessage("Language preference saved");
  });
}
