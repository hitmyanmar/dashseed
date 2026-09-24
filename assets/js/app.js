// Shared sidebar and account dropdown interactions. Loaded after the page HTML.
(function () {
  const panel = document.getElementById("mobileSidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  const openBtn = document.getElementById("openSidebar");
  const closeBtn = document.getElementById("closeSidebar");
  const accountMenus = document.querySelectorAll("[data-account-menu]");
  function openMenu() {
    panel.classList.remove("-translate-x-full");
    backdrop.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  }
  function closeMenu() {
    accountMenus.forEach((menu) => {
      menu.open = false;
    });
    panel.classList.add("-translate-x-full");
    backdrop.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }
  openBtn?.addEventListener("click", openMenu);
  closeBtn?.addEventListener("click", closeMenu);
  backdrop?.addEventListener("click", closeMenu);
  // Dismiss the account dropdown after an outside click or action selection.
  document.addEventListener("click", (event) => {
    accountMenus.forEach((menu) => {
      if (!menu.contains(event.target)) {
        menu.open = false;
      } else if (event.target.closest("button")) {
        menu.open = false;
        menu.querySelector("summary").focus();
      }
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const openAccountMenu = [...accountMenus].find((menu) => menu.open);
    if (openAccountMenu) {
      openAccountMenu.open = false;
      openAccountMenu.querySelector("summary").focus();
      return;
    }
    closeMenu();
  });
})();
