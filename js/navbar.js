export function renderNavbar() {
  document.getElementById("navbar").innerHTML = `
    <nav class="navbar is-dark px-5 py-2" style="border-bottom: 1px solid #363636;">
      <div class="navbar-brand">
        <a class="navbar-item has-text-weight-bold is-size-5 has-text-white" href="#/overview">
          <span class="icon has-text-warning mr-2"><i class="fas fa-film"></i></span>
          KINO SPA — МОНГОЛ КИНОНЫ САН
        </a>
      </div>
      <div class="navbar-menu is-active has-background-dark">
        <div class="navbar-end">
          <a class="navbar-item has-text-light" href="#/overview">
            <span class="icon has-text-warning mr-1"><i class="fas fa-home"></i></span>
            <span>Тойм</span>
          </a>
          <a class="navbar-item has-text-light" href="#/search">
            <span class="icon has-text-success mr-1"><i class="fas fa-search"></i></span>
            <span>Кино хайх</span>
          </a>
          <a class="navbar-item has-text-light" href="#/calculator">
            <span class="icon has-text-info mr-1"><i class="fas fa-ticket-alt"></i></span>
            <span>Тасалбар тооцоолуур</span>
          </a>
          <a class="navbar-item has-text-light" href="#/contact">
            <span class="icon has-text-danger mr-1"><i class="fas fa-envelope"></i></span>
            <span>Холбоо барих</span>
          </a>
        </div>
      </div>
    </nav>
  `;
}
