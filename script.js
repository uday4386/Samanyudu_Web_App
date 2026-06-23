(function () {
  const LANG_KEY = "samanyudu-lang";

  window.SamanyuduUi = {
    en: {
      bureau: "Samanyudu Bureau",
      relatedStories: "Related Stories",
      moreFrom: "← More from",
      backToHome: "Back to Home",
      articleNotFound: "Article not found",
      articleNotFoundDesc: "The story you are looking for does not exist or may have been moved.",
      sectionPage: "Section",
      sectionNotFound: "Section Not Found",
      sectionNotFoundDesc: "The requested section does not exist.",
      sectionEmpty: "No stories in this section yet. Check back soon.",
      backToHomeLink: "← Back to home",
    },
    te: {
      bureau: "సమాన్యుడు బ్యూరో",
      relatedStories: "సంబంధిత వార్తలు",
      moreFrom: "← మరిన్ని",
      backToHome: "హోమ్‌కు తిరిగి వెళ్ళండి",
      articleNotFound: "వార్త కనుగొనబడలేదు",
      articleNotFoundDesc: "మీరు వెతుకుతున్న కథ లేదు లేదా తరలించబడి ఉండవచ్చు.",
      sectionPage: "విభాగం",
      sectionNotFound: "విభాగం కనుగొనబడలేదు",
      sectionNotFoundDesc: "అభ్యర్థించిన విభాగం లేదు.",
      sectionEmpty: "ఈ విభాగంలో ఇంకా వార్తలు లేవు. త్వరలో తిరిగి చూడండి.",
      backToHomeLink: "← హోమ్‌కు తిరిగి వెళ్ళండి",
    },
  };

  const translations = {
    en: {
      tagline: "Voice of the Common Citizen",
      search: "Search news, topics, leaders…",
      watchLive: "Watch Live",
      navHome: "Home",
      navAP: "Andhra Pradesh",
      navTS: "Telangana",
      navNational: "National",
      navPolitics: "Politics",
      navBusiness: "Business",
      navSports: "Sports",
      navEntertainment: "Entertainment",
      navHealth: "Health",
      breaking: "Breaking",
      mostRead: "Most Read",
      today: "Today",
      latestStories: "Latest Stories",
      viewAll: "View all",
      footerDesc:
        "An independent Telugu news network reporting from Andhra Pradesh, Telangana and across India since 2020.",
      sections: "Sections",
      more: "More",
      network: "Network",
      bureau: "Samanyudu Bureau",
      backToHomeLink: "← Back to home",
    },
    te: {
      tagline: "సాధారణ పౌరుని స్వరం",
      search: "వార్తలు, అంశాలు, నాయకులను వెతకండి…",
      watchLive: "లైవ్ చూడండి",
      navHome: "హోమ్",
      navAP: "ఆంధ్ర ప్రదేశ్",
      navTS: "తెలంగాణ",
      navNational: "జాతీయ",
      navPolitics: "రాజకీయాలు",
      navBusiness: "వ్యాపారం",
      navSports: "క్రీడలు",
      navEntertainment: "వినోదం",
      navHealth: "ఆరోగ్యం",
      breaking: "బ్రేకింగ్",
      mostRead: "ఎక్కువగా చదివినవి",
      today: "ఈరోజు",
      latestStories: "తాజా వార్తలు",
      viewAll: "అన్నీ చూడండి",
      footerDesc:
        "2020 నుండి ఆంధ్ర ప్రదేశ్, తెలంగాణ మరియు భారతదేశం వ్యాప్తంగా నివేదించే స్వతంత్ర తెలుగు వార్తా నెట్‌వర్క్.",
      sections: "విభాగాలు",
      more: "మరిన్ని",
      network: "నెట్‌వర్క్",
      bureau: "సమాన్యుడు బ్యూరో",
      backToHomeLink: "← హోమ్‌కు తిరిగి వెళ్ళండి",
    },
  };

  function updateDateTime() {
    const el = document.getElementById("current-date");
    if (!el) return;

    const lang = document.getElementById("app-root")?.lang || "en";
    const locale = lang === "te" ? "te-IN" : "en-IN";
    const now = new Date();

    const datePart = now.toLocaleDateString(locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const timePart = now.toLocaleTimeString(locale, {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

    el.textContent = `${datePart} · ${timePart}`;
    el.dateTime = now.toISOString();
  }

  function setLanguage(lang) {
    const t = translations[lang];
    const root = document.getElementById("app-root");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (t[key]) el.placeholder = t[key];
    });

    if (root) root.lang = lang === "te" ? "te" : "en";

    const enBtn = document.getElementById("lang-en");
    const teBtn = document.getElementById("lang-te");
    const active =
      "px-2.5 py-1 rounded-[2px] transition-colors bg-[var(--brand)] text-brand-foreground";
    const inactive =
      "px-2.5 py-1 rounded-[2px] transition-colors text-white/80 hover:text-white";

    if (enBtn && teBtn) {
      enBtn.className = lang === "en" ? `lang-btn ${active}` : `lang-btn ${inactive}`;
      teBtn.className = lang === "te" ? `lang-btn ${active}` : `lang-btn ${inactive}`;
      enBtn.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
      teBtn.setAttribute("aria-pressed", lang === "te" ? "true" : "false");
    }

    updateDateTime();
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (_) {}

    window.dispatchEvent(
      new CustomEvent("samanyudu:langchange", { detail: { lang } })
    );
  }

  document.getElementById("lang-en")?.addEventListener("click", () => setLanguage("en"));
  document.getElementById("lang-te")?.addEventListener("click", () => setLanguage("te"));

  const menuBtn = document.getElementById("mobile-menu-btn");
  const mainNav = document.getElementById("main-nav");

  menuBtn?.addEventListener("click", () => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
    mainNav?.classList.toggle("nav-open", !expanded);
  });

  function handleFormSubmit(formId, successId) {
    const form = document.getElementById(formId);
    const success = document.getElementById(successId);
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      success?.classList.add("visible");
      form.reset();
      success?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  handleFormSubmit("contact-form", "contact-success");
  handleFormSubmit("advertise-form", "advertise-success");

  updateDateTime();
  setInterval(updateDateTime, 1000);

  let savedLang = "en";
  try {
    savedLang = localStorage.getItem(LANG_KEY) || "en";
  } catch (_) {}
  setLanguage(savedLang === "te" ? "te" : "en");
})();
