import { t, toggleLanguage } from "./i18n/i18n.js";

export function renderNavbar() {
  return `
    <header class="navbar">
      <a class="navbar-brand" href="#/overview">
        <i class="fas fa-film"></i>
        <span>KINO SPA — ${t("nav.brand")}</span>
      </a>
      <nav class="navbar-links">
        <a href="#/overview">
          <i class="fas fa-home icon-home"></i>
          <span>${t("nav.overview")}</span>
        </a>
        <a href="#/search">
          <i class="fas fa-search icon-search"></i>
          <span>${t("nav.search")}</span>
        </a>
        <a href="#/analytics">
          <i class="fas fa-chart-bar" style="color:#a855f7;"></i>
          <span>График ба Статистик</span>
        </a>
        <a href="#/calculator">
          <i class="fas fa-ticket-alt icon-calc"></i>
          <span>${t("nav.calculator") || "Тасалбар тооцоолуур"}</span>
        </a>
        <a href="#/contact">
          <i class="fas fa-envelope icon-contact"></i>
          <span>${t("nav.contact") || "Холбоо барих"}</span>
        </a>
        <a href="#" id="langToggle" class="lang-btn">
          <i class="fas fa-globe"></i>
          <span>${t("nav.language")}</span>
        </a>
      </nav>
    </header>
  `;
}

export function mountNavbar(root) {
  if (!root) return;
  root.innerHTML = renderNavbar();

  document.getElementById("langToggle")?.addEventListener("click", (event) => {
    event.preventDefault();
    toggleLanguage();
    window.location.reload();
  });
}
