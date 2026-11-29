import { escapeHtml } from "../fn/format.js";
import { getLocalizedValue, t } from "../i18n/i18n.js";

function renderMovieGenre(group) {
  return `
    <li>
      <a class="app-toggle-sublist has-text-weight-semibold" href="#" role="button">
        <span>${escapeHtml(getLocalizedValue(group.genreName))}</span>
      </a>
      <ul class="app-sublist is-hidden">
        ${group.items
          .map(
            (item) => `
              <li>
                <label class="app-sublist-item">
                  <input type="checkbox" name="moviecode" value="${escapeHtml(item.movie_code)}">
                  <span>${escapeHtml(getLocalizedValue(item.movie_title))}</span>
                </label>
              </li>
            `,
          )
          .join("")}
      </ul>
    </li>
  `;
}

export function renderMovieGenreList(genres = []) {
  return `
    <p class="menu-label app-menu-label"><i class="fas fa-masks-theater mr-1"></i> ${t("sidebar.searchByGenres")}:</p>
    <ul class="menu-list">
      ${genres.map(renderMovieGenre).join("")}
    </ul>
  `;
}
