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
    loginTitle: 'Welcome <span class="accent">Back</span>',
    loginSub: "Sign in to your account",
    resetTitle: 'Reset <span class="accent">Password</span>',
    resetSub: "Enter your email address to receive a recovery link",
    labelEmail: "Email Address",
    labelPassword: "Password",
    forgotPw: "Forgot password?",
    btnSignIn: "Sign In",
    btnSigningIn: "Signing In...",
    orText: "or",
    btnGoogle: "Continue with Google",
    noAccount: "Don't have an account?",
    signUpLink: "Sign up",
    btnSendReset: "Send Reset Link",
    backToSignIn: "← Back to Sign In",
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
    ftEngineered: "Engineered in Nigeria • A service by Nater Grace Code",
    errEmailInvalid: "Please enter a valid email address.",
    errPwRequired: "Please enter your password.",
    errNoAccountFound: "No account found with this email on this device. Please create an account first.",
    errInvalidCredentials: "Incorrect email or password. Please verify your credentials and try again.",
    msgSignInSuccess: "Credentials verified. Redirecting to your NAT ADS dashboard...",
    msgResetPending: "Password recovery email delivery requires the backend /api/v1/auth/forgot-password service. No email has been sent in frontend-only mode.",
    msgGooglePending: "Google OAuth requires the backend /api/v1/auth/google endpoint. Please sign in with your registered email and password above."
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
    loginTitle: 'Bon <span class="accent">Retour</span>',
    loginSub: "Connectez-vous à votre compte",
    resetTitle: 'Réinitialiser le <span class="accent">Mot de passe</span>',
    resetSub: "Entrez votre adresse e-mail pour recevoir un lien de récupération",
    labelEmail: "Adresse e-mail",
    labelPassword: "Mot de passe",
    forgotPw: "Mot de passe oublié ?",
    btnSignIn: "Se connecter",
    btnSigningIn: "Connexion...",
    orText: "ou",
    btnGoogle: "Continuer avec Google",
    noAccount: "Vous n'avez pas de compte ?",
    signUpLink: "S'inscrire",
    btnSendReset: "Envoyer le lien",
    backToSignIn: "← Retour à la connexion",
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
    ftEngineered: "Conçu au Nigeria • Un service de Nater Grace Code",
    errEmailInvalid: "Veuillez entrer une adresse e-mail valide.",
    errPwRequired: "Veuillez entrer votre mot de passe.",
    errNoAccountFound: "Aucun compte trouvé avec cet e-mail sur cet appareil. Veuillez créer un compte.",
    errInvalidCredentials: "E-mail ou mot de passe incorrect. Veuillez réessayer.",
    msgSignInSuccess: "Identifiants vérifiés. Redirection vers votre tableau de bord NAT ADS...",
    msgResetPending: "L'envoi d'e-mails de récupération nécessite le serveur backend /api/v1/auth/forgot-password.",
    msgGooglePending: "Google OAuth nécessite le serveur backend /api/v1/auth/google. Connectez-vous avec votre e-mail et mot de passe enregistrés."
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
    loginTitle: 'Káàbọ̀ <span class="accent">Padà</span>',
    loginSub: "Wọlé sí àkáǹtì rẹ",
    resetTitle: 'Tún <span class="accent">Ọ̀rọ̀ Aṣínà</span> Ṣe',
    resetSub: "Tẹ àdírẹ́sì ímeèlì rẹ láti gba ìjápọ̀ ìtúnṣe",
    labelEmail: "Àdírẹ́sì Ímeèlì",
    labelPassword: "Ọ̀rọ̀ Aṣínà",
    forgotPw: "Ṣé o gbàgbé ọ̀rọ̀ aṣínà?",
    btnSignIn: "Wọlé",
    btnSigningIn: "Ń wọlé...",
    orText: "tàbí",
    btnGoogle: "Tẹ̀síwájú pẹ̀lú Google",
    noAccount: "Ṣé o kò tíì ní àkáǹtì?",
    signUpLink: "Forúkọsílẹ̀",
    btnSendReset: "Fi Ìjápọ̀ Ìtúnṣe Ránṣẹ́",
    backToSignIn: "← Padà sí Ìwọlé",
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
    ftEngineered: "A kọ́ ọ ní Nàìjíríà • Iṣẹ́ láti ọwọ́ Nater Grace Code",
    errEmailInvalid: "Jọ̀wọ́ tẹ àdírẹ́sì ímeèlì tó péye.",
    errPwRequired: "Jọ̀wọ́ tẹ ọ̀rọ̀ aṣínà rẹ.",
    errNoAccountFound: "Kò sí àkáǹtì kankan pẹ̀lú ímeèlì yìí lórí ẹ̀rọ yìí. Jọ̀wọ́ forúkọsílẹ̀ kọ́kọ́.",
    errInvalidCredentials: "Ímeèlì tàbí ọ̀rọ̀ aṣínà kò tọ́. Jọ̀wọ́ ṣàyẹ̀wò kí o sì gbìyànjú lẹ́ẹ̀kan si.",
    msgSignInSuccess: "A ti fìdí ìwọlé rẹ múlẹ̀. A ń darí rẹ lọ sí pátákó iṣẹ́ NAT ADS...",
    msgResetPending: "Fífiránṣẹ́ ímeèlì ìtúnṣe nílò ìsopọ̀ backend /api/v1/auth/forgot-password.",
    msgGooglePending: "Google OAuth nílò ìsopọ̀ backend /api/v1/auth/google. Jọ̀wọ́ wọlé pẹ̀lú ímeèlì àti ọ̀rọ̀ aṣínà tí o fi forúkọsílẹ̀."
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
    loginTitle: 'Nnọọ <span class="accent">Ọzọ</span>',
    loginSub: "Banye n'akaụntụ gị",
    resetTitle: 'Tọgharịa <span class="accent">Okwuntụghe</span>',
    resetSub: "Tinye adreesị ozi-e gị iji nweta njikọ ntọgharị",
    labelEmail: "Adreesị Ozi-e",
    labelPassword: "Okwuntụghe",
    forgotPw: "I chefuru okwuntụghe?",
    btnSignIn: "Banye",
    btnSigningIn: "Na-abanye...",
    orText: "ma ọ bụ",
    btnGoogle: "Jiri Google gaa n'ihu",
    noAccount: "Ị nweghị akaụntụ?",
    signUpLink: "Debanye aha",
    btnSendReset: "Ziga Njikọ Ntọgharị",
    backToSignIn: "← Laghachi na Nbanye",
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
    ftEngineered: "E wuru na Naịjirịa • Ọrụ nke Nater Grace Code",
    errEmailInvalid: "Biko tinye adreesị ozi-e ziri ezi.",
    errPwRequired: "Biko tinye okwuntụghe gị.",
    errNoAccountFound: "Enweghị akaụntụ achọtara nwere ozi-e a na ngwaọrụ a. Biko buru ụzọ debanye aha.",
    errInvalidCredentials: "Ozi-e ma ọ bụ okwuntụghe ezighi ezi. Biko lelee ha nwaa ọzọ.",
    msgSignInSuccess: "Ekwenyela nbanye gị. Na-eziga gị na dashboard NAT ADS...",
    msgResetPending: "Izipụ ozi-e ntọgharị okwuntụghe chọrọ njikọ backend /api/v1/auth/forgot-password.",
    msgGooglePending: "Google OAuth chọrọ njikọ backend /api/v1/auth/google. Biko jiri ozi-e na okwuntụghe gị debanyere aha banye."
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
    loginTitle: 'Barka da <span class="accent">Dawowa</span>',
    loginSub: "Shiga cikin asusunka",
    resetTitle: 'Sake Saita <span class="accent">Kalmar Sirri</span>',
    resetSub: "Shigar da adireshin imel ɗinka don karɓar hanyar dawowa",
    labelEmail: "Adireshin Imel",
    labelPassword: "Kalmar Sirri",
    forgotPw: "An manta kalmar sirri?",
    btnSignIn: "Shiga",
    btnSigningIn: "Ana shiga...",
    orText: "ko",
    btnGoogle: "Ci gaba da Google",
    noAccount: "Ba ka da asusu?",
    signUpLink: "Yi rajista",
    btnSendReset: "Aika Hanyar Sake Saitawa",
    backToSignIn: "← Koma Shiga",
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
    ftEngineered: "An gina a Najeriya • Sabis daga Nater Grace Code",
    errEmailInvalid: "Da fatan za a shigar da ingantaccen adireshin imel.",
    errPwRequired: "Da fatan za a shigar da kalmar sirrinka.",
    errNoAccountFound: "Ba a sami asusu mai wannan imel a wannan na'urar ba. Da fatan za a fara yin rajista.",
    errInvalidCredentials: "Imel ko kalmar sirri ba daidai ba ne. Da fatan za a sake gwadawa.",
    msgSignInSuccess: "An tabbatar da bayanan shiga. Ana tura ka zuwa dashboard na NAT ADS...",
    msgResetPending: "Aika imel na sake saita kalmar sirri yana buƙatar haɗin backend /api/v1/auth/forgot-password.",
    msgGooglePending: "Google OAuth yana buƙatar haɗin backend /api/v1/auth/google. Shiga da imel da kalmar sirrin da ka yi rajista da su."
  }
};

