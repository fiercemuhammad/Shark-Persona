// Shark Persona — Shared Header & Mobile Navigation Controller

(function () {
  function init() {
    const header = document.querySelector(".site-header");
    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("siteNav");

    if (header) {
      const updateHeader = () => {
        header.classList.toggle("site-header--scrolled", window.scrollY > 24);
      };
      updateHeader();
      window.addEventListener("scroll", updateHeader, { passive: true });
    }

    if (!toggle || !nav) return;

    function closeNav() {
      nav.classList.remove("site-nav--open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    }

    function openNav() {
      nav.classList.add("site-nav--open");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("nav-open");
    }

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      if (nav.classList.contains("site-nav--open")) {
        closeNav();
      } else {
        openNav();
      }
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("click", (e) => {
      if (nav.classList.contains("site-nav--open") && !nav.contains(e.target) && !toggle.contains(e.target)) {
        closeNav();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("site-nav--open")) {
        closeNav();
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) closeNav();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
