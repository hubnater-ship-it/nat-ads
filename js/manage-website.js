// ================= BACKEND-READY API CLIENT =================
const NATADS_API_BASE = '/api/v1';

function getAuthToken() {
  try {
    return localStorage.getItem('natads_auth_token') || sessionStorage.getItem('natads_auth_token') || '';
  } catch (e) {
    return '';
  }
}

function isPreviewSession() {
  return getAuthToken() === 'preview_session_token';
}

function enablePreviewSession() {
  try {
    sessionStorage.setItem('natads_auth_token', 'preview_session_token');
  } catch (e) {}
  document.getElementById('authGateOverlay').classList.remove('active');
}

function enforceAuthSession() {
  const token = getAuthToken();
  const gate = document.getElementById('authGateOverlay');
  if (!token) {
    gate.classList.add('active');
    return false;
  }
  gate.classList.remove('active');
  return true;
}

function logoutSession() {
  try {
    localStorage.removeItem('natads_auth_token');
    sessionStorage.removeItem('natads_auth_token');
    localStorage.removeItem('natads_user');
  } catch (e) {}
  window.location.href = 'login.html';
}

async function apiRequest(endpoint, options = {}) {
  const token = getAuthToken();
  if (!token) {
    enforceAuthSession();
    throw new Error(t('errNotAuthenticated'));
  }

  const headers = Object.assign(
    {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    options.headers || {}
  );

  const response = await fetch(`${NATADS_API_BASE}${endpoint}`, Object.assign({}, options, { headers }));
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(t('errBackendNotConnected'));
  }
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || t('errBackendNotConnected'));
  }
  return data;
}

// ================= WEBSITE & ANALYTICS STATE =================
const pageState = {
  siteId: '',
  site: null,
  days: 7,
  analytics: {
    revenue: 0,
    paidViews: 0,
    totalViews: 0,
    paidClicks: 0,
    ctr: 0,
    fillRate: 0,
    series: [],
    countries: []
  }
};

function getWebsiteIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id') || '';
}

