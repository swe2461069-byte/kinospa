export function bindSidebar() {
  const closeSidebarBtn = document.getElementById("closeSidebar");
  const sidebar = document.getElementById("docsSidebar");
  const overlay = document.getElementById("sidebarOverlay");

  function closeSidebar() {
    if (!sidebar || !overlay) return;
    sidebar.classList.remove("is-open");
    overlay.classList.remove("is-active");
  }

  closeSidebarBtn?.addEventListener("click", closeSidebar);
  overlay?.addEventListener("click", closeSidebar);
}

export function bindMenuListToggle() {
  document.querySelectorAll(".app-toggle-sublist").forEach((toggle) => {
    toggle.addEventListener("click", (event) => {
      event.preventDefault();
      const li = toggle.closest("li");
      const sublist = li?.querySelector(".app-sublist");
      if (!sublist) return;
      sublist.classList.toggle("is-hidden");
      li.classList.toggle("is-active");
    });
  });
}
