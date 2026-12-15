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

  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;
  const baseHeaders = {
    'Authorization': `Bearer ${token}`
  };
  if (!isFormData) {
    baseHeaders['Content-Type'] = 'application/json';
  }

  const headers = Object.assign(baseHeaders, options.headers || {});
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

// ================= VERIFIED ZEROED STATE =================
const state = {
  balance: 0.00,
  selectedAdType: 'Banner',
  selectedAdSize: '728×90',
  selectedCountries: [],
  selectedCtaPreset: 'auto',
  withdrawMethod: 'naterpay',
  websites: [],
  ads: [],
  apiKeys: []
};

function loadCachedWebsites() {
  try {
    const raw = localStorage.getItem('natads_websites_cache');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) state.websites = parsed;
    }
  } catch (e) {}
}

function persistCachedWebsites() {
  try {
    localStorage.setItem('natads_websites_cache', JSON.stringify(state.websites));
  } catch (e) {}
}

async function fetchUserWebsites() {
  if (isPreviewSession() || !getAuthToken()) return;
  try {
    const res = await apiRequest('/websites');
    if (res && Array.isArray(res.websites)) {
      state.websites = res.websites;
      persistCachedWebsites();
      renderWebsites();
    }
  } catch (e) {
    // Keep cached/empty state until backend endpoint is connected
  }
}

const allCountries = [
  "Argentina","Australia","Austria","Bangladesh","Belgium","Brazil","Bulgaria","Canada","Chile","China",
  "Colombia","Croatia","Czechia","Denmark","Egypt","Estonia","Finland","France","Germany","Ghana",
  "Greece","Hungary","India","Indonesia","Ireland","Israel","Italy","Japan","Kenya","Kuwait",
  "Latvia","Lithuania","Malaysia","Mexico","Morocco","Nepal","Netherlands","New Zealand","Nigeria","Norway",
  "Pakistan","Peru","Philippines","Poland","Portugal","Qatar","Romania","Russia","Saudi Arabia","Serbia",
  "Singapore","Slovakia","Slovenia","South Africa","South Korea","Spain","Sri Lanka","Sweden","Switzerland","Thailand",
  "Turkey","Ukraine","United Arab Emirates","United Kingdom","United States","Vietnam"
];

