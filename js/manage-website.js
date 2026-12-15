// ================= BACKEND API CLIENT =================
const NATADS_API_BASE = '/api/v1';
const DEFAULT_AD_TYPES = ['native', 'interstitial'];

function getAuthToken() {
  try {
    return localStorage.getItem('natads_auth_token') || sessionStorage.getItem('natads_auth_token') || '';
  } catch (e) {
    return '';
  }
}

function logoutSession() {
  try {
    localStorage.removeItem('natads_auth_token');
    sessionStorage.removeItem('natads_auth_token');
    localStorage.removeItem('natads_user');
  } catch (e) {}
  window.location.href = 'login.html';
}

async function apiRequest(endpoint, options = {}, { silent = false } = {}) {
  const token = getAuthToken();
  if (!token) {
    if (!silent) throw new Error(t('errBackendRequired'));
    return null;
  }

  const headers = Object.assign(
    { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    options.headers || {}
  );

  try {
    const response = await fetch(`${NATADS_API_BASE}${endpoint}`, Object.assign({}, options, { headers }));
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      if (!silent) throw new Error(t('errBackendRequired'));
      return null;
    }
    const data = await response.json();
    if (!response.ok) {
      if (!silent) throw new Error(data.message || t('errBackendRequired'));
      return null;
    }
    return data;
  } catch (err) {
    if (!silent) {
      throw new Error(err.message && err.message !== 'Failed to fetch' ? err.message : t('errBackendRequired'));
    }
    return null;
  }
}

// ================= STATE =================
const pageState = {
  siteId: '',
  site: null,
  days: 7,
  analytics: {
    revenue: 0,
    paidViews: 0,
    totalViews: 0,
    paidClicks: 0,
    totalClicks: 0,
    ctr: 0,
    fillRate: 0,
    earnedToday: 0,
    lastPaidViewAgo: '—',
    requestsLastHour: 0,
    checkedAgo: '0s ago',
    fundedAdsCount: 0,
    displayRate: 0,
    adRequests: 0,
    adsDelivered: 0,
    viewableAds: 0,
    noAdToShow: 0,
    requestErrors: 0,
    blockedCount: 0,
    coveredSlots: 0,
    series: [],
    countries: []
  }
};

function getWebsiteIdFromUrl() {
  return new URLSearchParams(window.location.search).get('id') || '';
}

