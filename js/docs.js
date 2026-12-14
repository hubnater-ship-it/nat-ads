const NATADS_API_BASE = '/api/v1';

// ================= COPY CODE BUTTON =================
function copyCode(btnEl) {
  const pre = btnEl.closest('.code-block').querySelector('pre');
  const text = pre ? pre.innerText : '';
  if (!text) return;

  const markCopied = () => {
    const orig = btnEl.textContent;
    btnEl.textContent = 'Copied!';
    btnEl.classList.add('copied');
    setTimeout(() => {
      btnEl.textContent = orig;
      btnEl.classList.remove('copied');
    }, 1800);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(markCopied).catch(() => fallbackCopy(text, markCopied));
  } else {
    fallbackCopy(text, markCopied);
  }
}

function fallbackCopy(text, cb) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    cb();
  } catch (e) {}
  document.body.removeChild(ta);
}

// ================= LIVE AD FORMAT PREVIEW (BACKEND READY) =================
let verifiedRewardCount = 0;
let interstitialTimer = null;

async function fetchLiveAdCreative(formatType) {
  try {
    const res = await fetch(`${NATADS_API_BASE}/ads/preview?type=${encodeURIComponent(formatType)}`);
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data = await res.json();
      if (data && data.title && data.targetUrl) {
        return data;
      }
    }
  } catch (e) {}
  return null;
}

async function renderLiveFormat(type, btnEl) {
  document.querySelectorAll('.demo-controls .demo-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');

  const stage = document.getElementById('demoStage');
  stage.innerHTML = `<p style="margin:0; color: var(--text-secondary);">Loading ${type} ad slot...</p>`;

  const liveAd = await fetchLiveAdCreative(type);

  // Real platform fallback destinations (NaterPay, AfriStory, Nater Grace Code)
  const platformSlots = {
    banner: {
      badge: 'NAT ADS • 728×90 BANNER',
      title: 'NaterPay — Instant Airtime, Data & Utility Bills',
      desc: 'Fast, reliable digital payments across Nigeria.',
      cta: 'Open NaterPay →',
      url: 'https://naterpay-yrf7.onrender.com'
    },
    rectangle: {
      badge: 'NAT ADS • 300×250 RECTANGLE',
      title: 'Nater Grace Code — Web Development & APIs',
      desc: 'Learn HTML, CSS, JavaScript, Node.js, and MongoDB.',
      cta: 'Learn More',
      url: 'about.html'
    },
    skyscraper: {
      badge: '160×600 SKYSCRAPER',
      title: 'Monetize Your Site in USD',
      desc: '80% verified viewability & NaterPay payouts.',
      cta: 'Create Account',
      url: 'signup.html'
    },
    native: {
      badge: 'SPONSORED • NATIVE',
      title: 'AFRISTORY — Stream Original African Stories',
      desc: 'Watch African drama series, short films, and audio stories.',
      cta: 'Visit afristory.live →',
      url: 'https://afristory.live'
    }
  };

  const slot = liveAd || platformSlots[type];
  if (!slot) return;

  if (type === 'banner') {
    stage.innerHTML = `
      <div class="sim-ad-box" style="width:100%; max-width:728px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; text-align:left;">
        <div>
          <span class="sim-ad-badge">${slot.badge || 'NAT ADS • 728×90 BANNER'}</span>
          <div style="font-weight:700; font-size:1rem;">${slot.title}</div>
          <div style="font-size:0.83rem; color:var(--text-secondary);">${slot.desc}</div>
        </div>
        <a href="${slot.targetUrl || slot.url}" target="_blank" rel="noopener" class="btn btn-primary" style="padding:8px 16px; font-size:0.83rem;">${slot.cta || 'Visit Site →'}</a>
      </div>
    `;
  } else if (type === 'rectangle') {
    stage.innerHTML = `
      <div class="sim-ad-box" style="width:100%; max-width:300px; text-align:center;">
        <span class="sim-ad-badge">${slot.badge || 'NAT ADS • 300×250 RECTANGLE'}</span>
        <h4 style="font-size:1.05rem; margin-bottom:6px;">${slot.title}</h4>
        <p style="font-size:0.84rem; color:var(--text-secondary); margin-bottom:14px;">${slot.desc}</p>
        <a href="${slot.targetUrl || slot.url}" class="btn btn-primary" style="width:100%; padding:9px 14px; font-size:0.84rem;">${slot.cta || 'Visit Site'}</a>
      </div>
    `;
  } else if (type === 'skyscraper') {
    stage.innerHTML = `
      <div class="sim-ad-box" style="width:180px; min-height:280px; display:flex; flex-direction:column; justify-content:space-between; text-align:center;">
        <div>
          <span class="sim-ad-badge">${slot.badge || '160×600 SKYSCRAPER'}</span>
          <h4 style="font-size:0.98rem; margin:8px 0;">${slot.title}</h4>
          <p style="font-size:0.8rem; color:var(--text-secondary);">${slot.desc}</p>
        </div>
        <a href="${slot.targetUrl || slot.url}" class="btn btn-primary" style="width:100%; padding:8px 10px; font-size:0.8rem;">${slot.cta || 'Open'}</a>
      </div>
    `;
  } else if (type === 'native') {
    stage.innerHTML = `
      <div class="sim-ad-box" style="width:100%; max-width:340px; text-align:left;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <span class="sim-ad-badge" style="margin:0;">${slot.badge || 'SPONSORED • NATIVE'}</span>
        </div>
        <h4 style="font-size:1rem; margin-bottom:6px;">${slot.title}</h4>
        <p style="font-size:0.83rem; color:var(--text-secondary); margin-bottom:12px;">${slot.desc}</p>
        <a href="${slot.targetUrl || slot.url}" target="_blank" rel="noopener" style="color:var(--brand-gold); font-weight:700; font-size:0.86rem;">${slot.cta || 'Open Link →'}</a>
      </div>
    `;
  }
}