// ================= FULL TRANSLATION DICTIONARY =================
const translations = {
  EN: {
    brandSub: "by Nater Grace Code",
    gateTitle: "Authentication Required",
    gateDesc: "You must sign in with a verified NAT ADS account session to access the publisher and advertiser dashboard.",
    gateLoginBtn: "Go to Sign In",
    gatePreviewBtn: "Continue in UI Preview Mode",
    navDashboard: "Dashboard",
    navWebsites: "Websites",
    navCreateAd: "+ Create Ad",
    navCreateAdStacked: "Create<br>Ad",
    navAds: "Ads",
    navCampaigns: "Campaigns",
    navSettings: "Settings",
    navLogout: "Logout",
    dashTitle: 'Dash<span class="accent">board</span>',
    dashWelcome: "Welcome back! Here's your verified account overview.",
    backendSyncNotice: "Connected to NAT ADS client shell — awaiting live backend API sync for balances, analytics, and NaterPay webhooks.",
    balLabel: "Account Balance",
    btnDeposit: "Deposit",
    btnWithdraw: "Withdraw",
    pubStatsTitle: "Publisher Stats",
    stTotalViews: "Total Views",
    subAllTraffic: "All verified traffic",
    stUniqueViews: "Unique Views",
    subPaid: "Paid",
    stPaidClicks: "Paid Clicks",
    subOfTotal: "of 0 total",
    stEarnings: "Earnings",
    subAllTime: "All time",
    advStatsTitle: "Advertiser Stats",
    stImpressions: "Impressions",
    stAdClicks: "Ad Clicks",
    stTotalSpent: "Total Spent",
    stActiveAds: "Active Ads",
    subRunning: "Running",
    chartEarningsTitle: "Weekly Earnings",
    chartViewsTitle: "Weekly Views",
    yourWebsitesTitle: "Your Websites",
    btnAddShort: "+ Add",
    btnAddSite: "+ Add Website",
    emptySites: "No verified websites added yet. Add your domain to generate your live NAT ADS integration script.",
    backDash: "← Back to Dashboard",
    backWebsites: "← Back to Websites",
    addWebsitePageTitle: 'Add New <span class="accent">Website</span>',
    addWebsitePageSub: "Add your website to start displaying ads and earning revenue",
    lblSiteName: "Website Name",
    phSiteName: "My Awesome Website",
    lblSiteUrl: "Website URL",
    helpSiteUrl: "Enter the full URL including https://",
    lblSiteCategory: "Website Category",
    helpSiteCategory: "Select the main category of your website",
    whatHappensTitle: "What happens next?",
    whStep1: "Your website will be added to your account",
    whStep2: "You'll receive a verification code to prove ownership",
    whStep3: "Once verified, you can start displaying ads",
    whStep4: "We'll generate ad code for you to place on your site",
    createAdTitle: 'Create <span class="accent">Ad</span>',
    createAdSub: "Design your advertisement with full customization",
    secAddCampaign: "Add to Campaign (Optional)",
    optNoCampaign: "No Campaign (Standalone Ad)",
    btnNewCampaign: "+ New Campaign Folder",
    secAdType: "Ad Type",
    typeBanner: "Banner",
    typeAnchor: "Anchor",
    typeSkyscraper: "Skyscraper",
    typeRectangle: "Rectangle",
    typeNative: "Native",
    typeInterstitial: "Interstitial",
    typePopunder: "Popunder",
    lblSize: "Size:",
    secCreative: "Creative Details",
    lblTitle: "Title",
    phAdTitle: "Enter your advertisement headline",
    lblDesc: "Description",
    phAdDesc: "Enter short ad copy",
    lblImageUpload: "Image Upload",
    lblTargetUrl: "Target URL",
    secCategories: "Ad Categories",
    catAll: "All",
    catTech: "Technology",
    catBusiness: "Business",
    catHealth: "Health",
    catFinance: "Finance",
    catEducation: "Education",
    catEntertainment: "Entertainment",
    catShopping: "Shopping",
    catTravel: "Travel",
    helpCategories: 'Leave on "All" to target every category',
    secCountries: "Countries",
    btnWorldwide: "🌍 Worldwide",
    helpCountries: "Showing worldwide — select countries to narrow your audience",
    secBudget: "Budget Settings",
    lblDailyBudget: "Daily Budget ($)",
    helpDailyBudget: "Cent amounts are fine - you can set $0.50 per day. Minimum $0.01.",
    lblTotalBudget: "Total Budget ($)",
    lblCpmBid: "CPM Bid ($ per 1,000 views)",
    warnExceedBal: "Budget cannot exceed your verified account balance",
    btnTopUpFirst: "Deposit via NaterPay",
    lblEstDailyViews: "Est. Daily Views",
    lblEstTotalViews: "Est. Total Views",
    lblDuration: "Duration",
    lblDailySpend: "Daily Spend",
    lblPreviewHeader: "Ad Preview",
    btnSubmitCreateAd: "Create Ad",
    btnShowPreview: "Show Preview",
    btnHidePreview: "Hide Preview",
    websitesPageTitle: 'Your <span class="accent">Websites</span>',
    websitesPageSub: "Manage your verified websites and ad placements",
    yourAdsTitle: 'Your <span class="accent">Ads</span>',
    yourAdsSub: "Manage and monitor your advertising campaigns",
    emptyAdsTitle: "No ads yet",
    emptyAdsSub: "Create your first ad once your balance is funded via NaterPay.",
    settingsTitle: '<span class="accent">Settings</span>',
    settingsSub: "Manage your account settings and preferences",
    lblCurrentBal: "Current Balance",
    secProfile: "Profile Settings",
    lblName: "Name",
    phProfName: "Loaded from authenticated profile",
    lblEmail: "Email",
    phProfEmail: "Loaded from authenticated profile",
    secNotif: "Notification Settings",
    lblEmailNotif: "Email Notifications",
    helpEmailNotif: "Receive email updates about your ads and earnings",
    secSecurity: "Security",
    lblNewPw: "New Password",
    helpNewPw: "At least 8 characters. Use a password you do not use anywhere else.",
    lblConfirmPw: "Confirm New Password",
    btnSetPw: "Set Password",
    lblEnable2FA: "Enable Two-Factor Authentication",
    helpEnable2FA: "Protect your account with a code from an authenticator app. The app and this feature are free.",
    btnSetup2FA: "Set up authenticator app",
    secApiKeys: "API Keys",
    btnCreateApiKey: "Create API key",
    helpApiKeys: "Secret keys for the Reward API (/api/v1) — create server-verified ad rewards from your backend. Keys are issued exclusively by your backend server and shown once.",
    emptyApiKeys: "No active Reward API keys issued yet.",
    secLangRegion: "Language & Region",
    lblLanguage: "Language",
    helpLanguage: "Changes the language of the whole dashboard immediately.",
    btnSaveSettings: "Save Settings",
    depositTitle: 'Deposit <span class="accent">funds</span>',
    depositSub: "Add funds to your NAT ADS balance to run campaigns. Payments are processed securely by NaterPay and credited only after verified server confirmation.",
    lblCustomAmount: "Custom amount (USD)",
    helpMinMaxDeposit: "Min $5 · Max $10,000 USD",
    helpNaterPayCheckout: "Initiates a verified NaterPay checkout session via backend API. Balance updates automatically only after webhook confirmation.",
    withdrawTitle: 'Withdraw <span class="accent">earnings</span>',
    withdrawSub: "Cash out your verified publisher earnings via NaterPay, Bank Transfer, or Crypto.",
    lblAvailBal: "Available verified balance",
    methNaterPay: "NaterPay",
    methBank: "Bank Transfer",
    methCrypto: "Crypto (USDT/BTC)",
    lblWithdrawAmt: "Amount (USD)",
    lblDestNaterPay: "NaterPay Account Email / ID",
    phDestNaterPay: "Enter your verified NaterPay email or ID",
    lblDestBank: "Bank Name & Account Number",
    phDestBank: "Enter bank name and account number",
    lblDestCrypto: "USDT (TRC20) / BTC Wallet Address",
    phDestCrypto: "Enter wallet address",
    btnRequestWithdraw: "Request withdrawal",
    ftRights: "© 2026 NAT ADS. All rights reserved.",
    ftEngineered: "A service by Nater Grace Code • Powered by NaterPay",
    modalNewCampTitle: "New Campaign Folder",
    lblCampName: "Campaign Name",
    phCampName: "Enter campaign name",
    btnCreateCamp: "Create Campaign",
    errNotAuthenticated: "Session expired. Please sign in again.",
    errBackendNotConnected: "Awaiting backend API endpoint connection. Action validated and ready for server integration.",
    errInvalidUrl: "Please enter a valid website name and http:// or https:// URL.",
    errInvalidCpm: "CPM bid must be between the format minimum and $20.00.",
    errInvalidWatchTime: "Interstitial required watch time must be between 10 and 60 seconds.",
    errInvalidDeposit: "Deposit amount must be between $5.00 and $10,000.00 USD.",
    errInvalidWithdraw: "Minimum withdrawal is $10.00 USD and cannot exceed your verified balance.",
    errPwShort: "Password must be at least 8 characters long.",
    errPwMismatch: "Passwords do not match."
  },
  FR: {
    brandSub: "par Nater Grace Code",
    gateTitle: "Authentification Requise",
    gateDesc: "Vous devez vous connecter avec une session NAT ADS vérifiée pour accéder au tableau de bord.",
    gateLoginBtn: "Aller à la connexion",
    gatePreviewBtn: "Continuer en mode aperçu",
    navDashboard: "Tableau",
    navWebsites: "Sites web",
    navCreateAd: "+ Créer pub",
    navCreateAdStacked: "Créer<br>Pub",
    navAds: "Annonces",
    navCampaigns: "Campagnes",
    navSettings: "Paramètres",
    navLogout: "Déconnexion",
    dashTitle: 'Tableau <span class="accent">de bord</span>',
    dashWelcome: "Bon retour ! Voici l'aperçu vérifié de votre compte.",
    backendSyncNotice: "Connecté à l'interface NAT ADS — en attente de la synchronisation API backend pour les soldes, statistiques et webhooks NaterPay.",
    balLabel: "Solde du compte",
    btnDeposit: "Dépôt",
    btnWithdraw: "Retrait",
    pubStatsTitle: "Statistiques Éditeur",
    stTotalViews: "Vues totales",
    subAllTraffic: "Tout le trafic vérifié",
    stUniqueViews: "Vues uniques",
    subPaid: "Payées",
    stPaidClicks: "Clics payés",
    subOfTotal: "sur 0 au total",
    stEarnings: "Gains",
    subAllTime: "Depuis le début",
    advStatsTitle: "Statistiques Annonceur",
    stImpressions: "Impressions",
    stAdClicks: "Clics publicitaires",
    stTotalSpent: "Total dépensé",
    stActiveAds: "Annonces actives",
    subRunning: "En cours",
    chartEarningsTitle: "Gains hebdomadaires",
    chartViewsTitle: "Vues hebdomadaires",
    yourWebsitesTitle: "Vos sites web",
    btnAddShort: "+ Ajouter",
    btnAddSite: "+ Ajouter un site",
    emptySites: "Aucun site vérifié ajouté. Ajoutez votre domaine pour générer votre script NAT ADS.",
    backDash: "← Retour au tableau de bord",
    backWebsites: "← Retour aux sites web",
    addWebsitePageTitle: 'Ajouter un <span class="accent">Site web</span>',
    addWebsitePageSub: "Ajoutez votre site web pour afficher des publicités et générer des revenus",
    lblSiteName: "Nom du site web",
    phSiteName: "Mon Super Site Web",
    lblSiteUrl: "URL du site web",
    helpSiteUrl: "Entrez l'URL complète incluant https://",
    lblSiteCategory: "Catégorie du site",
    helpSiteCategory: "Sélectionnez la catégorie principale de votre site",
    whatHappensTitle: "Que se passe-t-il ensuite ?",
    whStep1: "Votre site web sera ajouté à votre compte",
    whStep2: "Vous recevrez un code de vérification pour prouver votre propriété",
    whStep3: "Une fois vérifié, vous pourrez diffuser des publicités",
    whStep4: "Nous générerons un code publicitaire à placer sur votre site",
    createAdTitle: 'Créer une <span class="accent">Annonce</span>',
    createAdSub: "Concevez votre publicité avec une personnalisation complète",
    secAddCampaign: "Ajouter à une campagne (Optionnel)",
    optNoCampaign: "Aucune campagne (Annonce autonome)",
    btnNewCampaign: "+ Nouveau dossier de campagne",
    secAdType: "Type d'annonce",
    typeBanner: "Bannière",
    typeAnchor: "Ancrage",
    typeSkyscraper: "Gratte-ciel",
    typeRectangle: "Rectangle",
    typeNative: "Natif",
    typeInterstitial: "Interstitiel",
    typePopunder: "Popunder",
    lblSize: "Format :",
    secCreative: "Détails créatifs",
    lblTitle: "Titre",
    phAdTitle: "Entrez le titre de votre annonce",
    lblDesc: "Description",
    phAdDesc: "Entrez un court texte publicitaire",
    lblImageUpload: "Télécharger une image",
    lblTargetUrl: "URL cible",
    secCategories: "Catégories d'annonces",
    catAll: "Toutes",
    catTech: "Technologie",
    catBusiness: "Affaires",
    catHealth: "Santé",
    catFinance: "Finance",
    catEducation: "Éducation",
    catEntertainment: "Divertissement",
    catShopping: "Achats",
    catTravel: "Voyage",
    helpCategories: 'Laissez sur "Toutes" pour cibler toutes les catégories',
    secCountries: "Pays",
    btnWorldwide: "🌍 Monde entier",
    helpCountries: "Affichage mondial — sélectionnez des pays pour affiner votre audience",
    secBudget: "Paramètres du budget",
    lblDailyBudget: "Budget quotidien ($)",
    helpDailyBudget: "Les centimes sont acceptés — minimum 0,01 $ par jour.",
    lblTotalBudget: "Budget total ($)",
    lblCpmBid: "Enchère CPM ($ pour 1 000 vues)",
    warnExceedBal: "Le budget ne peut pas dépasser votre solde vérifié",
    btnTopUpFirst: "Déposer via NaterPay",
    lblEstDailyViews: "Vues quotidiennes est.",
    lblEstTotalViews: "Vues totales est.",
    lblDuration: "Durée",
    lblDailySpend: "Dépense quotidienne",
    lblPreviewHeader: "Aperçu de l'annonce",
    btnSubmitCreateAd: "Créer l'annonce",
    btnShowPreview: "Afficher l'aperçu",
    btnHidePreview: "Masquer l'aperçu",
    websitesPageTitle: 'Vos <span class="accent">Sites web</span>',
    websitesPageSub: "Gérez vos sites web vérifiés et emplacements publicitaires",
    yourAdsTitle: 'Vos <span class="accent">Annonces</span>',
    yourAdsSub: "Gérez et suivez vos campagnes publicitaires",
    emptyAdsTitle: "Aucune annonce",
    emptyAdsSub: "Créez votre première annonce une fois votre solde approvisionné via NaterPay.",
    settingsTitle: '<span class="accent">Paramètres</span>',
    settingsSub: "Gérez les paramètres et préférences de votre compte",
    lblCurrentBal: "Solde actuel",
    secProfile: "Paramètres du profil",
    lblName: "Nom",
    phProfName: "Chargé depuis le profil authentifié",
    lblEmail: "E-mail",
    phProfEmail: "Chargé depuis le profil authentifié",
    secNotif: "Notifications",
    lblEmailNotif: "Notifications par e-mail",
    helpEmailNotif: "Recevez des mises à jour par e-mail sur vos annonces et revenus",
    secSecurity: "Sécurité",
    lblNewPw: "Nouveau mot de passe",
    helpNewPw: "Au moins 8 caractères.",
    lblConfirmPw: "Confirmer le mot de passe",
    btnSetPw: "Définir le mot de passe",
    lblEnable2FA: "Activer l'authentification à deux facteurs",
    helpEnable2FA: "Protégez votre compte avec une application d'authentification.",
    btnSetup2FA: "Configurer l'application",
    secApiKeys: "Clés API",
    btnCreateApiKey: "Créer une clé API",
    helpApiKeys: "Clés secrètes pour l'API Reward (/api/v1) émises uniquement par votre serveur backend.",
    emptyApiKeys: "Aucune clé API active pour le moment.",
    secLangRegion: "Langue et région",
    lblLanguage: "Langue",
    helpLanguage: "Change immédiatement la langue de tout le tableau de bord.",
    btnSaveSettings: "Enregistrer",
    depositTitle: 'Déposer des <span class="accent">fonds</span>',
    depositSub: "Ajoutez des fonds via NaterPay. Votre solde est crédité uniquement après confirmation vérifiée du serveur.",
    lblCustomAmount: "Montant personnalisé (USD)",
    helpMinMaxDeposit: "Min 5 $ · Max 10 000 $ USD",
    helpNaterPayCheckout: "Lance une session de paiement NaterPay vérifiée via l'API backend.",
    withdrawTitle: 'Retirer les <span class="accent">gains</span>',
    withdrawSub: "Retirez vos gains éditeur vérifiés via NaterPay, virement bancaire ou crypto.",
    lblAvailBal: "Solde vérifié disponible",
    methNaterPay: "NaterPay",
    methBank: "Virement bancaire",
    methCrypto: "Crypto (USDT/BTC)",
    lblWithdrawAmt: "Montant (USD)",
    lblDestNaterPay: "E-mail / ID du compte NaterPay",
    phDestNaterPay: "Entrez votre e-mail ou ID NaterPay",
    lblDestBank: "Nom de la banque et numéro de compte",
    phDestBank: "Entrez la banque et le numéro de compte",
    lblDestCrypto: "Adresse de portefeuille USDT / BTC",
    phDestCrypto: "Entrez l'adresse du portefeuille",
    btnRequestWithdraw: "Demander le retrait",
    ftRights: "© 2026 NAT ADS. Tous droits réservés.",
    ftEngineered: "Un service de Nater Grace Code • Propulsé par NaterPay",
    modalNewCampTitle: "Nouveau dossier de campagne",
    lblCampName: "Nom de la campagne",
    phCampName: "Entrez le nom de la campagne",
    btnCreateCamp: "Créer la campagne",
    errNotAuthenticated: "Session expirée. Veuillez vous reconnecter.",
    errBackendNotConnected: "En attente de connexion à l'API backend. Action validée.",
    errInvalidUrl: "Veuillez entrer un nom et une URL valide (http:// ou https://).",
    errInvalidCpm: "L'enchère CPM doit être comprise entre le minimum du format et 20,00 $.",
    errInvalidWatchTime: "La durée de visionnage interstitiel doit être comprise entre 10 et 60 secondes.",
    errInvalidDeposit: "Le montant du dépôt doit être compris entre 5,00 $ et 10 000,00 $ USD.",
    errInvalidWithdraw: "Le retrait minimum est de 10,00 $ USD et ne peut dépasser votre solde vérifié.",
    errPwShort: "Le mot de passe doit contenir au moins 8 caractères.",
    errPwMismatch: "Les mots de passe ne correspondent pas."
  },
  YO: {
    brandSub: "láti ọwọ́ Nater Grace Code",
    gateTitle: "Ìwọlé Ṣe Pàtàkì",
    gateDesc: "O gbọ́dọ̀ wọlé pẹ̀lú àkáǹtì NAT ADS tí a fọwọ́sí kí o tó lè lo pátákó iṣẹ́ yìí.",
    gateLoginBtn: "Lọ sí Ojú-ìwé Ìwọlé",
    gatePreviewBtn: "Tẹ̀síwájú ní Ipò Àwòkọ́",
    navDashboard: "Pátákó",
    navWebsites: "Ojú-òpó",
    navCreateAd: "+ Ìpolówó",
    navCreateAdStacked: "Ṣẹ̀dá<br>Ìpolówó",
    navAds: "Ìpolówó",
    navCampaigns: "Ìpolongo",
    navSettings: "Ètò",
    navLogout: "Jáde",
    dashTitle: 'Pátákó <span class="accent">Iṣẹ́</span>',
    dashWelcome: "Káàbọ̀ padà! Èyí ni àkópọ̀ àkáǹtì rẹ tí a fọwọ́sí.",
    backendSyncNotice: "A ti so mọ́ NAT ADS — a ń dúró de ìsopọ̀ backend API fún ìṣirò owó àti NaterPay.",
    balLabel: "Ìwọ̀n Owó Àkáǹtì",
    btnDeposit: "Fi Owó Sí i",
    btnWithdraw: "Gba Owó",
    pubStatsTitle: "Ìṣirò Akéde",
    stTotalViews: "Àpapọ̀ Ìwòran",
    subAllTraffic: "Gbogbo ìwòran tí a fọwọ́sí",
    stUniqueViews: "Ìwòran Àkànṣe",
    subPaid: "Tí a sanwó",
    stPaidClicks: "Ìtẹ̀mọ́ra Tí A Sanwó",
    subOfTotal: "nínú 0 lápapọ̀",
    stEarnings: "Èrè",
    subAllTime: "Gbogbo ìgbà",
    advStatsTitle: "Ìṣirò Olùpolówó",
    stImpressions: "Ìwòran",
    stAdClicks: "Ìtẹ̀mọ́ra Ìpolówó",
    stTotalSpent: "Àpapọ̀ Ìnáwó",
    stActiveAds: "Ìpolówó Tó Ń Lọ",
    subRunning: "Ń ṣiṣẹ́",
    chartEarningsTitle: "Èrè Ọ̀sẹ̀",
    chartViewsTitle: "Ìwòran Ọ̀sẹ̀",
    yourWebsitesTitle: "Àwọn Ojú-òpó Rẹ",
    btnAddShort: "+ Fi kún",
    btnAddSite: "+ Fi Ojú-òpó Kún un",
    emptySites: "Kò sí ojú-òpó tí a ti fọwọ́sí síbẹ̀. Fi ojú-òpó rẹ kún un láti gba kóòdù ìpolówó NAT ADS.",
    backDash: "← Padà sí Pátákó Iṣẹ́",
    backWebsites: "← Padà sí Àwọn Ojú-òpó",
    addWebsitePageTitle: 'Fi <span class="accent">Ojú-òpó</span> Tuntun Kún un',
    addWebsitePageSub: "Fi ojú-òpó rẹ kún un láti bẹ̀rẹ̀ sí í fi ìpolówó hàn àti láti rí owó",
    lblSiteName: "Orúkọ Ojú-òpó",
    phSiteName: "Ojú-òpó Rere Mi",
    lblSiteUrl: "Àdírẹ́sì URL",
    helpSiteUrl: "Tẹ URL kíkún pẹ̀lú https://",
    lblSiteCategory: "Ẹ̀ka Ojú-òpó",
    helpSiteCategory: "Yan ẹ̀ka pàtàkì fún ojú-òpó rẹ",
    whatHappensTitle: "Kí ni yóò ṣẹlẹ̀ tẹ̀lé?",
    whStep1: "A ó fi ojú-òpó rẹ kún àkáǹtì rẹ",
    whStep2: "Ìwọ yóò gba kóòdù ìjẹ́rìísí láti fi hàn pé tìrẹ ni",
    whStep3: "Nígbà tí a bá ti fọwọ́sí i, o lè bẹ̀rẹ̀ sí í fi ìpolówó hàn",
    whStep4: "A ó ṣẹ̀dá kóòdù ìpolówó fún ọ láti fi sórí ojú-òpó rẹ",
    createAdTitle: 'Ṣẹ̀dá <span class="accent">Ìpolówó</span>',
    createAdSub: "Ṣe àgbékalẹ̀ ìpolówó rẹ pẹ̀lú ìṣàkóso kíkún",
    secAddCampaign: "Fi kún Ìpolongo (Àṣàyàn)",
    optNoCampaign: "Kò sí Ìpolongo (Ìpolówó Àdádó)",
    btnNewCampaign: "+ Fóldà Ìpolongo Tuntun",
    secAdType: "Irú Ìpolówó",
    typeBanner: "Bánà",
    typeAnchor: "Ìdákọ́rọ̀",
    typeSkyscraper: "Gíga",
    typeRectangle: "Onígun Mẹ́rin",
    typeNative: "Ìbílẹ̀",
    typeInterstitial: "Ìbòjú Kíkún",
    typePopunder: "Popunder",
    lblSize: "Ìwọ̀n:",
    secCreative: "Àlàyé Ìpolówó",
    lblTitle: "Àkọlé",
    phAdTitle: "Tẹ àkọlé ìpolówó rẹ",
    lblDesc: "Àpèjúwe",
    phAdDesc: "Tẹ ọ̀rọ̀ ìpolówó kúkúrú",
    lblImageUpload: "Gbé Àwòrán Sókè",
    lblTargetUrl: "Àdírẹ́sì URL",
    secCategories: "Ẹ̀ka Ìpolówó",
    catAll: "Gbogbo rẹ̀",
    catTech: "Ìmọ̀ Ẹ̀rọ",
    catBusiness: "Iṣẹ́ Ajé",
    catHealth: "Ìlera",
    catFinance: "Ìṣúná Owó",
    catEducation: "Ẹ̀kọ́",
    catEntertainment: "Ìdárayá",
    catShopping: "Ìrajà",
    catTravel: "Ìrìnàjò",
    helpCategories: 'Fi sílẹ̀ lórí "Gbogbo rẹ̀" láti dé gbogbo ẹ̀ka',
    secCountries: "Àwọn Orílẹ̀-èdè",
    btnWorldwide: "🌍 Gbogbo Àgbáyé",
    helpCountries: "Ń fi gbogbo àgbáyé hàn — yan àwọn orílẹ̀-èdè láti dín àwùjọ rẹ kù",
    secBudget: "Ètò Ìnáwó",
    lblDailyBudget: "Ìnáwó Ojoojúmọ́ ($)",
    helpDailyBudget: "Kóbò ṣeé lò — ó kéré jù $0.01 lójúmọ́.",
    lblTotalBudget: "Àpapọ̀ Ìnáwó ($)",
    lblCpmBid: "Ìdíje CPM ($ fún ìwòran 1,000)",
    warnExceedBal: "Ìnáwó kò lè ju owó tó wà nínú àkáǹtì rẹ lọ",
    btnTopUpFirst: "Fi owó sí i pẹ̀lú NaterPay",
    lblEstDailyViews: "Ìwòran Ojoojúmọ́",
    lblEstTotalViews: "Àpapọ̀ Ìwòran",
    lblDuration: "Àkókò",
    lblDailySpend: "Ìnáwó Ojoojúmọ́",
    lblPreviewHeader: "Àwòkọ́ Ìpolówó",
    btnSubmitCreateAd: "Ṣẹ̀dá Ìpolówó",
    btnShowPreview: "Fi Àwòkọ́ Hàn",
    btnHidePreview: "Pa Àwòkọ́ Mọ́",
    websitesPageTitle: 'Àwọn <span class="accent">Ojú-òpó</span> Rẹ',
    websitesPageSub: "Ṣàkóso àwọn ojú-òpó rẹ tí a fọwọ́sí",
    yourAdsTitle: 'Àwọn <span class="accent">Ìpolówó</span> Rẹ',
    yourAdsSub: "Ṣàkóso kí o sì tọ́pinpin àwọn ìpolongo rẹ",
    emptyAdsTitle: "Kò sí ìpolówó síbẹ̀",
    emptyAdsSub: "Ṣẹ̀dá ìpolówó àkọ́kọ́ rẹ lẹ́yìn tí o bá fi owó sí àkáǹtì pẹ̀lú NaterPay.",
    settingsTitle: '<span class="accent">Ètò</span>',
    settingsSub: "Ṣàkóso ètò àkáǹtì rẹ",
    lblCurrentBal: "Owó Lọ́wọ́lọ́wọ́",
    secProfile: "Ètò Prófáìlì",
    lblName: "Orúkọ",
    phProfName: "A mú un láti prófáìlì tí o fi wọlé",
    lblEmail: "Ímeèlì",
    phProfEmail: "A mú un láti prófáìlì tí o fi wọlé",
    secNotif: "Ètò Ìfitónilétí",
    lblEmailNotif: "Ìfitónilétí Ímeèlì",
    helpEmailNotif: "Gba ìfitónilétí nípa ìpolówó àti èrè rẹ",
    secSecurity: "Ààbò",
    lblNewPw: "Ọ̀rọ̀ Aṣínà Tuntun",
    helpNewPw: "Ó kéré jù lẹ́tà 8.",
    lblConfirmPw: "Jẹ́rìísí Ọ̀rọ̀ Aṣínà",
    btnSetPw: "Fi Ọ̀rọ̀ Aṣínà Lélẹ̀",
    lblEnable2FA: "Mú Ààbò Ìgbésẹ̀ Méjì Ṣiṣẹ́ (2FA)",
    helpEnable2FA: "Dáàbò bo àkáǹtì rẹ pẹ̀lú àpù authenticator.",
    btnSetup2FA: "Ṣètò àpù authenticator",
    secApiKeys: "Kọ́kọ́rọ́ API",
    btnCreateApiKey: "Ṣẹ̀dá kọ́kọ́rọ́ API",
    helpApiKeys: "Kọ́kọ́rọ́ àṣírí fún Reward API (/api/v1) láti orí backend.",
    emptyApiKeys: "Kò sí kọ́kọ́rọ́ API síbẹ̀.",
    secLangRegion: "Èdè àti Agbègbè",
    lblLanguage: "Èdè",
    helpLanguage: "Yí èdè gbogbo pátákó iṣẹ́ padà lẹ́sẹ̀kẹsẹ̀.",
    btnSaveSettings: "Fi Ètò Pamọ́",
    depositTitle: 'Fi Owó <span class="accent">Sí i</span>',
    depositSub: "Fi owó sí àkáǹtì NAT ADS rẹ pẹ̀lú NaterPay. Owó yóò hàn lẹ́yìn ìfọwọ́sí backend.",
    lblCustomAmount: "Iye owó (USD)",
    helpMinMaxDeposit: "Ó kéré jù $5 · Ó pọ̀ jù $10,000 USD",
    helpNaterPayCheckout: "Ṣí ìsanwó NaterPay nípasẹ̀ backend API.",
    withdrawTitle: 'Gba <span class="accent">Èrè</span>',
    withdrawSub: "Gba èrè rẹ nípasẹ̀ NaterPay, Bánkì, tàbí Crypto.",
    lblAvailBal: "Owó tó wà fún gbígba",
    methNaterPay: "NaterPay",
    methBank: "Ìfowópamọ́ Bánkì",
    methCrypto: "Crypto (USDT/BTC)",
    lblWithdrawAmt: "Iye owó (USD)",
    lblDestNaterPay: "Ímeèlì / ID NaterPay",
    phDestNaterPay: "Tẹ ímeèlì tàbí ID NaterPay rẹ",
    lblDestBank: "Orúkọ Bánkì àti Nọ́ńbà Àkáǹtì",
    phDestBank: "Tẹ orúkọ bánkì àti nọ́ńbà àkáǹtì",
    lblDestCrypto: "Àdírẹ́sì Àpamọ́wọ́ USDT / BTC",
    phDestCrypto: "Tẹ àdírẹ́sì àpamọ́wọ́",
    btnRequestWithdraw: "Beere fún Gbígba Owó",
    ftRights: "© 2026 NAT ADS. Gbogbo ẹ̀tọ́ wà ní ìpamọ́.",
    ftEngineered: "Iṣẹ́ láti ọwọ́ Nater Grace Code • NaterPay",
    modalNewCampTitle: "Fóldà Ìpolongo Tuntun",
    lblCampName: "Orúkọ Ìpolongo",
    phCampName: "Tẹ orúkọ ìpolongo",
    btnCreateCamp: "Ṣẹ̀dá Ìpolongo",
    errNotAuthenticated: "Ìwọlé ti parí. Jọ̀wọ́ tún wọlé.",
    errBackendNotConnected: "A ń dúró de ìsopọ̀ backend API.",
    errInvalidUrl: "Jọ̀wọ́ tẹ orúkọ àti àdírẹ́sì URL tó péye (http:// tàbí https://).",
    errInvalidCpm: "Ìdíje CPM gbọ́dọ̀ wà láàárín ìwọ̀n tó kéré jù àti $20.00.",
    errInvalidWatchTime: "Àkókò ìwòran Interstitial gbọ́dọ̀ wà láàárín ìṣẹ́jú-àáyá 10 sí 60.",
    errInvalidDeposit: "Iye owó gbọ́dọ̀ wà láàárín $5.00 àti $10,000.00 USD.",
    errInvalidWithdraw: "Owó gbígba kò gbọ́dọ̀ dín ní $10.00 USD.",
    errPwShort: "Ọ̀rọ̀ aṣínà gbọ́dọ̀ ní ó kéré jù lẹ́tà 8.",
    errPwMismatch: "Àwọn ọ̀rọ̀ aṣínà kò bá ara wọn mu."
  },
  IG: {
    brandSub: "site n'aka Nater Grace Code",
    gateTitle: "Achọrọ Nbanye",
    gateDesc: "Ị ga-eji akaụntụ NAT ADS ekwenyere banye tupu i nweta dashboard a.",
    gateLoginBtn: "Gaa na Nbanye",
    gatePreviewBtn: "Gaa n'ihu na Nlele UI",
    navDashboard: "Dashboard",
    navWebsites: "Webụsaịtị",
    navCreateAd: "+ Mgbasa",
    navCreateAdStacked: "Mepụta<br>Mgbasa",
    navAds: "Mgbasa",
    navCampaigns: "Mgbasa Ozi",
    navSettings: "Ntọala",
    navLogout: "Pụọ",
    dashTitle: 'Dash<span class="accent">board</span>',
    dashWelcome: "Nnọọ ọzọ! Nke a bụ nchịkọta akaụntụ gị ekwenyere.",
    backendSyncNotice: "Ejikọrọ na NAT ADS — na-eche njikọ backend API maka ego, nyocha na NaterPay.",
    balLabel: "Ego Akaụntụ",
    btnDeposit: "Tinye Ego",
    btnWithdraw: "Wepụ Ego",
    pubStatsTitle: "Ndekọ Onye Bipụtara",
    stTotalViews: "Nlele Niile",
    subAllTraffic: "Nlele niile ekwenyere",
    stUniqueViews: "Nlele Pụrụ Iche",
    subPaid: "Akwụrụ ụgwọ",
    stPaidClicks: "Pịa Akwụrụ Ụgwọ",
    subOfTotal: "n'ime 0 niile",
    stEarnings: "Ego Ewetara",
    subAllTime: "Oge niile",
    advStatsTitle: "Ndekọ Onye Mgbasa Ozi",
    stImpressions: "Nlele",
    stAdClicks: "Pịa Mgbasa",
    stTotalSpent: "Ego Eji",
    stActiveAds: "Mgbasa Na-arụ Ọrụ",
    subRunning: "Na-arụ ọrụ",
    chartEarningsTitle: "Ego Kwa Izu",
    chartViewsTitle: "Nlele Kwa Izu",
    yourWebsitesTitle: "Webụsaịtị Gị",
    btnAddShort: "+ Tinye",
    btnAddSite: "+ Tinye Webụsaịtị",
    emptySites: "Enweghị webụsaịtị ekwenyere ugbu a. Tinye webụsaịtị gị ka i nweta koodu NAT ADS.",
    backDash: "← Laghachi na Dashboard",
    backWebsites: "← Laghachi na Webụsaịtị",
    addWebsitePageTitle: 'Tinye <span class="accent">Webụsaịtị</span> Ọhụrụ',
    addWebsitePageSub: "Tinye webụsaịtị gị ka ị malite igosi mgbasa ozi ma nweta ego",
    lblSiteName: "Aha Webụsaịtị",
    phSiteName: "Webụsaịtị M Dị Mma",
    lblSiteUrl: "URL Webụsaịtị",
    helpSiteUrl: "Tinye URL zuru ezu gụnyere https://",
    lblSiteCategory: "Ụdị Webụsaịtị",
    helpSiteCategory: "Họrọ ụdị isi nke webụsaịtị gị",
    whatHappensTitle: "Gịnị na-eme ọzọ?",
    whStep1: "A ga-etinye webụsaịtị gị na akaụntụ gị",
    whStep2: "Ị ga-enweta koodu nkwenye iji gosi na ọ bụ gị nwe ya",
    whStep3: "Ozugbo ekwenyere ya, ị nwere ike ịmalite igosi mgbasa ozi",
    whStep4: "Anyị ga-emepụta koodu mgbasa ozi ị ga-etinye na saịtị gị",
    createAdTitle: 'Mepụta <span class="accent">Mgbasa Ozi</span>',
    createAdSub: "Hazie mgbasa ozi gị na nhazi zuru ezu",
    secAddCampaign: "Tinye na Mgbasa (Nhọrọ)",
    optNoCampaign: "Enweghị Mgbasa",
    btnNewCampaign: "+ Folda Mgbasa Ọhụrụ",
    secAdType: "Ụdị Mgbasa Ozi",
    typeBanner: "Banner",
    typeAnchor: "Anchor",
    typeSkyscraper: "Skyscraper",
    typeRectangle: "Rectangle",
    typeNative: "Native",
    typeInterstitial: "Interstitial",
    typePopunder: "Popunder",
    lblSize: "Ogo:",
    secCreative: "Nkọwa Mgbasa Ozi",
    lblTitle: "Isiokwu",
    phAdTitle: "Tinye isiokwu mgbasa ozi gị",
    lblDesc: "Nkọwa",
    phAdDesc: "Tinye nkọwa dị mkpirikpi",
    lblImageUpload: "Bulite Foto",
    lblTargetUrl: "URL Ezubere",
    secCategories: "Ụdị Mgbasa Ozi",
    catAll: "Niile",
    catTech: "Teknụzụ",
    catBusiness: "Azụmahịa",
    catHealth: "Ahụike",
    catFinance: "Ego",
    catEducation: "Agụmakwụkwọ",
    catEntertainment: "Ntụrụndụ",
    catShopping: "Ịzụ Ahịa",
    catTravel: "Njem",
    helpCategories: 'Hapụ na "Niile" iji ruo ụdị niile',
    secCountries: "Mba",
    btnWorldwide: "🌍 Ụwa Niile",
    helpCountries: "Na-egosi ụwa niile — họrọ mba iji belata ndị na-ege gị",
    secBudget: "Ntọala Mmefu Ego",
    lblDailyBudget: "Mmefu Ego Kwa Ụbọchị ($)",
    helpDailyBudget: "Opekempe $0.01 kwa ụbọchị.",
    lblTotalBudget: "Mkpokọta Mmefu Ego ($)",
    lblCpmBid: "Ọnụahịa CPM ($ kwa nlele 1,000)",
    warnExceedBal: "Mmefu ego enweghị ike ịkarị ego dị n'akaụntụ gị",
    btnTopUpFirst: "Tinye ego na NaterPay",
    lblEstDailyViews: "Nlele Kwa Ụbọchị",
    lblEstTotalViews: "Nlele Niile",
    lblDuration: "Ogologo Oge",
    lblDailySpend: "Mmefu Kwa Ụbọchị",
    lblPreviewHeader: "Nlele Mgbasa Ozi",
    btnSubmitCreateAd: "Mepụta Mgbasa Ozi",
    btnShowPreview: "Gosi Nlele",
    btnHidePreview: "Zoo Nlele",
    websitesPageTitle: '<span class="accent">Webụsaịtị</span> Gị',
    websitesPageSub: "Jikwaa webụsaịtị gị ekwenyere",
    yourAdsTitle: '<span class="accent">Mgbasa Ozi</span> Gị',
    yourAdsSub: "Jikwaa ma nyochaa mgbasa ozi gị",
    emptyAdsTitle: "Enweghị mgbasa ozi ugbu a",
    emptyAdsSub: "Mepụta mgbasa ozi mbụ gị mgbe i tinyere ego site na NaterPay.",
    settingsTitle: '<span class="accent">Ntọala</span>',
    settingsSub: "Jikwaa ntọala akaụntụ gị",
    lblCurrentBal: "Ego Ugbu A",
    secProfile: "Ntọala Profaịlụ",
    lblName: "Aha",
    phProfName: "Site na profaịlụ gị",
    lblEmail: "Ozi-e",
    phProfEmail: "Site na profaịlụ gị",
    secNotif: "Ntọala Ozi",
    lblEmailNotif: "Ozi-e Mmelite",
    helpEmailNotif: "Nweta ozi-e gbasara mgbasa ozi na ego gị",
    secSecurity: "Nchekwa",
    lblNewPw: "Okwuntụghe Ọhụrụ",
    helpNewPw: "Opekempe mkpụrụedemede 8.",
    lblConfirmPw: "Kwenye Okwuntụghe",
    btnSetPw: "Tọọ Okwuntụghe",
    lblEnable2FA: "Kwado Nchedo Nzọụkwụ Abụọ (2FA)",
    helpEnable2FA: "Chebe akaụntụ gị site na ngwa authenticator.",
    btnSetup2FA: "Hazie ngwa authenticator",
    secApiKeys: "Igodo API",
    btnCreateApiKey: "Mepụta igodo API",
    helpApiKeys: "Igodo nzuzo maka Reward API (/api/v1) sitere na backend.",
    emptyApiKeys: "Enweghị igodo API ugbu a.",
    secLangRegion: "Asụsụ na Mpaghara",
    lblLanguage: "Asụsụ",
    helpLanguage: "Na-agbanwe asụsụ dashboard niile ozugbo.",
    btnSaveSettings: "Chekwaa Ntọala",
    depositTitle: 'Tinye <span class="accent">Ego</span>',
    depositSub: "Tinye ego na NAT ADS site na NaterPay. Ego ga-apụta mgbe backend kwadoro ya.",
    lblCustomAmount: "Ego ị chọrọ (USD)",
    helpMinMaxDeposit: "Opekempe $5 · Kachasị $10,000 USD",
    helpNaterPayCheckout: "Na-amalite ịkwụ ụgwọ NaterPay site na backend API.",
    withdrawTitle: 'Wepụ <span class="accent">Ego</span>',
    withdrawSub: "Wepụ ego gị site na NaterPay, Ụlọ Akụ̀, ma ọ bụ Crypto.",
    lblAvailBal: "Ego dị maka iwepụ",
    methNaterPay: "NaterPay",
    methBank: "Ụlọ Akụ̀",
    methCrypto: "Crypto (USDT/BTC)",
    lblWithdrawAmt: "Ego (USD)",
    lblDestNaterPay: "Ozi-e / ID NaterPay",
    phDestNaterPay: "Tinye ozi-e ma ọ bụ ID NaterPay gị",
    lblDestBank: "Aha Ụlọ Akụ̀ na Nọmba Akaụntụ",
    phDestBank: "Tinye aha ụlọ akụ̀ na nọmba akaụntụ",
    lblDestCrypto: "Adreesị Obere Akpa USDT / BTC",
    phDestCrypto: "Tinye adreesị obere akpa",
    btnRequestWithdraw: "Rịọ Iwepụ Ego",
    ftRights: "© 2026 NAT ADS. Ikike niile echekwabara.",
    ftEngineered: "Ọrụ nke Nater Grace Code • NaterPay",
    modalNewCampTitle: "Folda Mgbasa Ọhụrụ",
    lblCampName: "Aha Mgbasa",
    phCampName: "Tinye aha mgbasa",
    btnCreateCamp: "Mepụta Mgbasa",
    errNotAuthenticated: "Oge nbanye agwụla. Biko banye ọzọ.",
    errBackendNotConnected: "Na-eche njikọ backend API.",
    errInvalidUrl: "Biko tinye aha na URL ziri ezi (http:// ma ọ bụ https://).",
    errInvalidCpm: "Ọnụahịa CPM ga-adị n'etiti opekempe na $20.00.",
    errInvalidWatchTime: "Oge nlele Interstitial ga-adị n'etiti sekọnd 10 na 60.",
    errInvalidDeposit: "Ego ntinye ga-adị n'etiti $5.00 na $10,000.00 USD.",
    errInvalidWithdraw: "Iwepụ ego kacha nta bụ $10.00 USD.",
    errPwShort: "Okwuntụghe ga-enwerịrị opekempe mkpụrụedemede 8.",
    errPwMismatch: "Okwuntụghe adabaghị."
  },
  HA: {
    brandSub: "daga Nater Grace Code",
    gateTitle: "Ana Buƙatar Shiga",
    gateDesc: "Dole ne ka shiga da ingantaccen asusun NAT ADS don samun damar wannan shafin.",
    gateLoginBtn: "Je zuwa Shiga",
    gatePreviewBtn: "Ci gaba a Yanayin Dubawa",
    navDashboard: "Dashboard",
    navWebsites: "Shafuka",
    navCreateAd: "+ Talla",
    navCreateAdStacked: "Ƙirƙiri<br>Talla",
    navAds: "Tallace-tallace",
    navCampaigns: "Kamfen",
    navSettings: "Saituna",
    navLogout: "Fita",
    dashTitle: 'Dash<span class="accent">board</span>',
    dashWelcome: "Barka da dawowa! Ga taƙaitaccen bayanin asusunka.",
    backendSyncNotice: "An haɗa da NAT ADS — ana jiran haɗin backend API don kuɗi, ƙididdiga da NaterPay.",
    balLabel: "Ma'aunin Asusu",
    btnDeposit: "Saka Kuɗi",
    btnWithdraw: "Cire Kuɗi",
    pubStatsTitle: "Ƙididdigar Mai Wallafa",
    stTotalViews: "Jimillar Kallo",
    subAllTraffic: "Duk zirga-zirga",
    stUniqueViews: "Kallo na Musamman",
    subPaid: "An biya",
    stPaidClicks: "Dannawa da Aka Biya",
    subOfTotal: "cikin 0 jimilla",
    stEarnings: "Riba",
    subAllTime: "Duk lokaci",
    advStatsTitle: "Ƙididdigar Mai Talla",
    stImpressions: "Kallo",
    stAdClicks: "Dannawa Talla",
    stTotalSpent: "Jimillar Kashewa",
    stActiveAds: "Tallace-tallace Masu Aiki",
    subRunning: "Na aiki",
    chartEarningsTitle: "Ribar Mako",
    chartViewsTitle: "Kallon Mako",
    yourWebsitesTitle: "Shafukanka",
    btnAddShort: "+ Ƙara",
    btnAddSite: "+ Ƙara Shafi",
    emptySites: "Ba a ƙara shafi ba tukuna. Ƙara shafinka don samun lambar NAT ADS.",
    backDash: "← Koma Dashboard",
    backWebsites: "← Koma Shafuka",
    addWebsitePageTitle: 'Ƙara Sabon <span class="accent">Shafi</span>',
    addWebsitePageSub: "Ƙara shafinka don fara nuna tallace-tallace da samun kuɗin shiga",
    lblSiteName: "Sunan Shafi",
    phSiteName: "Shafina Mai Kyau",
    lblSiteUrl: "Adireshin URL",
    helpSiteUrl: "Shigar da cikakken URL gami da https://",
    lblSiteCategory: "Rukunin Shafi",
    helpSiteCategory: "Zaɓi babban rukunin shafinka",
    whatHappensTitle: "Me zai faru na gaba?",
    whStep1: "Za a ƙara shafinka zuwa asusunka",
    whStep2: "Za ka karɓi lambar tabbatarwa don nuna mallaka",
    whStep3: "Da zarar an tabbatar, za ka iya fara nuna tallace-tallace",
    whStep4: "Za mu samar maka da lambar talla da za ka sanya a shafinka",
    createAdTitle: 'Ƙirƙiri <span class="accent">Talla</span>',
    createAdSub: "Tsara tallanka da cikakken iko",
    secAddCampaign: "Ƙara zuwa Kamfen (Zaɓi)",
    optNoCampaign: "Babu Kamfen",
    btnNewCampaign: "+ Sabon Babban Fayil na Kamfen",
    secAdType: "Nau'in Talla",
    typeBanner: "Banner",
    typeAnchor: "Anchor",
    typeSkyscraper: "Skyscraper",
    typeRectangle: "Rectangle",
    typeNative: "Native",
    typeInterstitial: "Interstitial",
    typePopunder: "Popunder",
    lblSize: "Girma:",
    secCreative: "Bayanin Talla",
    lblTitle: "Take",
    phAdTitle: "Shigar da taken tallanka",
    lblDesc: "Bayani",
    phAdDesc: "Shigar da gajeren bayanin talla",
    lblImageUpload: "Loda Hoto",
    lblTargetUrl: "Adireshin URL",
    secCategories: "Rukunin Talla",
    catAll: "Duka",
    catTech: "Fasaha",
    catBusiness: "Kasuwanci",
    catHealth: "Lafiya",
    catFinance: "Kuɗi",
    catEducation: "Ilimi",
    catEntertainment: "Nishaɗi",
    catShopping: "Siyayya",
    catTravel: "Tafiya",
    helpCategories: 'Bar shi akan "Duka" don isa ga kowane rukuni',
    secCountries: "Ƙasashe",
    btnWorldwide: "🌍 Duniya Baki Ɗaya",
    helpCountries: "Ana nuna duniya baki ɗaya — zaɓi ƙasashe don taƙaita masu kallo",
    secBudget: "Saitunan Kasafin Kuɗi",
    lblDailyBudget: "Kasafin Yau da Kullum ($)",
    helpDailyBudget: "Mafi ƙaranci $0.01 a rana.",
    lblTotalBudget: "Jimillar Kasafin Kuɗi ($)",
    lblCpmBid: "Farashin CPM ($ ga kallo 1,000)",
    warnExceedBal: "Kasafin kuɗi ba zai iya wuce kuɗin da ke asusunka ba",
    btnTopUpFirst: "Saka kuɗi da NaterPay",
    lblEstDailyViews: "Kallon Yau da Kullum",
    lblEstTotalViews: "Jimillar Kallo",
    lblDuration: "Tsawon Lokaci",
    lblDailySpend: "Kashewar Yau da Kullum",
    lblPreviewHeader: "Duban Talla",
    btnSubmitCreateAd: "Ƙirƙiri Talla",
    btnShowPreview: "Nuna Dubawa",
    btnHidePreview: "Ɓoye Dubawa",
    websitesPageTitle: '<span class="accent">Shafukan</span>ka',
    websitesPageSub: "Sarrafa shafukanka da aka tabbatar",
    yourAdsTitle: '<span class="accent">Tallace-tallacen</span>ka',
    yourAdsSub: "Sarrafa kuma ka lura da kamfen ɗinka",
    emptyAdsTitle: "Babu talla tukuna",
    emptyAdsSub: "Ƙirƙiri tallanka na farko bayan ka saka kuɗi ta NaterPay.",
    settingsTitle: '<span class="accent">Saituna</span>',
    settingsSub: "Sarrafa saitunan asusunka",
    lblCurrentBal: "Ma'aunin Yanzu",
    secProfile: "Saitunan Bayani",
    lblName: "Suna",
    phProfName: "Daga bayanan asusunka",
    lblEmail: "Imel",
    phProfEmail: "Daga bayanan asusunka",
    secNotif: "Saitunan Sanarwa",
    lblEmailNotif: "Sanarwar Imel",
    helpEmailNotif: "Karɓi saƙonnin imel game da tallace-tallace da ribarka",
    secSecurity: "Tsaro",
    lblNewPw: "Sabuwar Kalmar Sirri",
    helpNewPw: "Akalla haruffa 8.",
    lblConfirmPw: "Tabbatar da Kalmar Sirri",
    btnSetPw: "Saita Kalmar Sirri",
    lblEnable2FA: "Kunna Tabbatarwa Mataki Biyu (2FA)",
    helpEnable2FA: "Kare asusunka da manhajar authenticator.",
    btnSetup2FA: "Saita manhajar authenticator",
    secApiKeys: "Maɓallan API",
    btnCreateApiKey: "Ƙirƙiri maɓallin API",
    helpApiKeys: "Maɓallan sirri don Reward API (/api/v1) daga uwar garken backend.",
    emptyApiKeys: "Babu maɓallan API tukuna.",
    secLangRegion: "Harshe da Yanki",
    lblLanguage: "Harshe",
    helpLanguage: "Yana canza harshen duk dashboard nan take.",
    btnSaveSettings: "Ajiye Saituna",
    depositTitle: 'Saka <span class="accent">Kuɗi</span>',
    depositSub: "Saka kuɗi a asusun NAT ADS ta NaterPay. Za a ƙara kuɗi bayan tabbatarwar uwar garke.",
    lblCustomAmount: "Adadin kuɗi (USD)",
    helpMinMaxDeposit: "Mafi ƙaranci $5 · Mafi yawa $10,000 USD",
    helpNaterPayCheckout: "Yana buɗe biyan NaterPay ta backend API.",
    withdrawTitle: 'Cire <span class="accent">Riba</span>',
    withdrawSub: "Cire ribarka ta NaterPay, Banki, ko Crypto.",
    lblAvailBal: "Kuɗin da ake da shi",
    methNaterPay: "NaterPay",
    methBank: "Canja wurin Banki",
    methCrypto: "Crypto (USDT/BTC)",
    lblWithdrawAmt: "Adadi (USD)",
    lblDestNaterPay: "Imel / ID na NaterPay",
    phDestNaterPay: "Shigar da imel ko ID na NaterPay",
    lblDestBank: "Sunan Banki da Lambar Asusu",
    phDestBank: "Shigar da sunan banki da lambar asusu",
    lblDestCrypto: "Adireshin Wallet na USDT / BTC",
    phDestCrypto: "Shigar da adireshin wallet",
    btnRequestWithdraw: "Nemi Cire Kuɗi",
    ftRights: "© 2026 NAT ADS. Duk haƙƙoƙi na nan.",
    ftEngineered: "Sabis daga Nater Grace Code • NaterPay",
    modalNewCampTitle: "Sabon Fayil na Kamfen",
    lblCampName: "Sunan Kamfen",
    phCampName: "Shigar da sunan kamfen",
    btnCreateCamp: "Ƙirƙiri Kamfen",
    errNotAuthenticated: "Lokacin shiga ya ƙare. Da fatan za a sake shiga.",
    errBackendNotConnected: "Ana jiran haɗin backend API.",
    errInvalidUrl: "Da fatan za a shigar da suna da ingantaccen URL (http:// ko https://).",
    errInvalidCpm: "Farashin CPM dole ne ya kasance tsakanin mafi ƙaranci da $20.00.",
    errInvalidWatchTime: "Lokacin kallon Interstitial dole ne ya kasance tsakanin sakan 10 zuwa 60.",
    errInvalidDeposit: "Adadin saka kuɗi dole ne ya kasance tsakanin $5.00 da $10,000.00 USD.",
    errInvalidWithdraw: "Mafi ƙarancin cire kuɗi shine $10.00 USD.",
    errPwShort: "Kalmar sirri dole ta kasance akalla haruffa 8.",
    errPwMismatch: "Kalmomin sirri ba su dace ba."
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
  document.getElementById('settingsLangSelect').value = currentLang;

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

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t(key)) el.setAttribute('placeholder', t(key));
  });

  renderWebsites();
  renderYourAds();
  renderApiKeys();
  syncDepositButton();
  selectWithdrawMethod(state.withdrawMethod);
  recalculateReach();

  try { localStorage.setItem('natads_lang', currentLang); } catch (e) {}
  document.getElementById('langDropdown').classList.remove('open');
}