function loadCachedWebsites() {
  try {
    const parsed = JSON.parse(localStorage.getItem('natads_websites_cache') || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveCachedWebsites(list) {
  try { localStorage.setItem('natads_websites_cache', JSON.stringify(list)); } catch (e) {}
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
      density: 'medium',
      automaticAds: true,
      allowedAdTypes: [...DEFAULT_AD_TYPES],
      verified: true,
      live: true,
      views: 0,
      uniqueViews: 0,
      clicks: 0,
      paidClicks: 0,
      earnings: 0
    };
  }

  if (!Array.isArray(found.allowedAdTypes)) {
    found.allowedAdTypes = [...DEFAULT_AD_TYPES];
  }

  pageState.siteId = found.id;
  pageState.site = found;
}

// ================= TRANSLATIONS =================
const translations = {
  EN: {
    navDashboard: "Dashboard",
    navWebsites: "Websites",
    navCreateAdStacked: "Create<br>Ad",
    navAds: "Ads",
    navCampaigns: "Campaigns",
    navSettings: "Settings",
    btnDeposit: "Deposit",
    btnLogout: "Logout",
    backWebsites: "← Back to Websites",
    secAnalytics: "Analytics",
    kpiRevenue: "Revenue",
    subRevenue: "earnings in range",
    kpiPaidViews: "Paid Views",
    subPaidViews: "earned money",
    kpiTotalViews: "Total Views",
    subTotalViews: "incl. spam/repeat",
    kpiPaidClicks: "Paid Clicks",
    kpiCtr: "CTR",
    subCtr: "paid / paid",
    kpiFillRate: "Fill Rate",
    subFillRate: "paid / all views",
    chartViews: "Views",
    chartClicks: "Clicks",
    subChartPaidVsTotal: "Paid vs Total",
    chartEarnings: "Earnings",
    subChartEarnings: "Daily revenue",
    chartCtr: "CTR trend",
    subChartCtr: "Paid clicks / paid views per day",
    secTopCountries: "Top countries",
    emptyCountries: "No country traffic recorded for this range yet.",
    secDisplayRate: "Display Rate",
    subDisplayRate: "How often your ad code actually shows a viewable ad",
    chartDisplayRate: "Display rate",
    secHowToImprove: "How to improve",
    subHowToImprove: "Based on your own numbers for this range",
    secLifetime: "Lifetime Totals",
    subLifetime: "All-time figures across every range",
    ltTotalViews: "Total Views",
    ltUniqueViews: "Unique Views",
    ltTotalClicks: "Total Clicks",
    ltPaidClicks: "Paid Clicks",
    ltRevenue: "Earnings",
    lifetimeNote: "Earnings come only from <strong>unique views</strong> and <strong>valid clicks</strong> from real visitors. Repeat views, bot activity and proxy/VPN/datacenter traffic are shown in the totals but are automatically filtered out of payouts.",
    secAdCode: "Ad Code",
    subAdCode: "Place this script in your website's <head> section. It will automatically find the best positions for ads.",
    secInterstitialApi: "Interstitial Ads & Reward API",
    interstitialDesc: "Premium full-screen ads: users watch the ad to the end and you earn <strong>$0.30 per 1000 complete views</strong>. Enable <span class=\"c-orange\">interstitial</span> under “Allowed Ad Types” below, then follow the step-by-step setup guide in the docs — including the server-verified Reward API for games and apps.",
    btnSetupGuide: "View setup guide →",
    secAdSettings: "Ad Settings",
    lblAutomaticAds: "Automatic Ads",
    helpAutomaticAds: "Let AI automatically place ads in optimal positions",
    lblAdDensity: "Ad Density",
    lblAllowedTypes: "Allowed Ad Types",
    typeBanner: "Banner",
    typeSkyscraper: "Skyscraper",
    typeRectangle: "Rectangle",
    typeNative: "Native",
    typeAnchor: "Anchor",
    typePopunder: "Popunder",
    typeInterstitial: "Interstitial",
    allowedTypesHint: "<strong>interstitial</strong> = full-screen ads with a mandatory watch time — enable to earn premium CPV rates on complete views (see “Interstitial Ads &amp; Reward API” above, or the <a href=\"dashboard.html#settings\" class=\"inline-doc-link\">docs</a> for the full integration guide",
    btnSaveAdSettings: "Save Settings",
    errBackendRequired: "This feature requires a connected backend server."
  },
  DE: {
    navDashboard: "Dashboard",
    navWebsites: "Websites",
    navCreateAdStacked: "Anzeige<br>erstellen",
    navAds: "Anzeigen",
    navCampaigns: "Kampagnen",
    navSettings: "Einstellungen",
    btnDeposit: "Einzahlen",
    btnLogout: "Abmelden",
    backWebsites: "← Zurück zu Websites",
    secAnalytics: "Analysen",
    kpiRevenue: "Umsatz",
    subRevenue: "Einnahmen im Zeitraum",
    kpiPaidViews: "Bezahlte Aufrufe",
    subPaidViews: "verdientes Geld",
    kpiTotalViews: "Gesamtaufrufe",
    subTotalViews: "inkl. Spam/Wiederholungen",
    kpiPaidClicks: "Bezahlte Klicks",
    kpiCtr: "CTR",
    subCtr: "bezahlt / bezahlt",
    kpiFillRate: "Füllrate",
    subFillRate: "bezahlt / alle Aufrufe",
    chartViews: "Aufrufe",
    chartClicks: "Klicks",
    subChartPaidVsTotal: "Bezahlt vs. Gesamt",
    chartEarnings: "Einnahmen",
    subChartEarnings: "Täglicher Umsatz",
    chartCtr: "CTR-Trend",
    subChartCtr: "Bezahlte Klicks / bezahlte Aufrufe pro Tag",
    secTopCountries: "Top-Länder",
    emptyCountries: "Für diesen Zeitraum wurden noch keine Länderdaten erfasst.",
    secDisplayRate: "Anzeigerate",
    subDisplayRate: "Wie oft Ihr Anzeigencode tatsächlich eine sichtbare Anzeige zeigt",
    chartDisplayRate: "Anzeigerate",
    secHowToImprove: "Verbesserungsvorschläge",
    subHowToImprove: "Basierend auf Ihren eigenen Zahlen für diesen Zeitraum",
    secLifetime: "Gesamtwerte",
    subLifetime: "Gesamtzahlen über alle Zeiträume",
    ltTotalViews: "Gesamtaufrufe",
    ltUniqueViews: "Eindeutige Aufrufe",
    ltTotalClicks: "Gesamtklicks",
    ltPaidClicks: "Bezahlte Klicks",
    ltRevenue: "Einnahmen",
    lifetimeNote: "Einnahmen stammen nur aus <strong>eindeutigen Aufrufen</strong> und <strong>gültigen Klicks</strong> echter Besucher. Wiederholte Aufrufe, Bots und Proxy-/VPN-/Rechenzentrumsverkehr werden angezeigt, aber automatisch aus Auszahlungen herausgefiltert.",
    secAdCode: "Anzeigencode",
    subAdCode: "Fügen Sie dieses Skript in den <head>-Bereich Ihrer Website ein. Es findet automatisch die besten Positionen für Anzeigen.",
    secInterstitialApi: "Interstitial-Anzeigen & Reward-API",
    interstitialDesc: "Premium-Vollbildanzeigen: Nutzer sehen die Anzeige bis zum Ende an und Sie verdienen <strong>0,30 $ pro 1000 vollständige Aufrufe</strong>. Aktivieren Sie <span class=\"c-orange\">interstitial</span> unter „Erlaubte Anzeigentypen“ unten und folgen Sie der Anleitung in den Dokumenten.",
    btnSetupGuide: "Einrichtungsanleitung →",
    secAdSettings: "Anzeigeneinstellungen",
    lblAutomaticAds: "Automatische Anzeigen",
    helpAutomaticAds: "KI automatisch Anzeigen an optimalen Positionen platzieren lassen",
    lblAdDensity: "Anzeigendichte",
    lblAllowedTypes: "Erlaubte Anzeigentypen",
    typeBanner: "Banner",
    typeSkyscraper: "Hochformat",
    typeRectangle: "Rechteck",
    typeNative: "Nativ",
    typeAnchor: "Anker",
    typePopunder: "Popunder",
    typeInterstitial: "Interstitial",
    allowedTypesHint: "<strong>interstitial</strong> = Vollbildanzeigen mit verpflichtender Wiedergabezeit — aktivieren Sie sie, um Premium-CPV-Raten für vollständige Aufrufe zu verdienen (siehe „Interstitial-Anzeigen &amp; Reward-API“ oben oder die <a href=\"dashboard.html#settings\" class=\"inline-doc-link\">Dokumente</a> für die vollständige Integrationsanleitung",
    btnSaveAdSettings: "Einstellungen speichern",
    errBackendRequired: "Diese Funktion erfordert einen verbundenen Backend-Server."
  },
  FR: {
    navDashboard: "Tableau",
    navWebsites: "Websites",
    navCreateAdStacked: "Créer<br>pub",
    navAds: "Annonces",
    navCampaigns: "Campagnes",
    navSettings: "Paramètres",
    btnDeposit: "Dépôt",
    btnLogout: "Déconnexion",
    backWebsites: "← Retour aux sites web",
    secAnalytics: "Analytique",
    kpiRevenue: "Revenus",
    subRevenue: "gains sur la période",
    kpiPaidViews: "Vues payées",
    subPaidViews: "revenus générés",
    kpiTotalViews: "Vues totales",
    subTotalViews: "spam/répétitions inclus",
    kpiPaidClicks: "Clics payés",
    kpiCtr: "CTR",
    subCtr: "payés / payées",
    kpiFillRate: "Taux de remplissage",
    subFillRate: "payées / toutes les vues",
    chartViews: "Vues",
    chartClicks: "Clics",
    subChartPaidVsTotal: "Payées vs Total",
    chartEarnings: "Gains",
    subChartEarnings: "Revenus quotidiens",
    chartCtr: "Tendance CTR",
    subChartCtr: "Clics payés / vues payées par jour",
    secTopCountries: "Meilleurs pays",
    emptyCountries: "Aucun trafic par pays enregistré pour cette période.",
    secDisplayRate: "Taux d'affichage",
    subDisplayRate: "Fréquence à laquelle votre code affiche une annonce visible",
    chartDisplayRate: "Taux d'affichage",
    secHowToImprove: "Comment améliorer",
    subHowToImprove: "Basé sur vos propres chiffres pour cette période",
    secLifetime: "Totaux à vie",
    subLifetime: "Chiffres cumulés sur toutes les périodes",
    ltTotalViews: "Vues totales",
    ltUniqueViews: "Vues uniques",
    ltTotalClicks: "Clics totaux",
    ltPaidClicks: "Clics payés",
    ltRevenue: "Revenus",
    lifetimeNote: "Les revenus proviennent uniquement des <strong>vues uniques</strong> et des <strong>clics valides</strong> de vrais visiteurs. Les vues répétées, bots et trafics VPN/datacenter sont affichés dans les totaux mais filtrés des paiements.",
    secAdCode: "Code publicitaire",
    subAdCode: "Placez ce script dans la section <head> de votre site. Il trouvera automatiquement les meilleures positions.",
    secInterstitialApi: "Annonces interstitielles & API Reward",
    interstitialDesc: "Annonces plein écran premium : les utilisateurs regardent l'annonce jusqu'au bout et vous gagnez <strong>0,30 $ pour 1000 vues complètes</strong>. Activez <span class=\"c-orange\">interstitial</span> ci-dessous, puis suivez le guide dans la documentation.",
    btnSetupGuide: "Voir le guide d'installation →",
    secAdSettings: "Paramètres publicitaires",
    lblAutomaticAds: "Annonces automatiques",
    helpAutomaticAds: "Laissez l'IA placer automatiquement les annonces aux meilleures positions",
    lblAdDensity: "Densité publicitaire",
    lblAllowedTypes: "Types d'annonces autorisés",
    typeBanner: "Bannière",
    typeSkyscraper: "Gratte-ciel",
    typeRectangle: "Rectangle",
    typeNative: "Natif",
    typeAnchor: "Ancre",
    typePopunder: "Popunder",
    typeInterstitial: "Interstitial",
    allowedTypesHint: "<strong>interstitial</strong> = annonces plein écran avec durée de visionnage obligatoire — activez pour gagner des tarifs CPV premium (voir la <a href=\"dashboard.html#settings\" class=\"inline-doc-link\">documentation</a>)",
    btnSaveAdSettings: "Enregistrer",
    errBackendRequired: "Cette fonctionnalité nécessite une connexion au serveur backend."
  },
  NL: {
    navDashboard: "Dashboard",
    navWebsites: "Websites",
    navCreateAdStacked: "Nieuwe<br>pub",
    navAds: "Advertenties",
    navCampaigns: "Campagnes",
    navSettings: "Instellingen",
    btnDeposit: "Storten",
    btnLogout: "Uitloggen",
    backWebsites: "← Terug naar Websites",
    secAnalytics: "Statistieken",
    kpiRevenue: "Omzet",
    subRevenue: "verdiensten in periode",
    kpiPaidViews: "Betaalde weergaven",
    subPaidViews: "geld verdiend",
    kpiTotalViews: "Totale weergaven",
    subTotalViews: "incl. spam/herhaling",
    kpiPaidClicks: "Betaalde klikken",
    kpiCtr: "CTR",
    subCtr: "betaald / betaald",
    kpiFillRate: "Vullingsgraad",
    subFillRate: "betaald / alle weergaven",
    chartViews: "Weergaven",
    chartClicks: "Klikken",
    subChartPaidVsTotal: "Betaald vs Totaal",
    chartEarnings: "Verdiensten",
    subChartEarnings: "Dagelijkse omzet",
    chartCtr: "CTR-trend",
    subChartCtr: "Betaalde klikken / betaalde weergaven per dag",
    secTopCountries: "Toplanden",
    emptyCountries: "Nog geen landenverkeer geregistreerd voor deze periode.",
    secDisplayRate: "Weergavepercentage",
    subDisplayRate: "Hoe vaak uw advertentiecode daadwerkelijk een zichtbare advertentie toont",
    chartDisplayRate: "Weergavepercentage",
    secHowToImprove: "Hoe te verbeteren",
    subHowToImprove: "Gebaseerd op uw eigen cijfers voor deze periode",
    secLifetime: "Levenslange totalen",
    subLifetime: "Totale cijfers over elke periode",
    ltTotalViews: "Totale weergaven",
    ltUniqueViews: "Unieke weergaven",
    ltTotalClicks: "Totale klikken",
    ltPaidClicks: "Betaalde klikken",
    ltRevenue: "Verdiensten",
    lifetimeNote: "Verdiensten komen alleen uit <strong>unieke weergaven</strong> en <strong>geldige klikken</strong> van echte bezoekers.",
    secAdCode: "Advertentiecode",
    subAdCode: "Plaats dit script in het <head>-gedeelte van uw website. Het vindt automatisch de beste posities voor advertenties.",
    secInterstitialApi: "Interstitial-advertenties & Reward API",
    interstitialDesc: "Premium schermvullende advertenties: gebruikers bekijken de advertentie tot het einde en u verdient <strong>$ 0,30 per 1000 volledige weergaven</strong>. Schakel <span class=\"c-orange\">interstitial</span> hieronder in.",
    btnSetupGuide: "Installatiehandleiding bekijken →",
    secAdSettings: "Advertentie-instellingen",
    lblAutomaticAds: "Automatische advertenties",
    helpAutomaticAds: "Laat AI advertenties automatisch op optimale posities plaatsen",
    lblAdDensity: "Advertentiedichtheid",
    lblAllowedTypes: "Toegestane advertentietypen",
    typeBanner: "Banner",
    typeSkyscraper: "Skyscraper",
    typeRectangle: "Rechthoek",
    typeNative: "Native",
    typeAnchor: "Anker",
    typePopunder: "Popunder",
    typeInterstitial: "Interstitial",
    allowedTypesHint: "<strong>interstitial</strong> = schermvullende advertenties met verplichte kijktijd — schakel in om premium CPV-tarieven te verdienen (zie de <a href=\"dashboard.html#settings\" class=\"inline-doc-link\">documentatie</a>)",
    btnSaveAdSettings: "Instellingen opslaan",
    errBackendRequired: "Deze functie vereist een verbonden backend-server."
  },
  YO: {
    navDashboard: "Pátákó",
    navWebsites: "Ojú-òpó",
    navCreateAdStacked: "Ṣẹ̀dá<br>Ìpolówó",
    navAds: "Ìpolówó",
    navCampaigns: "Ìpolongo",
    navSettings: "Ètò",
    btnDeposit: "Fi Owó Sí",
    btnLogout: "Jáde",
    backWebsites: "← Padà sí Àwọn Ojú-òpó",
    secAnalytics: "Ìṣirò",
    kpiRevenue: "Èrè",
    subRevenue: "owó tó wọlé",
    kpiPaidViews: "Ìwòran Tí A Sanwó",
    subPaidViews: "owó tí a pa",
    kpiTotalViews: "Àpapọ̀ Ìwòran",
    subTotalViews: "pẹ̀lú àtúnṣe",
    kpiPaidClicks: "Ìtẹ̀mọ́ra Tí A Sanwó",
    kpiCtr: "CTR",
    subCtr: "tí a sanwó / tí a sanwó",
    kpiFillRate: "Ìwọ̀n Ìkún",
    subFillRate: "tí a sanwó / gbogbo ìwòran",
    chartViews: "Ìwòran",
    chartClicks: "Ìtẹ̀mọ́ra",
    subChartPaidVsTotal: "Tí a sanwó vs Àpapọ̀",
    chartEarnings: "Èrè",
    subChartEarnings: "Èrè ojoojúmọ́",
    chartCtr: "Ìṣẹ̀lẹ̀ CTR",
    subChartCtr: "Ìtẹ̀mọ́ra / ìwòran lójoojúmọ́",
    secTopCountries: "Àwọn Orílẹ̀-èdè Tó Ga Jù",
    emptyCountries: "Kò sí ìwòran láti orílẹ̀-èdè kankan síbẹ̀.",
    secDisplayRate: "Ìwọ̀n Ìfihàn",
    subDisplayRate: "Bí kóòdù rẹ ṣe ń fi ìpolówó tó hàn gbangba",
    chartDisplayRate: "Ìwọ̀n ìfihàn",
    secHowToImprove: "Bí o ṣe lè mú un sunwọ̀n sí i",
    subHowToImprove: "Gẹ́gẹ́ bí àwọn nọ́ńbà rẹ fún àkókò yìí",
    secLifetime: "Àpapọ̀ Gbogbo Ìgbà",
    subLifetime: "Àpapọ̀ gbogbo àkókò lórí ojú-òpó yìí",
    ltTotalViews: "Àpapọ̀ Ìwòran",
    ltUniqueViews: "Ìwòran Àkànṣe",
    ltTotalClicks: "Àpapọ̀ Ìtẹ̀mọ́ra",
    ltPaidClicks: "Ìtẹ̀mọ́ra Tí A Sanwó",
    ltRevenue: "Èrè",
    lifetimeNote: "Èrè ń wá láti inú <strong>ìwòran àkànṣe</strong> àti <strong>ìtẹ̀mọ́ra gidi</strong> nìkan.",
    secAdCode: "Kóòdù Ìpolówó",
    subAdCode: "Fi kóòdù yìí sínú apá <head> ojú-òpó rẹ.",
    secInterstitialApi: "Ìpolówó Interstitial & Reward API",
    interstitialDesc: "Ìpolówó ìbòjú kíkún: o máa gba <strong>$0.30 fún ìwòran pípé 1000</strong>. Mú <span class=\"c-orange\">interstitial</span> ṣiṣẹ́ ní ìsàlẹ̀.",
    btnSetupGuide: "Wo ìtọ́sọ́nà ìṣètò →",
    secAdSettings: "Ètò Ìpolówó",
    lblAutomaticAds: "Ìpolówó Aládàáṣe",
    helpAutomaticAds: "Jẹ́ kí AI fi ìpolówó sí àwọn ipò tó dára jùlọ",
    lblAdDensity: "Ìwọ̀n Ìpolówó",
    lblAllowedTypes: "Àwọn Irú Ìpolówó Tí A Gbà Láàyè",
    typeBanner: "Banner",
    typeSkyscraper: "Skyscraper",
    typeRectangle: "Rectangle",
    typeNative: "Native",
    typeAnchor: "Anchor",
    typePopunder: "Popunder",
    typeInterstitial: "Interstitial",
    allowedTypesHint: "<strong>interstitial</strong> = ìpolówó ìbòjú kíkún pẹ̀lú àkókò wíwò dandan (wo <a href=\"dashboard.html#settings\" class=\"inline-doc-link\">docs</a>)",
    btnSaveAdSettings: "Fi Ètò Pamọ́",
    errBackendRequired: "Iṣẹ́ yìí nílò ìsopọ̀ backend server."
  },
  IG: {
    navDashboard: "Dashboard",
    navWebsites: "Webụsaịtị",
    navCreateAdStacked: "Mepụta<br>Mgbasa",
    navAds: "Mgbasa",
    navCampaigns: "Mgbasa Ozi",
    navSettings: "Ntọala",
    btnDeposit: "Tinye Ego",
    btnLogout: "Pụọ",
    backWebsites: "← Laghachi na Webụsaịtị",
    secAnalytics: "Nchịkọta",
    kpiRevenue: "Ego Ewetara",
    subRevenue: "ego enwetara",
    kpiPaidViews: "Nlele Akwụrụ Ụgwọ",
    subPaidViews: "nwetara ego",
    kpiTotalViews: "Nlele Niile",
    subTotalViews: "gụnyere ugboro ugboro",
    kpiPaidClicks: "Pịa Akwụrụ Ụgwọ",
    kpiCtr: "CTR",
    subCtr: "akwụrụ / akwụrụ",
    kpiFillRate: "Ọnụego Njuputa",
    subFillRate: "akwụrụ / nlele niile",
    chartViews: "Nlele",
    chartClicks: "Pịa",
    subChartPaidVsTotal: "Akwụrụ vs Niile",
    chartEarnings: "Ego",
    subChartEarnings: "Ego kwa ụbọchị",
    chartCtr: "Ọnọdụ CTR",
    subChartCtr: "Pịa / nlele kwa ụbọchị",
    secTopCountries: "Mba Kachasị Elu",
    emptyCountries: "Enweghị nlele mba edere maka oge a.",
    secDisplayRate: "Ọnụego Ngosi",
    subDisplayRate: "Otu koodu mgbasa ozi gị si egosi mgbasa ozi a na-ahụ anya",
    chartDisplayRate: "Ọnụego ngosi",
    secHowToImprove: "Otu esi emeziwanye",
    subHowToImprove: "Dabere na ọnụọgụ gị maka oge a",
    secLifetime: "Mkpokọta Oge Niile",
    subLifetime: "Ọnụọgụ oge niile n'ofe oke niile",
    ltTotalViews: "Nlele Niile",
    ltUniqueViews: "Nlele Pụrụ Iche",
    ltTotalClicks: "Pịa Niile",
    ltPaidClicks: "Pịa Akwụrụ Ụgwọ",
    ltRevenue: "Ego Ewetara",
    lifetimeNote: "Ego na-abịa naanị site na <strong>nlele pụrụ iche</strong> na <strong>pịa ziri ezi</strong> sitere n'aka ndị ọbịa n'ezie.",
    secAdCode: "Koodu Mgbasa Ozi",
    subAdCode: "Tinye script a n'ime <head> webụsaịtị gị.",
    secInterstitialApi: "Mgbasa Interstitial & Reward API",
    interstitialDesc: "Mgbasa ozi ihuenyo zuru ezu: ị na-enweta <strong>$0.30 maka nlele 1000 zuru ezu</strong>. Kwado <span class=\"c-orange\">interstitial</span> n'okpuru ebe a.",
    btnSetupGuide: "Lee ntuziaka nhazi →",
    secAdSettings: "Ntọala Mgbasa Ozi",
    lblAutomaticAds: "Mgbasa Ozi Akpaghị Aka",
    helpAutomaticAds: "Kwe ka AI tinye mgbasa ozi n'ebe kacha mma",
    lblAdDensity: "Njupụta Mgbasa Ozi",
    lblAllowedTypes: "Ụdị Mgbasa Ozi Ekwenyere",
    typeBanner: "Banner",
    typeSkyscraper: "Skyscraper",
    typeRectangle: "Rectangle",
    typeNative: "Native",
    typeAnchor: "Anchor",
    typePopunder: "Popunder",
    typeInterstitial: "Interstitial",
    allowedTypesHint: "<strong>interstitial</strong> = mgbasa ozi ihuenyo zuru ezu (lee <a href=\"dashboard.html#settings\" class=\"inline-doc-link\">docs</a>)",
    btnSaveAdSettings: "Chekwaa Ntọala",
    errBackendRequired: "Njirimara a chọrọ njikọ backend server."
  },
  HA: {
    navDashboard: "Dashboard",
    navWebsites: "Shafuka",
    navCreateAdStacked: "Ƙirƙiri<br>Talla",
    navAds: "Tallace-tallace",
    navCampaigns: "Kamfen",
    navSettings: "Saituna",
    btnDeposit: "Saka Kuɗi",
    btnLogout: "Fita",
    backWebsites: "← Koma Shafuka",
    secAnalytics: "Ƙididdiga",
    kpiRevenue: "Riba",
    subRevenue: "kuɗin da aka samu",
    kpiPaidViews: "Kallo da Aka Biya",
    subPaidViews: "ya sami kuɗi",
    kpiTotalViews: "Jimillar Kallo",
    subTotalViews: "har da maimaitawa",
    kpiPaidClicks: "Dannawa da Aka Biya",
    kpiCtr: "CTR",
    subCtr: "aka biya / aka biya",
    kpiFillRate: "Yawan Cika Talla",
    subFillRate: "aka biya / duk kallo",
    chartViews: "Kallo",
    chartClicks: "Dannawa",
    subChartPaidVsTotal: "Aka Biya vs Jimilla",
    chartEarnings: "Riba",
    subChartEarnings: "Ribar yau da kullun",
    chartCtr: "Yanayin CTR",
    subChartCtr: "Dannawa / kallo a rana",
    secTopCountries: "Ƙasashe Masu Yawa",
    emptyCountries: "Babu bayanan ƙasashe a wannan lokacin tukuna.",
    secDisplayRate: "Yawan Nuna Talla",
    subDisplayRate: "Yadda lambar tallanka ke nuna talla mai ganuwa",
    chartDisplayRate: "Yawan nuna talla",
    secHowToImprove: "Yadda za a inganta",
    subHowToImprove: "Dangane da alƙalumanka na wannan zangon",
    secLifetime: "Jimillar Duk Lokaci",
    subLifetime: "Alƙaluman duk lokaci a kowane zango",
    ltTotalViews: "Jimillar Kallo",
    ltUniqueViews: "Kallo na Musamman",
    ltTotalClicks: "Jimillar Dannawa",
    ltPaidClicks: "Dannawa da Aka Biya",
    ltRevenue: "Riba",
    lifetimeNote: "Riba tana zuwa ne kawai daga <strong>kallo na musamman</strong> da <strong>ingantaccen dannawa</strong> daga baƙi na gaske.",
    secAdCode: "Lambar Talla",
    subAdCode: "Sanya wannan rubutun a sashen <head> na shafinka.",
    secInterstitialApi: "Tallan Interstitial & Reward API",
    interstitialDesc: "Tallan cikakken allo: kuna samun <strong>$0.30 akan kallo 1000 cikakke</strong>. Kunna <span class=\"c-orange\">interstitial</span> a ƙasa.",
    btnSetupGuide: "Duba jagorar saiti →",
    secAdSettings: "Saitunan Talla",
    lblAutomaticAds: "Tallace-tallace na Atomatik",
    helpAutomaticAds: "Bari AI ya sanya tallace-tallace a wuraren da suka fi dacewa",
    lblAdDensity: "Yawan Talla",
    lblAllowedTypes: "Nau'ikan Talla da Aka Yarda",
    typeBanner: "Banner",
    typeSkyscraper: "Skyscraper",
    typeRectangle: "Rectangle",
    typeNative: "Native",
    typeAnchor: "Anchor",
    typePopunder: "Popunder",
    typeInterstitial: "Interstitial",
    allowedTypesHint: "<strong>interstitial</strong> = tallan cikakken allo mai lokacin kallo (duba <a href=\"dashboard.html#settings\" class=\"inline-doc-link\">docs</a>)",
    btnSaveAdSettings: "Ajiye Saituna",
    errBackendRequired: "Wannan fasalin yana buƙatar haɗin backend server."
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

  document.querySelectorAll('#langDropdown button').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t(key)) el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (t(key)) el.innerHTML = t(key);
  });

  renderAnalytics();
  renderTopCountries();
  renderDisplayRateAndImprovements();

  try { localStorage.setItem('natads_lang', currentLang); } catch (e) {}
  document.getElementById('langDropdown').classList.remove('open');
}

