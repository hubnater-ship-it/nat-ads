# NAT ADS

NAT ADS is a simplified, offline-first publisher and advertiser frontend built by **Nater Grace Code** and powered by **NaterPay**. It is a static HTML5, CSS3, and vanilla JavaScript project.

## Features

- Center-aligned, responsive NAT ADS landing page
- Sticky desktop/mobile navigation
- Publisher and advertiser marketplace cards
- NaterPay instant-deposit information
- Banner, rectangle, skyscraper, native, interstitial, popunder, and rewarded ad formats
- Four-step publishing process and transparent rates table
- Publisher dashboard, website analytics, settings, and code snippet preview
- Login and signup preview flows
- Live traffic, API reference, documentation, about, and FAQ pages
- Offline handling that displays **“Awaiting backend implementation”** when backend actions are unavailable
- Mobile, tablet, and desktop layouts with no horizontal page overflow

## Project structure

```text
nat-ads/
├── index.html
├── about.html
├── api.html
├── dashboard.html
├── docs.html
├── faq.html
├── login.html
├── manage-website.html
├── signup.html
├── traffic.html
├── css/
│   ├── index.css
│   ├── about.css
│   ├── api.css
│   ├── dashboard.css
│   ├── docs.css
│   ├── faq.css
│   ├── login.css
│   ├── manage-website.css
│   ├── signup.css
│   └── traffic.css
├── js/
│   ├── index.js
│   ├── about.js
│   ├── api.js
│   ├── dashboard.js
│   ├── docs.js
│   ├── faq.js
│   ├── login.js
│   ├── manage-website.js
│   ├── signup.js
│   └── traffic.js
└── README.md
```

## Run locally

From the project folder:

```bash
npx serve .
```

Then open `http://localhost:3000`.

All account, deposit, API, analytics, and settings actions are UI-only until the backend is implemented. Dashboard preview mode is available from `login.html`.

## Backend routes shown in the frontend

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/websites/:id/analytics` | Website analytics |
| POST | `/api/v1/websites/:id/verify` | Website verification |
| PATCH | `/api/v1/websites/:id` | Ad settings |
| DELETE | `/api/v1/websites/:id` | Remove a website |
| POST | `/api/v1/rewards/verify` | Reward verification |

© 2026 NAT ADS. All rights reserved.
**NAT ADS by Nater Grace Code • Powered by NaterPay**