function loadCachedWebsites() {
  try {
    const raw = localStorage.getItem('natads_websites_cache');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {}
  return [];
}

function saveCachedWebsites(list) {
  try {
    localStorage.setItem('natads_websites_cache', JSON.stringify(list));
  } catch (e) {}
}

function resolveCurrentWebsite() {
  const requestedId = getWebsiteIdFromUrl();
  const cached = loadCachedWebsites();
  let found = requestedId ? cached.find(s => s.id === requestedId) : cached[0];

  if (!found) {
    found = {
      id: requestedId || 'site_default',
      name: 'YOUR WEBSITE',
      url: 'https://example.com',
      category: 'General',
      density: 'medium',
      automaticAds: true,
      allowInterstitial: true,
      verified: false,
      live: false,
      views: 0,
      clicks: 0,
      earnings: 0
    };
  }

  pageState.siteId = found.id;
  pageState.site = found;
}

// ================= TRANSLATIONS =================
const translations = {
  EN: {
    brandSub: "by Nater Grace Code",
    gateTitle: "Authentication Required",
    gateDesc: "You must sign in with a verified NAT ADS account session to manage your publisher website.",
    gateLoginBtn: "Go to Sign In",
    gatePreviewBtn: "Continue in UI Preview Mode",
    navDashboard: "Dashboard",
    navWebsites: "Websites",
    navCreateAd: "+ Create Ad",
    navAds: "Ads",
    navCampaigns: "Campaigns",
    navSettings: "Settings",
    backWebsites: "← Back to Websites",
    verifyTitle: "Domain Verification Pending",
    verifyDesc: "Place the NAT ADS script in your site's <head> tag, then click verify so our crawler can confirm ownership and begin serving live ads.",
    btnVerifyNow: "Verify Domain Now",
    kpiRevenue: "Revenue",
    kpiPaidViews: "Paid Views",
    subPaidViews: "Billable impressions",
    kpiTotalViews: "Total Views",
    subTotalViews: "All ad requests",
    kpiPaidClicks: "Paid Clicks",
    subPaidClicks: "Verified clicks",
    kpiCtr: "CTR",
    subCtr: "Click-through rate",
    kpiFillRate: "Fill Rate",
    subFillRate: "Paid / Total views",
    chartViews: "Views",
    chartClicks: "Clicks",
    chartEarnings: "Earnings",
    chartCtr: "CTR",
    secTopCountries: "Top Countries",
    subTopCountries: "Geographic breakdown of verified views, clicks, and earnings",
    emptyCountries: "No country traffic recorded for this timeframe yet. Traffic appears automatically once your ad code goes live.",
    secDisplayRate: "Display Rate & Fill Diagnostics",
    subDisplayRate: "Ratio of paid impressions served versus total ad requests on your pages",
    lblDisplayRatio: "Paid Display Rate",
    diagPaid: "Paid Impressions",
    diagUnfilled: "Unfilled / Blocked",
    diagAvgCpm: "Effective RPM",
    howToImproveTitle: "How to improve",
    imp1Title: "Load Script in <head>",
    imp1Desc: "Placing ads.js inside <head> initializes the auction immediately before visitors scroll past above-the-fold slots.",
    imp2Title: "Keep Automatic Ads On",
    imp2Desc: "AI auto-placement adapts banner, anchor, and native units to mobile and desktop screen viewports for higher fill.",
    imp3Title: "Use Medium or High Density",
    imp3Desc: "Balanced or high ad density opens more eligible ad slots per session without hurting page load speed.",
    imp4Title: "Enable Interstitial Ads",
    imp4Desc: "Interstitial and rewarded placements unlock $0.60+ CPM campaigns and boost overall site RPM.",
    secLifetime: "Lifetime Totals",
    subLifetime: "Cumulative verified performance since this website was registered",
    ltRevenue: "Lifetime Revenue",
    ltPaidViews: "Lifetime Paid Views",
    ltTotalViews: "Lifetime Total Views",
    ltPaidClicks: "Lifetime Paid Clicks",
    secAdCode: "Ad Code",
    subAdCode: "Place this code in your website's <head> section or before the closing </body> tag.",
    lblUniversalScript: "Universal Publisher Script",
    lblManualSlot: "Optional Manual Ad Slot Container",
    helpManualSlot: "Optional: paste this div wherever you want an explicit banner or rectangle placement in addition to Automatic Ads.",
    secInterstitialApi: "Interstitial Ads & Reward API",
    subInterstitialApi: "Monetize full-screen transitions and rewarded user actions ($0.60+ CPM) with server-verified callbacks",
    lblEnableInterstitial: "Allow Interstitial & Rewarded Ads",
    helpEnableInterstitial: "Enable full-screen video/image interstitials on this domain",
    lblRewardTrigger: "Client Trigger & Server Verification (/api/v1/rewards/verify)",
    helpRewardTrigger: "Call NATADS.showInterstitial() when a user unlocks a chapter, game life, or download, then verify the returned rewardToken on your server using your API Key from Settings.",
    btnManageApiKeys: "Manage Reward API Keys in Settings →",
    secAdSettings: "Ad Settings",
    subAdSettings: "Configure website category, ad density, and AI automatic ad placements",
    lblSiteName: "Website Name",
    lblSiteCategory: "Website Category",
    lblAdDensity: "Ad Density",
    lblAutomaticAds: "Automatic Ads",
    helpAutomaticAds: "Let AI automatically place ads in optimal positions",
    btnSaveAdSettings: "Save Ad Settings",
    btnRemoveSite: "Remove Website",
    modalDelTitle: "Remove Website?",
    modalDelDesc: "Removing this website will stop ad serving on its placements. Any verified unpaid earnings remain safely in your NAT ADS balance.",
    btnCancel: "Cancel",
    btnConfirmDelete: "Yes, Remove",
    ftRights: "© 2026 NAT ADS. All rights reserved.",
    ftEngineered: "A service by Nater Grace Code • Powered by NaterPay",
    errNotAuthenticated: "Session expired. Please sign in again.",
    errBackendNotConnected: "Awaiting backend API endpoint connection."
  },
  FR: {
    brandSub: "par Nater Grace Code",
    gateTitle: "Authentification Requise",
    gateDesc: "Vous devez vous connecter avec une session NAT ADS vérifiée pour gérer votre site web.",
    gateLoginBtn: "Aller à la connexion",
    gatePreviewBtn: "Continuer en mode aperçu",
    navDashboard: "Tableau",
    navWebsites: "Sites web",
    navCreateAd: "+ Créer pub",
    navAds: "Annonces",
    navCampaigns: "Campagnes",
    navSettings: "Paramètres",
    backWebsites: "← Retour aux sites web",
    verifyTitle: "Vérification du domaine en attente",
    verifyDesc: "Placez le script NAT ADS dans la balise <head> de votre site, puis cliquez sur vérifier.",
    btnVerifyNow: "Vérifier le domaine",
    kpiRevenue: "Revenus",
    kpiPaidViews: "Vues payées",
    subPaidViews: "Impressions facturables",
    kpiTotalViews: "Vues totales",
    subTotalViews: "Toutes les requêtes",
    kpiPaidClicks: "Clics payés",
    subPaidClicks: "Clics vérifiés",
    kpiCtr: "CTR",
    subCtr: "Taux de clics",
    kpiFillRate: "Taux de remplissage",
    subFillRate: "Vues payées / totales",
    chartViews: "Vues",
    chartClicks: "Clics",
    chartEarnings: "Gains",
    chartCtr: "CTR",
    secTopCountries: "Meilleurs pays",
    subTopCountries: "Répartition géographique des vues, clics et revenus vérifiés",
    emptyCountries: "Aucun trafic par pays enregistré pour cette période.",
    secDisplayRate: "Taux d'affichage et diagnostics",
    subDisplayRate: "Ratio des impressions payées par rapport aux requêtes totales",
    lblDisplayRatio: "Taux d'affichage payé",
    diagPaid: "Impressions payées",
    diagUnfilled: "Non remplies / Bloquées",
    diagAvgCpm: "RPM effectif",
    howToImproveTitle: "Comment améliorer",
    imp1Title: "Charger le script dans <head>",
    imp1Desc: "Placer ads.js dans <head> lance l'enchère immédiatement avant le défilement.",
    imp2Title: "Activer les annonces automatiques",
    imp2Desc: "Le placement automatique IA adapte les formats aux écrans mobiles et ordinateurs.",
    imp3Title: "Densité moyenne ou élevée",
    imp3Desc: "Une densité équilibrée ou élevée ouvre plus d'emplacements par visite.",
    imp4Title: "Activer les interstitiels",
    imp4Desc: "Les formats interstitiels débloquent des campagnes à 0,60 $+ CPM.",
    secLifetime: "Totaux à vie",
    subLifetime: "Performance cumulée vérifiée depuis l'ajout de ce site",
    ltRevenue: "Revenus totaux",
    ltPaidViews: "Vues payées totales",
    ltTotalViews: "Vues totales",
    ltPaidClicks: "Clics payés totaux",
    secAdCode: "Code publicitaire",
    subAdCode: "Placez ce code dans la section <head> ou avant la balise fermante </body>.",
    lblUniversalScript: "Script éditeur universel",
    lblManualSlot: "Emplacement manuel optionnel",
    helpManualSlot: "Optionnel : collez cette div à l'endroit souhaité.",
    secInterstitialApi: "Annonces interstitielles & API Reward",
    subInterstitialApi: "Monétisez les transitions plein écran (0,60 $+ CPM) avec vérification serveur",
    lblEnableInterstitial: "Autoriser les annonces interstitielles",
    helpEnableInterstitial: "Activer les interstitiels vidéo/image plein écran sur ce domaine",
    lblRewardTrigger: "Déclencheur client & vérification serveur (/api/v1/rewards/verify)",
    helpRewardTrigger: "Appelez NATADS.showInterstitial() puis vérifiez rewardToken côté serveur.",
    btnManageApiKeys: "Gérer les clés API dans Paramètres →",
    secAdSettings: "Paramètres publicitaires",
    subAdSettings: "Configurez la catégorie, la densité et le placement automatique IA",
    lblSiteName: "Nom du site web",
    lblSiteCategory: "Catégorie du site",
    lblAdDensity: "Densité publicitaire",
    lblAutomaticAds: "Annonces automatiques",
    helpAutomaticAds: "Laissez l'IA placer automatiquement les annonces aux meilleures positions",
    btnSaveAdSettings: "Enregistrer les paramètres",
    btnRemoveSite: "Supprimer le site",
    modalDelTitle: "Supprimer ce site web ?",
    modalDelDesc: "La suppression arrêtera la diffusion d'annonces sur ce domaine.",
    btnCancel: "Annuler",
    btnConfirmDelete: "Oui, supprimer",
    ftRights: "© 2026 NAT ADS. Tous droits réservés.",
    ftEngineered: "Un service de Nater Grace Code • Propulsé par NaterPay",
    errNotAuthenticated: "Session expirée. Veuillez vous reconnecter.",
    errBackendNotConnected: "En attente de connexion à l'API backend."
  },
  YO: {
    brandSub: "láti ọwọ́ Nater Grace Code",
    gateTitle: "Ìwọlé Ṣe Pàtàkì",
    gateDesc: "O gbọ́dọ̀ wọlé pẹ̀lú àkáǹtì NAT ADS tí a fọwọ́sí láti ṣàkóso ojú-òpó rẹ.",
    gateLoginBtn: "Lọ sí Ojú-ìwé Ìwọlé",
    gatePreviewBtn: "Tẹ̀síwájú ní Ipò Àwòkọ́",
    navDashboard: "Pátákó",
    navWebsites: "Ojú-òpó",
    navCreateAd: "+ Ìpolówó",
    navAds: "Ìpolówó",
    navCampaigns: "Ìpolongo",
    navSettings: "Ètò",
    backWebsites: "← Padà sí Àwọn Ojú-òpó",
    verifyTitle: "Ìfọwọ́sí Ojú-òpó Ń Dúró",
    verifyDesc: "Fi kóòdù NAT ADS sínú <head> ojú-òpó rẹ, lẹ́yìn náà tẹ bọ́tìnì ìfọwọ́sí.",
    btnVerifyNow: "Fọwọ́sí Ojú-òpó Báyìí",
    kpiRevenue: "Èrè",
    kpiPaidViews: "Ìwòran Tí A Sanwó",
    subPaidViews: "Ìwòran tó yẹ fún sísan",
    kpiTotalViews: "Àpapọ̀ Ìwòran",
    subTotalViews: "Gbogbo ìbéèrè ìpolówó",
    kpiPaidClicks: "Ìtẹ̀mọ́ra Tí A Sanwó",
    subPaidClicks: "Ìtẹ̀mọ́ra tí a fọwọ́sí",
    kpiCtr: "CTR",
    subCtr: "Ìwọ̀n ìtẹ̀mọ́ra",
    kpiFillRate: "Ìwọ̀n Ìkún",
    subFillRate: "Ìwòran tí a sanwó / àpapọ̀",
    chartViews: "Ìwòran",
    chartClicks: "Ìtẹ̀mọ́ra",
    chartEarnings: "Èrè",
    chartCtr: "CTR",
    secTopCountries: "Àwọn Orílẹ̀-èdè Tó Ga Jù",
    subTopCountries: "Ìpín ìwòran, ìtẹ̀mọ́ra àti èrè ní orílẹ̀-èdè kọ̀ọ̀kan",
    emptyCountries: "Kò sí ìwòran láti orílẹ̀-èdè kankan síbẹ̀ fún àkókò yìí.",
    secDisplayRate: "Ìwọ̀n Ìfihàn Ìpolówó",
    subDisplayRate: "Ìfiwéra ìpolówó tí a fihàn pẹ̀lú gbogbo ìbéèrè",
    lblDisplayRatio: "Ìwọ̀n Ìfihàn Tí A Sanwó",
    diagPaid: "Ìwòran Tí A Sanwó",
    diagUnfilled: "Tí Kò Kún / Tí A Dènà",
    diagAvgCpm: "RPM Gidi",
    howToImproveTitle: "Bí o ṣe lè mú un sunwọ̀n sí i",
    imp1Title: "Fi Kóòdù Sínú <head>",
    imp1Desc: "Fífi ads.js sínú <head> ń bẹ̀rẹ̀ ìpolówó kíákíá kí àlejò tó yí ojú-ìwé.",
    imp2Title: "Jẹ́ Kí Ìpolówó Aládàáṣe Wà Ní Ṣíṣẹ́",
    imp2Desc: "AI yóò fi ìpolówó sí àwọn ààyè tó dára jùlọ lórí fóònù àti kọ̀ǹpútà.",
    imp3Title: "Lo Ìwọ̀n Ìpolówó Àárín tàbí Gíga",
    imp3Desc: "Èyí ń pèsè ààyè ìpolówó púpọ̀ sí i láì fa ojú-ìwé lọ́ra.",
    imp4Title: "Mú Ìpolówó Interstitial Ṣiṣẹ́",
    imp4Desc: "Interstitial ń fún ọ ní owó CPM $0.60+ tó ga jù.",
    secLifetime: "Àpapọ̀ Gbogbo Ìgbà",
    subLifetime: "Àpapọ̀ iṣẹ́ tí a fọwọ́sí láti ìgbà tí o ti fi ojú-òpó yìí kún un",
    ltRevenue: "Àpapọ̀ Èrè",
    ltPaidViews: "Àpapọ̀ Ìwòran Tí A Sanwó",
    ltTotalViews: "Àpapọ̀ Gbogbo Ìwòran",
    ltPaidClicks: "Àpapọ̀ Ìtẹ̀mọ́ra",
    secAdCode: "Kóòdù Ìpolówó",
    subAdCode: "Fi kóòdù yìí sínú <head> tàbí kí o tó pa </body> dé.",
    lblUniversalScript: "Kóòdù Akéde Àgbáyé",
    lblManualSlot: "Ààyè Ìpolówó Àṣàyàn",
    helpManualSlot: "Àṣàyàn: lẹ div yìí sí ibikíbi tí o bá fẹ́ kí ìpolówó hàn.",
    secInterstitialApi: "Ìpolówó Interstitial & Reward API",
    subInterstitialApi: "Pa owó pẹ̀lú ìpolówó ìbòjú kíkún ($0.60+ CPM) àti ẹ̀bùn olùlò",
    lblEnableInterstitial: "Gba Ìpolówó Interstitial Láàyè",
    helpEnableInterstitial: "Mú ìpolówó fídíò/àwòrán ìbòjú kíkún ṣiṣẹ́ lórí ojú-òpó yìí",
    lblRewardTrigger: "Ìṣàkóso & Ìfọwọ́sí Sáfà (/api/v1/rewards/verify)",
    helpRewardTrigger: "Pe NATADS.showInterstitial() láti fún olùlò ní ẹ̀bùn lẹ́yìn ìwòran.",
    btnManageApiKeys: "Ṣàkóso Kọ́kọ́rọ́ API ní Ètò →",
    secAdSettings: "Ètò Ìpolówó",
    subAdSettings: "Ṣàtúnṣe ẹ̀ka ojú-òpó, ìwọ̀n ìpolówó, àti AI aládàáṣe",
    lblSiteName: "Orúkọ Ojú-òpó",
    lblSiteCategory: "Ẹ̀ka Ojú-òpó",
    lblAdDensity: "Ìwọ̀n Ìpolówó",
    lblAutomaticAds: "Ìpolówó Aládàáṣe",
    helpAutomaticAds: "Jẹ́ kí AI fi ìpolówó sí àwọn ipò tó dára jùlọ",
    btnSaveAdSettings: "Fi Ètò Pamọ́",
    btnRemoveSite: "Yọ Ojú-òpó Kúrò",
    modalDelTitle: "Yọ Ojú-òpó Kúrò?",
    modalDelDesc: "Yíyọ ojú-òpó yìí yóò dá ìpolówó dúró lórí rẹ̀.",
    btnCancel: "Fagilé",
    btnConfirmDelete: "Bẹ́ẹ̀ ni, Yọ ọ́",
    ftRights: "© 2026 NAT ADS. Gbogbo ẹ̀tọ́ wà ní ìpamọ́.",
    ftEngineered: "Iṣẹ́ láti ọwọ́ Nater Grace Code • NaterPay",
    errNotAuthenticated: "Ìwọlé ti parí. Jọ̀wọ́ tún wọlé.",
    errBackendNotConnected: "A ń dúró de ìsopọ̀ backend API."
  },
  IG: {
    brandSub: "site n'aka Nater Grace Code",
    gateTitle: "Achọrọ Nbanye",
    gateDesc: "Ị ga-eji akaụntụ NAT ADS ekwenyere banye iji jikwaa webụsaịtị gị.",
    gateLoginBtn: "Gaa na Nbanye",
    gatePreviewBtn: "Gaa n'ihu na Nlele UI",
    navDashboard: "Dashboard",
    navWebsites: "Webụsaịtị",
    navCreateAd: "+ Mgbasa",
    navAds: "Mgbasa",
    navCampaigns: "Mgbasa Ozi",
    navSettings: "Ntọala",
    backWebsites: "← Laghachi na Webụsaịtị",
    verifyTitle: "Nkwenye Domain Na-eche",
    verifyDesc: "Tinye koodu NAT ADS n'ime <head> webụsaịtị gị, wee pịa nkwenye.",
    btnVerifyNow: "Kwenye Domain Ugbu A",
    kpiRevenue: "Ego Ewetara",
    kpiPaidViews: "Nlele Akwụrụ Ụgwọ",
    subPaidViews: "Nlele a na-akwụ ụgwọ",
    kpiTotalViews: "Nlele Niile",
    subTotalViews: "Arịrịọ mgbasa ozi niile",
    kpiPaidClicks: "Pịa Akwụrụ Ụgwọ",
    subPaidClicks: "Pịa ekwenyere",
    kpiCtr: "CTR",
    subCtr: "Ọnụego pịa",
    kpiFillRate: "Ọnụego Njuputa",
    subFillRate: "Nlele akwụrụ ụgwọ / niile",
    chartViews: "Nlele",
    chartClicks: "Pịa",
    chartEarnings: "Ego",
    chartCtr: "CTR",
    secTopCountries: "Mba Kachasị Elu",
    subTopCountries: "Nkewa mba nke nlele, pịa na ego ekwenyere",
    emptyCountries: "Enweghị nlele mba edere maka oge a.",
    secDisplayRate: "Ọnụego Ngosi Mgbasa Ozi",
    subDisplayRate: "Ọnụego mgbasa ozi egosiri megide arịrịọ niile",
    lblDisplayRatio: "Ọnụego Ngosi Akwụrụ Ụgwọ",
    diagPaid: "Nlele Akwụrụ Ụgwọ",
    diagUnfilled: "Ejighị / Egbochiri",
    diagAvgCpm: "RPM Dị Irè",
    howToImproveTitle: "Otu esi emeziwanye",
    imp1Title: "Tinye Koodu n'ime <head>",
    imp1Desc: "Itinye ads.js n'ime <head> na-amalite mgbasa ozi ozugbo.",
    imp2Title: "Debe Mgbasa Ozi Akpaghị Aka",
    imp2Desc: "AI na-etinye mgbasa ozi n'ebe kacha mma na ekwentị na kọmputa.",
    imp3Title: "Jiri Njupụta Etiti ma ọ bụ Elu",
    imp3Desc: "Njupụta dị mma na-emeghe ohere mgbasa ozi karịa.",
    imp4Title: "Kwado Mgbasa Interstitial",
    imp4Desc: "Interstitial na-enye CPM $0.60+ dị elu.",
    secLifetime: "Mkpokọta Oge Niile",
    subLifetime: "Nchịkọta arụmọrụ ekwenyere kemgbe edebanyere webụsaịtị a",
    ltRevenue: "Ego Oge Niile",
    ltPaidViews: "Nlele Akwụrụ Ụgwọ Niile",
    ltTotalViews: "Nlele Niile",
    ltPaidClicks: "Pịa Akwụrụ Ụgwọ Niile",
    secAdCode: "Koodu Mgbasa Ozi",
    subAdCode: "Tinye koodu a n'ime <head> ma ọ bụ tupu </body>.",
    lblUniversalScript: "Koodu Onye Bipụtara",
    lblManualSlot: "Oghere Mgbasa Ozi Nhọrọ",
    helpManualSlot: "Nhọrọ: tinye div a ebe ị chọrọ mgbasa ozi.",
    secInterstitialApi: "Mgbasa Interstitial & Reward API",
    subInterstitialApi: "Nweta ego site na mgbasa ozi ihuenyo zuru ezu ($0.60+ CPM)",
    lblEnableInterstitial: "Kwe ka Mgbasa Interstitial dị",
    helpEnableInterstitial: "Kwado mgbasa ozi vidiyo/foto ihuenyo zuru ezu na webụsaịtị a",
    lblRewardTrigger: "Nkwenye Server (/api/v1/rewards/verify)",
    helpRewardTrigger: "Kpọọ NATADS.showInterstitial() iji nye onye ọrụ ụgwọ ọrụ mgbe o lechara.",
    btnManageApiKeys: "Jikwaa Igodo API na Ntọala →",
    secAdSettings: "Ntọala Mgbasa Ozi",
    subAdSettings: "Hazie ụdị webụsaịtị, njupụta mgbasa ozi na AI akpaghị aka",
    lblSiteName: "Aha Webụsaịtị",
    lblSiteCategory: "Ụdị Webụsaịtị",
    lblAdDensity: "Njupụta Mgbasa Ozi",
    lblAutomaticAds: "Mgbasa Ozi Akpaghị Aka",
    helpAutomaticAds: "Kwe ka AI tinye mgbasa ozi n'ebe kacha mma",
    btnSaveAdSettings: "Chekwaa Ntọala",
    btnRemoveSite: "Wepụ Webụsaịtị",
    modalDelTitle: "Wepụ Webụsaịtị?",
    modalDelDesc: "Iwepụ webụsaịtị a ga-akwụsị mgbasa ozi na ya.",
    btnCancel: "Kagbuo",
    btnConfirmDelete: "Ee, Wepụ",
    ftRights: "© 2026 NAT ADS. Ikike niile echekwabara.",
    ftEngineered: "Ọrụ nke Nater Grace Code • NaterPay",
    errNotAuthenticated: "Oge nbanye agwụla. Biko banye ọzọ.",
    errBackendNotConnected: "Na-eche njikọ backend API."
  },
  HA: {
    brandSub: "daga Nater Grace Code",
    gateTitle: "Ana Buƙatar Shiga",
    gateDesc: "Dole ne ka shiga da ingantaccen asusun NAT ADS don sarrafa shafinka.",
    gateLoginBtn: "Je zuwa Shiga",
    gatePreviewBtn: "Ci gaba a Yanayin Dubawa",
    navDashboard: "Dashboard",
    navWebsites: "Shafuka",
    navCreateAd: "+ Talla",
    navAds: "Tallace-tallace",
    navCampaigns: "Kamfen",
    navSettings: "Saituna",
    backWebsites: "← Koma Shafuka",
    verifyTitle: "Ana Jiran Tabbatar da Shafi",
    verifyDesc: "Sanya lambar NAT ADS a cikin <head> na shafinka, sannan ka danna tabbatarwa.",
    btnVerifyNow: "Tabbatar da Shafi Yanzu",
    kpiRevenue: "Riba",
    kpiPaidViews: "Kallo da Aka Biya",
    subPaidViews: "Kallon da ake biya",
    kpiTotalViews: "Jimillar Kallo",
    subTotalViews: "Duk buƙatun talla",
    kpiPaidClicks: "Dannawa da Aka Biya",
    subPaidClicks: "Dannawa da aka tabbatar",
    kpiCtr: "CTR",
    subCtr: "Yawan dannawa",
    kpiFillRate: "Yawan Cika Talla",
    subFillRate: "Kallo da aka biya / jimilla",
    chartViews: "Kallo",
    chartClicks: "Dannawa",
    chartEarnings: "Riba",
    chartCtr: "CTR",
    secTopCountries: "Ƙasashe Masu Yawa",
    subTopCountries: "Rarraba kallo, dannawa da riba ta ƙasa",
    emptyCountries: "Babu bayanan ƙasashe a wannan lokacin tukuna.",
    secDisplayRate: "Yawan Nuna Talla",
    subDisplayRate: "Kwatanta tallan da aka biya da jimillar buƙatun talla",
    lblDisplayRatio: "Yawan Nuna Talla da Aka Biya",
    diagPaid: "Kallo da Aka Biya",
    diagUnfilled: "Wanda Ba a Cika Ba",
    diagAvgCpm: "RPM na Gaskiya",
    howToImproveTitle: "Yadda za a inganta",
    imp1Title: "Sanya Lamba a cikin <head>",
    imp1Desc: "Sanya ads.js a cikin <head> yana fara talla nan take kafin mai kallo ya gangara.",
    imp2Title: "Bar Tallace-tallace na Atomatik a Kunne",
    imp2Desc: "AI yana daidaita talla a waya da kwamfuta don samun riba mai yawa.",
    imp3Title: "Yi Amfani da Yawan Talla Matsakaici ko Mai Yawa",
    imp3Desc: "Yana buɗe ƙarin wuraren talla ba tare da rage saurin shafi ba.",
    imp4Title: "Kunna Tallan Interstitial",
    imp4Desc: "Interstitial yana buɗe kamfen na $0.60+ CPM.",
    secLifetime: "Jimillar Duk Lokaci",
    subLifetime: "Jimillar aikin da aka tabbatar tun lokacin da aka yi rajistar wannan shafin",
    ltRevenue: "Jimillar Riba",
    ltPaidViews: "Jimillar Kallo da Aka Biya",
    ltTotalViews: "Jimillar Kallo",
    ltPaidClicks: "Jimillar Dannawa",
    secAdCode: "Lambar Talla",
    subAdCode: "Sanya wannan lambar a cikin <head> ko kafin rufe </body>.",
    lblUniversalScript: "Lambar Mai Wallafa",
    lblManualSlot: "Wurin Talla na Zaɓi",
    helpManualSlot: "Na zaɓi: liƙa wannan div a duk inda kake son talla ya fito.",
    secInterstitialApi: "Tallan Interstitial & Reward API",
    subInterstitialApi: "Sami kuɗi da tallan cikakken allo ($0.60+ CPM) da lada ga masu amfani",
    lblEnableInterstitial: "Bada Izinin Tallan Interstitial",
    helpEnableInterstitial: "Kunna tallan bidiyo/hoto na cikakken allo a wannan shafin",
    lblRewardTrigger: "Tabbatarwar Uwar Garke (/api/v1/rewards/verify)",
    helpRewardTrigger: "Kira NATADS.showInterstitial() don ba mai amfani lada bayan kallo.",
    btnManageApiKeys: "Sarrafa Maɓallan API a Saituna →",
    secAdSettings: "Saitunan Talla",
    subAdSettings: "Saita rukunin shafi, yawan talla, da AI atomatik",
    lblSiteName: "Sunan Shafi",
    lblSiteCategory: "Rukunin Shafi",
    lblAdDensity: "Yawan Talla",
    lblAutomaticAds: "Tallace-tallace na Atomatik",
    helpAutomaticAds: "Bari AI ya sanya tallace-tallace a wuraren da suka fi dacewa",
    btnSaveAdSettings: "Ajiye Saituna",
    btnRemoveSite: "Cire Shafi",
    modalDelTitle: "Cire Shafi?",
    modalDelDesc: "Cire wannan shafin zai dakatar da nuna talla a kansa.",
    btnCancel: "Soke",
    btnConfirmDelete: "Eh, Cire",
    ftRights: "© 2026 NAT ADS. Duk haƙƙoƙi na nan.",
    ftEngineered: "Sabis daga Nater Grace Code • NaterPay",
    errNotAuthenticated: "Lokacin shiga ya ƙare. Da fatan za a sake shiga.",
    errBackendNotConnected: "Ana jiran haɗin backend API."
  }
};

let currentLang = 'EN';

function t(key) {
  return (translations[currentLang] && translations[currentLang][key]) || translations.EN[key] || key;
}

function toggleLangDropdown() {
  document.getElementById('langDropdown').classList.toggle('open');
}

function setLanguage(code) {
  currentLang = translations[code] ? code : 'EN';
  document.documentElement.lang = currentLang.toLowerCase();
  document.getElementById('activeLangLabel').textContent = currentLang;

  document.querySelectorAll('#langDropdown button').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t(key)) el.textContent = t(key);
  });

  renderAnalytics();
  renderTopCountries();

  try { localStorage.setItem('natads_lang', currentLang); } catch (e) {}
  document.getElementById('langDropdown').classList.remove('open');
}

