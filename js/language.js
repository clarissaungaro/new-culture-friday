
// ---------- 1. TRANSLATIONS ----------

const translations = {
  en: {
    nav_home: "Home",
    nav_manifesto: "Manifesto",
    nav_how: "How it works",
    title: "About the project",
    tagline: "One platform. One weekly drop. Endless new obsessions.",
    manifesto_title: "Less scrolling, more discovering.",
    manifesto_p1: "New Culture Friday is a digital editorial platform that curates the latest discoveries across pop culture: emerging artists, new music, films, TV series, books, fashion trends and internet phenomena.",
    manifesto_p2: "Designed for a digitally connected Gen Z audience, it simplifies cultural discovery in an oversaturated digital environment.",
    how_title: "How it works",
    step1_label: "Step 01",
    step1_title: "We scout",
    step1_text: "We follow music, screens, shelves, runways and feeds so you don’t have to.",
    step2_label: "Step 02",
    step2_title: "We select",
    step2_text: "Only what deserves your attention makes it into the weekly edit.",
    step3_label: "Step 03",
    step3_title: "You discover",
    step3_text: "Every Friday, one curated drop lands in your inbox and on your feed.",
    footer_1: "Stay curious. Stay in the loop.",
    footer_2: "See you next Friday."
  },

  it: {
    nav_home: "Home",
    nav_manifesto: "Manifesto",
    nav_how: "Come funziona",
    title: "Il progetto",
    tagline: "Una piattaforma. Un appuntamento a settimana. Infinite nuove ossessioni.",
    manifesto_title: "Meno scroll, più scoperte.",
    manifesto_p1: "New Culture Friday è una piattaforma editoriale digitale che seleziona le ultime scoperte della pop culture: artisti emergenti, nuova musica, film, serie TV, libri, tendenze moda e fenomeni internet.",
    manifesto_p2: "Pensata per un pubblico Gen Z sempre connesso, semplifica la scoperta culturale in un ambiente digitale saturo di contenuti.",
    how_title: "Come funziona",
    step1_label: "Passo 01",
    step1_title: "Cerchiamo",
    step1_text: "Seguiamo musica, schermi, librerie, passerelle e feed al posto tuo.",
    step2_label: "Passo 02",
    step2_title: "Selezioniamo",
    step2_text: "Solo ciò che merita la tua attenzione entra nella selezione settimanale.",
    step3_label: "Passo 03",
    step3_title: "Scopri",
    step3_text: "Ogni venerdì una selezione arriva nella tua casella email e nei tuoi social.",
    footer_1: "Resta curioso. Resta aggiornato.",
    footer_2: "Ci vediamo venerdì prossimo."
  }
};

// ---------- 2. CHANGE LANGUAGE ----------

function setLanguage(lang) {

  if (lang !== "en" && lang !== "it") {
    lang = "en";
  }

  document.documentElement.lang = lang;

  // Translate dictionary-based elements
  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    const key = element.dataset.i18n;
    const translation = translations[lang][key];

    if (translation !== undefined) {
      element.textContent = translation;
    }
  });

  // Translate English and Italian text
  document.querySelectorAll("[data-en][data-it]").forEach(function (element) {
    element.textContent = element.dataset[lang];
  });

  // Translate form placeholders
  document.querySelectorAll("[data-placeholder-en][data-placeholder-it]").forEach(function (element) {
    element.placeholder = lang === "it"
      ? element.dataset.placeholderIt
      : element.dataset.placeholderEn;
  });

  // Translate image alternative text
  document.querySelectorAll("[data-alt-en][data-alt-it]").forEach(function (element) {
    element.alt = lang === "it"
      ? element.dataset.altIt
      : element.dataset.altEn;
  });

  // Translate page metadata
  document.querySelectorAll("[data-content-en][data-content-it]").forEach(function (element) {
    element.content = lang === "it"
      ? element.dataset.contentIt
      : element.dataset.contentEn;
  });

  // Highlight the active language button
  const btnEn = document.getElementById("btn-en");
  const btnIt = document.getElementById("btn-it");

  if (btnEn) {
    btnEn.classList.toggle("active", lang === "en");
    btnEn.setAttribute("aria-pressed", lang === "en");
  }

  if (btnIt) {
    btnIt.classList.toggle("active", lang === "it");
    btnIt.setAttribute("aria-pressed", lang === "it");
  }

  // Remember the selected language
  try {
    localStorage.setItem("ncf-lang", lang);
  } catch (error) {
    // Storage is not available
  }
}

// ---------- 3. INITIALIZATION ----------

document.addEventListener("DOMContentLoaded", function () {

  const btnEn = document.getElementById("btn-en");
  const btnIt = document.getElementById("btn-it");

  if (btnEn) {
    btnEn.addEventListener("click", function () {
      setLanguage("en");
    });
  }

  if (btnIt) {
    btnIt.addEventListener("click", function () {
      setLanguage("it");
    });
  }

  let savedLanguage = "en";

  try {
    savedLanguage = localStorage.getItem("ncf-lang") === "it"
      ? "it"
      : "en";
  } catch (error) {
    savedLanguage = "en";
  }

  setLanguage(savedLanguage);
});
