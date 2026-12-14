// Shared offline-first helpers used by each page.
(() => {
const toast = document.getElementById("toast");

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function showOfflineMessage() {
  showToast("Awaiting backend implementation");
}

function readWebsites() {
  try {
    const saved = JSON.parse(localStorage.getItem("natads_websites_cache") || "[]");
    if (Array.isArray(saved) && saved.every((website) =>
      website && typeof website.id === "string" && typeof website.domain === "string")) {
      return saved;
    }
  } catch {
    showToast("Saved preview data could not be read");
    return [];
  }
  showToast("Saved preview data is invalid");
  return [];
}

function saveWebsites(websites) {
  try {
    localStorage.setItem("natads_websites_cache", JSON.stringify(websites));
    return true;
  } catch {
    showToast("Could not save preview data in this browser");
    return false;
  }
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    try {
      field.select();
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
    }
  }
}

window.NatAdsOffline = {
  copyText,
  readWebsites,
  saveWebsites,
  showMessage: showToast,
  showOfflineMessage
};

document.querySelectorAll(".menu-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const menu = document.getElementById(button.getAttribute("aria-controls") || "mobileMenu");
    if (!menu) return;
    const isOpen = menu.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});
})();