// ================= RENDER WEBSITE DETAILS & CODE SNIPPETS =================
function renderWebsiteHeaderAndForms() {
  const site = pageState.site;
  if (!site) return;

  document.title = `${site.name} — Manage Website · NAT ADS`;
  document.getElementById('manageSiteTitle').textContent = site.name;

  const urlEl = document.getElementById('manageSiteUrl');
  urlEl.textContent = site.url;
  urlEl.href = site.url;

  const vBadge = document.getElementById('siteVerifiedBadge');
  vBadge.className = `badge ${site.verified ? 'badge-verified' : 'badge-pending'}`;
  vBadge.textContent = site.verified ? '✓ Verified' : 'Pending Verification';

  const liveBadge = document.getElementById('siteLiveBadge');
  liveBadge.style.display = site.live ? 'inline-flex' : 'none';

  document.getElementById('siteCategoryBadge').textContent = site.category || 'General';
  document.getElementById('domainVerifyBanner').style.display = site.verified ? 'none' : 'block';

  // Populate Settings inputs
  document.getElementById('editSiteNameInput').value = site.name || '';
  document.getElementById('editSiteCategorySelect').value = site.category || 'General';
  document.getElementById('editSiteDensitySelect').value = site.density || 'medium';
  document.getElementById('editSiteAutoAdsCheck').checked = site.automaticAds !== false;
  document.getElementById('siteInterstitialCheck').checked = site.allowInterstitial !== false;

  updateCodeSnippets();
}