// ================= RENDER WEBSITE HEADER & FORM =================
function renderWebsiteHeaderAndForms() {
  const site = pageState.site;
  if (!site) return;

  document.title = `${site.name} — Manage Website · NAT ADS`;
  document.getElementById('manageSiteTitle').textContent = site.name;

  const urlEl = document.getElementById('manageSiteUrl');
  urlEl.textContent = site.url;
  urlEl.href = site.url;

  document.getElementById('siteVerifiedText').textContent = site.verified ? 'Verified' : 'Pending';
  document.getElementById('siteLiveBadge').style.display = site.live !== false ? 'inline-flex' : 'none';

  document.getElementById('editSiteAutoAdsCheck').checked = site.automaticAds !== false;
  document.getElementById('editSiteDensitySelect').value = site.density || 'medium';

  const allowed = new Set(Array.isArray(site.allowedAdTypes) ? site.allowedAdTypes : DEFAULT_AD_TYPES);
  document.querySelectorAll('#allowedAdTypesGrid .ad-type-btn').forEach(btn => {
    btn.classList.toggle('active', allowed.has(btn.dataset.type));
  });

  updateCodeSnippets();
}

function getSelectedAdTypes() {
  return Array.from(document.querySelectorAll('#allowedAdTypesGrid .ad-type-btn.active'))
    .map(btn => btn.dataset.type);
}