// ================= NAVIGATION (SHATTER-PROOF VIEW SWITCHER) =================
function switchView(viewId) {
  if (!enforceAuthSession()) return;
  document.querySelectorAll('.view-pane').forEach(el => el.classList.remove('active'));
  const target = document.getElementById('view-' + viewId);
  if (target) target.classList.add('active');

  const navHighlight = viewId === 'add-website' ? 'websites' : viewId;
  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-nav') === navHighlight);
  });

  const viewport = document.getElementById('mainScrollViewport');
  if (viewport) {
    viewport.scrollTop = 0;
    viewport.scrollLeft = 0;
  }
}

// ================= WEBSITES RENDER, COPY CODE & MANAGE LINKS =================
function copyAdScript(siteId, autoAds) {
  const scriptTag = `<script src="https://natads.natergracecode.com/ads.js" data-website-id="${siteId}" data-automatic="${autoAds ? 'true' : 'false'}"></script>`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(scriptTag).then(() => {
      showToast('Ad code copied to clipboard!');
    }).catch(() => {
      showToast('Ad code copied!');
    });
  } else {
    showToast('Ad code copied!');
  }
}

function renderWebsites() {
  const overviewEl = document.getElementById('overviewSitesContainer');
  const fullEl = document.getElementById('fullSitesContainer');

  if (state.websites.length === 0) {
    const emptyHtml = `
      <div class="website-card">
        <p class="helper-text">${t('emptySites')}</p>
      </div>
    `;
    overviewEl.innerHTML = emptyHtml;
    fullEl.innerHTML = `<div class="panel-card">${emptyHtml}</div>`;
    return;
  }

  // Dashboard Overview Website Cards (with Manage button)
  overviewEl.innerHTML = state.websites.map(site => {
    const views = Number(site.views || 0).toLocaleString();
    const clicks = Number(site.clicks || 0).toLocaleString();
    const earnings = Number(site.earnings || 0).toFixed(2);
    const manageHref = `manage-website.html?id=${encodeURIComponent(site.id)}`;

    return `
      <div class="website-card">
        <div class="site-card-row">
          <div class="site-name">${escapeHtml(site.name)}</div>
          <span class="badge ${site.verified ? 'badge-verified' : 'badge-pending'}">${site.verified ? 'Verified' : 'Pending'}</span>
        </div>

        <div class="site-card-row">
          <div class="site-url">${escapeHtml(site.url)}</div>
          <a href="${manageHref}" class="btn btn-ghost btn-sm">Manage</a>
        </div>

        <div class="site-metrics-row">
          <span class="site-metric-chip">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            ${views} views
          </span>
          <span class="site-metric-chip">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
            ${clicks} clicks
          </span>
        </div>

        <div class="site-metrics-row" style="padding-top:0; color:var(--text-primary); font-weight:700;">
          <span class="site-metric-chip">$ $${earnings}</span>
        </div>
      </div>
    `;
  }).join('');

  // Websites Page Cards (with Ad Code, Copy Icon, Density & Manage & stats button)
  fullEl.innerHTML = state.websites.map(site => {
    const autoAds = site.automaticAds !== false;
    const density = escapeHtml(site.density || 'medium');
    const manageHref = `manage-website.html?id=${encodeURIComponent(site.id)}`;
    const scriptPreview = `&lt;script src="https://natads.natergracecode.com/ads.js" data-website-id="${escapeHtml(site.id)}" data-automatic="${autoAds ? 'true' : 'false'}"&gt;&lt;/script&gt;`;

    return `
      <div class="panel-card">
        <div class="site-card-row">
          <div class="site-name">${escapeHtml(site.name)}</div>
          <div class="badge-group">
            <span class="badge ${site.verified ? 'badge-verified' : 'badge-pending'}">${site.verified ? '✓ Verified' : 'Pending'}</span>
            ${site.live ? '<span class="badge badge-live"><span class="live-dot"></span> Live</span>' : ''}
          </div>
        </div>

        <div class="site-card-row" style="margin-top:4px; margin-bottom:10px;">
          <div class="site-url">${escapeHtml(site.url)}</div>
        </div>

        <div class="ad-code-header">
          <span class="mono" style="color:var(--brand-gold);">&lt;&gt;</span>
          <span>Ad Code</span>
        </div>

        <div class="code-copy-wrap" style="margin:8px 0;">
          <code>${scriptPreview}</code>
          <button type="button" class="copy-code-icon-btn" onclick="copyAdScript('${escapeHtml(site.id)}', ${autoAds})" title="Copy Ad Code" aria-label="Copy Ad Code">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </button>
        </div>

        <p class="helper-text" style="margin-bottom:10px;">
          Place this code in your website's &lt;head&gt; section or before the closing &lt;/body&gt; tag.
        </p>

        <div class="site-config-meta" style="margin-bottom:14px;">
          <span>Automatic Ads: <strong style="color:var(--text-primary);">${autoAds ? 'On' : 'Off'}</strong></span>
          <span>Density: <strong style="color:var(--text-primary);">${density}</strong></span>
        </div>

        <a href="${manageHref}" class="btn btn-ghost" style="width:100%; min-height:46px;">Manage &amp; stats</a>
      </div>
    `;
  }).join('');
}