let currentLang = 'EN';
let isResetView = false;

function t(key) {
  return (translations[currentLang] && translations[currentLang][key]) || translations.EN[key] || key;
}

// ================= AUTHENTICATION & BACKEND-READY LOGIN =================
const NATADS_API_BASE = '/api/v1';
const loginForm = document.getElementById('loginForm');
const resetForm = document.getElementById('resetForm');
const formAlert = document.getElementById('formAlert');
const loginSubmitBtn = document.getElementById('loginSubmitBtn');

function showAlert(type, message) {
  if (!formAlert) return;
  formAlert.className = 'form-alert ' + type;
  formAlert.textContent = message;
}

function clearAlert() {
  if (!formAlert) return;
  formAlert.className = 'form-alert';
  formAlert.textContent = '';
}

function togglePassword(inputId, btnEl) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  btnEl.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
  btnEl.style.color = isHidden ? '#f59e0b' : '';
}

async function sha256Hex(plainText) {
  if (window.crypto && window.crypto.subtle) {
    const encoded = new TextEncoder().encode(plainText);
    const hashBuffer = await crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(hashBuffer))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return btoa(unescape(encodeURIComponent(plainText)));
}

function generateClientId(prefix) {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  const bytes = new Uint8Array(16);
  (window.crypto || window.msCrypto).getRandomValues(bytes);
  return `${prefix}_${Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('')}`;
}

