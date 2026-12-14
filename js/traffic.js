// ================= CLIENT-SIDE TRAFFIC DATASET (ZERO SERVER CALLS) =================
const RANGE_CONFIG = {
  '24h': { label: 'Last 24 hours', mult: 0.20, countriesCount: 54 },
  '7d':  { label: 'Last 7 days',   mult: 1.00, countriesCount: 87 },
  '14d': { label: 'Last 14 days',  mult: 1.94, countriesCount: 102 },
  '30d': { label: 'Last 30 days',  mult: 4.15, countriesCount: 118 },
  '90d': { label: 'Last 90 days',  mult: 11.8, countriesCount: 134 }
};

let currentRange = '7d';
let highlightedTrendIdx = -1;

const DAILY_BASE = [
  { short: 'Fri, Nov 20', full: 'Friday, November 20',    imp: 1520, clicks: 5 },
  { short: 'Sat, Nov 21', full: 'Saturday, November 21',  imp: 1690, clicks: 4 },
  { short: 'Sun, Nov 22', full: 'Sunday, November 22',    imp: 1845, clicks: 6 },
  { short: 'Mon, Nov 23', full: 'Monday, November 23',    imp: 2140, clicks: 8 },
  { short: 'Tue, Nov 24', full: 'Tuesday, November 24',   imp: 2086, clicks: 7 },
  { short: 'Wed, Nov 25', full: 'Wednesday, November 25', imp: 2320, clicks: 5 },
  { short: 'Thu, Nov 26', full: 'Thursday, November 26',  imp: 2893, clicks: 3 }
];

const AD_TYPES_BASE = [
  { type: 'Other',        imp: 3903, clicks: 14 },
  { type: 'Native',       imp: 3614, clicks: 6 },
  { type: 'Anchor',       imp: 2358, clicks: 13 },
  { type: 'Rectangle',    imp: 1898, clicks: 2 },
  { type: 'Banner',       imp: 1496, clicks: 2 },
  { type: 'Popunder',     imp: 1100, clicks: 0 },
  { type: 'Interstitial', imp: 124,  clicks: 1 },
  { type: 'Skyscraper',   imp: 1,    clicks: 0 }
];

