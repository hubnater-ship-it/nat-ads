// ================= CODE LANGUAGE TABS =================
function switchCodeTab(langKey, btnEl) {
  document.querySelectorAll('.code-tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.code-pane').forEach(p => p.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  const target = document.getElementById('pane-' + langKey);
  if (target) target.classList.add('active');
}

// ================= COPY CODE HELPER =================
function copyCode(btnEl) {
  const block = btnEl ? btnEl.closest('.code-block') : null;
  const pre = block ? block.querySelector('pre') : null;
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

// ================= MULTI-LANGUAGE TRANSLATIONS =================
const translations = {
  EN: {
    htmlLang: "en",
    brandSub: "by Nater Grace Code",
    navHome: "Gateway",
    navLinks: "Payment Links",
    navStatus: "Status & Nodes",
    navDocs: "Developer API",
    navLogin: "Log in",
    navSignup: "Create account",
    menuLabel: "MENU",
    heroTitle: 'Developer <span class="accent">API</span>',
    heroSub: "NaterPay is a self-custodial payment gateway. Create payments programmatically, redirect customers to a hosted checkout and check payment status in real time by polling our REST API.",
    secStart: "Getting started",
    ctaKicker: "Crypto & Instant Payment Gateway",
    ctaTitle: "Start accepting payments",
    ctaDesc: "Auto-confirmed crypto & card payments for merchants who hate waiting. Flat 2% fee and fast payouts.",
    ctaBtn1: "Create account",
    ctaBtn2: "Log in",
    footerDesc: "Auto-confirmed crypto & card payments for merchants who hate waiting. Flat 2% fee, fast balance payouts.",
    ftEngineered: "Engineered in Nigeria • A service by Nater Grace Code"
  },

  FR: {
    htmlLang: "fr",
    brandSub: "par Nater Grace Code",
    navHome: "Passerelle",
    navLinks: "Liens de paiement",
    navStatus: "Statut & Nœuds",
    navDocs: "API Développeur",
    navLogin: "Connexion",
    navSignup: "Créer un compte",
    menuLabel: "MENU",
    heroTitle: 'API <span class="accent">Développeur</span>',
    heroSub: "NaterPay est une passerelle de paiement non-dépositaire. Créez des paiements par programmation, redirigez vos clients vers un paiement hébergé et suivez le statut en temps réel via notre API REST.",
    secStart: "Commencer",
    ctaKicker: "Passerelle Crypto & Paiement Instantané",
    ctaTitle: "Commencez à accepter les paiements",
    ctaDesc: "Paiements crypto et carte confirmés automatiquement. Frais fixes de 2 % et versements rapides.",
    ctaBtn1: "Créer un compte",
    ctaBtn2: "Connexion",
    footerDesc: "Paiements crypto et carte confirmés automatiquement pour les marchands pressés. Frais fixes de 2 %.",
    ftEngineered: "Conçu au Nigeria • Un service de Nater Grace Code"
  },

  YO: {
    htmlLang: "yo",
    brandSub: "láti ọwọ́ Nater Grace Code",
    navHome: "Ìsanwó",
    navLinks: "Àwọn Àsopọ̀ Ìsanwó",
    navStatus: "Ipò Ìsanwó",
    navDocs: "Developer API",
    navLogin: "Wọlé",
    navSignup: "Ṣẹ̀dá Àkáǹtì",
    menuLabel: "ÀKÓÓNÚ",
    heroTitle: 'Developer <span class="accent">API</span>',
    heroSub: "NaterPay jẹ́ ẹnu-ọ̀nà ìsanwó aládàáni. Ṣẹ̀dá ìsanwó pẹ̀lú kóòdù, darí àwọn oníbàárà sí ibi ìsanwó, kí o sì ṣàyẹ̀wò ipò ìsanwó lọ́gán nípasẹ̀ REST API wa.",
    secStart: "Bẹ̀rẹ̀",
    ctaKicker: "Ẹnu-ọ̀nà Ìsanwó Crypto & Káàdì",
    ctaTitle: "Bẹ̀rẹ̀ sí í gba ìsanwó",
    ctaDesc: "Ìfọwọ́sí ìsanwó crypto àti káàdì lọ́gán fún àwọn oníṣòwò. Owó iṣẹ́ 2% péré.",
    ctaBtn1: "Ṣẹ̀dá àkáǹtì",
    ctaBtn2: "Wọlé",
    footerDesc: "Ìsanwó crypto àti káàdì lọ́gán fún àwọn oníṣòwò. Owó iṣẹ́ 2% péré àti ìsanwó kíákíá.",
    ftEngineered: "A kọ́ ọ ní Nàìjíríà • Iṣẹ́ láti ọwọ́ Nater Grace Code"
  },

  IG: {
    htmlLang: "ig",
    brandSub: "site n'aka Nater Grace Code",
    navHome: "Ọnụ Ụzọ Ịkwụ Ụgwọ",
    navLinks: "Njikọ Ịkwụ Ụgwọ",
    navStatus: "Ọnọdụ Ụgwọ",
    navDocs: "Developer API",
    navLogin: "Banye",
    navSignup: "Mepụta Akaụntụ",
    menuLabel: "NDEPỤTA",
    heroTitle: 'Developer <span class="accent">API</span>',
    heroSub: "NaterPay bụ ọnụ ụzọ ịkwụ ụgwọ nwere onwe ya. Mepụta ịkwụ ụgwọ site na koodu, ziga ndị ahịa na checkout anyị, ma lelee ọnọdụ ịkwụ ụgwọ ozugbo site na REST API anyị.",
    secStart: "Ịmalite",
    ctaKicker: "Ọnụ Ụzọ Ịkwụ Ụgwọ Crypto & Kaadị",
    ctaTitle: "Malite ịnabata ịkwụ ụgwọ",
    ctaDesc: "Nkwenye akpaaka maka crypto na kaadị. Ụgwọ 2% dị larịị na nkwụnye ego ngwa ngwa.",
    ctaBtn1: "Mepụta akaụntụ",
    ctaBtn2: "Banye",
    footerDesc: "Ịkwụ ụgwọ crypto na kaadị akpaaka maka ndị ahịa. Ụgwọ 2% dị larịị.",
    ftEngineered: "E wuru na Naịjirịa • Ọrụ nke Nater Grace Code"
  },

  HA: {
    htmlLang: "ha",
    brandSub: "daga Nater Grace Code",
    navHome: "Ƙofar Biya",
    navLinks: "Hanyoyin Biya",
    navStatus: "Matsayin Biya",
    navDocs: "Developer API",
    navLogin: "Shiga",
    navSignup: "Ƙirƙiri Asusu",
    menuLabel: "JERIN ABUBUWA",
    heroTitle: 'Developer <span class="accent">API</span>',
    heroSub: "NaterPay ƙofar biyan kuɗi ce mai zaman kanta. Ƙirƙiri biyan kuɗi ta lamba, tura abokan ciniki zuwa shafin biya, kuma duba matsayin biya kai tsaye ta REST API.",
    secStart: "Farawa",
    ctaKicker: "Ƙofar Biyan Crypto & Kati",
    ctaTitle: "Fara karɓar biyan kuɗi",
    ctaDesc: "Tabbatar da biyan crypto da kati ta atomatik. Kuɗin sabis na 2% kawai da biya cikin sauri.",
    ctaBtn1: "Ƙirƙiri asusu",
    ctaBtn2: "Shiga",
    footerDesc: "Biyan crypto da kati ta atomatik ga 'yan kasuwa. Kuɗin sabis na 2% kawai.",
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
    localStorage.setItem('naterpay_lang', lang);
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
    const savedLang = localStorage.getItem('naterpay_lang');
    if (savedLang && translations[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});

// Expose functions globally for inline HTML event handlers
window.switchCodeTab = switchCodeTab;
window.copyCode = copyCode;
window.toggleLangMenu = toggleLangMenu;
window.setLanguage = setLanguage;
window.closeMobileMenu = closeMobileMenu;