function openInterstitialPreview() {
  const modal = document.getElementById('interstitialModal');
  const timerBadge = document.getElementById('interstitialTimerBadge');
  const claimBtn = document.getElementById('claimRewardBtn');

  let secondsLeft = 5;
  timerBadge.textContent = secondsLeft + 's remaining';
  claimBtn.disabled = true;
  claimBtn.style.opacity = '0.55';
  claimBtn.style.cursor = 'not-allowed';
  claimBtn.textContent = 'Watch until countdown finishes...';

  modal.classList.add('open');
  clearInterval(interstitialTimer);

  interstitialTimer = setInterval(() => {
    secondsLeft -= 1;
    if (secondsLeft > 0) {
      timerBadge.textContent = secondsLeft + 's remaining';
    } else {
      clearInterval(interstitialTimer);
      timerBadge.textContent = 'Verified ✓';
      claimBtn.disabled = false;
      claimBtn.style.opacity = '1';
      claimBtn.style.cursor = 'pointer';
      claimBtn.textContent = '✓ Collect +50 Test Coins & Close';
    }
  }, 1000);
}

function claimInterstitialReward() {
  verifiedRewardCount += 50;
  document.getElementById('demoCoinsVal').textContent = verifiedRewardCount;
  document.getElementById('interstitialModal').classList.remove('open');
}

