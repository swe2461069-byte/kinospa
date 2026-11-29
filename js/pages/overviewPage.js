import { t } from "../i18n/i18n.js";

export function renderOverviewPage() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="container">
      <div class="hero-box">
        <h1 class="hero-title">${t("overview.title")}</h1>
        <p class="hero-subtitle">${t("overview.welcome")}</p>

        <div class="stats-grid">
          <div class="stat-card green">
            <div class="stat-label">НИЙТ КИНОНЫ САН</div>
            <div class="stat-value">4+ бүтээл</div>
            <div class="stat-desc">Алтан үеийн болон орчин үеийн шилдэг кинонууд</div>
          </div>

          <div class="stat-card blue">
            <div class="stat-label">ДУНДАЖ ҮНЭЛГЭЭ</div>
            <div class="stat-value">8.2 / 10</div>
            <div class="stat-desc">Үзэгчдийн дундаж үнэлгээний оноо</div>
          </div>

          <div class="stat-card yellow">
            <div class="stat-label">ТАСАЛБАР ТООЦООЛУУР</div>
            <div class="stat-value">Шууд тооцоолол</div>
            <div class="stat-desc">Тасалбарын тоо болон хөнгөлөлтийг тооцох</div>
          </div>
        </div>

        <div class="btn-group">
          <a class="btn btn-green" href="#/search">
            <i class="fas fa-search"></i>
            <span>Кино жагсаалт харах</span>
          </a>
          <a class="btn btn-outline" href="#/calculator">
            <i class="fas fa-ticket-alt"></i>
            <span>Тасалбар тооцоолох</span>
          </a>
        </div>
      </div>
    </div>
  `;
}