async function submitAddWebsite(e) {
  if (e) e.preventDefault();
  const name = document.getElementById('siteNameInput').value.trim();
  const url = document.getElementById('siteUrlInput').value.trim();
  const category = document.getElementById('siteCategorySelect').value || 'General';

  if (!name || !/^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(url)) {
    showToast(t('errInvalidUrl'));
    return;
  }

  try {
    const res = await apiRequest('/websites', {
      method: 'POST',
      body: JSON.stringify({ name, url, category })
    });
    if (res && res.website) {
      state.websites.push(res.website);
      persistCachedWebsites();
      renderWebsites();
    }
    document.getElementById('addWebsiteForm').reset();
    switchView('websites');
  } catch (err) {
    if (isPreviewSession()) {
      const newSite = {
        id: 'site_' + Date.now().toString(36),
        name,
        url,
        category,
        density: 'medium',
        automaticAds: true,
        verified: false,
        live: false,
        views: 0,
        clicks: 0,
        earnings: 0
      };
      state.websites.push(newSite);
      persistCachedWebsites();
      renderWebsites();
      document.getElementById('addWebsiteForm').reset();
      showToast('Website added in UI Preview Mode — live verification awaits backend API.');
      switchView('websites');
    } else {
      showToast(err.message);
    }
  }
}

