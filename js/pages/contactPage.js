export function renderContactPage() {
  document.getElementById("app").innerHTML = `
    <div class="container">
      <div class="box has-background-dark has-text-light" style="border: 1px solid #363636; max-width: 650px; margin: 0 auto;">
        <h2 class="title is-4 has-text-white">Хөгжүүлэгчийн мэдээлэл</h2>
        <p class="mb-2"><strong>Төслийн нэр:</strong> KinoSPA — Монголын киноны мэдээллийн сан</p>
        <p class="mb-2"><strong>Технологи:</strong> HTML5, Bulma CSS, Vanilla JavaScript (ES6 Modules, Hash Router)</p>
        <p class="mb-2"><strong>Оюутны код / И-мэйл:</strong> swe2461069@must.edu.mn</p>
      </div>
    </div>
  `;
}