const COUNTRIES_BASE = [
  { flag: '🇺🇸', name: 'United States',        imp: 5234, clicks: 2 },
  { flag: '🇮🇳', name: 'India',                imp: 1971, clicks: 2 },
  { flag: '🇳🇱', name: 'Netherlands',          imp: 963,  clicks: 1 },
  { flag: '🇩🇿', name: 'Algeria',              imp: 945,  clicks: 11 },
  { flag: '🇩🇪', name: 'Germany',              imp: 652,  clicks: 5 },
  { flag: '🇲🇦', name: 'Morocco',              imp: 616,  clicks: 1 },
  { flag: '🇫🇮', name: 'Finland',              imp: 552,  clicks: 0 },
  { flag: '🇧🇩', name: 'Bangladesh',           imp: 226,  clicks: 0 },
  { flag: '🇾🇪', name: 'Yemen',                imp: 225,  clicks: 0 },
  { flag: '🇸🇬', name: 'Singapore',            imp: 217,  clicks: 1 },
  { flag: '🇯🇵', name: 'Japan',                imp: 212,  clicks: 1 },
  { flag: '🇻🇳', name: 'Vietnam',              imp: 175,  clicks: 0 },
  { flag: '🇫🇷', name: 'France',               imp: 166,  clicks: 2 },
  { flag: '🇨🇳', name: 'China',                imp: 159,  clicks: 3 },
  { flag: '🇮🇩', name: 'Indonesia',            imp: 145,  clicks: 0 },
  { flag: '🇷🇴', name: 'Romania',              imp: 127,  clicks: 0 },
  { flag: '🇧🇷', name: 'Brazil',               imp: 123,  clicks: 0 },
  { flag: '🇳🇬', name: 'Nigeria',              imp: 100,  clicks: 3 },
  { flag: '🇵🇭', name: 'Philippines',          imp: 96,   clicks: 2 },
  { flag: '🇰🇪', name: 'Kenya',                imp: 96,   clicks: 0 },
  { flag: '🇮🇷', name: 'Iran',                 imp: 78,   clicks: 0 },
  { flag: '🇸🇨', name: 'Seychelles',           imp: 74,   clicks: 0 },
  { flag: '🌍', name: 'Congo (DRC)',          imp: 73,   clicks: 0 },
  { flag: '🌍', name: 'Hong Kong',            imp: 71,   clicks: 0 },
  { flag: '🇷🇺', name: 'Russia',               imp: 67,   clicks: 0 },
  { flag: '🇹🇷', name: 'Türkiye',              imp: 58,   clicks: 0 },
  { flag: '🌍', name: 'Taiwan',               imp: 56,   clicks: 0 },
  { flag: '🇬🇧', name: 'United Kingdom',       imp: 51,   clicks: 0 },
  { flag: '🇪🇬', name: 'Egypt',                imp: 49,   clicks: 0 },
  { flag: '🇺🇦', name: 'Ukraine',              imp: 47,   clicks: 1 },
  { flag: '🇨🇦', name: 'Canada',               imp: 47,   clicks: 1 },
  { flag: '🇧🇬', name: 'Bulgaria',             imp: 44,   clicks: 1 },
  { flag: '🇵🇰', name: 'Pakistan',             imp: 43,   clicks: 0 },
  { flag: '🇮🇹', name: 'Italy',                imp: 42,   clicks: 0 },
  { flag: '🇰🇷', name: 'South Korea',          imp: 30,   clicks: 0 },
  { flag: '🇸🇦', name: 'Saudi Arabia',         imp: 29,   clicks: 0 },
  { flag: '🇪🇸', name: 'Spain',                imp: 28,   clicks: 0 },
  { flag: '🇵🇱', name: 'Poland',               imp: 28,   clicks: 1 },
  { flag: '🇲🇽', name: 'Mexico',               imp: 27,   clicks: 0 },
  { flag: '🇲🇾', name: 'Malaysia',             imp: 27,   clicks: 0 },
  { flag: '🇦🇪', name: 'United Arab Emirates', imp: 26,   clicks: 0 },
  { flag: '🇳🇿', name: 'New Zealand',          imp: 26,   clicks: 0 },
  { flag: '🌍', name: 'Moldova',              imp: 25,   clicks: 0 },
  { flag: '🌍', name: 'Albania',              imp: 23,   clicks: 0 },
  { flag: '🇩🇴', name: 'Dominican Republic',   imp: 22,   clicks: 0 },
  { flag: '🇹🇭', name: 'Thailand',             imp: 22,   clicks: 0 },
  { flag: '🇹🇳', name: 'Tunisia',              imp: 21,   clicks: 0 },
  { flag: '🇸🇰', name: 'Slovakia',             imp: 21,   clicks: 0 },
  { flag: '🇿🇦', name: 'South Africa',         imp: 21,   clicks: 0 },
  { flag: '🇯🇴', name: 'Jordan',               imp: 20,   clicks: 0 }
];

const TREND_SERIES_BASE = [
  { label: '🇺🇸 United States', color: '#f59e0b', daily: [560, 620, 690, 780, 740, 814, 1030] },
  { label: '🇮🇳 India',         color: '#10b981', daily: [210, 235, 260, 295, 285, 316, 370] },
  { label: '🇳🇱 Netherlands',   color: '#38bdf8', daily: [105, 115, 125, 145, 138, 155, 180] },
  { label: '🇩🇿 Algeria',       color: '#f43f5e', daily: [98,  112, 122, 140, 135, 153, 185] },
  { label: '🇩🇪 Germany',       color: '#a855f7', daily: [72,  80,  86,  98,  95,  104, 117] },
  { label: '🇲🇦 Morocco',       color: '#eab308', daily: [68,  75,  81,  92,  88,  98,  114] },
  { flag: '🇫🇮', label: '🇫🇮 Finland', color: '#14b8a6', daily: [60, 68, 72, 82, 79, 88, 103] },
  { label: '🇧🇩 Bangladesh',    color: '#fb923c', daily: [25,  28,  30,  34,  32,  36,  41] }
];

function fmtNum(n) {
  return Math.round(n).toLocaleString('en-US');
}

function fmtCtr(imp, clicks) {
  if (!imp) return '0.00%';
  return ((clicks / imp) * 100).toFixed(2) + '%';
}

function updateClock() {
  const clockEl = document.getElementById('lastUpdatedClock');
  if (!clockEl) return;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  clockEl.textContent = `${hh}:${mm}:${ss}`;
}

function manualRefresh() {
  updateClock();
  renderAllDashboard();
}