function updateCodeSnippets() {
  const site = pageState.site;
  const autoAds = document.getElementById('editSiteAutoAdsCheck').checked;
  const density = document.getElementById('editSiteDensitySelect').value || 'medium';

  document.getElementById('universalScriptCode').textContent =
    `<script async src="https://natads.natergracecode.com/ads.js" data-website-id="${site.id}" data-automatic="${autoAds}" data-density="${density}"></script>`;

  document.getElementById('manualSlotCode').textContent =
    `<div class="natads-slot" data-website-id="${site.id}" data-format="banner" data-size="728x90"></div>`;

  document.getElementById('rewardTriggerCode').textContent =
    `window.NATADS && window.NATADS.showInterstitial({ websiteId: "${site.id}", userId: "USER_ID", onComplete: ({ rewardToken }) => fetch("/your-reward-endpoint", { method: "POST", body: JSON.stringify({ rewardToken }) }) });`;
}

// ================= TIMEFRAME & ANALYTICS RENDER =================
function getDayLabels(days) {
  if (days === 7) return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  if (days === 14) return ['D1', 'D3', 'D5', 'D7', 'D9', 'D11', 'D14'];
  if (days === 30) return ['D1', 'D6', 'D12', 'D18', 'D24', 'D27', 'D30'];
  return ['W1', 'W3', 'W5', 'W7', 'W9', 'W11', 'W13'];
}

