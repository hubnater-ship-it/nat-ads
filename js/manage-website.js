const offline = window.NatAdsOffline;
const search = new URLSearchParams(window.location.search);
const websiteId = search.get("id");
let websites = offline.readWebsites();
let website = websites.find((item) => item.id === websiteId);

function showMessage(message) {
  offline.showMessage(message);
}

function saveWebsite() {
  websites = websites.map((item) => item.id === website.id ? website : item);
  return offline.saveWebsites(websites);
}

function updateWebsiteDetails() {
  document.getElementById("websiteTitle").textContent = website.domain;
  document.getElementById("websiteStatus").textContent = website.verified ? "Verified in preview" : "Not verified";
  document.getElementById("category").value = website.category || "General";
  document.getElementById("density").value = website.density || "Medium";
  document.getElementById("automatic").checked = website.automatic !== false;
  document.getElementById("interstitial").checked = website.interstitial === true;
  document.getElementById("publisherCode").textContent =
    `<script async src="/ads.js" data-website-id="${website.id}" data-automatic="${website.automatic !== false}" data-density="${(website.density || "Medium").toLowerCase()}"><\/script>`;
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab)?.classList.add("active");
  });
});

const timeframeData = {
  7: { revenue: 128.4, views: 42600, line: "20,145 90,130 160,138 230,92 300,108 370,65 440,78 510,38 580,48" },
  14: { revenue: 244.7, views: 81200, line: "20,142 90,118 160,132 230,87 300,100 370,58 440,72 510,42 580,35" },
  30: { revenue: 512.9, views: 169400, line: "20,150 90,128 160,112 230,120 300,80 370,91 440,54 510,62 580,30" },
  90: { revenue: 1480.2, views: 488000, line: "20,155 90,140 160,124 230,112 300,96 370,82 440,65 510,52 580,25" }
};

document.querySelectorAll(".timeframe").forEach((button) => {
  button.addEventListener("click", () => {
    const days = button.dataset.days;
    const data = timeframeData[days];
    document.querySelectorAll(".timeframe").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    document.getElementById("timeframeLabel").textContent = `Showing sample data for the last ${days} days`;
    document.getElementById("revenueStat").textContent = `$${data.revenue.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
    document.getElementById("viewsStat").textContent = `${(data.views / 1000).toFixed(1)}K`;
    document.getElementById("trafficLine").setAttribute("points", data.line);
  });
});

document.getElementById("settingsForm").addEventListener("submit", (event) => {
  event.preventDefault();
  website.category = document.getElementById("category").value;
  website.density = document.getElementById("density").value;
  website.automatic = document.getElementById("automatic").checked;
  website.interstitial = document.getElementById("interstitial").checked;
  if (saveWebsite()) {
    updateWebsiteDetails();
    offline.showOfflineMessage();
  }
});

document.getElementById("verifyButton").addEventListener("click", () => {
  website.verified = true;
  if (saveWebsite()) {
    updateWebsiteDetails();
    offline.showOfflineMessage();
  }
});

document.getElementById("deleteButton").addEventListener("click", () => {
  if (!window.confirm(`Remove ${website.domain} from this local preview?`)) return;
  websites = websites.filter((item) => item.id !== website.id);
  if (offline.saveWebsites(websites)) {
    sessionStorage.setItem("natads_flash", "Awaiting backend implementation");
    window.location.href = "dashboard.html#websites";
  }
});

document.getElementById("copyCodeButton").addEventListener("click", async () => {
  const copied = await offline.copyText(document.getElementById("publisherCode").textContent);
  showMessage(copied ? "Ad code copied" : "Copy is unavailable");
});

if (website) {
  updateWebsiteDetails();
} else {
  document.getElementById("websiteControls").hidden = true;
  document.getElementById("noWebsite").hidden = false;
}