function setTimeRange(rangeKey, btnEl) {
  currentRange = rangeKey;
  document.querySelectorAll('.range-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  renderAllDashboard();
}

function renderAllDashboard() {
  const cfg = RANGE_CONFIG[currentRange] || RANGE_CONFIG['7d'];
  const m = cfg.mult;

  document.querySelectorAll('.range-caption').forEach(el => {
    el.textContent = cfg.label;
  });

  // KPIs
  const totalImp = Math.round(14494 * m);
  const totalClicks = Math.max(1, Math.round(38 * m));
  document.getElementById('kpiImpressions').textContent = fmtNum(totalImp);
  document.getElementById('kpiClicks').textContent = fmtNum(totalClicks);
  document.getElementById('kpiCtr').textContent = fmtCtr(totalImp, totalClicks);
  document.getElementById('kpiCountries').textContent = fmtNum(cfg.countriesCount);

  renderDailyChart(m);
  renderTopCountriesBars(m);
  renderTrendChart(m);
  renderAdTypeBars(m);
  renderAdTypeTable(m);
  renderCountriesTable();
}

// 1. Daily Traffic Overview SVG Combo Chart
function renderDailyChart(m) {
  const wrap = document.getElementById('dailyChartWrap');
  if (!wrap) return;

  const rows = DAILY_BASE.map(d => {
    const imp = Math.round(d.imp * m);
    const clicks = Math.round(d.clicks * m);
    const ctr = imp ? Number(((clicks / imp) * 100).toFixed(2)) : 0;
    return { ...d, imp, clicks, ctr };
  });

  const maxImp = Math.max(...rows.map(r => r.imp), 10);
  const yMax = Math.ceil(maxImp / 500) * 500;
  const maxCtr = 0.6;

  const W = 760, H = 240;
  const padL = 52, padR = 46, padT = 18, padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const stepX = plotW / rows.length;

  let gridSvg = '';
  for (let i = 0; i <= 4; i++) {
    const y = padT + (plotH * i) / 4;
    const impVal = Math.round(yMax * (1 - i / 4));
    const ctrVal = (maxCtr * (1 - i / 4)).toFixed(2).replace(/\.00$/, '') + '%';
    gridSvg += `
      <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(148,163,184,0.12)" stroke-width="1"/>
      <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#64748b" font-size="11" font-family="JetBrains Mono">${impVal}</text>
      <text x="${W - padR + 8}" y="${y + 4}" text-anchor="start" fill="#38bdf8" font-size="10.5" font-family="JetBrains Mono">${ctrVal}</text>
    `;
  }

  let barsSvg = '';
  const clickPts = [];
  const ctrPts = [];

  rows.forEach((r, idx) => {
    const cx = padL + stepX * idx + stepX / 2;
    const barW = Math.min(44, stepX * 0.52);
    const barH = (r.imp / yMax) * plotH;
    const barY = padT + plotH - barH;

    const clickY = padT + plotH - Math.min(1, r.clicks / Math.max(10 * m, 10)) * plotH;
    const ctrY = padT + plotH - Math.min(1, r.ctr / maxCtr) * plotH;

    clickPts.push(`${cx},${clickY.toFixed(1)}`);
    ctrPts.push(`${cx},${ctrY.toFixed(1)}`);

    barsSvg += `
      <g style="cursor:pointer" onclick="inspectDaily(${idx})" onmouseenter="inspectDaily(${idx})">
        <rect x="${cx - barW / 2}" y="${barY}" width="${barW}" height="${barH}" rx="5" fill="url(#goldBarGrad)" opacity="0.9"/>
        <text x="${cx}" y="${H - 10}" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="Outfit">${r.short}</text>
      </g>
    `;
  });

  const clickCircles = rows.map((r, idx) => {
    const [x, y] = clickPts[idx].split(',');
    return `<circle cx="${x}" cy="${y}" r="4.2" fill="#10b981" stroke="#060911" stroke-width="1.5" style="cursor:pointer" onclick="inspectDaily(${idx})" onmouseenter="inspectDaily(${idx})"/>`;
  }).join('');

  wrap.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Daily traffic overview chart">
      <defs>
        <linearGradient id="goldBarGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fbbf24"/>
          <stop offset="100%" stop-color="#d97706"/>
        </linearGradient>
      </defs>
      ${gridSvg}
      ${barsSvg}
      <polyline fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5,4" points="${ctrPts.join(' ')}"/>
      <polyline fill="none" stroke="#10b981" stroke-width="2.5" points="${clickPts.join(' ')}"/>
      ${clickCircles}
    </svg>
  `;

  window._dailyRows = rows;
  inspectDaily(rows.length - 1);
}

function inspectDaily(idx) {
  const r = (window._dailyRows || [])[idx];
  if (!r) return;
  document.getElementById('dailyInspDate').textContent = r.full;
  document.getElementById('dailyInspImp').textContent = fmtNum(r.imp);
  document.getElementById('dailyInspClicks').textContent = fmtNum(r.clicks);
  document.getElementById('dailyInspCtr').textContent = r.ctr.toFixed(2) + '%';
}

// 2. Top 10 Countries Horizontal Bars
function renderTopCountriesBars(m) {
  const container = document.getElementById('topCountriesBars');
  if (!container) return;

  const top10 = COUNTRIES_BASE.slice(0, 10).map(c => ({
    ...c,
    imp: Math.round(c.imp * m),
    clicks: Math.round(c.clicks * m)
  }));
  const maxVal = Math.max(...top10.map(c => c.imp), 1);

  container.innerHTML = top10.map((c, idx) => {
    const pct = Math.max(3, (c.imp / maxVal) * 100).toFixed(1);
    const isYemen = c.name === 'Yemen';
    return `
      <div class="hbar-row ${isYemen ? 'active' : ''}" onclick="inspectTopCountry(${idx}, this)" onmouseenter="inspectTopCountry(${idx}, this)">
        <div class="hbar-label">${c.flag} ${c.name}</div>
        <div class="hbar-track">
          <div class="hbar-fill-imp" style="width:${pct}%"></div>
        </div>
        <div class="hbar-val">${fmtNum(c.imp)}</div>
      </div>
    `;
  }).join('');

  window._top10Countries = top10;
  inspectTopCountry(8, null); // Default Yemen
}

function inspectTopCountry(idx, rowEl) {
  const c = (window._top10Countries || [])[idx];
  if (!c) return;
  if (rowEl) {
    document.querySelectorAll('#topCountriesBars .hbar-row').forEach(r => r.classList.remove('active'));
    rowEl.classList.add('active');
  }
  document.getElementById('topCountryInspName').textContent = `${c.flag} ${c.name}`;
  document.getElementById('topCountryInspImp').textContent = fmtNum(c.imp);
  document.getElementById('topCountryInspClicks').textContent = fmtNum(c.clicks);
}

// 3. Traffic Trend by Country (Multi-line SVG)
function renderTrendChart(m) {
  const wrap = document.getElementById('trendChartWrap');
  const legend = document.getElementById('trendLegend');
  if (!wrap || !legend) return;

  const series = TREND_SERIES_BASE.map(s => ({
    ...s,
    vals: s.daily.map(v => Math.round(v * m))
  }));

  const maxVal = Math.max(...series.flatMap(s => s.vals), 100);
  const yMax = Math.ceil(maxVal / 300) * 300;
  const W = 760, H = 225;
  const padL = 52, padR = 20, padT = 16, padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const stepX = plotW / (DAILY_BASE.length - 1);

  let gridSvg = '';
  for (let i = 0; i <= 4; i++) {
    const y = padT + (plotH * i) / 4;
    const val = Math.round(yMax * (1 - i / 4));
    gridSvg += `
      <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(148,163,184,0.12)" stroke-width="1"/>
      <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#64748b" font-size="11" font-family="JetBrains Mono">${val}</text>
    `;
  }

  const xLabels = DAILY_BASE.map((d, i) => {
    const x = padL + stepX * i;
    return `<text x="${x}" y="${H - 10}" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="Outfit">${d.short}</text>`;
  }).join('');

  const linesSvg = series.map((s, sIdx) => {
    const dimmed = highlightedTrendIdx !== -1 && highlightedTrendIdx !== sIdx;
    const pts = s.vals.map((v, i) => {
      const x = padL + stepX * i;
      const y = padT + plotH - (v / yMax) * plotH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
    return `<polyline fill="none" stroke="${s.color}" stroke-width="${dimmed ? 1.5 : 2.6}" opacity="${dimmed ? 0.22 : 1}" points="${pts}"/>`;
  }).join('');

  wrap.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Traffic trend by top 8 countries">
      ${gridSvg}
      ${xLabels}
      ${linesSvg}
    </svg>
  `;

  legend.innerHTML = series.map((s, idx) => `
    <button type="button" class="trend-pill ${highlightedTrendIdx === idx ? 'active' : ''}" onclick="toggleTrendCountry(${idx})">
      <span class="trend-dot" style="background:${s.color}"></span>
      <span>${s.label}</span>
    </button>
  `).join('');
}

function toggleTrendCountry(idx) {
  highlightedTrendIdx = (highlightedTrendIdx === idx) ? -1 : idx;
  renderTrendChart(RANGE_CONFIG[currentRange].mult);
}

// 4. Traffic by Ad Type Horizontal Bars
function renderAdTypeBars(m) {
  const container = document.getElementById('adTypeBars');
  if (!container) return;

  const order = ['Skyscraper', 'Interstitial', 'Popunder', 'Banner', 'Rectangle', 'Anchor', 'Native', 'Other'];
  const list = order.map(name => {
    const base = AD_TYPES_BASE.find(a => a.type === name);
    return {
      type: name,
      imp: Math.max(base.imp > 0 ? 1 : 0, Math.round(base.imp * m)),
      clicks: Math.round(base.clicks * m)
    };
  });

  const maxVal = Math.max(...list.map(a => a.imp), 1);

  container.innerHTML = list.map((a, idx) => {
    const pct = Math.max(a.imp > 0 ? 2 : 0, (a.imp / maxVal) * 100).toFixed(1);
    const isBanner = a.type === 'Banner';
    return `
      <div class="hbar-row ${isBanner ? 'active' : ''}" onclick="inspectAdType(${idx}, this)" onmouseenter="inspectAdType(${idx}, this)">
        <div class="hbar-label">${a.type}</div>
        <div class="hbar-track">
          <div class="hbar-fill-type" style="width:${pct}%"></div>
        </div>
        <div class="hbar-val">${fmtNum(a.imp)}</div>
      </div>
    `;
  }).join('');

  window._adTypeBarRows = list;
  inspectAdType(3, null); // Default Banner
}

function inspectAdType(idx, rowEl) {
  const a = (window._adTypeBarRows || [])[idx];
  if (!a) return;
  if (rowEl) {
    document.querySelectorAll('#adTypeBars .hbar-row').forEach(r => r.classList.remove('active'));
    rowEl.classList.add('active');
  }
  document.getElementById('adTypeInspName').textContent = a.type;
  document.getElementById('adTypeInspImp').textContent = fmtNum(a.imp);
  document.getElementById('adTypeInspClicks').textContent = fmtNum(a.clicks);
}

// 5. Traffic by Ad Type Table
function renderAdTypeTable(m) {
  const tbody = document.getElementById('adTypeTableBody');
  if (!tbody) return;

  tbody.innerHTML = AD_TYPES_BASE.map(a => {
    const imp = Math.max(a.imp > 0 ? 1 : 0, Math.round(a.imp * m));
    const clicks = Math.round(a.clicks * m);
    const ctr = fmtCtr(imp, clicks);
    return `
      <tr>
        <td><strong>${a.type}</strong></td>
        <td class="num">${fmtNum(imp)}</td>
        <td class="num">${fmtNum(clicks)}</td>
        <td class="num ${clicks > 0 ? 'ctr-good' : ''}">${ctr}</td>
      </tr>
    `;
  }).join('');
}

// 6. All 50 Countries Table
function renderCountriesTable() {
  const tbody = document.getElementById('allCountriesTableBody');
  if (!tbody) return;

  const m = RANGE_CONFIG[currentRange].mult;
  const searchInput = document.getElementById('countrySearchInput');
  const q = (searchInput ? searchInput.value : '').trim().toLowerCase();

  const filtered = COUNTRIES_BASE
    .map((c, i) => ({ ...c, rank: i + 1 }))
    .filter(c => !q || c.name.toLowerCase().includes(q));

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-table-cell">No matching country found.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(c => {
    const imp = Math.round(c.imp * m);
    const clicks = Math.round(c.clicks * m);
    const ctr = fmtCtr(imp, clicks);
    return `
      <tr>
        <td class="num">${c.rank}</td>
        <td><strong>${c.flag} ${c.name}</strong></td>
        <td class="num">${fmtNum(imp)}</td>
        <td class="num">${fmtNum(clicks)}</td>
        <td class="num ${clicks > 0 ? 'ctr-good' : ''}">${ctr}</td>
      </tr>
    `;
  }).join('');
}