function establishSession(token, userProfile) {
  localStorage.setItem('natads_auth_token', token);
  localStorage.setItem('natads_user', JSON.stringify(userProfile));
}

async function authenticateAccount({ email, password }) {
  // 1. Attempt live backend endpoint first (/api/v1/auth/login)
  try {
    const res = await fetch(`${NATADS_API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || t('errInvalidCredentials'));
      }
      if (data.token && data.user) {
        return { token: data.token, user: data.user };
      }
    }
  } catch (networkOrServerErr) {
    if (networkOrServerErr && networkOrServerErr.message === t('errInvalidCredentials')) {
      throw networkOrServerErr;
    }
    // Fall through to client-side registered account verification
  }

  // 2. Verify against registered accounts in localStorage
  let accounts = [];
  try {
    accounts = JSON.parse(localStorage.getItem('natads_accounts') || '[]');
    if (!Array.isArray(accounts)) accounts = [];
  } catch (e) {
    accounts = [];
  }

  const normalizedEmail = email.toLowerCase();
  const matchedAccount = accounts.find(acc => acc.email === normalizedEmail);

  if (!matchedAccount) {
    throw new Error(t('errNoAccountFound'));
  }

  const inputHash = await sha256Hex(password);
  if (matchedAccount.passwordHash !== inputHash) {
    throw new Error(t('errInvalidCredentials'));
  }

  const sessionUser = {
    id: matchedAccount.id,
    fullName: matchedAccount.fullName,
    email: matchedAccount.email,
    language: matchedAccount.language || currentLang,
    createdAt: matchedAccount.createdAt
  };
  const sessionToken = generateClientId('natads_sess');
  return { token: sessionToken, user: sessionUser };
}

function toggleResetMode(isReset) {
  isResetView = isReset;
  clearAlert();
  const loginView = document.getElementById('loginView');
  const resetView = document.getElementById('resetView');
  const heading = document.getElementById('loginHeading');
  const subtitle = document.getElementById('loginSubtitle');

  if (isReset) {
    loginView.style.display = 'none';
    resetView.style.display = 'block';
    heading.innerHTML = t('resetTitle');
    subtitle.textContent = t('resetSub');
    const existingEmail = document.getElementById('email').value.trim();
    if (existingEmail) {
      document.getElementById('resetEmail').value = existingEmail;
    }
  } else {
    resetView.style.display = 'none';
    loginView.style.display = 'block';
    heading.innerHTML = t('loginTitle');
    subtitle.textContent = t('loginSub');
  }
}

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showAlert('error', t('errEmailInvalid'));
      return;
    }
    if (!password) {
      showAlert('error', t('errPwRequired'));
      return;
    }

    loginSubmitBtn.disabled = true;
    loginSubmitBtn.textContent = t('btnSigningIn');

    try {
      const session = await authenticateAccount({ email, password });
      establishSession(session.token, session.user);
      showAlert('success', t('msgSignInSuccess'));
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 700);
    } catch (err) {
      showAlert('error', err.message || t('errInvalidCredentials'));
      loginSubmitBtn.disabled = false;
      loginSubmitBtn.textContent = t('btnSignIn');
    }
  });
}

if (resetForm) {
  resetForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('resetEmail').value.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showAlert('error', t('errEmailInvalid'));
      return;
    }

    try {
      const res = await fetch(`${NATADS_API_BASE}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json') && res.ok) {
        const data = await res.json();
        showAlert('success', data.message || `Password reset instructions sent to ${email}.`);
        resetForm.reset();
        return;
      }
    } catch (err) {}

    showAlert('info', t('msgResetPending'));
  });
}

async function handleGoogleSignin() {
  try {
    const res = await fetch(`${NATADS_API_BASE}/auth/google`, { method: 'GET' });
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await res.json();
      if (data && data.authUrl) {
        window.location.href = data.authUrl;
        return;
      }
    }
  } catch (e) {}
  showAlert('info', t('msgGooglePending'));
}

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
  currentLang = translations[code] ? code : 'EN';
  const dict = translations[currentLang];
  document.documentElement.lang = dict.htmlLang;

  document.querySelectorAll('.activeLangCode').forEach(el => {
    el.textContent = currentLang;
  });

  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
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

  if (isResetView) {
    document.getElementById('loginHeading').innerHTML = dict.resetTitle;
    document.getElementById('loginSubtitle').textContent = dict.resetSub;
  }

  try {
    localStorage.setItem('natads_lang', currentLang);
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

// Expose functions globally for inline onclick attributes
window.togglePassword = togglePassword;
window.toggleResetMode = toggleResetMode;
window.handleGoogleSignin = handleGoogleSignin;
window.toggleLangMenu = toggleLangMenu;
window.setLanguage = setLanguage;
window.closeMobileMenu = closeMobileMenu;
