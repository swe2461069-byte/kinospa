import { t } from "../i18n/i18n.js";

export function renderSearchMovieName() {
  return `
    <p class="menu-label app-menu-label"><i class="fas fa-search mr-1"></i> ${t("sidebar.searchByMovieName")}:</p>
    <div class="field">
      <p class="control has-icons-left">
        <input class="input is-primary" type="text" placeholder="${t("sidebar.movieName")}" id="searchTxt" />
        <span class="icon is-small is-left">
          <i class="fas fa-video"></i>
        </span>
      </p>
    </div>
    <div class="field">
      <p class="control">
        <button class="button is-primary is-fullwidth" type="button" id="searchBtn">
          ${t("sidebar.searchButton")}
        </button>
      </p>
    </div>
  `;
}
