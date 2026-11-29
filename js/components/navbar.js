import { t, toggleLanguage } from "../i18n/i18n.js";

export function renderNavbar() {
  return `
    <header class="app-sticky has-background-white">
      <nav class="navbar" role="navigation" aria-label="main navigation">
        <div class="container">
          <div class="navbar-brand">
            <a class="navbar-item has-text-weight-bold is-uppercase" href="#/overview">
              <span class="icon has-text-warning mr-2"><i class="fas fa-film fa-lg"></i></span>
              <span><strong style="color:#ff914d;">${t("nav.brandSpan")}</strong> — ${t("nav.brand")}</span>
            </a>
            <a class="navbar-burger" role="button" aria-expanded="false" data-target="topNavbar">
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
            </a>
          </div>
          <div class="navbar-menu has-text-weight-semibold" id="topNavbar">
            <div class="navbar-end">
              <a class="navbar-item" href="#/overview">
                <span class="icon has-text-warning mr-1"><i class="fas fa-circle-info"></i></span>
                <span>${t("nav.overview")}</span>
              </a>
              <a class="navbar-item" href="#/search">
                <span class="icon has-text-primary mr-1"><i class="fas fa-search"></i></span>
                <span>${t("nav.search")}</span>
              </a>
              <a class="navbar-item has-text-weight-bold" style="color:#ff914d;" href="#" id="langToggle">
                <span class="icon mr-1"><i class="fas fa-globe"></i></span>
                <span>${t("nav.language")}</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  `;
}

export function mountNavbar(root) {
  if (!root) return;
  root.innerHTML = renderNavbar();

  const burger = document.querySelector(".navbar-burger");
  const menu = document.getElementById("topNavbar");
  const languageToggle = document.getElementById("langToggle");

  burger?.addEventListener("click", () => {
    burger.classList.toggle("is-active");
    menu?.classList.toggle("is-active");
  });

  languageToggle?.addEventListener("click", (event) => {
    event.preventDefault();
    toggleLanguage();
    window.location.reload();
  });
}
