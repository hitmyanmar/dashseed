// Shared sidebar and account dropdown interactions. Loaded after the page HTML.
(function () {
  const panel = document.getElementById("mobileSidebar");
  const desktopSidebar = document.getElementById("desktopSidebar");
  const pageWrapper = document.getElementById("pageWrapper");
  const backdrop = document.getElementById("sidebarBackdrop");
  const toggleBtn = document.getElementById("openSidebar");
  const closeBtn = document.getElementById("closeSidebar");
  const accountMenus = document.querySelectorAll("[data-account-menu]");
  // Match Tailwind's default lg breakpoint. State lasts only for this page.
  const desktopScreen = window.matchMedia("(min-width: 64rem)");
  let desktopOpen = true;
  let mobileOpen = false;
  let sidebarHadFocus = false;

  // CSS may hide a focused sidebar before the breakpoint listener runs.
  function trackSidebarFocus(event) {
    sidebarHadFocus = desktopSidebar.contains(event.target) || panel.contains(event.target);
  }
  document.addEventListener("focusin", trackSidebarFocus);
  document.addEventListener("pointerdown", trackSidebarFocus);

  function closeAccountMenus() {
    accountMenus.forEach((menu) => {
      menu.open = false;
    });
  }

  function updateSidebar() {
    const isDesktop = desktopScreen.matches;
    const mobileVisible = !isDesktop && mobileOpen;

    desktopSidebar.classList.toggle("lg:flex", desktopOpen);
    desktopSidebar.inert = !isDesktop || !desktopOpen;
    pageWrapper.classList.toggle("lg:pl-64", desktopOpen);
    pageWrapper.inert = mobileVisible;
    panel.classList.toggle("-translate-x-full", !mobileVisible);
    panel.inert = !mobileVisible;
    panel.setAttribute("aria-hidden", String(!mobileVisible));
    backdrop.classList.toggle("hidden", !mobileVisible);
    document.body.classList.toggle("overflow-hidden", mobileVisible);
    toggleBtn.setAttribute("aria-controls", isDesktop ? desktopSidebar.id : panel.id);
    toggleBtn.setAttribute("aria-expanded", String(isDesktop ? desktopOpen : mobileOpen));
  }

  function closeMobileMenu() {
    mobileOpen = false;
    closeAccountMenus();
    updateSidebar();
    toggleBtn.focus();
  }

  toggleBtn.addEventListener("click", () => {
    closeAccountMenus();
    if (desktopScreen.matches) {
      desktopOpen = !desktopOpen;
      updateSidebar();
    } else if (mobileOpen) {
      closeMobileMenu();
    } else {
      mobileOpen = true;
      updateSidebar();
      closeBtn.focus();
    }
  });
  closeBtn.addEventListener("click", closeMobileMenu);
  backdrop.addEventListener("click", closeMobileMenu);

  desktopScreen.addEventListener("change", () => {
    const restoreFocus = sidebarHadFocus;
    mobileOpen = false;
    closeAccountMenus();
    updateSidebar();
    if (restoreFocus) toggleBtn.focus();
  });

  updateSidebar();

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
    // Keep keyboard navigation inside the open mobile drawer.
    if (event.key === "Tab" && !desktopScreen.matches && mobileOpen) {
      const items = [...panel.querySelectorAll("a[href], button, summary")].filter(
        (item) => !item.disabled && item.checkVisibility({ visibilityProperty: true })
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    if (event.key !== "Escape") return;
    const openAccountMenu = [...accountMenus].find((menu) => menu.open);
    if (openAccountMenu) {
      openAccountMenu.open = false;
      openAccountMenu.querySelector("summary").focus();
      return;
    }
    if (!desktopScreen.matches && mobileOpen) closeMobileMenu();
  });
})();
