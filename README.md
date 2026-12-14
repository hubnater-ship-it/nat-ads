# NAT ADS — Publisher & Advertiser Ad Network Platform

**NAT ADS** is a self-serve advertising and publisher monetization web platform built by **Nater Grace Code** and powered by **NaterPay**. It enables website owners to monetize traffic through AI-driven automatic ad placements and rewarded interstitials, while providing advertisers with self-serve campaign management and wallet funding.

---

## Key Features

### 1. Publisher Website Management & Domain Verification
* **Domain Ownership Verification:** Guided verification banner and crawler trigger (`POST /api/v1/websites/:id/verify`) to confirm `<head>` script installation before serving live ads.
* **AI Automatic Ads & Ad Density Controls:** Toggle AI-powered automatic ad positioning on or off (`data-automatic`) and configure ad density (`data-density`) across **Low** (UX-focused), **Medium** (balanced), and **High** (maximum revenue).
* **Website Categorization:** Supports **General**, **Technology**, **Business**, **Health**, **Finance**, **Education**, **Entertainment**, **Shopping**, and **Travel**.
* **Universal & Manual Ad Snippets:** Dynamically generates one-click copyable snippets for the asynchronous universal publisher script (`ads.js`) and optional manual banner slot containers (`.natads-slot`).
* **Client-Side State Sync:** Synchronizes website metadata and settings across `dashboard.html` and `manage-website.html` via `localStorage` (`natads_websites_cache`) alongside REST API persistence.

### 2. Interstitial Ads & Server-Verified Reward API
* **High-CPM Full-Screen Formats:** Monetize page transitions, content unlocks, game lives, or downloads with full-screen video and image interstitials (`$0.60+ CPM`).
* **Client Trigger & Server Callback:** Exposes `window.NATADS.showInterstitial()` on the client, returning a `rewardToken` verified server-side via `POST /api/v1/rewards/verify`.

### 3. Publisher Analytics & Fill Diagnostics
* **Timeframe Filtering:** Inspect performance across **7D**, **14D**, **30D**, and **90D** windows.
* **6-Card KPI Overview:** Tracks **Revenue**, **Paid Views** (billable impressions), **Total Views** (all ad requests), **Paid Clicks**, **CTR**, and **Fill Rate**.
* **Custom Zero-Dependency SVG Charts:** Renders responsive `460x185` SVG area/polyline trend charts for **Views**, **Clicks**, **Earnings**, and **CTR** without external charting libraries.
* **Display Rate & Fill Diagnostics:** Displays a visual Paid Display Rate progress meter, **Paid Impressions**, **Unfilled / Blocked** requests, **Effective RPM**, and a 4-point optimization guide.
* **Geographic & Lifetime Reporting:** Breaks down **Top Countries** by views, clicks, and revenue alongside cumulative **Lifetime Totals**.

### 4. Built-In 5-Language Localization (`i18n`)
Instant client-side translation (`data-i18n`) persisted in `localStorage` (`natads_lang`):
* **English (`EN`)**
* **Français (`FR`)**
* **Yorùbá (`YO`)**
* **Igbo (`IG`)**
* **Hausa (`HA`)**

### 5. Authentication Gate & UI Preview Mode
* Protects publisher routes with Bearer token session checks (`natads_auth_token` in `localStorage` / `sessionStorage`).
* Includes **UI Preview Mode** (`preview_session_token`) so developers and reviewers can test settings updates, snippet generation, timeframe switching, and translations without a live backend server.

---

## Project Structure

```text
nat-ads/
├── login.html                 # Sign-in page and session token initialization
├── dashboard.html             # Main workspace (Overview, Websites, + Create Ad, Campaigns, Deposit, Settings)
├── manage-website.html        # Per-website analytics, ad code generator, reward API, and ad settings
├── css/
│   └── manage-website.css     # Responsive dark-theme UI, grids, cards, and pinned top/bottom navigation shell
├── js/
│   └── manage-website.js      # REST API client, SVG chart builder, i18n engine, and website state manager
└── README.md                  # Project documentation
```

---

## Tech Stack

* **Frontend:** Semantic HTML5, Modern CSS3 (Custom Properties, Grid/Flexbox, Pinned Top/Bottom Viewport Shell), Vanilla JavaScript (ES6+)
* **Charts & Graphics:** Custom inline SVG generator & crisp inline SVG icons
* **Typography:** Outfit, Plus Jakarta Sans, Playfair Display, JetBrains Mono (Google Fonts)
* **Ecosystem & Payments:** Nater Grace Code • Powered by **NaterPay**

---

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/nat-ads.git](https://github.com/your-username/nat-ads.git)
   cd nat-ads
   ```

2. **Start a local static server:**
   ```bash
   npx serve .
   ```

3. **Open in your browser:**
   * Visit `http://localhost:3000/manage-website.html` (or open via `dashboard.html`).
   * On the **Authentication Required** dialog, click **Continue in UI Preview Mode** to explore all analytics views, code generators, settings forms, and language switchers locally.

---

## Backend API Specification (`/api/v1`)

All authenticated requests include `Authorization: Bearer <token>` and `Content-Type: application/json`:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/websites/:id/analytics?days=7` | Fetch website details, KPI totals, SVG chart series, and country breakdown |
| `POST` | `/api/v1/websites/:id/verify` | Verify `<head>` publisher script installation and activate live ad serving |
| `PATCH` | `/api/v1/websites/:id` | Update website name, category, ad density, automatic ads, and interstitial toggle |
| `DELETE` | `/api/v1/websites/:id` | Delete a publisher website and stop ad serving on its placements |
| `POST` | `/api/v1/rewards/verify` | Verify a client-side `rewardToken` returned after an interstitial completion |

---

## Publisher Integration Snippets

### 1. Universal Publisher Script (`<head>`)
```html
<script async src="[https://natads.natergracecode.com/ads.js](https://natads.natergracecode.com/ads.js)"
        data-website-id="YOUR_WEBSITE_ID"
        data-automatic="true"
        data-density="medium"></script>
```

### 2. Optional Manual Banner Slot (`<body>`)
```html
<div class="natads-slot"
     data-website-id="YOUR_WEBSITE_ID"
     data-format="banner"
     data-size="728x90"></div>
```

### 3. Rewarded Interstitial Client Trigger
```javascript
window.NATADS && window.NATADS.showInterstitial({
  websiteId: "YOUR_WEBSITE_ID",
  userId: "USER_ID",
  onComplete: ({ rewardToken }) => fetch("/your-reward-endpoint", {
    method: "POST",
    body: JSON.stringify({ rewardToken })
  })
});
```

---

## License & Credits

© 2026 **NAT ADS**. All rights reserved.  
A service by **Nater Grace Code** • Powered by **NaterPay**