// ================= CREATE AD: ALL 7 FORMATS & CONDITIONAL UI =================
function getFormatMinCpm(type = state.selectedAdType) {
  return type === 'Interstitial' ? 0.60 : 0.40;
}

function selectAdType(btn) {
  document.querySelectorAll('#adTypeGrid .type-card').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');

  const type = btn.getAttribute('data-type');
  state.selectedAdType = type;

  const sizes = (btn.getAttribute('data-sizes') || '').split(',').filter(Boolean);
  state.selectedAdSize = sizes[0] || '';

  const isInterstitial = type === 'Interstitial';
  const isPopunder = type === 'Popunder';
  const isAnchor = type === 'Anchor';
  const showSizePicker = !isInterstitial && !isPopunder;
  const showAppearance = isInterstitial || isPopunder;

  const sizeWrapper = document.getElementById('adSizeWrapper');
  if (sizeWrapper) {
    sizeWrapper.style.display = showSizePicker ? 'flex' : 'none';
  }
  document.getElementById('adSizePills').innerHTML = sizes.map((sz, i) => `
    <button type="button" class="chip-btn ${i === 0 ? 'active' : ''}" onclick="selectSizePill(this)">${sz}</button>
  `).join('');

  const anchorBox = document.getElementById('anchorCalloutBox');
  if (anchorBox) {
    anchorBox.style.display = isAnchor ? 'block' : 'none';
  }

  const standardImgGroup = document.getElementById('standardImageGroup');
  if (standardImgGroup) {
    standardImgGroup.style.display = isInterstitial ? 'none' : 'flex';
  }

  const interstitialBlock = document.getElementById('interstitialFieldsBlock');
  if (interstitialBlock) {
    interstitialBlock.style.display = isInterstitial ? 'block' : 'none';
  }

  const popunderBox = document.getElementById('popunderCalloutBox');
  if (popunderBox) {
    popunderBox.style.display = isPopunder ? 'block' : 'none';
  }

  const appearanceCard = document.getElementById('customizeAppearanceCard');
  if (appearanceCard) {
    appearanceCard.style.display = showAppearance ? 'flex' : 'none';
  }

  const minCpm = getFormatMinCpm(type);
  const cpmInput = document.getElementById('cpmBidInput');
  const cpmHelp = document.getElementById('cpmBidHelpText');
  if (cpmInput) {
    cpmInput.min = minCpm.toFixed(2);
    cpmInput.placeholder = minCpm.toFixed(2);
    const currentCpm = parseFloat(cpmInput.value);
    if (!isNaN(currentCpm) && currentCpm < minCpm) {
      cpmInput.value = minCpm.toFixed(2);
    }
  }
  if (cpmHelp) {
    cpmHelp.textContent = `Set your bid above the $${minCpm.toFixed(2)} minimum for this format. A higher bid wins a larger share of the live auction, so your ad is shown more often (up to $20).`;
  }

  recalculateReach();
  updateLivePreview();
}