function buildTrendChartSvg({ labels, values, strokeColor, maxFallback }) {
  const w = 460;
  const h = 185;
  const padLeft = 46;
  const padRight = 20;
  const padTop = 20;
  const baseLineY = 148;
  const plotW = w - padLeft - padRight;
  const plotH = baseLineY - padTop;

  const safeVals = (values && values.length === labels.length) ? values : labels.map(() => 0);
  const rawMax = Math.max(...safeVals, 0);
  const maxVal = rawMax > 0 ? rawMax * 1.2 : maxFallback;

  const yTicks = [1, 0.75, 0.5, 0.25, 0].map(ratio => {
    const val = maxVal * ratio;
    return Number.isInteger(maxFallback) && rawMax === 0
      ? Math.round(val).toString()
      : (val >= 10 ? Math.round(val).toString() : val.toFixed(2).replace(/\.00$/, ''));
  });

  const stepX = labels.length > 1 ? plotW / (labels.length - 1) : plotW;
  const coords = safeVals.map((v, idx) => {
    const x = padLeft + idx * stepX;
    const ratio = maxVal > 0 ? Math.min(1, Math.max(0, v / maxVal)) : 0;
    const y = baseLineY - ratio * plotH;
    return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), v };
  });

  const pointsAttr = coords.map(c => `${c.x},${c.y}`).join(' ');
  const areaAttr = `${padLeft},${baseLineY} ${pointsAttr} ${coords[coords.length - 1].x},${baseLineY}`;

  return `
    <g stroke="rgba(148,163,184,0.14)" stroke-dasharray="3 3">
      <line x1="${padLeft}" y1="20" x2="${w - padRight}" y2="20"/>
      <line x1="${padLeft}" y1="52" x2="${w - padRight}" y2="52"/>
      <line x1="${padLeft}" y1="84" x2="${w - padRight}" y2="84"/>
      <line x1="${padLeft}" y1="116" x2="${w - padRight}" y2="116"/>
    </g>
    <polygon points="${areaAttr}" fill="${strokeColor}" fill-opacity="0.14"/>
    <polyline fill="none" stroke="${strokeColor}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${pointsAttr}"/>
    ${coords.map(c => `<circle cx="${c.x}" cy="${c.y}" r="3.4" fill="${strokeColor}"/>`).join('')}
    <g fill="#94a3b8" font-size="10.5" font-family="JetBrains Mono" text-anchor="end">
      <text x="${padLeft - 8}" y="24">${yTicks[0]}</text>
      <text x="${padLeft - 8}" y="56">${yTicks[1]}</text>
      <text x="${padLeft - 8}" y="88">${yTicks[2]}</text>
      <text x="${padLeft - 8}" y="120">${yTicks[3]}</text>
      <text x="${padLeft - 8}" y="152">${yTicks[4]}</text>
    </g>
    <g fill="#94a3b8" font-size="11" font-family="Outfit" text-anchor="middle">
      ${coords.map((c, idx) => `<text x="${c.x}" y="170">${labels[idx]}</text>`).join('')}
    </g>
  `;
}

