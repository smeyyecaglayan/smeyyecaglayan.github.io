const languageSwitcher = document.querySelector(".language-switcher");
const extraTranslations = {
  "Time series · Python · Pandas": { tr: "Zaman serisi · Python · Pandas", en: "Time series · Python · Pandas" },
  "TOTAL FORECAST": { tr: "TOPLAM TAHMİN", en: "TOTAL FORECAST" },
  "COMMON PERIOD": { tr: "ORTAK DÖNEM", en: "COMMON PERIOD" },
  "DATA WINDOW": { tr: "VERİ ARALIĞI", en: "DATA WINDOW" },
  MAPE: { tr: "MAPE", en: "MAPE" },
  Listening: { tr: "Dinleme", en: "Listening" },
  Reading: { tr: "Okuma", en: "Reading" },
  Speaking: { tr: "Konuşma", en: "Speaking" },
  Writing: { tr: "Yazma", en: "Writing" },
  "Total Holt-Winters": { tr: "Toplam Holt-Winters", en: "Total Holt-Winters" },
  "Q1 karşılaştırması": { tr: "Q1 karşılaştırması", en: "Q1 comparison" },
  "YAKINDA / COMING SOON": { tr: "YAKINDA", en: "COMING SOON" },
  FORMAT: { tr: "FORMAT", en: "FORMAT" },
  "YAPI / STRUCTURE": { tr: "YAPI", en: "STRUCTURE" },
  "Coming soon": { tr: "Yakında", en: "Coming soon" },
  "DATA NOTE": { tr: "VERİ NOTU", en: "DATA NOTE" },
  "English CV ↗": { tr: "İngilizce CV ↗", en: "English CV ↗" },
};

const explicitElements = document.querySelectorAll("[data-tr][data-en]");
const leafElements = [...document.querySelectorAll("body *")].filter((e) => e.children.length === 0 && e.textContent.trim());
leafElements.forEach((e) => { if (!e.dataset.originalText) e.dataset.originalText = e.textContent.trim(); });

function applyLanguage(lang) {
  explicitElements.forEach((e) => { e.textContent = e.dataset[lang]; });
  leafElements.forEach((e) => { const t = extraTranslations[e.dataset.originalText]; if (t) e.textContent = t[lang]; });
  document.documentElement.lang = lang;
  const label = document.querySelector(".language-label");
  const option = document.querySelector(".language-option");
  if (label) label.textContent = lang.toUpperCase();
  if (option) option.textContent = lang === "tr" ? "EN" : "TR";
  if (languageSwitcher) languageSwitcher.setAttribute("aria-label", lang === "tr" ? "Dili İngilizceye değiştir" : "Switch language to Turkish");
}

// Dil seçimi sayfalar arasında hatırlanır
let currentLanguage = "tr";
try { if (localStorage.getItem("lang") === "en") currentLanguage = "en"; } catch (e) {}
if (currentLanguage === "en") applyLanguage("en");
if (languageSwitcher) {
  languageSwitcher.addEventListener("click", () => {
    currentLanguage = currentLanguage === "tr" ? "en" : "tr";
    applyLanguage(currentLanguage);
    try { localStorage.setItem("lang", currentLanguage); } catch (e) {}
  });
}

// Grafiklere tıklayınca büyütme
document.querySelectorAll(".zoomable img").forEach((img) => {
  img.addEventListener("click", () => {
    const box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = '<img src="' + img.src + '" alt="' + img.alt + '">';
    box.addEventListener("click", () => box.remove());
    document.body.appendChild(box);
  });
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") document.querySelector(".lightbox")?.remove(); });

// Uçaklar: tıklayınca uçup gider, sonra geri gelir
document.querySelectorAll(".plane").forEach((p) => {
  p.addEventListener("click", () => { if (!p.classList.contains("fly") && !p.classList.contains("back")) p.classList.add("fly"); });
  p.addEventListener("animationend", (e) => {
    if (e.animationName === "flyout") { p.classList.remove("fly"); p.classList.add("back"); }
    else p.classList.remove("back");
  });
});

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".categorized-projects [data-category]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    projectCards.forEach((card) => {
      card.classList.toggle("is-hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});
