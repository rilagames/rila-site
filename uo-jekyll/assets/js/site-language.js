(() => {
  "use strict";
  const root = document.documentElement;
  document.querySelectorAll("[data-site-language]").forEach(link => {
    link.addEventListener("click", () => {
      try { localStorage.setItem("rila-site-language", link.dataset.siteLanguage); } catch (_) {}
    });
  });
  // Restore preference only on the unqualified home URL; explicit article URLs keep their language.
  try {
    if (root.lang === "en" && location.pathname === root.dataset.siteHomeEn && localStorage.getItem("rila-site-language") === "tr") {
      location.replace(root.dataset.siteHomeTr + location.search + location.hash);
    }
  } catch (_) {}
})();
