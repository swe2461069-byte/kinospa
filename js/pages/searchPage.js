import { getMovies } from "../services/movieService.js";
import { buildMovieGenres, bindSearchEvents, renderDefaultTables, initMovieData } from "../fn/movieSearchEvents.js";
import { renderSidebarPageLayout } from "../layouts/sidebarPageLayout.js";
import { bindSidebar, bindMenuListToggle } from "../fn/sidebarEvents.js";
import { renderPageLayout } from "../layouts/pageLayout.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { renderSearchMovieName } from "../components/searchMovieNameSidebar.js";
import { renderSearchSettings } from "../components/searchSettingsSidebar.js";
import { renderMovieGenreList } from "../components/searchMovieGenreListSidebar.js";
import { loadImages } from "../services/imageService.js";
import { renderImageModal, bindImageModalEvents } from "../components/imageModal.js";
import { t } from "../i18n/i18n.js";

let imageModalBound = false;

export async function renderSearchPage() {
  const app = document.getElementById("app");
  app.innerHTML = renderPageLayout({
    content: renderNotification(t("notification.loadingData")),
  });

  try {
    const movieData = await getMovies();
    await loadImages();
    initMovieData(movieData);
    const groupedGenres = buildMovieGenres(movieData);

    app.innerHTML =
      renderSidebarPageLayout({
        sidebarContent: `${renderSearchMovieName()} ${renderSearchSettings()} ${renderMovieGenreList(groupedGenres)}`,
        pageId: "search",
        pageTitle: t("searchPage.title"),
        mainContent: `
          <div id="resultTbl">
            ${renderDefaultTables(movieData)}
          </div>
        `,
      }) + renderImageModal();

    bindSidebar();
    bindMenuListToggle();
    bindSearchEvents();

    if (!imageModalBound) {
      bindImageModalEvents();
      imageModalBound = true;
    }
  } catch (error) {
    app.innerHTML = renderPageLayout({
      content: renderNotification(t("notification.failedToLoadData"), "danger"),
    });
    console.error("Failed to load movie data:", error);
  }
}
