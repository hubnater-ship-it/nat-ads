const offline = window.NatAdsOffline;
const toast = document.getElementById("toast");
const websiteList = document.getElementById("websiteList");

function showMessage(message) {
  offline.showMessage(message);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function renderWebsites() {
  const websites = offline.readWebsites();
  if (websites.length === 0) {
    websiteList.innerHTML = '<div class="card wide"><p>No websites added yet. Add one above to create a local preview.</p></div>';
    return;
  }
  websiteList.innerHTML = websites.map((website) => `
    <article class="card website-card">
      <h2>${escapeHtml(website.domain)}</h2>
      <p>${website.verified ? "Verified in preview" : "Verification needed"} · ${escapeHtml(website.category || "General")}</p>
      <a class="button button-secondary" href="manage-website.html?id=${encodeURIComponent(website.id)}">Manage &amp; stats</a>
    </article>
  `).join("");
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab)?.classList.add("active");
  });
});

document.querySelectorAll('a[href="#websites"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.location.hash = "websites";
    document.querySelector('[data-tab="websites"]').click();
  });
});

document.getElementById("websiteForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const domain = document.getElementById("websiteDomain").value.trim().toLowerCase();
  const websites = offline.readWebsites();
  if (websites.some((website) => website.domain === domain)) {
    showMessage("This website is already in your preview");
    return;
  }
  const id = window.crypto?.randomUUID?.() || `website-${Date.now()}`;
  websites.push({ id, domain, category: "General", density: "Medium", automatic: true, interstitial: false, verified: false });
  if (offline.saveWebsites(websites)) {
    event.currentTarget.reset();
    renderWebsites();
    showMessage("Website added to your preview");
  }
});

document.getElementById("depositForm").addEventListener("submit", (event) => {
  event.preventDefault();
  offline.showOfflineMessage();
});

document.querySelectorAll("[data-offline-action]").forEach((button) => {
  button.addEventListener("click", offline.showOfflineMessage);
});

function logout() {
  localStorage.removeItem("natads_preview");
  window.location.href = "login.html";
}

document.getElementById("logoutButton").addEventListener("click", logout);
document.getElementById("mobileLogoutButton").addEventListener("click", logout);

renderWebsites();
if (window.location.hash === "#websites") {
  document.querySelector('[data-tab="websites"]').click();
}
const flashMessage = sessionStorage.getItem("natads_flash");
if (flashMessage) {
  sessionStorage.removeItem("natads_flash");
  if (flashMessage === "Awaiting backend implementation") {
    offline.showOfflineMessage();
  } else {
    showMessage(flashMessage);
  }
}
