import { renderNotification } from "../layouts/notificationLayout.js";
import { renderMovieTables } from "../components/movieTables.js";
import { movieSettingGroups } from "../components/searchSettingsSidebar.js";
import { getLocalizedValue, t } from "../i18n/i18n.js";

export function buildMovieGenres(data) {
  const grouped = new Map();
  for (const item of data) {
    const genreKey = item.genre?.en || "Other";
    if (!grouped.has(genreKey)) {
      grouped.set(genreKey, {
        genreName: item.genre,
        items: new Map(),
      });
    }
    const genreData = grouped.get(genreKey);
    genreData.items.set(item.movie_code, {
      movie_code: item.movie_code,
      movie_title: item.movie_title,
    });
  }

  return Array.from(grouped.values()).map((group) => ({
    genreName: group.genreName,
    items: Array.from(group.items.values()).sort((a, b) =>
      getLocalizedValue(a.movie_title).localeCompare(getLocalizedValue(b.movie_title)),
    ),
  }));
}

let movieData = [];

export function initMovieData(data) {
  movieData = data;
}

const DEFAULT_TYPES = movieSettingGroups
  .flatMap((group) => group.items)
  .filter((item) => item.checked)
  .map((item) => item.value);

const DEFAULT_ITEM_COUNT = 3;

export function bindSearchEvents() {
  const searchBtn = document.getElementById("searchBtn");
  const searchTxt = document.getElementById("searchTxt");

  searchBtn?.addEventListener("click", handleTextSearch);
  searchTxt?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleTextSearch();
    }
  });

  document.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.matches('input[name="moviecode"]')) {
      handleMovieCodeSearch();
      return;
    }
    if (target.matches('input[name="category"]')) {
      renderCurrentResults();
    }
  });
}

function handleTextSearch() {
  clearCheckedMovieCodes();
  const keyword = getSearchKeyword();
  if (!keyword) {
    setResultHtml(renderNotification(t("notification.enterMovieName")));
    return;
  }
  renderCurrentResults();
}

function handleMovieCodeSearch() {
  const searchTxt = document.getElementById("searchTxt");
  if (searchTxt) searchTxt.value = "";

  const selectedCodes = getSelectedMovieCodes();
  if (!selectedCodes.length) {
    setResultHtml(renderDefaultTables(movieData));
    return;
  }
  renderCurrentResults();
}

function renderCurrentResults() {
  const matched = getMatchedItems();
  const selectedTypes = getSelectedCategories();
  setResultHtml(renderMovieTables(matched, selectedTypes));
}

function getMatchedItems() {
  const selectedCodes = getSelectedMovieCodes();
  const keyword = getSearchKeyword();

  if (selectedCodes.length) {
    return movieData.filter((item) => selectedCodes.includes(item.movie_code));
  }
  if (keyword) {
    if (keyword.length < 2) return [];
    return movieData.filter((item) => {
      const title = getLocalizedValue(item.movie_title).toLowerCase();
      return title.includes(keyword);
    });
  }
  return movieData.slice(0, DEFAULT_ITEM_COUNT);
}

function getSearchKeyword() {
  return document.getElementById("searchTxt")?.value.trim().toLowerCase() || "";
}

function getSelectedMovieCodes() {
  return Array.from(document.querySelectorAll('input[name="moviecode"]:checked')).map((cb) => cb.value);
}

function getSelectedCategories() {
  return Array.from(document.querySelectorAll('input[name="category"]:checked')).map((cb) => cb.value);
}

function clearCheckedMovieCodes() {
  document.querySelectorAll('input[name="moviecode"]:checked').forEach((cb) => {
    cb.checked = false;
  });
}

function setResultHtml(html) {
  const resultTbl = document.getElementById("resultTbl");
  if (resultTbl) resultTbl.innerHTML = html;
}

export function renderDefaultTables(data) {
  const defaultItems = data.slice(0, DEFAULT_ITEM_COUNT);
  return renderMovieTables(defaultItems, DEFAULT_TYPES);
}
