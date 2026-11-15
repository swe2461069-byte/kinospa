export function initRouter(routes) {
  function renderRoute() {
    const hash = window.location.hash || "#/overview";
    const page = routes[hash] || routes["#/overview"];
    page();
  }
  window.addEventListener("hashchange", renderRoute);
  renderRoute();
}