function renderAnalytics() {
  const site = pageState.site || {};
  const a = pageState.analytics;

  const revenue = Number(a.revenue || site.earnings || 0);
  const paidViews = Number(a.paidViews || site.views || 0);
  const totalViews = Number(a.totalViews || site.views || 0);
  const paidClicks = Number(a.paidClicks || site.clicks || 0);
  const ctr = paidViews > 0 ? (paidClicks / paidViews) * 100 : Number(a.ctr || 0);
  const fillRate = totalViews > 0 ? (paidViews / totalViews) * 100 : Number(a.fillRate || 0);

  document.getElementById('kpiRevenueVal').textContent = `$${revenue.toFixed(2)}`;
  document.getElementById('kpiRevenueSub').textContent = `Last ${pageState.days} days`;
  document.getElementById('kpiPaidViewsVal').textContent = paidViews.toLocaleString();
  document.getElementById('kpiTotalViewsVal').textContent = totalViews.toLocaleString();
  document.getElementById('kpiPaidClicksVal').textContent = paidClicks.toLocaleString();
  document.getElementById('kpiCtrVal').textContent = `${ctr.toFixed(2)}%`;
  document.getElementById('kpiFillRateVal').textContent = `${fillRate.toFixed(1)}%`;

  // Diagnostics
  const unfilled = Math.max(0, totalViews - paidViews);
  const rpm = paidViews > 0 ? (revenue / paidViews) * 1000 : 0;
  document.getElementById('diagDisplayRatePct').textContent = `${fillRate.toFixed(1)}%`;
  document.getElementById('diagProgressFill').style.width = `${Math.min(100, fillRate).toFixed(1)}%`;
  document.getElementById('diagPaidCount').textContent = paidViews.toLocaleString();
  document.getElementById('diagUnfilledCount').textContent = unfilled.toLocaleString();
  document.getElementById('diagRpmVal').textContent = `$${rpm.toFixed(2)}`;

  // Lifetime Totals
  document.getElementById('ltRevenueVal').textContent = `$${Number(site.earnings || revenue).toFixed(2)}`;
  document.getElementById('ltPaidViewsVal').textContent = Number(site.views || paidViews).toLocaleString();
  document.getElementById('ltTotalViewsVal').textContent = Number(site.views || totalViews).toLocaleString();
  document.getElementById('ltPaidClicksVal').textContent = Number(site.clicks || paidClicks).toLocaleString();

  // Trend Charts
  const labels = getDayLabels(pageState.days);
  const series = Array.isArray(a.series) && a.series.length === labels.length ? a.series : [];

  const viewVals = series.map(d => Number(d.views || 0));
  const clickVals = series.map(d => Number(d.clicks || 0));
  const earnVals = series.map(d => Number(d.earnings || 0));
  const ctrVals = series.map(d => Number(d.ctr || 0));

  document.getElementById('chartViewsPill').textContent = `${paidViews.toLocaleString()} views`;
  document.getElementById('chartClicksPill').textContent = `${paidClicks.toLocaleString()} clicks`;
  document.getElementById('chartEarningsPill').textContent = `$${revenue.toFixed(2)}`;
  document.getElementById('chartCtrPill').textContent = `${ctr.toFixed(2)}%`;

  document.getElementById('svgChartViews').innerHTML = buildTrendChartSvg({
    labels,
    values: viewVals,
    strokeColor: '#38bdf8',
    maxFallback: 1
  });

  document.getElementById('svgChartClicks').innerHTML = buildTrendChartSvg({
    labels,
    values: clickVals,
    strokeColor: '#818cf8',
    maxFallback: 1
  });

  document.getElementById('svgChartEarnings').innerHTML = buildTrendChartSvg({
    labels,
    values: earnVals,
    strokeColor: '#f59e0b',
    maxFallback: 4
  });

  document.getElementById('svgChartCtr').innerHTML = buildTrendChartSvg({
    labels,
    values: ctrVals,
    strokeColor: '#10b981',
    maxFallback: 1
  });
}