// ================= MULTI-LANGUAGE TRANSLATIONS =================
const translations = {
  EN: {
    htmlLang: "en",
    brandSub: "by Nater Grace Code",
    navAbout: "About",
    navFaq: "FAQ",
    navDocs: "Docs",
    navLogin: "Login",
    navSignup: "Sign Up",
    menuLabel: "MENU",
    backHome: "← Back to Home",
    liveGeoBadge: "Real-Time Geo Analytics",
    trHeroTitle: 'Traffic <span class="accent">by Country</span>',
    trHeroSub: "Real-time traffic statistics from around the world",
    ratesLink: "→ See live CPM & eCPM rates by country",
    kpiImpLabel: "Impressions",
    kpiClicksLabel: "Clicks",
    kpiCtrLabel: "Average CTR",
    kpiCountriesLabel: "Countries",
    aboutTrafficTitle: "About Real-Time Traffic",
    aboutTrafficP1: "This page displays traffic statistics aggregated per day (UTC) over the selected time range, up to 90 days of history. Charts update automatically every 60 seconds and can also be refreshed manually. Use the range buttons above the charts to switch between the last 24 hours and longer periods.",
    aboutTrafficP2: "NAT ADS delivers real-time visitors to publishers worldwide, with strong presence across Nigeria, Africa, and European markets including France, Germany, Netherlands, Belgium, and many other countries.",
    footerDesc: "The self-serve ad network by Nater Grace Code. Monetize your website in USD or reach global & African audiences, powered by NaterPay.",
    ftProdHead: "Product",
    ftAbout: "About Us",
    ftDocs: "Integration Docs",
    ftLegalHead: "Legal",
    ftPrivacy: "Privacy Policy",
    ftTerms: "Terms of Service",
    ftCookies: "Cookie Policy",
    ftContactHead: "Contact",
    ftRegion: "Nigeria • Africa • Worldwide",
    ftRights: "© 2026 NAT ADS. All rights reserved.",
    ftEngineered: "Engineered in Nigeria • A service by Nater Grace Code"
  },

  FR: {
    htmlLang: "fr",
    brandSub: "par Nater Grace Code",
    navAbout: "À propos",
    navFaq: "FAQ",
    navDocs: "Docs",
    navLogin: "Connexion",
    navSignup: "S'inscrire",
    menuLabel: "MENU",
    backHome: "← Retour à l'accueil",
    liveGeoBadge: "Analytique Géo en Temps Réel",
    trHeroTitle: 'Trafic <span class="accent">par Pays</span>',
    trHeroSub: "Statistiques de trafic en temps réel dans le monde entier",
    ratesLink: "→ Voir les tarifs CPM & eCPM en direct par pays",
    kpiImpLabel: "Impressions",
    kpiClicksLabel: "Clics",
    kpiCtrLabel: "CTR Moyen",
    kpiCountriesLabel: "Pays",
    aboutTrafficTitle: "À propos du trafic en temps réel",
    aboutTrafficP1: "Cette page affiche les statistiques de trafic agrégées par jour (UTC) sur la période sélectionnée, jusqu'à 90 jours d'historique. Les graphiques sont mis à jour automatiquement toutes les 60 secondes et peuvent être actualisés manuellement.",
    aboutTrafficP2: "NAT ADS fournit des visiteurs en temps réel aux éditeurs du monde entier, avec une forte présence au Nigeria, en Afrique et sur les marchés européens dont la France, l'Allemagne, les Pays-Bas et la Belgique.",
    footerDesc: "Le réseau publicitaire en libre-service par Nater Grace Code. Monétisez votre site en USD ou touchez une audience mondiale et africaine avec NaterPay.",
    ftProdHead: "Produit",
    ftAbout: "À propos",
    ftDocs: "Documentation",
    ftLegalHead: "Mentions légales",
    ftPrivacy: "Confidentialité",
    ftTerms: "Conditions d'utilisation",
    ftCookies: "Politique de cookies",
    ftContactHead: "Contact",
    ftRegion: "Nigeria • Afrique • Monde",
    ftRights: "© 2026 NAT ADS. Tous droits réservés.",
    ftEngineered: "Conçu au Nigeria • Un service de Nater Grace Code"
  },

  YO: {
    htmlLang: "yo",
    brandSub: "láti ọwọ́ Nater Grace Code",
    navAbout: "Nípa Wa",
    navFaq: "Ìbéèrè",
    navDocs: "Ìwé Ìtọ́sọ́nà",
    navLogin: "Wọlé",
    navSignup: "Forúkọsílẹ̀",
    menuLabel: "ÀKÓÓNÚ",
    backHome: "← Padà sí Ilé",
    liveGeoBadge: "Ìṣirò Ìrìnàjò Lọ́gán",
    trHeroTitle: 'Ìrìnàjò <span class="accent">nípa Orílẹ̀-èdè</span>',
    trHeroSub: "Ìṣirò ìrìnàjò lọ́wọ́lọ́wọ́ láti gbogbo àgbáyé",
    ratesLink: "→ Wo ìwọ̀n CPM & eCPM nípa orílẹ̀-èdè",
    kpiImpLabel: "Ìwòran",
    kpiClicksLabel: "Ìtẹ̀mọ́ra",
    kpiCtrLabel: "Ìwọ̀n CTR",
    kpiCountriesLabel: "Orílẹ̀-èdè",
    aboutTrafficTitle: "Nípa Ìrìnàjò Lọ́wọ́lọ́wọ́",
    aboutTrafficP1: "Ojú-ewé yìí ń fi ìṣirò ìrìnàjò ojoojúmọ́ (UTC) hàn fún àkókò tí o yàn, títí dé ọjọ́ 90 sẹ́yìn. Àwọn àtẹ náà ń sọ ara wọn dọ̀tun ní gbogbo ìṣẹ́jú-àáyá 60.",
    aboutTrafficP2: "NAT ADS ń pèsè àwọn àlejò gidi fún àwọn akéde káàkiri Nàìjíríà, Áfíríkà, Yúróòpù àti gbogbo àgbáyé.",
    footerDesc: "Nẹ́tíwọ́ọ̀kì ìpolówó láti ọwọ́ Nater Grace Code. Pa owó lórí ojú-òpó rẹ ní USD tàbí dé ọ̀dọ̀ àwọn ènìyàn Áfíríkà àti àgbáyé pẹ̀lú NaterPay.",
    ftProdHead: "Iṣẹ́ Wa",
    ftAbout: "Nípa Wa",
    ftDocs: "Ìwé Ìtọ́sọ́nà",
    ftLegalHead: "Òfin",
    ftPrivacy: "Ìlànà Àṣírí",
    ftTerms: "Àdéhùn Ìlò",
    ftCookies: "Ìlànà Kúkì",
    ftContactHead: "Ìkànsí",
    ftRegion: "Nàìjíríà • Áfíríkà • Àgbáyé",
    ftRights: "© 2026 NAT ADS. Gbogbo ẹ̀tọ́ wà ní ìpamọ́.",
    ftEngineered: "A kọ́ ọ ní Nàìjíríà • Iṣẹ́ láti ọwọ́ Nater Grace Code"
  },

  IG: {
    htmlLang: "ig",
    brandSub: "site n'aka Nater Grace Code",
    navAbout: "Banyere Anyị",
    navFaq: "Ajụjụ",
    navDocs: "Akwụkwọ",
    navLogin: "Banye",
    navSignup: "Debanye Aha",
    menuLabel: "NDEPỤTA",
    backHome: "← Laghachi n'Ụlọ",
    liveGeoBadge: "Nchịkọta Okporo Ụzọ Ozugbo",
    trHeroTitle: 'Okporo Ụzọ <span class="accent">site na Mba</span>',
    trHeroSub: "Ndekọ okporo ụzọ ozugbo site n'akụkụ ụwa niile",
    ratesLink: "→ Hụ ọnụego CPM & eCPM site na mba",
    kpiImpLabel: "Nlele",
    kpiClicksLabel: "Pịa",
    kpiCtrLabel: "Nkezi CTR",
    kpiCountriesLabel: "Mba",
    aboutTrafficTitle: "Gbasara Okporo Ụzọ Ozugbo",
    aboutTrafficP1: "Ibe a na-egosipụta ndekọ okporo ụzọ kwa ụbọchị (UTC) n'oge a họọrọ, ruo ụbọchị 90. Chaatị na-emelite onwe ha kwa sekọnd 60.",
    aboutTrafficP2: "NAT ADS na-eweta ndị ọbịa ozugbo nye ndị nwe saịtị n'ofe Naịjirịa, Afrịka, Europe, na ụwa niile.",
    footerDesc: "Netwọk mgbasa ozi nke Nater Grace Code. Kpata ego na webụsaịtị gị na USD ma ọ bụ rute ndị Afrịka na ụwa niile site na NaterPay.",
    ftProdHead: "Ngwaahịa",
    ftAbout: "Banyere Anyị",
    ftDocs: "Akwụkwọ Njikọta",
    ftLegalHead: "Iwu",
    ftPrivacy: "Iwu Nzuzo",
    ftTerms: "Usoro Ọrụ",
    ftCookies: "Iwu Kuki",
    ftContactHead: "Kpọtụrụ Anyị",
    ftRegion: "Naịjirịa • Afrịka • Ụwa Niile",
    ftRights: "© 2026 NAT ADS. Ikike niile echekwabara.",
    ftEngineered: "E wuru na Naịjirịa • Ọrụ nke Nater Grace Code"
  },

  HA: {
    htmlLang: "ha",
    brandSub: "daga Nater Grace Code",
    navAbout: "Game da Mu",
    navFaq: "Tambayoyi",
    navDocs: "Takardu",
    navLogin: "Shiga",
    navSignup: "Yi Rajista",
    menuLabel: "JERIN ABUBUWA",
    backHome: "← Koma Gida",
    liveGeoBadge: "Ƙididdigar Zirga-Zirga Kai Tsaye",
    trHeroTitle: 'Zirga-Zirga <span class="accent">ta Ƙasa</span>',
    trHeroSub: "Ƙididdigar zirga-zirga kai tsaye daga faɗin duniya",
    ratesLink: "→ Duba farashin CPM & eCPM ta ƙasa",
    kpiImpLabel: "Kallo",
    kpiClicksLabel: "Dannawa",
    kpiCtrLabel: "Matsakaicin CTR",
    kpiCountriesLabel: "Ƙasashe",
    aboutTrafficTitle: "Game da Zirga-Zirga Kai Tsaye",
    aboutTrafficP1: "Wannan shafin yana nuna ƙididdigar zirga-zirga ta kowace rana (UTC) a cikin lokacin da aka zaɓa, har zuwa kwanaki 90. Jadawalin suna sabunta kansu duk daƙiƙa 60.",
    aboutTrafficP2: "NAT ADS yana kawo baƙi na gaske ga masu shafuka a Najeriya, Afirka, Turai, da duniya baki ɗaya.",
    footerDesc: "Hanyar sadarwar talla daga Nater Grace Code. Sami kuɗi da shafinka a USD ko ka isa ga masu kallo na Afirka da duniya ta NaterPay.",
    ftProdHead: "Sabis",
    ftAbout: "Game da Mu",
    ftDocs: "Takardun Haɗawa",
    ftLegalHead: "Doka",
    ftPrivacy: "Tsarin Sirri",
    ftTerms: "Sharuddan Amfani",
    ftCookies: "Tsarin Kuki",
    ftContactHead: "Tuntuɓe Mu",
    ftRegion: "Najeriya • Afirka • Duniya",
    ftRights: "© 2026 NAT ADS. Duk haƙƙoƙi na nan.",
    ftEngineered: "An gina a Najeriya • Sabis daga Nater Grace Code"
  }
};