function updateCodeSnippets() {
  const site = pageState.site;
  const autoAds = document.getElementById('editSiteAutoAdsCheck').checked;

  document.getElementById('universalScriptCode').textContent =
    `<script src="https://natads.natergracecode.com/ads.js" data-website-id="${site.id}" data-automatic="${autoAds}"></script>`;
}

// ================= SMOOTH CURVE & AREA CHART ENGINE =================
function getDayLabels(days) {
  if (days === 7) return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  if (days === 14) return ['D1', 'D3', 'D5', 'D7', 'D9', 'D11', 'D14'];
  if (days === 30) return ['D1', 'D6', 'D12', 'D18', 'D24', 'D27', 'D30'];
  return ['W1', 'W3', 'W5', 'W7', 'W9', 'W11', 'W13'];
}

function buildSmoothCurve(coords, baseLineY) {
  const n = coords.length;
  if (n === 0) return '';
  if (n === 1) return `M ${coords[0].x} ${coords[0].y}`;

  const dx = [];
  const dy = [];
  const slopes = [];
  for (let i = 0; i < n - 1; i++) {
    dx[i] = coords[i + 1].x - coords[i].x;
    dy[i] = coords[i + 1].y - coords[i].y;
    slopes[i] = dx[i] !== 0 ? dy[i] / dx[i] : 0;
  }

  const m = new Array(n);
  m[0] = slopes[0];
  m[n - 1] = slopes[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (slopes[i - 1] * slopes[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (slopes[i - 1] + slopes[i]) / 2;
    }
  }

  let d = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 0; i < n - 1; i++) {
    const seg = dx[i] / 3;
    const cp1x = Number((coords[i].x + seg).toFixed(1));
    const cp1y = Number(Math.min(baseLineY, coords[i].y + m[i] * seg).toFixed(1));
    const cp2x = Number((coords[i + 1].x - seg).toFixed(1));
    const cp2y = Number(Math.min(baseLineY, coords[i + 1].y - m[i + 1] * seg).toFixed(1));
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${coords[i + 1].x} ${coords[i + 1].y}`;
  }
  return d;
}

function buildAreaPath(coords, curveD, baseLineY) {
  if (!coords.length || !curveD) return '';
  const first = coords[0];
  const last = coords[coords.length - 1];
  return `${curveD} L ${last.x} ${baseLineY} L ${first.x} ${baseLineY} Z`;
}

function renderLineChart({ svgId, tipId, labels, primaryValues, secondaryValues, primaryColor, secondaryColor, maxFallback, formatTick, dotted, areaFill, formatTooltip }) {
  const svg = document.getElementById(svgId);
  const tip = document.getElementById(tipId);
  const w = 760, padLeft = 52, padRight = 18, padTop = 18, baseLineY = 152;
  const plotW = w - padLeft - padRight;
  const plotH = baseLineY - padTop;

  const pVals = (primaryValues && primaryValues.length === labels.length) ? primaryValues : labels.map(() => 0);
  const sVals = (secondaryValues && secondaryValues.length === labels.length)
    ? secondaryValues
    : (secondaryValues ? labels.map(() => 0) : null);

  const rawMax = Math.max(...pVals, ...(sVals || [0]), 0);
  const maxVal = rawMax > 0 ? rawMax * 1.2 : maxFallback;

  const yTicks = [1, 0.75, 0.5, 0.25, 0].map(r => {
    const val = maxVal * r;
    if (formatTick) return formatTick(val);
    return Math.round(val).toString();
  });

  const stepX = labels.length > 1 ? plotW / (labels.length - 1) : plotW;
  const toCoords = (arr) => arr.map((v, idx) => ({
    x: Number((padLeft + idx * stepX).toFixed(1)),
    y: Number((baseLineY - (maxVal > 0 ? Math.min(1, Math.max(0, v / maxVal)) : 0) * plotH).toFixed(1)),
    v
  }));

  const pCoords = toCoords(pVals);
  const sCoords = sVals ? toCoords(sVals) : null;

  const pCurve = buildSmoothCurve(pCoords, baseLineY);
  const sCurve = sCoords ? buildSmoothCurve(sCoords, baseLineY) : '';
  const pGradId = `${svgId}_pGrad`;
  const sGradId = `${svgId}_sGrad`;

  svg.innerHTML = `
    <defs>
      <linearGradient id="${pGradId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${primaryColor}" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="${primaryColor}" stop-opacity="0.0"/>
      </linearGradient>
      ${secondaryColor ? `
      <linearGradient id="${sGradId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${secondaryColor}" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="${secondaryColor}" stop-opacity="0.0"/>
      </linearGradient>` : ''}
    </defs>
    <g stroke="rgba(148,163,184,0.14)" stroke-dasharray="3 3">
      <line x1="${padLeft}" y1="18" x2="${w - padRight}" y2="18"/>
      <line x1="${padLeft}" y1="51.5" x2="${w - padRight}" y2="51.5"/>
      <line x1="${padLeft}" y1="85" x2="${w - padRight}" y2="85"/>
      <line x1="${padLeft}" y1="118.5" x2="${w - padRight}" y2="118.5"/>
      <line x1="${padLeft}" y1="${baseLineY}" x2="${w - padRight}" y2="${baseLineY}"/>
      ${pCoords.map(c => `<line x1="${c.x}" y1="18" x2="${c.x}" y2="${baseLineY}"/>`).join('')}
    </g>
    ${areaFill && sCoords ? `<path d="${buildAreaPath(sCoords, sCurve, baseLineY)}" fill="url(#${sGradId})"/>` : ''}
    ${areaFill ? `<path d="${buildAreaPath(pCoords, pCurve, baseLineY)}" fill="url(#${pGradId})"/>` : ''}
    ${sCoords ? `<path d="${sCurve}" fill="none" stroke="${secondaryColor}" stroke-width="2.2" stroke-linecap="round"/>` : ''}
    <path d="${pCurve}" fill="none" stroke="${primaryColor}" stroke-width="2.3" ${dotted ? 'stroke-dasharray="2 5"' : ''} stroke-linecap="round"/>
    ${dotted ? pCoords.map(c => `<circle cx="${c.x}" cy="${c.y}" r="2.8" fill="${primaryColor}"/>`).join('') : ''}
    <line class="hover-guide" x1="0" y1="18" x2="0" y2="${baseLineY}" stroke="rgba(248,250,252,0.75)" stroke-width="1.2" style="display:none;"/>
    <circle class="hover-dot" cx="0" cy="0" r="4.5" fill="#ffffff" stroke="${primaryColor}" stroke-width="2.5" style="display:none;"/>
    <g fill="#94a3b8" font-size="11" font-family="JetBrains Mono" text-anchor="end">
      <text x="${padLeft - 8}" y="22">${yTicks[0]}</text>
      <text x="${padLeft - 8}" y="55">${yTicks[1]}</text>
      <text x="${padLeft - 8}" y="89">${yTicks[2]}</text>
      <text x="${padLeft - 8}" y="122">${yTicks[3]}</text>
      <text x="${padLeft - 8}" y="156">${yTicks[4]}</text>
    </g>
    <g fill="#94a3b8" font-size="11.5" font-family="Outfit" text-anchor="middle">
      ${pCoords.map((c, idx) => `<text x="${c.x}" y="174">${labels[idx]}</text>`).join('')}
    </g>
  `;

  const guide = svg.querySelector('.hover-guide');
  const dot = svg.querySelector('.hover-dot');

  const showPoint = (clientX) => {
    const rect = svg.getBoundingClientRect();
    if (!rect.width) return;
    const relX = ((clientX - rect.left) / rect.width) * w;
    let nearest = 0;
    let minDist = Infinity;
    pCoords.forEach((c, i) => {
      const d = Math.abs(c.x - relX);
      if (d < minDist) { minDist = d; nearest = i; }
    });
    const pt = pCoords[nearest];
    guide.setAttribute('x1', pt.x);
    guide.setAttribute('x2', pt.x);
    guide.style.display = 'block';
    dot.setAttribute('cx', pt.x);
    dot.setAttribute('cy', pt.y);
    dot.style.display = 'block';

    tip.innerHTML = formatTooltip(nearest, labels[nearest], pVals[nearest], sVals ? sVals[nearest] : 0);
    tip.classList.add('visible');
  };

  svg.onmousemove = (e) => showPoint(e.clientX);
  svg.ontouchstart = (e) => { if (e.touches[0]) showPoint(e.touches[0].clientX); };
  svg.onmouseleave = () => {
    guide.style.display = 'none';
    dot.style.display = 'none';
    tip.classList.remove('visible');
  };
}

function renderBarChart({ svgId, tipId, labels, totalValues, paidValues }) {
  const svg = document.getElementById(svgId);
  const tip = document.getElementById(tipId);
  const w = 760, padLeft = 44, padRight = 18, padTop = 18, baseLineY = 152;
  const plotW = w - padLeft - padRight;
  const plotH = baseLineY - padTop;

  const tVals = (totalValues && totalValues.length === labels.length) ? totalValues : labels.map(() => 0);
  const pVals = (paidValues && paidValues.length === labels.length) ? paidValues : labels.map(() => 0);
  const rawMax = Math.max(...tVals, ...pVals, 0);
  const maxVal = rawMax > 0 ? Math.ceil(rawMax * 1.2) : 4;
  const yTicks = [1, 0.75, 0.5, 0.25, 0].map(r => Math.round(maxVal * r));

  const stepX = labels.length > 1 ? plotW / (labels.length - 1) : plotW;
  const coords = labels.map((lbl, idx) => ({
    x: Number((padLeft + idx * stepX).toFixed(1)),
    tH: Number(((tVals[idx] / maxVal) * plotH).toFixed(1)),
    pH: Number(((pVals[idx] / maxVal) * plotH).toFixed(1))
  }));

  svg.innerHTML = `
    <g stroke="rgba(148,163,184,0.14)" stroke-dasharray="3 3">
      <line x1="${padLeft}" y1="18" x2="${w - padRight}" y2="18"/>
      <line x1="${padLeft}" y1="51.5" x2="${w - padRight}" y2="51.5"/>
      <line x1="${padLeft}" y1="85" x2="${w - padRight}" y2="85"/>
      <line x1="${padLeft}" y1="118.5" x2="${w - padRight}" y2="118.5"/>
      <line x1="${padLeft}" y1="${baseLineY}" x2="${w - padRight}" y2="${baseLineY}"/>
      ${coords.map(c => `<line x1="${c.x}" y1="18" x2="${c.x}" y2="${baseLineY}"/>`).join('')}
    </g>
    ${coords.map(c => `
      <rect x="${c.x - 5}" y="${baseLineY - c.tH}" width="4.5" height="${c.tH}" fill="#a78bfa" rx="1"/>
      <rect x="${c.x + 1}" y="${baseLineY - c.pH}" width="4.5" height="${c.pH}" fill="#22c55e" rx="1"/>
    `).join('')}
    <g fill="#94a3b8" font-size="11" font-family="JetBrains Mono" text-anchor="end">
      <text x="${padLeft - 8}" y="22">${yTicks[0]}</text>
      <text x="${padLeft - 8}" y="55">${yTicks[1]}</text>
      <text x="${padLeft - 8}" y="89">${yTicks[2]}</text>
      <text x="${padLeft - 8}" y="122">${yTicks[3]}</text>
      <text x="${padLeft - 8}" y="156">${yTicks[4]}</text>
    </g>
    <g fill="#94a3b8" font-size="11.5" font-family="Outfit" text-anchor="middle">
      ${coords.map((c, idx) => `<text x="${c.x}" y="174">${labels[idx]}</text>`).join('')}
    </g>
  `;

  svg.onmousemove = (e) => {
    const rect = svg.getBoundingClientRect();
    if (!rect.width) return;
    const relX = ((e.clientX - rect.left) / rect.width) * w;
    let nearest = 0, minDist = Infinity;
    coords.forEach((c, i) => {
      const d = Math.abs(c.x - relX);
      if (d < minDist) { minDist = d; nearest = i; }
    });
    tip.innerHTML = `<div class="tt-date">${labels[nearest]}</div><div class="tt-row">Total clicks : ${tVals[nearest]}</div><div class="tt-row">Paid clicks : ${pVals[nearest]}</div>`;
    tip.classList.add('visible');
  };
  svg.onmouseleave = () => tip.classList.remove('visible');
}

function renderDualAxisDisplayChart(labels, series) {
  const svg = document.getElementById('svgChartDisplayRate');
  const tip = document.getElementById('tipChartDisplayRate');
  const w = 760, padLeft = 44, padRight = 48, padTop = 18, baseLineY = 152;
  const plotW = w - padLeft - padRight;
  const plotH = baseLineY - padTop;

  const reqVals = series.length === labels.length ? series.map(d => Number(d.requests || 0)) : labels.map(() => 0);
  const deliveredRateVals = series.length === labels.length ? series.map(d => Number(d.deliveredRate ?? d.displayRate ?? 0)) : labels.map(() => 0);
  const viewableRateVals = series.length === labels.length ? series.map(d => Number(d.displayRate || 0)) : labels.map(() => 0);

  const maxReq = Math.max(...reqVals, 0) > 0 ? Math.ceil(Math.max(...reqVals) * 1.15) : 140;
  const leftTicks = [1, 0.75, 0.5, 0.25, 0].map(r => Math.round(maxReq * r));

  const stepX = labels.length > 1 ? plotW / (labels.length - 1) : plotW;
  const barCoords = labels.map((_, idx) => ({
    x: Number((padLeft + idx * stepX).toFixed(1)),
    barH: Number(((reqVals[idx] / maxReq) * plotH).toFixed(1))
  }));

  const orangeCoords = labels.map((_, idx) => ({
    x: Number((padLeft + idx * stepX).toFixed(1)),
    y: Number((baseLineY - (Math.min(100, deliveredRateVals[idx]) / 100) * plotH).toFixed(1))
  }));

  const greenCoords = labels.map((_, idx) => ({
    x: Number((padLeft + idx * stepX).toFixed(1)),
    y: Number((baseLineY - (Math.min(100, viewableRateVals[idx]) / 100) * plotH).toFixed(1))
  }));

  const orangeCurve = buildSmoothCurve(orangeCoords, baseLineY);
  const greenCurve = buildSmoothCurve(greenCoords, baseLineY);

  svg.innerHTML = `
    <defs>
      <linearGradient id="dispOrangeGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f97316" stop-opacity="0.25"/>
        <stop offset="100%" stop-color="#f97316" stop-opacity="0.0"/>
      </linearGradient>
      <linearGradient id="dispGreenGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#22c55e" stop-opacity="0.25"/>
        <stop offset="100%" stop-color="#22c55e" stop-opacity="0.0"/>
      </linearGradient>
    </defs>
    <g stroke="rgba(148,163,184,0.14)" stroke-dasharray="3 3">
      <line x1="${padLeft}" y1="18" x2="${w - padRight}" y2="18"/>
      <line x1="${padLeft}" y1="51.5" x2="${w - padRight}" y2="51.5"/>
      <line x1="${padLeft}" y1="85" x2="${w - padRight}" y2="85"/>
      <line x1="${padLeft}" y1="118.5" x2="${w - padRight}" y2="118.5"/>
      <line x1="${padLeft}" y1="${baseLineY}" x2="${w - padRight}" y2="${baseLineY}"/>
      ${barCoords.map(c => `<line x1="${c.x}" y1="18" x2="${c.x}" y2="${baseLineY}"/>`).join('')}
    </g>
    ${barCoords.map(c => `<rect x="${c.x - 4.5}" y="${baseLineY - c.barH}" width="9" height="${c.barH}" fill="#2563eb" rx="2"/>`).join('')}
    <path d="${buildAreaPath(orangeCoords, orangeCurve, baseLineY)}" fill="url(#dispOrangeGrad)"/>
    <path d="${buildAreaPath(greenCoords, greenCurve, baseLineY)}" fill="url(#dispGreenGrad)"/>
    <path d="${orangeCurve}" fill="none" stroke="#f97316" stroke-width="2.1" stroke-linecap="round"/>
    <path d="${greenCurve}" fill="none" stroke="#22c55e" stroke-width="2.1" stroke-linecap="round"/>
    <g fill="#94a3b8" font-size="11" font-family="JetBrains Mono" text-anchor="end">
      <text x="${padLeft - 8}" y="22">${leftTicks[0]}</text>
      <text x="${padLeft - 8}" y="55">${leftTicks[1]}</text>
      <text x="${padLeft - 8}" y="89">${leftTicks[2]}</text>
      <text x="${padLeft - 8}" y="122">${leftTicks[3]}</text>
      <text x="${padLeft - 8}" y="156">${leftTicks[4]}</text>
    </g>
    <g fill="#94a3b8" font-size="11" font-family="JetBrains Mono" text-anchor="start">
      <text x="${w - padRight + 8}" y="22">100%</text>
      <text x="${w - padRight + 8}" y="55">75%</text>
      <text x="${w - padRight + 8}" y="89">50%</text>
      <text x="${w - padRight + 8}" y="122">25%</text>
      <text x="${w - padRight + 8}" y="156">0%</text>
    </g>
    <g fill="#94a3b8" font-size="11.5" font-family="Outfit" text-anchor="middle">
      ${barCoords.map((c, idx) => `<text x="${c.x}" y="174">${labels[idx]}</text>`).join('')}
    </g>
  `;

  svg.onmousemove = (e) => {
    const rect = svg.getBoundingClientRect();
    if (!rect.width) return;
    const relX = ((e.clientX - rect.left) / rect.width) * w;
    let nearest = 0, minDist = Infinity;
    barCoords.forEach((c, i) => {
      const d = Math.abs(c.x - relX);
      if (d < minDist) { minDist = d; nearest = i; }
    });
    tip.innerHTML = `<div class="tt-date">${labels[nearest]}</div><div class="tt-row">Requests : ${reqVals[nearest]}</div><div class="tt-row">Display rate : ${viewableRateVals[nearest].toFixed(1)}%</div>`;
    tip.classList.add('visible');
  };
  svg.onmouseleave = () => tip.classList.remove('visible');
}

// ================= RENDER DATA SECTIONS =================
function renderAnalytics() {
  const site = pageState.site || {};
  const a = pageState.analytics;

  document.getElementById('metaLastPaidView').textContent = `last paid view ${a.lastPaidViewAgo || '—'}`;
  document.getElementById('metaEarnedToday').textContent = `$${Number(a.earnedToday || 0).toFixed(5)} earned today`;
  document.getElementById('metaRequestsHour').textContent = `${Number(a.requestsLastHour || 0)} ad requests in the last hour`;
  document.getElementById('metaCheckedAgo').textContent = `checked ${a.checkedAgo || '0s ago'}`;
  document.getElementById('fundedAdsText').textContent = `${Number(a.fundedAdsCount || 0)} funded ads can serve your site right now`;

  const revenue = Number(a.revenue || 0);
  const paidViews = Number(a.paidViews || 0);
  const totalViews = Number(a.totalViews || 0);
  const paidClicks = Number(a.paidClicks || 0);
  const totalClicks = Number(a.totalClicks || 0);
  const ctr = paidViews > 0 ? (paidClicks / paidViews) * 100 : Number(a.ctr || 0);
  const fillRate = totalViews > 0 ? (paidViews / totalViews) * 100 : Number(a.fillRate || 0);

  document.getElementById('kpiRevenueVal').textContent = `$${revenue.toFixed(4)}`;
  document.getElementById('kpiPaidViewsVal').textContent = paidViews.toLocaleString();
  document.getElementById('kpiTotalViewsVal').textContent = totalViews.toLocaleString();
  document.getElementById('kpiPaidClicksVal').textContent = paidClicks.toLocaleString();
  document.getElementById('kpiPaidClicksSub').textContent = `${totalClicks.toLocaleString()} total clicks`;
  document.getElementById('kpiCtrVal').textContent = `${ctr % 1 === 0 ? ctr.toFixed(0) : ctr.toFixed(1)}%`;
  document.getElementById('kpiFillRateVal').textContent = `${fillRate.toFixed(1)}%`;

  // Lifetime Totals
  document.getElementById('ltTotalViewsVal').textContent = Number(site.views ?? totalViews).toLocaleString();
  document.getElementById('ltUniqueViewsVal').textContent = Number(site.uniqueViews ?? paidViews).toLocaleString();
  document.getElementById('ltTotalClicksVal').textContent = Number(site.clicks ?? totalClicks).toLocaleString();
  document.getElementById('ltPaidClicksVal').textContent = Number(site.paidClicks ?? paidClicks).toLocaleString();
  document.getElementById('ltRevenueVal').textContent = `$${Number(site.earnings ?? revenue).toFixed(2)}`;

  // 4 Charts
  const labels = getDayLabels(pageState.days);
  const series = Array.isArray(a.series) && a.series.length === labels.length ? a.series : [];

  renderLineChart({
    svgId: 'svgChartViews',
    tipId: 'tipChartViews',
    labels,
    primaryValues: series.map(d => Number(d.paidViews ?? d.views ?? 0)),
    secondaryValues: series.map(d => Number(d.totalViews ?? d.views ?? 0)),
    primaryColor: '#f97316',
    secondaryColor: '#60a5fa',
    maxFallback: 24,
    areaFill: true,
    formatTooltip: (_, lbl, paid, tot) => `<div class="tt-date">${lbl}</div><div class="tt-row">Total views : ${tot ?? 0}</div><div class="tt-row">Paid views : ${paid ?? 0}</div>`
  });

  renderBarChart({
    svgId: 'svgChartClicks',
    tipId: 'tipChartClicks',
    labels,
    totalValues: series.map(d => Number(d.totalClicks ?? d.clicks ?? 0)),
    paidValues: series.map(d => Number(d.paidClicks ?? d.clicks ?? 0))
  });

  renderLineChart({
    svgId: 'svgChartEarnings',
    tipId: 'tipChartEarnings',
    labels,
    primaryValues: series.map(d => Number(d.earnings || 0)),
    primaryColor: '#22c55e',
    maxFallback: 0.006,
    areaFill: true,
    formatTick: v => `$${v.toFixed(3)}`,
    formatTooltip: (_, lbl, earn) => `<div class="tt-date">${lbl}</div><div class="tt-row">Earnings : $${Number(earn || 0).toFixed(4)}</div>`
  });

  renderLineChart({
    svgId: 'svgChartCtr',
    tipId: 'tipChartCtr',
    labels,
    primaryValues: series.map(d => Number(d.ctr || 0)),
    primaryColor: '#a78bfa',
    maxFallback: 4,
    dotted: true,
    areaFill: false,
    formatTick: v => `${Math.round(v)}%`,
    formatTooltip: (_, lbl, val) => `<div class="tt-date">${lbl}</div><div class="tt-row">CTR : ${Number(val || 0).toFixed(2)}%</div>`
  });
}

function renderTopCountries() {
  const container = document.getElementById('topCountriesContainer');
  const countries = pageState.analytics.countries || [];
  document.getElementById('topCountriesMeta').textContent = `${countries.length} countries · ${pageState.days}d`;

  if (countries.length === 0) {
    container.innerHTML = `<p class="empty-note">${t('emptyCountries')}</p>`;
    return;
  }

  const totalViews = countries.reduce((sum, c) => sum + Number(c.views || 0), 0) || 1;
  const rowsHtml = countries.map(c => {
    const views = Number(c.views || 0);
    const clicks = Number(c.clicks || 0);
    const rev = Number(c.revenue || 0).toFixed(4);
    const share = c.share != null ? Number(c.share) : (views / totalViews) * 100;
    return `
      <tr>
        <td>${escapeHtml(c.flag || '🌍')} ${escapeHtml(c.country)}</td>
        <td class="c-blue">${views.toLocaleString()}</td>
        <td class="c-orange">${clicks.toLocaleString()}</td>
        <td class="c-emerald">$${rev}</td>
        <td>
          <div class="share-cell">
            <span>${share.toFixed(1)}%</span>
            <div class="share-track"><div class="share-fill" style="width:${Math.min(100, share)}%;"></div></div>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  container.innerHTML = `
    <table class="countries-table">
      <thead>
        <tr>
          <th>Country</th>
          <th>Views</th>
          <th>Clicks</th>
          <th>Revenue</th>
          <th>Share</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  `;
}

function renderDisplayRateAndImprovements() {
  const a = pageState.analytics;
  const reqs = Number(a.adRequests || 0);
  const delivered = Number(a.adsDelivered || 0);
  const viewable = Number(a.viewableAds || 0);
  const noAd = Number(a.noAdToShow || 0);
  const errors = Number(a.requestErrors || 0);
  const blocked = Number(a.blockedCount || 0);
  const covered = Number(a.coveredSlots || 0);

  const displayRate = reqs > 0 ? (viewable / reqs) * 100 : Number(a.displayRate || 0);
  const seenOfDelivered = delivered > 0 ? (viewable / delivered) * 100 : 0;

  document.getElementById('displayRateBigPct').textContent = `${displayRate.toFixed(1)}%`;
  document.getElementById('displayGaugeFill').style.width = `${Math.min(100, displayRate).toFixed(1)}%`;
  document.getElementById('dmRequests').textContent = reqs.toLocaleString();
  document.getElementById('dmDelivered').textContent = delivered.toLocaleString();
  document.getElementById('dmViewable').textContent = viewable.toLocaleString();
  document.getElementById('dmNoAd').textContent = noAd.toLocaleString();
  document.getElementById('dmErrors').textContent = errors.toLocaleString();
  document.getElementById('dmBlocked').textContent = blocked.toLocaleString();
  document.getElementById('deliveredSeenRatio').textContent = `${seenOfDelivered.toFixed(1)}% of delivered ads were seen`;

  const badge = document.getElementById('displayStatusBadge');
  const note = document.getElementById('displayStatusNote');
  if (reqs === 0) {
    badge.textContent = 'No data';
    note.textContent = 'No ad requests recorded in this range yet';
  } else if (displayRate < 25) {
    badge.textContent = 'Low';
    note.textContent = 'Below target — see the fixes below';
  } else {
    badge.textContent = 'Healthy';
    note.textContent = 'Viewability is within target range';
  }

  const labels = getDayLabels(pageState.days);
  const series = Array.isArray(a.series) && a.series.length === labels.length ? a.series : [];
  renderDualAxisDisplayChart(labels, series);

  const enabledCount = getSelectedAdTypes().length;
  const noAdPct = reqs > 0 ? Math.round((noAd / reqs) * 100) : 0;
  const unseenPct = delivered > 0 ? Math.round(((delivered - viewable) / delivered) * 100) : 0;

  const warnSvg = `<svg class="improve-icon c-yellow" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
  const bulbSvg = `<svg class="improve-icon c-blue" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>`;

  const tips = [
    {
      type: 'warn',
      icon: warnSvg,
      text: `${noAdPct}% of requests came back with no ad to show. Enable more Allowed Ad Types and raise Ad Density so a wider share of your traffic can be filled.`,
      settings: true
    },
    {
      type: 'warn',
      icon: warnSvg,
      text: `${covered} ad slot(s) were covered by your content, a sticky header, a cookie banner or another ad. Those impressions cannot be paid — make sure nothing overlaps the ad container.`,
      settings: false
    },
    {
      type: 'warn',
      icon: warnSvg,
      text: `${unseenPct}% of the ads we delivered were never actually seen. Automatic Ads picks these slots, so focus on coverage: a sticky header, cookie banner, content block or another ad on top of the creative blocks the view. To choose the spots yourself, switch Automatic Ads off in Ad Settings.`,
      settings: true
    },
    {
      type: 'info',
      icon: bulbSvg,
      text: `Only ${enabledCount} ad type(s) are enabled. Turning on more formats lets us fill more of your requests.`,
      settings: true
    }
  ];

  document.getElementById('howToImproveContainer').innerHTML = tips.map(tip => `
    <div class="improve-item ${tip.type}">
      ${tip.icon}
      <div class="improve-body">
        <p>${tip.text}</p>
        <div class="improve-links">
          <a href="dashboard.html#settings">Open the docs →</a>
          ${tip.settings ? '<a href="#adSettingsSection">Adjust settings →</a>' : ''}
        </div>
      </div>
    </div>
  `).join('');
}

// ================= NETWORK ACTIONS =================
async function fetchWebsiteAnalytics(days, { silent = true } = {}) {
  if (!pageState.siteId) return;

  const res = await apiRequest(
    `/websites/${encodeURIComponent(pageState.siteId)}/analytics?days=${days}`,
    {},
    { silent }
  );

  if (res && res.website) {
    pageState.site = Object.assign({}, pageState.site, res.website);
    syncSiteToCache();
    renderWebsiteHeaderAndForms();
  }
  if (res && res.analytics) {
    pageState.analytics = Object.assign({}, pageState.analytics, res.analytics);
  }

  renderAnalytics();
  renderTopCountries();
  renderDisplayRateAndImprovements();
}

function selectTimeframe(days, btn) {
  pageState.days = days;
  document.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  fetchWebsiteAnalytics(days, { silent: true });
}

async function manualRefreshAnalytics() {
  try {
    await fetchWebsiteAnalytics(pageState.days, { silent: false });
    showToast('Analytics refreshed.');
  } catch (err) {
    showToast(err.message);
  }
}

async function saveWebsiteAdSettings(e) {
  if (e) e.preventDefault();
  const density = document.getElementById('editSiteDensitySelect').value || 'medium';
  const automaticAds = document.getElementById('editSiteAutoAdsCheck').checked;
  const allowedAdTypes = getSelectedAdTypes();

  const updates = {
    density,
    automaticAds,
    allowedAdTypes,
    allowInterstitial: allowedAdTypes.includes('interstitial')
  };

  try {
    await apiRequest(`/websites/${encodeURIComponent(pageState.siteId)}`, {
      method: 'PATCH',
      body: JSON.stringify(updates)
    });
    Object.assign(pageState.site, updates);
    syncSiteToCache();
    renderWebsiteHeaderAndForms();
    renderDisplayRateAndImprovements();
    showToast('Settings saved!');
  } catch (err) {
    showToast(err.message);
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

// ================= HELPERS =================
function copyTextFromEl(elId) {
  const text = document.getElementById(elId)?.textContent || '';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast('Copied!')).catch(() => showToast('Copied!'));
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
  window._tTimer = setTimeout(() => { bar.style.display = 'none'; }, 3500);
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.lang-wrapper')) {
    document.getElementById('langDropdown').classList.remove('open');
  }
});

// ================= INIT =================
document.addEventListener('DOMContentLoaded', () => {
  resolveCurrentWebsite();
  renderWebsiteHeaderAndForms();

  document.getElementById('editSiteAutoAdsCheck').addEventListener('change', updateCodeSnippets);
  document.getElementById('editSiteDensitySelect').addEventListener('change', updateCodeSnippets);

  document.querySelectorAll('#allowedAdTypesGrid .ad-type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      updateCodeSnippets();
      renderDisplayRateAndImprovements();
    });
  });

  try {
    const savedLang = localStorage.getItem('natads_lang');
    setLanguage(savedLang && translations[savedLang] ? savedLang : 'EN');
  } catch (e) {
    setLanguage('EN');
  }

  fetchWebsiteAnalytics(7, { silent: true });
});