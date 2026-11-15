import { moviesData } from "../data.js";

export function renderSearchPage() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="container">
      <div class="box has-background-dark has-text-light" style="border: 1px solid #363636;">
        <h2 class="title is-4 has-text-white">Кино хайх ба шүүх</h2>
        <div class="columns">
          <div class="column is-8">
            <input id="movieSearchInput" class="input is-dark" type="text" placeholder="Киноны нэр эсвэл найруулагчаар хайх..." />
          </div>
          <div class="column is-4">
            <div class="select is-fullwidth is-dark">
              <select id="genreFilter">
                <option value="ALL">Бүх төрөл жанр</option>
                <option value="Түүхэн">Түүхэн</option>
                <option value="Драм">Драм</option>
                <option value="Адал явдалт">Адал явдалт</option>
              </select>
            </div>
          </div>
        </div>

        <table class="table is-fullwidth is-dark is-striped is-hoverable mt-3">
          <thead>
            <tr>
              <th>Киноны нэр</th>
              <th>Төрөл</th>
              <th>Он</th>
              <th>Найруулагч</th>
              <th>Үнэлгээ</th>
              <th>Тасалбар</th>
            </tr>
          </thead>
          <tbody id="movieTableBody"></tbody>
        </table>
      </div>
    </div>
  `;

  function updateTable() {
    const query = document.getElementById("movieSearchInput").value.toLowerCase();
    const genre = document.getElementById("genreFilter").value;

    const filtered = moviesData.filter((m) => {
      const matchText = m.title.toLowerCase().includes(query) || m.director.toLowerCase().includes(query);
      const matchGenre = genre === "ALL" || m.genre.includes(genre);
      return matchText && matchGenre;
    });

    document.getElementById("movieTableBody").innerHTML = filtered
      .map(
        (m) => `
      <tr>
        <td class="has-text-weight-bold has-text-success">${m.title}</td>
        <td>${m.genre}</td>
        <td>${m.year}</td>
        <td>${m.director}</td>
        <td><span class="tag is-warning is-dark">★ ${m.rating}</span></td>
        <td>${m.ticketPrice.toLocaleString()} ₮</td>
      </tr>
    `,
      )
      .join("");
  }

  updateTable();
  document.getElementById("movieSearchInput").addEventListener("input", updateTable);
  document.getElementById("genreFilter").addEventListener("change", updateTable);
}