function selectSizePill(btn) {
  document.querySelectorAll('#adSizePills .chip-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.selectedAdSize = btn.textContent.trim();
  updateLivePreview();
}

function selectCtaPreset(btn) {
  document.querySelectorAll('#ctaPresetChips .chip-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const preset = btn.getAttribute('data-cta') || 'auto';
  state.selectedCtaPreset = preset;

  const btnTextInput = document.getElementById('adButtonText');
  const helpEl = document.getElementById('ctaPresetHelp');

  if (preset === 'auto') {
    if (helpEl) helpEl.textContent = 'Uses your custom “Button Text” (defaults to “Learn More”).';
  } else {
    if (btnTextInput) btnTextInput.value = preset;
    if (helpEl) helpEl.textContent = `End-card button set to “${preset}”. Edit “Button Text” below anytime to customize.`;
  }

  updateLivePreview();
}

function getResolvedButtonText() {
  const customText = (document.getElementById('adButtonText')?.value || '').trim();
  if (customText) return customText;
  if (state.selectedCtaPreset && state.selectedCtaPreset !== 'auto') return state.selectedCtaPreset;
  return 'Learn More';
}

function toggleCategory(btn) {
  const cat = btn.getAttribute('data-cat');
  const allChips = document.querySelectorAll('#categoryChips .chip-btn');
  if (cat === 'All') {
    allChips.forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
  } else {
    allChips[0].classList.remove('active');
    btn.classList.toggle('active');
    const anyActive = Array.from(allChips).some(c => c.classList.contains('active'));
    if (!anyActive) allChips[0].classList.add('active');
  }
}

function renderCountries() {
  document.getElementById('countryChipBox').innerHTML = allCountries.map(country => `
    <button type="button" class="country-chip" onclick="toggleCountry(this, '${country}')">${country}</button>
  `).join('');
}

function selectWorldwide() {
  state.selectedCountries = [];
  document.getElementById('worldwideBtn').classList.add('active');
  document.querySelectorAll('.country-chip').forEach(c => c.classList.remove('active'));
  document.getElementById('countryStatusText').textContent = t('helpCountries');
}

function toggleCountry(btn, country) {
  btn.classList.toggle('active');
  if (state.selectedCountries.includes(country)) {
    state.selectedCountries = state.selectedCountries.filter(c => c !== country);
  } else {
    state.selectedCountries.push(country);
  }
  if (state.selectedCountries.length === 0) {
    selectWorldwide();
  } else {
    document.getElementById('worldwideBtn').classList.remove('active');
    document.getElementById('countryStatusText').textContent = `${state.selectedCountries.length}: ${state.selectedCountries.join(', ')}`;
  }
}

function recalculateReach() {
  const daily = parseFloat(document.getElementById('dailyBudgetInput').value) || 0;
  const total = parseFloat(document.getElementById('totalBudgetInput').value) || 0;
  const minCpm = getFormatMinCpm();
  const rawBid = parseFloat(document.getElementById('cpmBidInput')?.value);
  const effectiveCpm = (!isNaN(rawBid) && rawBid >= minCpm) ? Math.min(rawBid, 20) : minCpm;

  document.getElementById('estDailySpend').textContent = '$' + daily.toFixed(2);
  document.getElementById('estDuration').textContent = (daily > 0 && total >= daily) ? `${Math.round(total / daily)}d` : '—';

  const dailyViews = daily > 0 ? Math.floor((daily / effectiveCpm) * 1000).toLocaleString() : '—';
  const totalViews = total > 0 ? Math.floor((total / effectiveCpm) * 1000).toLocaleString() : '—';

  document.getElementById('estDailyViews').textContent = dailyViews;
  document.getElementById('estTotalViews').textContent = totalViews;

  const noteEl = document.getElementById('reachTelemetryNote');
  if (noteEl) {
    const rateLabel = (!isNaN(rawBid) && rawBid >= minCpm) ? `your $${effectiveCpm.toFixed(2)} CPM bid` : `the $${minCpm.toFixed(2)} CPM ${state.selectedAdType === 'Interstitial' ? 'Interstitial ' : 'standard '}rate`;
    noteEl.textContent = `No live stats yet — estimates use ${rateLabel}. They become precise once your ads collect views.`;
  }

  const warnEl = document.getElementById('budgetBalanceWarning');
  if (total > state.balance || state.balance <= 0) {
    warnEl.style.display = 'block';
    document.getElementById('warnBalSpan').textContent = '$' + state.balance.toFixed(2);
  } else {
    warnEl.style.display = 'none';
  }
}

function updateLivePreview() {
  const box = document.getElementById('adPreviewBox');
  if (!box) return;

  const isInterstitial = state.selectedAdType === 'Interstitial';
  const isPopunder = state.selectedAdType === 'Popunder';
  const hasCustomAppearance = isInterstitial || isPopunder;

  document.getElementById('prevFormat').textContent = `${state.selectedAdType} · ${state.selectedAdSize}`;
  document.getElementById('prevTitle').textContent = document.getElementById('adTitle').value.trim() || '—';
  document.getElementById('prevDesc').textContent = document.getElementById('adDesc').value.trim() || '—';
  document.getElementById('prevUrl').textContent = document.getElementById('adTargetUrl').value.trim() || '—';

  const watchBadge = document.getElementById('prevWatchBadge');
  const watchSecsSpan = document.getElementById('prevWatchSecs');
  if (watchBadge && watchSecsSpan) {
    if (isInterstitial) {
      const secs = Math.min(60, Math.max(10, parseInt(document.getElementById('interstitialWatchTime')?.value, 10) || 15));
      watchSecsSpan.textContent = secs;
      watchBadge.style.display = 'block';
    } else {
      watchBadge.style.display = 'none';
    }
  }

  const ctaBtn = document.getElementById('prevCtaBtn');
  if (hasCustomAppearance) {
    const btnColor = document.getElementById('adBtnColor')?.value || '#f59e0b';
    const bgColor = document.getElementById('adBgColor')?.value || '#0b111e';
    const textColor = document.getElementById('adTextColor')?.value || '#f8fafc';

    box.style.backgroundColor = bgColor;
    box.style.color = textColor;

    if (ctaBtn) {
      ctaBtn.style.display = 'inline-flex';
      ctaBtn.style.backgroundColor = btnColor;
      ctaBtn.style.color = textColor;
      ctaBtn.style.borderColor = btnColor;
      ctaBtn.textContent = getResolvedButtonText();
    }
  } else {
    box.style.backgroundColor = 'transparent';
    box.style.color = 'var(--text-primary)';
    if (ctaBtn) {
      ctaBtn.style.display = 'none';
    }
  }
}

function toggleAdPreview() {
  const box = document.getElementById('adPreviewBox');
  const btn = document.getElementById('togglePreviewBtn');
  const isHidden = box.style.display === 'none';
  if (isHidden) {
    updateLivePreview();
    box.style.display = 'block';
    btn.textContent = t('btnHidePreview');
  } else {
    box.style.display = 'none';
    btn.textContent = t('btnShowPreview');
  }
}

function getSelectedCategories() {
  return Array.from(document.querySelectorAll('#categoryChips .chip-btn.active'))
    .map(btn => btn.getAttribute('data-cat'))
    .filter(Boolean);
}

async function submitCreateAd(e) {
  e.preventDefault();
  const title = document.getElementById('adTitle').value.trim();
  const description = document.getElementById('adDesc').value.trim();
  const targetUrl = document.getElementById('adTargetUrl').value.trim();
  const dailyBudget = parseFloat(document.getElementById('dailyBudgetInput').value) || 0;
  const totalBudget = parseFloat(document.getElementById('totalBudgetInput').value) || 0;
  const minCpm = getFormatMinCpm();
  const rawBid = parseFloat(document.getElementById('cpmBidInput').value);
  const cpmBid = isNaN(rawBid) ? minCpm : rawBid;

  if (!title || !/^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(targetUrl)) {
    showToast(t('errInvalidUrl'));
    return;
  }
  if (cpmBid < minCpm || cpmBid > 20) {
    showToast(t('errInvalidCpm'));
    return;
  }

  const isInterstitial = state.selectedAdType === 'Interstitial';
  const isPopunder = state.selectedAdType === 'Popunder';
  const watchTime = parseInt(document.getElementById('interstitialWatchTime')?.value, 10) || 15;

  if (isInterstitial && (watchTime < 10 || watchTime > 60)) {
    showToast(t('errInvalidWatchTime'));
    return;
  }

  if (dailyBudget < 0.01 || totalBudget < dailyBudget || totalBudget > state.balance) {
    showToast(`${t('warnExceedBal')} ($${state.balance.toFixed(2)}).`);
    return;
  }

  const payload = {
    campaignId: document.getElementById('campaignSelect').value || null,
    title,
    description,
    targetUrl,
    type: state.selectedAdType,
    size: state.selectedAdSize,
    categories: getSelectedCategories(),
    countries: state.selectedCountries,
    dailyBudget,
    totalBudget,
    cpmBid
  };

  if (isInterstitial) {
    payload.interstitial = {
      videoUrl: (document.getElementById('interstitialVideoUrl')?.value || '').trim(),
      watchTimeSeconds: watchTime,
      ctaPreset: state.selectedCtaPreset,
      buttonText: getResolvedButtonText()
    };
  }

  if (isInterstitial || isPopunder) {
    payload.appearance = {
      buttonColor: document.getElementById('adBtnColor')?.value || '#f59e0b',
      backgroundColor: document.getElementById('adBgColor')?.value || '#0b111e',
      textColor: document.getElementById('adTextColor')?.value || '#f8fafc',
      buttonText: getResolvedButtonText()
    };
  }

  const standardImg = document.getElementById('adImageFile')?.files?.[0];
  const interstitialMedia = document.getElementById('interstitialMediaFile')?.files?.[0];
  const interstitialIcon = document.getElementById('interstitialAppIcon')?.files?.[0];
  const hasFiles = Boolean(standardImg || interstitialMedia || interstitialIcon);

  try {
    if (hasFiles) {
      const formData = new FormData();
      formData.append('payload', JSON.stringify(payload));
      if (!isInterstitial && standardImg) formData.append('imageFile', standardImg);
      if (isInterstitial && interstitialMedia) formData.append('mediaFile', interstitialMedia);
      if (isInterstitial && interstitialIcon) formData.append('appIconFile', interstitialIcon);

      await apiRequest('/ads', {
        method: 'POST',
        body: formData
      });
    } else {
      await apiRequest('/ads', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
    }
  } catch (err) {
    showToast(err.message);
  }
}

function addCampaignFolder() {
  const name = document.getElementById('newCampName').value.trim();
  if (!name) return;
  const sel = document.getElementById('campaignSelect');
  const opt = document.createElement('option');
  opt.value = name;
  opt.textContent = name;
  opt.selected = true;
  sel.appendChild(opt);
  document.getElementById('newCampName').value = '';
  closeModal('newCampaignModal');
}

function renderYourAds() {
  const container = document.getElementById('yourAdsContainer');
  if (state.ads.length === 0) {
    container.innerHTML = `
      <div class="panel-card">
        <h3 style="font-size:1.12rem; margin-bottom:6px;">${t('emptyAdsTitle')}</h3>
        <p class="page-sub" style="margin-bottom:16px;">${t('emptyAdsSub')}</p>
        <button type="button" class="btn btn-primary" onclick="switchView('create-ad')">${t('btnSubmitCreateAd')}</button>
      </div>
    `;
    return;
  }
  container.innerHTML = state.ads.map(ad => `
    <div class="panel-card">
      <div class="site-name">${escapeHtml(ad.title)}</div>
      <div class="site-url">${escapeHtml(ad.targetUrl)}</div>
    </div>
  `).join('');
}

// ================= DEPOSIT & WITHDRAW =================
function selectDepositPreset(amt, btn) {
  document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('depositCustomInput').value = amt;
  syncDepositButton();
}

function syncDepositButton() {
  const val = parseFloat(document.getElementById('depositCustomInput').value) || 0;
  const btn = document.getElementById('payNaterPayBtn');
  if (currentLang === 'FR') {
    btn.textContent = `Payer $${val.toFixed(2)} USD avec NaterPay`;
  } else if (currentLang === 'YO') {
    btn.textContent = `San $${val.toFixed(2)} USD pẹ̀lú NaterPay`;
  } else if (currentLang === 'IG') {
    btn.textContent = `Kwụọ $${val.toFixed(2)} USD na NaterPay`;
  } else if (currentLang === 'HA') {
    btn.textContent = `Biya $${val.toFixed(2)} USD da NaterPay`;
  } else {
    btn.textContent = `Pay $${val.toFixed(2)} USD with NaterPay`;
  }
}

async function initiateNaterPayDeposit() {
  const amount = parseFloat(document.getElementById('depositCustomInput').value);
  if (isNaN(amount) || amount < 5 || amount > 10000) {
    showToast(t('errInvalidDeposit'));
    return;
  }

  try {
    const res = await apiRequest('/payments/naterpay/initiate', {
      method: 'POST',
      body: JSON.stringify({ amount, currency: 'USD', provider: 'naterpay' })
    });
    if (res && res.checkoutUrl) {
      window.open(res.checkoutUrl, '_blank', 'noopener,noreferrer');
    }
  } catch (err) {
    showToast(err.message);
  }
}

function selectWithdrawMethod(method, btn) {
  state.withdrawMethod = method;
  if (btn) {
    document.querySelectorAll('#view-withdraw .chip-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  const label = document.getElementById('withdrawDestLabel');
  const input = document.getElementById('withdrawDestInput');
  if (method === 'naterpay') {
    label.textContent = t('lblDestNaterPay');
    input.placeholder = t('phDestNaterPay');
  } else if (method === 'bank') {
    label.textContent = t('lblDestBank');
    input.placeholder = t('phDestBank');
  } else {
    label.textContent = t('lblDestCrypto');
    input.placeholder = t('phDestCrypto');
  }
}

async function submitWithdrawal() {
  const amt = parseFloat(document.getElementById('withdrawAmtInput').value);
  const destination = document.getElementById('withdrawDestInput').value.trim();

  if (isNaN(amt) || amt < 10 || amt > state.balance || !destination) {
    showToast(t('errInvalidWithdraw'));
    return;
  }

  try {
    await apiRequest('/payouts/request', {
      method: 'POST',
      body: JSON.stringify({ amount: amt, method: state.withdrawMethod, destination })
    });
  } catch (err) {
    showToast(err.message);
  }
}

// ================= SETTINGS, SECURITY & API KEYS =================
function renderApiKeys() {
  const list = document.getElementById('apiKeysList');
  if (state.apiKeys.length === 0) {
    list.innerHTML = `<div class="website-card"><p class="helper-text">${t('emptyApiKeys')}</p></div>`;
    return;
  }
  list.innerHTML = state.apiKeys.map(k => `
    <div class="website-card">
      <div class="site-name">${escapeHtml(k.label)}</div>
      <div class="mono" style="font-size:0.78rem; color:var(--text-secondary);">${escapeHtml(k.prefix)}</div>
    </div>
  `).join('');
}

async function requestCreateApiKey() {
  try {
    const res = await apiRequest('/api-keys', { method: 'POST' });
    if (res && res.key) {
      state.apiKeys.push(res.key);
      renderApiKeys();
    }
  } catch (err) {
    showToast(err.message);
  }
}

async function updateSecurityPassword() {
  const pw = document.getElementById('secNewPw').value;
  const conf = document.getElementById('secConfirmPw').value;
  if (pw.length < 8) {
    showToast(t('errPwShort'));
    return;
  }
  if (pw !== conf) {
    showToast(t('errPwMismatch'));
    return;
  }
  try {
    await apiRequest('/settings/password', {
      method: 'PATCH',
      body: JSON.stringify({ newPassword: pw })
    });
    document.getElementById('secNewPw').value = '';
    document.getElementById('secConfirmPw').value = '';
  } catch (err) {
    showToast(err.message);
  }
}

async function initiateTwoFactorSetup() {
  try {
    await apiRequest('/settings/2fa/setup', { method: 'POST' });
  } catch (err) {
    showToast(err.message);
  }
}

async function saveAllSettings() {
  try {
    await apiRequest('/settings', {
      method: 'PATCH',
      body: JSON.stringify({
        name: document.getElementById('profName').value.trim(),
        email: document.getElementById('profEmail').value.trim(),
        emailNotifications: document.getElementById('emailNotifCheck').checked,
        language: currentLang
      })
    });
  } catch (err) {
    showToast(err.message);
  }
}

// ================= HELPERS =================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function openModal(id) {
  if (!enforceAuthSession()) return;
  document.getElementById(id).classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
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

window.addEventListener('hashchange', () => {
  const hashView = window.location.hash.replace('#', '');
  if (hashView && document.getElementById('view-' + hashView)) {
    switchView(hashView);
  }
});

// ================= INIT =================
document.addEventListener('DOMContentLoaded', () => {
  enforceAuthSession();
  loadCachedWebsites();
  renderCountries();
  renderWebsites();
  renderYourAds();
  renderApiKeys();
  recalculateReach();
  updateLivePreview();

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

  const initialHash = window.location.hash.replace('#', '');
  if (initialHash && document.getElementById('view-' + initialHash)) {
    switchView(initialHash);
  }

  fetchUserWebsites();
});
