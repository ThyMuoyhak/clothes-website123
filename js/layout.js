/* ==========================================================================
   BlueThread — site chrome: navigation, language switcher, toasts, reveals
   ========================================================================== */
window.App = window.App || {};

(function () {
  "use strict";

  var revealObserver = null;

  function escapeHtml(value) {
    return String(value === undefined || value === null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function toast(message, type) {
    var stack = document.getElementById("toast-stack");
    if (!stack || !message) {
      return;
    }
    var tone = type === "error" ? "error" : "success";
    var icon = tone === "error" ? "fa-circle-exclamation" : "fa-circle-check";
    var el = document.createElement("div");
    el.className = "toast toast-" + tone;
    el.setAttribute("role", "status");
    el.innerHTML =
      '<i class="fa-solid ' + icon + ' mt-0.5"></i>' +
      '<p class="flex-1 leading-relaxed">' + escapeHtml(message) + "</p>";
    stack.appendChild(el);

    window.setTimeout(function () {
      el.classList.add("is-leaving");
      window.setTimeout(function () {
        if (el.parentNode) {
          el.parentNode.removeChild(el);
        }
      }, 260);
    }, 3200);
  }

  function observeReveal(root) {
    var scope = root || document;
    scope.querySelectorAll("[data-reveal]:not(.is-visible)").forEach(function (node) {
      if (revealObserver) {
        revealObserver.observe(node);
      } else {
        node.classList.add("is-visible");
      }
    });
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim());
  }

  function setupReveals() {
    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
      );
    }
    observeReveal(document);
  }

  function setupMobileMenu() {
    var panel = document.querySelector("[data-mobile-panel]");
    var overlay = document.querySelector("[data-mobile-overlay]");
    if (!panel) {
      return;
    }

    function openMenu() {
      panel.classList.add("is-open");
      panel.setAttribute("aria-hidden", "false");
      if (overlay) {
        overlay.classList.add("is-open");
      }
      document.body.classList.add("is-locked");
    }

    function closeMenu() {
      panel.classList.remove("is-open");
      panel.setAttribute("aria-hidden", "true");
      if (overlay) {
        overlay.classList.remove("is-open");
      }
      if (!document.querySelector("[data-cart-drawer].is-open")) {
        document.body.classList.remove("is-locked");
      }
    }

    document.addEventListener("click", function (event) {
      if (event.target.closest("[data-menu-open]")) {
        event.preventDefault();
        openMenu();
        return;
      }
      if (event.target.closest("[data-menu-close]") || event.target.closest("[data-mobile-overlay]")) {
        closeMenu();
        return;
      }
      if (event.target.closest("[data-mobile-panel] a")) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  function setupLanguageMenu() {
    var toggle = document.querySelector("[data-lang-toggle]");
    var menu = document.querySelector("[data-lang-menu]");
    if (!toggle || !menu) {
      return;
    }

    function closeMenu() {
      menu.classList.add("hidden");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function (event) {
      event.stopPropagation();
      var isHidden = menu.classList.toggle("hidden");
      toggle.setAttribute("aria-expanded", isHidden ? "false" : "true");
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest("[data-lang-menu]") && !event.target.closest("[data-lang-toggle]")) {
        closeMenu();
      }
      var option = event.target.closest("[data-lang-option]");
      if (option) {
        App.I18n.setLang(option.getAttribute("data-lang-option"));
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  function setupHeader() {
    var header = document.getElementById("site-header");
    if (!header) {
      return;
    }
    function onScroll() {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function setupNavState() {
    var page = document.body.getAttribute("data-page");
    if (!page) {
      return;
    }
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      var isActive = link.getAttribute("data-nav") === page;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function setupQuickAdd() {
    document.addEventListener("click", function (event) {
      var button = event.target.closest("[data-quick-add]");
      if (!button) {
        return;
      }
      event.preventDefault();
      App.Cart.add(button.getAttribute("data-quick-add"));
    });
  }

  function setupNewsletter() {
    document.addEventListener("submit", function (event) {
      var form = event.target.closest("[data-newsletter-form]");
      if (!form) {
        return;
      }
      event.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var value = input ? input.value : "";
      if (!isValidEmail(value)) {
        toast(App.I18n.t("news.error"), "error");
        if (input) {
          input.classList.add("is-invalid");
          input.focus();
        }
        return;
      }
      if (input) {
        input.classList.remove("is-invalid");
      }
      form.reset();
      toast(App.I18n.t("news.success"), "success");
    });

    document.addEventListener("input", function (event) {
      if (event.target.matches("[data-newsletter-form] input[type='email']")) {
        event.target.classList.remove("is-invalid");
      }
    });
  }

  function setupYear() {
    var year = String(new Date().getFullYear());
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = year;
    });
  }

  function init() {
    setupReveals();
    setupMobileMenu();
    setupLanguageMenu();
    setupHeader();
    setupNavState();
    setupQuickAdd();
    setupNewsletter();
    setupYear();
  }

  App.toast = toast;
  App.UI = {
    toast: toast,
    observeReveal: observeReveal,
    isValidEmail: isValidEmail
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
