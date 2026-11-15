import { moviesData } from "../data.js";

export function renderCalculatorPage() {
  const options = moviesData.map((m) => `<option value="${m.id}">${m.title} (${m.ticketPrice.toLocaleString()} ₮)</option>`).join("");

  document.getElementById("app").innerHTML = `
    <div class="container">
      <div class="box has-background-dark has-text-light" style="border: 1px solid #363636; max-width: 650px; margin: 0 auto;">
        <h2 class="title is-4 has-text-white">Киноны тасалбар тооцоолуур</h2>
        <div class="field">
          <label class="label has-text-light">Кино сонгох</label>
          <div class="select is-fullwidth is-dark">
            <select id="movieSelect">${options}</select>
          </div>
        </div>
        <div class="field">
          <label class="label has-text-light">Тасалбарын тоо (хүн)</label>
          <input id="ticketCount" class="input is-dark" type="number" value="2" min="1" max="50" />
        </div>
        <div class="field">
          <label class="checkbox has-text-grey-light">
            <input id="studentDiscount" type="checkbox" /> Оюутны хөнгөлөлт (20% хямдрал)
          </label>
        </div>
        <button id="calcTicketBtn" class="button is-success is-fullwidth mt-4">Нийт үнэ бодох</button>
        <div id="ticketResult" class="notification is-dark mt-4 has-text-centered is-size-5 has-text-warning" style="border: 1px solid #48c78e;">
          Нийт төлөх дүн: 30,000 ₮
        </div>
      </div>
    </div>
  `;

  function calculate() {
    const movie = moviesData.find((m) => m.id === Number(document.getElementById("movieSelect").value));
    const count = Number(document.getElementById("ticketCount").value) || 1;
    const isDiscount = document.getElementById("studentDiscount").checked;
    let total = movie.ticketPrice * count;
    if (isDiscount) total = total * 0.8;

    document.getElementById("ticketResult").innerHTML = `
      Сонгосон кино: <strong>${movie.title}</strong> (${count} тасалбар)<br/>
      Нийт төлөх дүн: <strong>${total.toLocaleString()} ₮</strong>
    `;
  }

  document.getElementById("calcTicketBtn").addEventListener("click", calculate);
}