function renderTopCountries() {
  const container = document.getElementById('topCountriesContainer');
  const countries = pageState.analytics.countries || [];

  if (countries.length === 0) {
    container.innerHTML = `
      <div class="country-row-card">
        <p class="helper-text">${t('emptyCountries')}</p>
      </div>
    `;
    return;
  }

  const maxViews = Math.max(...countries.map(c => Number(c.views || 0)), 1);
  container.innerHTML = countries.map(item => {
    const views = Number(item.views || 0);
    const clicks = Number(item.clicks || 0);
    const rev = Number(item.revenue || 0).toFixed(2);
    const pct = Math.round((views / maxViews) * 100);
    return `
      <div class="country-row-card">
        <div class="country-row-top">
          <span>${escapeHtml(item.country)}</span>
          <span class="mono" style="font-size:0.78rem; color:#34d399;">${views.toLocaleString()} views · ${clicks} clicks · $${rev}</span>
        </div>
        <div class="country-bar-track">
          <div class="country-bar-fill" style="width:${pct}%;"></div>
        </div>
      </div>
    `;
  }).join('');
}

async function fetchWebsiteAnalytics(days) {
  if (!pageState.siteId || isPreviewSession()) {
    renderAnalytics();
    renderTopCountries();
    return;
  }

  try {
    const res = await apiRequest(`/websites/${encodeURIComponent(pageState.siteId)}/analytics?days=${days}`);
    if (res && res.website) {
      pageState.site = Object.assign({}, pageState.site, res.website);
      syncSiteToCache();
      renderWebsiteHeaderAndForms();
    }
    if (res && res.analytics) {
      pageState.analytics = Object.assign({}, pageState.analytics, res.analytics);
    }
  } catch (e) {
    // Gracefully keep verified zeroed metrics if backend is offline
  }

  renderAnalytics();
  renderTopCountries();
}

