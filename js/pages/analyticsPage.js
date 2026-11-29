import { getMovies } from "../services/movieService.js";
import { getFavorites, toggleFavorite } from "../services/favoriteService.js";
import { exportToCSV } from "../fn/exportData.js";
import { getLocalizedValue } from "../i18n/i18n.js";

let chartInstance = null;

export async function renderAnalyticsPage() {
  const app = document.getElementById("app");
  const movies = await getMovies();
  const favorites = getFavorites();

  app.innerHTML = `
    <div class="container">
      <div class="hero-box">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; margin-bottom:1.5rem;">
          <div>
            <h1 class="hero-title">Киноны Статистик, График ба Миний Жагсаалт</h1>
            <p class="hero-subtitle" style="margin-bottom:0;">Кинонуудын үнэлгээг графикаар харьцуулах, дуртай киногоо хадгалах болон CSV файл татах хэсэг.</p>
          </div>
          <button id="exportCsvBtn" class="btn btn-green">
            <i class="fas fa-file-csv"></i> CSV татах (Excel)
          </button>
        </div>

        <div class="stats-grid" style="grid-template-columns: 1fr;">
          <div class="stat-card blue">
            <div class="stat-label">ҮНЭЛГЭЭНИЙ ХАРЬЦУУЛАЛТ (IMDb vs Rotten Tomatoes)</div>
            <div style="max-height: 320px; margin-top: 1rem;">
              <canvas id="movieChart"></canvas>
            </div>
          </div>
        </div>

        <h2 class="app-subtitle" style="margin-top:2rem;">Кинонуудын харьцуулалт ба Хадгалах (Favorites)</h2>
        <div class="table-container">
          <table class="table">
            <thead>
              <tr>
                <th>Хадгалах</th>
                <th>Киноны нэр</th>
                <th>Төрөл жанр</th>
                <th>Он</th>
                <th>IMDb үнэлгээ</th>
                <th>Rotten Tomatoes</th>
                <th>Үзэгчид</th>
              </tr>
            </thead>
            <tbody>
              ${movies
                .map((m) => {
                  const saved = favorites.includes(m.movie_code);
                  return `
                    <tr>
                      <td>
                        <button class="fav-btn" data-code="${m.movie_code}" style="background:${saved ? "#f59e0b" : "#262b38"}; padding:0.35rem 0.7rem;">
                          <i class="fas fa-star"></i> ${saved ? "Хадгалсан" : "Хадгалах"}
                        </button>
                      </td>
                      <td><strong>${getLocalizedValue(m.movie_title)}</strong></td>
                      <td>${getLocalizedValue(m.genre)}</td>
                      <td>${m.release_year}</td>
                      <td>${m.ratings?.IMDb ?? "-"}</td>
                      <td>${m.ratings?.["Rotten Tomatoes (%)"] ?? "-"}%</td>
                      <td>${m.box_office?.Viewers ?? "-"}</td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  document.getElementById("exportCsvBtn")?.addEventListener("click", () => {
    exportToCSV(movies);
  });

  document.querySelectorAll(".fav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleFavorite(btn.dataset.code);
      renderAnalyticsPage();
    });
  });

  renderBarChart(movies);
}

function renderBarChart(movies) {
  const ctx = document.getElementById("movieChart");
  if (!ctx || typeof Chart === "undefined") return;

  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: movies.map((m) => getLocalizedValue(m.movie_title)),
      datasets: [
        {
          label: "IMDb Үнэлгээ (10 онооноос)",
          data: movies.map((m) => m.ratings?.IMDb || 0),
          backgroundColor: "#2bac73",
          borderRadius: 6,
        },
        {
          label: "Rotten Tomatoes (10 хуваасан)",
          data: movies.map((m) => (m.ratings?.["Rotten Tomatoes (%)"] || 0) / 10),
          backgroundColor: "#f59e0b",
          borderRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: "#f1f5f9" } } },
      scales: {
        x: { ticks: { color: "#cbd5e1" }, grid: { color: "#2e3446" } },
        y: { ticks: { color: "#cbd5e1" }, grid: { color: "#2e3446" }, max: 10 },
      },
    },
  });
}
