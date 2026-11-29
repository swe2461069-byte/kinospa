import { titleFromKey, escapeHtml } from "../fn/format.js";
import { renderTable } from "../layouts/tableLayout.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { getImagesByMovieCode } from "../services/imageService.js";
import { getLocalizedValue, formatDate, t } from "../i18n/i18n.js";

export function renderMovieTables(items, selectedTypes) {
  if (!items.length) {
    return renderNotification(t("notification.noMatchFound"));
  }
  if (!selectedTypes.length) {
    return renderNotification(t("notification.selectAtLeastOneCategory"));
  }
  return selectedTypes.map((type) => renderTableByType(type, items)).join("");
}

function renderTableByType(type, items) {
  if (type === "description") {
    return renderTable({
      title: t("table.description"),
      columns: [
        { key: "movie_title", label: t("table.movieTitle") },
        { key: "genre", label: t("table.genre") },
        { key: "director", label: t("table.director") },
        { key: "release_year", label: t("table.releaseYear") },
      ],
      rows: items.map((item) => ({
        ...item,
        movie_title: getLocalizedValue(item.movie_title),
        genre: getLocalizedValue(item.genre),
      })),
    });
  }

  if (type === "images") {
    return renderTable({
      title: t("table.images"),
      columns: [
        { key: "movie_title", label: t("table.movieTitle") },
        {
          key: "number_of_images",
          label: t("table.numberOfImages"),
          render: (item) => {
            const images = getImagesByMovieCode(item.movie_code);
            const count = images.length;
            return count > 0
              ? `
                <span
                  class="tag is-primary is-medium image-count-tag open-image-btn"
                  data-moviecode="${escapeHtml(item.movie_code)}"
                  data-movietitle="${escapeHtml(getLocalizedValue(item.movie_title))}"
                >
                  <i class="fas fa-images mr-1"></i> ${count}
                </span>
              `
              : "-";
          },
        },
      ],
      rows: items.map((item) => ({
        ...item,
        movie_title: getLocalizedValue(item.movie_title),
      })),
    });
  }

  const metricKeys = Array.from(
    new Set(
      items.flatMap((item) => {
        const data = item?.[type];
        return data && typeof data === "object" && !Array.isArray(data) ? Object.keys(data) : [];
      }),
    ),
  );

  const columns = [
    { key: "movie_title", label: t("table.movieTitle") },
    ...metricKeys.map((key) => ({
      key,
      label:
        t(`table.${key}`) !== `table.${key}` ? t(`table.${key}`) : t(`metrics.${key}`) !== `metrics.${key}` ? t(`metrics.${key}`) : key,
    })),
  ];

  const rows = items.map((item) => {
    const rowData = getLocalizedValue(item?.[type] && typeof item[type] === "object" ? item[type] : {});
    if (rowData["Release Date"]) {
      rowData["Release Date"] = formatDate(rowData["Release Date"]);
    }
    return {
      movie_title: getLocalizedValue(item.movie_title),
      ...rowData,
    };
  });

  return renderTable({
    title: t(`sidebar.${type}`) !== `sidebar.${type}` ? t(`sidebar.${type}`) : titleFromKey(type),
    columns,
    rows,
  });
}