function selectTimeframe(days, btn) {
  pageState.days = days;
  document.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  fetchWebsiteAnalytics(days);
}

// ================= ACTIONS: VERIFY, SAVE SETTINGS, DELETE =================
async function verifyWebsiteDomain() {
  try {
    const res = await apiRequest(`/websites/${encodeURIComponent(pageState.siteId)}/verify`, {
      method: 'POST'
    });
    if (res && res.verified) {
      pageState.site.verified = true;
      pageState.site.live = true;
      syncSiteToCache();
      renderWebsiteHeaderAndForms();
      showToast('Domain verified and live!');
    }
  } catch (err) {
    if (isPreviewSession()) {
      pageState.site.verified = true;
      pageState.site.live = true;
      syncSiteToCache();
      renderWebsiteHeaderAndForms();
      showToast('Domain marked Verified in UI Preview Mode.');
    } else {
      showToast(err.message);
    }
  }
}

async function saveWebsiteAdSettings(e) {
  if (e) e.preventDefault();
  const name = document.getElementById('editSiteNameInput').value.trim();
  const category = document.getElementById('editSiteCategorySelect').value || 'General';
  const density = document.getElementById('editSiteDensitySelect').value || 'medium';
  const automaticAds = document.getElementById('editSiteAutoAdsCheck').checked;
  const allowInterstitial = document.getElementById('siteInterstitialCheck').checked;

  if (!name) {
    showToast('Please enter a valid website name.');
    return;
  }

  const updates = { name, category, density, automaticAds, allowInterstitial };

  try {
    await apiRequest(`/websites/${encodeURIComponent(pageState.siteId)}`, {
      method: 'PATCH',
      body: JSON.stringify(updates)
    });
    Object.assign(pageState.site, updates);
    syncSiteToCache();
    renderWebsiteHeaderAndForms();
    showToast('Ad settings saved!');
  } catch (err) {
    if (isPreviewSession()) {
      Object.assign(pageState.site, updates);
      syncSiteToCache();
      renderWebsiteHeaderAndForms();
      showToast('Ad settings saved in UI Preview Mode!');
    } else {
      showToast(err.message);
    }
  }
}

function syncSiteToCache() {
  const list = loadCachedWebsites();
  const idx = list.findIndex(s => s.id === pageState.siteId);
  if (idx >= 0) {
    list[idx] = Object.assign({}, list[idx], pageState.site);
  } else {
    list.push(pageState.site);
  }
  saveCachedWebsites(list);
}

function openDeleteModal() {
  document.getElementById('deleteSiteModal').classList.add('open');
}

function closeDeleteModal() {
  document.getElementById('deleteSiteModal').classList.remove('open');
}

async function confirmDeleteWebsite() {
  try {
    await apiRequest(`/websites/${encodeURIComponent(pageState.siteId)}`, {
      method: 'DELETE'
    });
  } catch (err) {
    if (!isPreviewSession()) {
      showToast(err.message);
      closeDeleteModal();
      return;
    }
  }

  const list = loadCachedWebsites().filter(s => s.id !== pageState.siteId);
  saveCachedWebsites(list);
  window.location.href = 'dashboard.html#websites';
}

// ================= HELPERS =================
function copyTextFromEl(elId) {
  const text = document.getElementById(elId)?.textContent || '';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast('Copied to clipboard!');
    }).catch(() => {
      showToast('Copied!');
    });
  } else {
    showToast('Copied!');
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg) {
  const bar = document.getElementById('toastBar');
  bar.textContent = msg;
  bar.style.display = 'block';
  clearTimeout(window._tTimer);
  window._tTimer = setTimeout(() => { bar.style.display = 'none'; }, 4000);
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.lang-wrapper')) {
    document.getElementById('langDropdown').classList.remove('open');
  }
});

// ================= INIT =================
document.addEventListener('DOMContentLoaded', () => {
  enforceAuthSession();
  resolveCurrentWebsite();
  renderWebsiteHeaderAndForms();
  renderAnalytics();
  renderTopCountries();

  document.getElementById('editSiteAutoAdsCheck').addEventListener('change', updateCodeSnippets);
  document.getElementById('editSiteDensitySelect').addEventListener('change', updateCodeSnippets);

  try {
    const savedLang = localStorage.getItem('natads_lang');
    if (savedLang && translations[savedLang]) {
      setLanguage(savedLang);
    } else {
      setLanguage('EN');
    }
  } catch (e) {
    setLanguage('EN');
  }

  fetchWebsiteAnalytics(7);
});
