# NAT ADS

> **Offline-first publisher & advertiser frontend** built by **Nater Grace Code** and powered by **NaterPay** — static HTML5, CSS3, and vanilla JavaScript.

---

## Highlights

* **Publisher & Advertiser Suite:** Landing page, login/signup preview flows, dashboard, website analytics (`7D` / `14D` / `30D` / `90D`), and **Manage & stats** view with local preview persistence.
* **Ad Formats & Guides:** Banner, rectangle, skyscraper, native, interstitial, popunder, and rewarded formats, plus live traffic, API reference, docs, about, and FAQ pages.
* **Offline-First & Backend-Ready:** Powered by `js/offline.js` (storage, clipboard, navigation, and feedback), with unimplemented server actions clearly labeled **“Awaiting backend implementation”**.

---

## Project Structure

```text
nat-ads/
├── index.html, about.html, api.html, docs.html, faq.html, traffic.html
├── dashboard.html, manage-website.html, login.html, signup.html
├── css/        # Per-page stylesheets (index.css → traffic.css)
├── js/         # index.js, api.js, dashboard.js, docs.js, login.js, manage-website.js, offline.js, signup.js
└── README.md