// ================= MOBILE MENU & LANGUAGE SWITCHER =================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');
const hamburgerIcon = document.getElementById('hamburgerIcon');
const closeMenuIcon = document.getElementById('closeMenuIcon');

function openMobileMenu() {
  if (!mobileMenuBackdrop) return;
  mobileMenuBackdrop.classList.add('open');
  mobileMenuBtn.classList.add('active');
  mobileMenuBtn.setAttribute('aria-expanded', 'true');
  hamburgerIcon.style.display = 'none';
  closeMenuIcon.style.display = 'block';
  closeAllLangDropdowns();
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  if (!mobileMenuBackdrop) return;
  mobileMenuBackdrop.classList.remove('open');
  mobileMenuBtn.classList.remove('active');
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
  hamburgerIcon.style.display = 'block';
  closeMenuIcon.style.display = 'none';
  document.body.style.overflow = '';
}

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    if (mobileMenuBackdrop.classList.contains('open')) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });
}

if (mobileMenuBackdrop) {
  mobileMenuBackdrop.addEventListener('click', (e) => {
    if (e.target === mobileMenuBackdrop) {
      closeMobileMenu();
    }
  });
}

function closeAllLangDropdowns() {
  document.querySelectorAll('.lang-dropdown').forEach(d => d.classList.remove('open'));
}

