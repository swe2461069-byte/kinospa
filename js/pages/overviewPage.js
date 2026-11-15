import { moviesData } from "../data.js";

export function renderOverviewPage() {
  const avgRating = (moviesData.reduce((sum, m) => sum + m.rating, 0) / moviesData.length).toFixed(1);

  document.getElementById("app").innerHTML = `
    <div class="container">
      <div class="box has-background-dark has-text-light" style="border: 1px solid #363636;">
        <h1 class="title is-3 has-text-white">Монголын Шилдэг Киноны Мэдээллийн Сан (KinoSPA)</h1>
        <p class="subtitle is-6 has-text-grey-light">
          Энэхүү Single Page Application (SPA) систем нь монгол киноны мэдээлэл, үнэлгээг хайх болон тасалбарын үнийг тооцоолох зориулалттай.
        </p>
        <hr style="background-color: #363636;" />
        <div class="columns is-multiline">
          <div class="column is-4">
            <div class="notification is-dark" style="border-left: 4px solid #48c78e;">
              <p class="heading has-text-success">НИЙТ КИНОНЫ САН</p>
              <p class="title is-4 has-text-white">${moviesData.length} бүтээл</p>
              <p class="is-size-7 has-text-grey-light">Алтан үеийн болон орчин үеийн шилдэг кинонууд</p>
            </div>
          </div>
          <div class="column is-4">
            <div class="notification is-dark" style="border-left: 4px solid #3e8ed0;">
              <p class="heading has-text-info">ДУНДАЖ ҮНЭЛГЭЭ</p>
              <p class="title is-4 has-text-white">${avgRating} / 10</p>
              <p class="is-size-7 has-text-grey-light">Үзэгчдийн дундаж үнэлгээний оноо</p>
            </div>
          </div>
          <div class="column is-4">
            <div class="notification is-dark" style="border-left: 4px solid #ffe08a;">
              <p class="heading has-text-warning">ТАСАЛБАР ТООЦООЛУУР</p>
              <p class="title is-4 has-text-white">Шууд тооцоолол</p>
              <p class="is-size-7 has-text-grey-light">Тасалбарын тоо болон хөнгөлөлтийг тооцох</p>
            </div>
          </div>
        </div>
        <div class="buttons mt-4">
          <a href="#/search" class="button is-success">
            <span class="icon"><i class="fas fa-search"></i></span>
            <span>Кино жагсаалт харах</span>
          </a>
          <a href="#/calculator" class="button is-info is-outlined">
            <span class="icon"><i class="fas fa-ticket-alt"></i></span>
            <span>Тасалбар тооцоолох</span>
          </a>
        </div>
      </div>
    </div>
  `;
}