function resetDemoCoins() {
  verifiedRewardCount = 0;
  document.getElementById('demoCoinsVal').textContent = '0';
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
    backHome: "← Back to home",
    devBadge: "2-Minute Publisher & API Setup",
    docsHeroTitle: 'Integration <span class="accent">Docs</span>',
    docsHeroSub: 'Everything you need to put NAT ADS on your website — normal display ads and full-screen interstitial ads, including the Reward API for games and apps. Setup takes about 2 minutes. You need a publisher account with an approved website (<a href="signup.html">sign up free</a>).',
    sec1Title: "Normal display ads",
    sec2Title: "Interstitial & popunder ads (full-screen + new-window formats)",
    sec3Title: "Reward API — server-verified rewards",
    sec4Title: "Telegram Mini Apps, bots & mini games",
    sec5Title: "Live ad format preview",
    sec6Title: "Rates — what advertisers pay, what you earn",
    sec7Title: "Fraud protection — built in",
    sec8Title: "Creating an interstitial ad (advertiser side)",
    demoPrompt: "Pick a format above to preview an ad placement.",
    ctaTitle: "Ready to earn?",
    ctaDesc: "Sign up, add your website, and paste the snippet — your first ads run within minutes.",
    ctaBtn1: "Create free account",
    ctaBtn2: "Read the FAQ",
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
    devBadge: "Installation Éditeur & API en 2 minutes",
    docsHeroTitle: 'Documentation <span class="accent">d’Intégration</span>',
    docsHeroSub: 'Tout ce dont vous avez besoin pour intégrer NAT ADS sur votre site — bannières classiques, interstitiels plein écran et API Reward pour jeux et applications. Configuration en 2 minutes (<a href="signup.html">inscription gratuite</a>).',
    sec1Title: "Annonces display classiques",
    sec2Title: "Interstitiels & popunders (formats plein écran + nouvelle fenêtre)",
    sec3Title: "Reward API — récompenses vérifiées côté serveur",
    sec4Title: "Mini Apps Telegram, bots & mini-jeux",
    sec5Title: "Aperçu en direct des formats",
    sec6Title: "Tarifs — ce que paient les annonceurs, ce que vous gagnez",
    sec7Title: "Protection anti-fraude intégrée",
    sec8Title: "Créer une annonce interstitielle (côté annonceur)",
    demoPrompt: "Choisissez un format ci-dessus pour prévisualiser une annonce.",
    ctaTitle: "Prêt à gagner des revenus ?",
    ctaDesc: "Inscrivez-vous, ajoutez votre site et collez le script — vos premières annonces s'affichent en quelques minutes.",
    ctaBtn1: "Créer un compte gratuit",
    ctaBtn2: "Lire la FAQ",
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
    backHome: "← Padà sí ilé",
    devBadge: "Ìṣètò Ìṣẹ́jú 2 fún Akéde & API",
    docsHeroTitle: 'Ìwé Ìtọ́sọ́nà <span class="accent">Ìsopọ̀</span>',
    docsHeroSub: 'Gbogbo ohun tí o nílò láti fi NAT ADS sí ojú-òpó rẹ — àwọn ìpolówó display àti ìpolówó interstitial, pẹ̀lú Reward API fún àwọn eré àti ààpù (<a href="signup.html">forúkọsílẹ̀ lọ́fẹ̀ẹ́</a>).',
    sec1Title: "Àwọn ìpolówó display déédé",
    sec2Title: "Ìpolówó Interstitial & Popunder",
    sec3Title: "Reward API — ẹ̀bùn tí olupin ṣàyẹ̀wò",
    sec4Title: "Telegram Mini Apps, bots & eré kékeré",
    sec5Title: "Àwòkọ́ ìpolówó lọ́wọ́lọ́wọ́",
    sec6Title: "Ìwọ̀n Owó — ohun tí olùpolówó ń san, ohun tí o ń pa",
    sec7Title: "Ààbò lòdì sí jìbìtì",
    sec8Title: "Ṣíṣẹ̀dá ìpolówó interstitial (olùpolówó)",
    demoPrompt: "Yan irú ìpolówó kan lókè láti wo àpẹẹrẹ rẹ̀.",
    ctaTitle: "Ṣé o ti ṣetán láti pa owó?",
    ctaDesc: "Forúkọsílẹ̀, fi ojú-òpó rẹ kún un kí o sì lẹ kóòdù náà mọ́ ọn — ìpolówó rẹ yóò bẹ̀rẹ̀ láàárín ìṣẹ́jú díẹ̀.",
    ctaBtn1: "Ṣẹ̀dá àkáǹtì lọ́fẹ̀ẹ́",
    ctaBtn2: "Ka àwọn Ìbéèrè (FAQ)",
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
    backHome: "← Laghachi n'ụlọ",
    devBadge: "Nhazi Nkeji 2 maka Ndị Nwe Saịtị & API",
    docsHeroTitle: 'Akwụkwọ <span class="accent">Njikọta</span>',
    docsHeroSub: 'Ihe niile ị chọrọ iji tinye NAT ADS na webụsaịtị gị — mgbasa ozi nkịtị na interstitial zuru ihuenyo, gụnyere Reward API maka egwuregwu na ngwa (<a href="signup.html">debanye aha n\'efu</a>).',
    sec1Title: "Mgbasa ozi ngosi nkịtị",
    sec2Title: "Mgbasa ozi Interstitial & popunder",
    sec3Title: "Reward API — ụgwọ ọrụ sava kwadoro",
    sec4Title: "Telegram Mini Apps, bots & egwuregwu",
    sec5Title: "Nlele ụdị mgbasa ozi ozugbo",
    sec6Title: "Ọnụego — ihe ndị mgbasa ozi na-akwụ, ihe ị na-enweta",
    sec7Title: "Nchedo megide aghụghọ",
    sec8Title: "Ịmepụta mgbasa ozi interstitial (onye mgbasa ozi)",
    demoPrompt: "Họrọ ụdị mgbasa ozi n'elu iji lelee ya.",
    ctaTitle: "Ị dịla njikere ịkpata ego?",
    ctaDesc: "Debanye aha, tinye webụsaịtị gị ma mado koodu ahụ — mgbasa ozi gị ga-amalite n'ime nkeji ole na ole.",
    ctaBtn1: "Mepụta akaụntụ n'efu",
    ctaBtn2: "Gụọ Ajụjụ (FAQ)",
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
    backHome: "← Koma gida",
    devBadge: "Saitin Minti 2 don Masu Shafi & API",
    docsHeroTitle: 'Takardun <span class="accent">Haɗawa</span>',
    docsHeroSub: 'Duk abin da kake buƙata don sanya NAT ADS a shafinka — tallace-tallacen baya da interstitial masu cika allo, har da Reward API don wasanni da manhajoji (<a href="signup.html">yi rajista kyauta</a>).',
    sec1Title: "Tallace-tallacen nuni na yau da kullun",
    sec2Title: "Tallace-tallacen Interstitial & popunder",
    sec3Title: "Reward API — lada da uwar garke ta tabbatar",
    sec4Title: "Telegram Mini Apps, bots & ƙananan wasanni",
    sec5Title: "Gwajin nau'ikan talla kai tsaye",
    sec6Title: "Farashi — abin da masu talla ke biya, abin da kake samu",
    sec7Title: "Kariya daga zamba",
    sec8Title: "Ƙirƙirar tallan interstitial (mai talla)",
    demoPrompt: "Zaɓi nau'in talla a sama don ganin samfurin.",
    ctaTitle: "Ka shirya samun kuɗi?",
    ctaDesc: "Yi rajista, ƙara shafinka kuma liƙa lambar — tallace-tallacenka za su fara aiki cikin mintuna kaɗan.",
    ctaBtn1: "Ƙirƙiri asusu kyauta",
    ctaBtn2: "Karanta Tambayoyi (FAQ)",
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
  mobileMenuBackdrop.classList.add('open');
  mobileMenuBtn.classList.add('active');
  mobileMenuBtn.setAttribute('aria-expanded', 'true');
  hamburgerIcon.style.display = 'none';
  closeMenuIcon.style.display = 'block';
  closeAllLangDropdowns();
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  mobileMenuBackdrop.classList.remove('open');
  mobileMenuBtn.classList.remove('active');
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
  hamburgerIcon.style.display = 'block';
  closeMenuIcon.style.display = 'none';
  document.body.style.overflow = '';
}

mobileMenuBtn.addEventListener('click', () => {
  if (mobileMenuBackdrop.classList.contains('open')) {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
});

mobileMenuBackdrop.addEventListener('click', (e) => {
  if (e.target === mobileMenuBackdrop) {
    closeMobileMenu();
  }
});

function closeAllLangDropdowns() {
  document.querySelectorAll('.lang-dropdown').forEach(d => d.classList.remove('open'));
}

function toggleLangMenu(dropdownId) {
  const target = document.getElementById(dropdownId);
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
});