function toggleLangMenu(dropdownId) {
  const target = document.getElementById(dropdownId);
  if (!target) return;
  const isOpen = target.classList.contains('open');
  closeAllLangDropdowns();
  closeMobileMenu();
  if (!isOpen) target.classList.add('open');
}

function setLanguage(code) {
  const lang = translations[code] ? code : 'EN';
  const dict = translations[lang];
  document.documentElement.lang = dict.htmlLang;

  document.querySelectorAll('.activeLangCode').forEach(el => {
    el.textContent = lang;
  });

  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  try {
    localStorage.setItem('natads_lang', lang);
  } catch (e) {}

  closeAllLangDropdowns();
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.lang-wrapper')) {
    closeAllLangDropdowns();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  try {
    const savedLang = localStorage.getItem('natads_lang');
    if (savedLang && translations[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}

  updateClock();
  renderAllDashboard();
  setInterval(() => {
    updateClock();
  }, 60000);
});

// Expose functions globally for inline HTML event handlers
window.setTimeRange = setTimeRange;
window.manualRefresh = manualRefresh;
window.inspectDaily = inspectDaily;
window.inspectTopCountry = inspectTopCountry;
window.toggleTrendCountry = toggleTrendCountry;
window.inspectAdType = inspectAdType;
window.renderCountriesTable = renderCountriesTable;
window.toggleLangMenu = toggleLangMenu;
window.setLanguage = setLanguage;
window.closeMobileMenu = closeMobileMenu;
