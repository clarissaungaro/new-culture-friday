// ---------- 1. TRANSLATIONS ----------
// One object with two languages. Each key matches a data-i18n attribute in the HTML.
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

// ---------- 2. FUNCTION THAT CHANGES THE LANGUAGE ----------
function setLanguage(lang) {
  // change the lang attribute of the page
  document.documentElement.lang = lang;

  // replace the text of every element that has a data-i18n attribute
  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    const key = element.getAttribute("data-i18n");
    element.textContent = translations[lang][key];
  });

  // highlight the active button
  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-it").classList.toggle("active", lang === "it");

  // remember the choice in the browser
  try {
    localStorage.setItem("ncf-lang", lang);
  } catch (error) {
    // if storage is not available, nothing happens
  }
}

// ---------- 3. BUTTONS ----------
document.getElementById("btn-en").addEventListener("click", function () {
  setLanguage("en");
});

document.getElementById("btn-it").addEventListener("click", function () {
  setLanguage("it");
});

// ---------- 4. LANGUAGE AT PAGE LOAD ----------
let savedLanguage = "en";
try {
  savedLanguage = localStorage.getItem("ncf-lang") === "it" ? "it" : "en";
} catch (error) {
  savedLanguage = "en";
}
setLanguage(savedLanguage);