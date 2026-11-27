export function initNavigation() {
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector("#mobile-menu");
  const dropdownToggles = document.querySelectorAll(
    ".dropdown-toggle, .mobile-dropdown-toggle",
  );
  const desktopNav = document.querySelector(".desktop-nav");
  const mobileNav = document.querySelector(".mobile-nav");

  function setDropdown(toggle, isOpen) {
    toggle.setAttribute("aria-expanded", String(isOpen));
    const panel = document.getElementById(
      toggle.getAttribute("aria-controls"),
    );
    if (panel) panel.hidden = !isOpen;
  }

  function closeDropdowns(except) {
    dropdownToggles.forEach((toggle) => {
      if (toggle !== except) {
        setDropdown(toggle, false);
      }
    });
  }

  function closeMobileMenu(returnFocus = false) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    mobileMenu.hidden = true;
    closeDropdowns();
    if (returnFocus) menuToggle.focus();
  }

  menuToggle?.addEventListener("click", () => {
    const shouldOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(shouldOpen));
    menuToggle.setAttribute("aria-label", shouldOpen ? "Close menu" : "Open menu");
    mobileMenu.hidden = !shouldOpen;
    if (!shouldOpen) closeDropdowns();
  });

  dropdownToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const shouldOpen = toggle.getAttribute("aria-expanded") !== "true";
      closeDropdowns(toggle);
      setDropdown(toggle, shouldOpen);
    });
  });

  desktopNav?.querySelectorAll(".nav-item").forEach((item) => {
    const toggle = item.querySelector(".dropdown-toggle");
    if (!toggle) return;

    item.addEventListener("mouseenter", () => {
      closeDropdowns(toggle);
      setDropdown(toggle, true);
    });
    toggle.addEventListener("focus", () => {
      closeDropdowns(toggle);
      setDropdown(toggle, true);
    });
    item.addEventListener("mouseleave", () => setDropdown(toggle, false));
    item.addEventListener("focusout", (event) => {
      if (!item.contains(event.relatedTarget)) setDropdown(toggle, false);
    });
  });

  document
    .querySelectorAll(
      ".dropdown-menu a, .mobile-submenu a, .mobile-menu > ul > li > a",
    )
    .forEach((link) => {
      link.addEventListener("click", () => closeMobileMenu());
    });

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    if (!desktopNav?.contains(event.target)) {
      dropdownToggles.forEach((toggle) => {
        if (toggle.classList.contains("dropdown-toggle")) {
          setDropdown(toggle, false);
        }
      });
    }
    if (
      mobileMenu &&
      !mobileMenu.hidden &&
      !mobileMenu.contains(event.target) &&
      !mobileNav?.contains(event.target)
    ) {
      closeMobileMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      const menuWasOpen = Boolean(mobileMenu && !mobileMenu.hidden);
      const dropdownWasOpen = [...dropdownToggles].some(
        (toggle) => toggle.getAttribute("aria-expanded") === "true",
      );
      if (menuWasOpen || dropdownWasOpen) {
        closeMobileMenu(menuWasOpen);
        closeDropdowns();
      }
    }
  });

  window.matchMedia("(min-width: 1024px)").addEventListener("change", (event) => {
    if (event.matches) closeMobileMenu();
  });
}
