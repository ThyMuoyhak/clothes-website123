/* ==========================================================================
   BlueThread — shopping bag (localStorage), drawer and badges
   ========================================================================== */
window.App = window.App || {};

(function () {
  "use strict";

  var STORAGE_KEY = "bluethread.bag";
  var FREE_SHIPPING = 75;
  var MAX_QTY = 9;
  var items = [];
  var bound = false;

  function escapeHtml(value) {
    return App.Components.escapeHtml(value);
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      items = raw ? JSON.parse(raw) : [];
    } catch (error) {
      items = [];
    }
    if (!Array.isArray(items)) {
      items = [];
    }
    items = items.filter(function (item) {
      return item && App.Data.get(item.id);
    });
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      /* storage may be unavailable */
    }
  }

  function count() {
    return items.reduce(function (total, item) {
      return total + item.qty;
    }, 0);
  }

  function subtotal() {
    return items.reduce(function (total, item) {
      var product = App.Data.get(item.id);
      return product ? total + product.price * item.qty : total;
    }, 0);
  }

  function add(productId, size, color, qty) {
    var product = App.Data.get(productId);
    if (!product) {
      return;
    }
    var chosenSize = size || product.sizes[0];
    var chosenColor = color || product.colors[0];
    var amount = Math.max(1, Math.min(MAX_QTY, Number(qty) || 1));
    var existing = null;

    items.forEach(function (item) {
      if (item.id === productId && item.size === chosenSize && item.color === chosenColor) {
        existing = item;
      }
    });

    if (existing) {
      existing.qty = Math.min(MAX_QTY, existing.qty + amount);
    } else {
      items.push({ id: productId, size: chosenSize, color: chosenColor, qty: amount });
    }

    save();
    render();
    if (App.toast) {
      App.toast(App.I18n.t("cart.added"), "success");
    }
  }

  function removeAt(index) {
    if (index < 0 || index >= items.length) {
      return;
    }
    items.splice(index, 1);
    save();
    render();
    if (App.toast) {
      App.toast(App.I18n.t("cart.removed"), "success");
    }
  }

  function changeQty(index, delta) {
    var item = items[index];
    if (!item) {
      return;
    }
    item.qty = Math.max(1, Math.min(MAX_QTY, item.qty + delta));
    save();
    render();
  }

  function lineHtml(item, index) {
    var product = App.Data.get(item.id);
    if (!product) {
      return "";
    }
    var color = App.Data.color(item.color);
    var sizeLabel = item.size === "One Size" ? App.I18n.t("size.one") : item.size;
    var lineTotal = product.price * item.qty;
    var href = "./product-detail.html?id=" + encodeURIComponent(product.id);

    return (
      '<div class="flex gap-3.5 border-b border-slate-100 py-4">' +
      '<a href="' + href + '" class="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-50">' +
      '<span class="art block h-full w-full p-1">' +
      App.Artwork.photo({
        src: App.Data.image(product),
        alt: App.I18n.localize(product.name),
        art: product.art,
        color: color.hex,
        bg: product.bg,
        className: "rounded-lg"
      }) +
      "</span>" +
      "</a>" +
      '<div class="flex min-w-0 flex-1 flex-col">' +
      '<div class="flex items-start justify-between gap-2">' +
      '<a href="' + href + '" class="text-sm font-semibold leading-snug text-slate-900 hover:text-brand-700">' +
      escapeHtml(App.I18n.localize(product.name)) +
      "</a>" +
      '<button type="button" data-cart-remove="' + index + '" class="grid h-7 w-7 shrink-0 place-items-center rounded-full text-slate-400 transition hover:bg-rose-50 hover:text-rose-500" aria-label="' + escapeHtml(App.I18n.t("cart.remove")) + '">' +
      '<i class="fa-solid fa-xmark text-xs"></i>' +
      "</button>" +
      "</div>" +
      '<p class="mt-1 text-xs text-slate-500">' + escapeHtml(App.I18n.localize(color.name)) + " · " + escapeHtml(sizeLabel) + "</p>" +
      '<div class="mt-auto flex items-center justify-between pt-3">' +
      '<div class="inline-flex items-center rounded-full border border-slate-200">' +
      '<button type="button" data-cart-dec="' + index + '" class="grid h-8 w-8 place-items-center rounded-full text-slate-500 transition hover:text-brand-700" aria-label="' + escapeHtml(App.I18n.t("detail.quantity")) + '">' +
      '<i class="fa-solid fa-minus text-[10px]"></i>' +
      "</button>" +
      '<span class="w-7 text-center text-xs font-semibold text-slate-900">' + item.qty + "</span>" +
      '<button type="button" data-cart-inc="' + index + '" class="grid h-8 w-8 place-items-center rounded-full text-slate-500 transition hover:text-brand-700" aria-label="' + escapeHtml(App.I18n.t("detail.quantity")) + '">' +
      '<i class="fa-solid fa-plus text-[10px]"></i>' +
      "</button>" +
      "</div>" +
      '<p class="text-sm font-bold text-slate-900">' + App.Data.formatPrice(lineTotal) + "</p>" +
      "</div>" +
      "</div>" +
      "</div>"
    );
  }

  function render() {
    document.querySelectorAll("[data-cart-count]").forEach(function (el) {
      el.textContent = count();
    });

    var list = document.querySelector("[data-cart-items]");
    var empty = document.querySelector("[data-cart-empty]");
    var body = document.querySelector("[data-cart-body]");
    var footer = document.querySelector("[data-cart-footer]");
    var titleCount = document.querySelector("[data-cart-title-count]");
    var shippingText = document.querySelector("[data-cart-shipping-text]");
    var shippingBar = document.querySelector("[data-cart-shipping-bar]");
    var subtotalEl = document.querySelector("[data-cart-subtotal]");
    var hasItems = items.length > 0;

    if (titleCount) {
      titleCount.textContent = hasItems ? "(" + count() + ")" : "";
    }
    if (empty) {
      empty.classList.toggle("hidden", hasItems);
    }
    if (body) {
      body.classList.toggle("hidden", !hasItems);
    }
    if (footer) {
      footer.classList.toggle("hidden", !hasItems);
    }
    if (list) {
      list.innerHTML = items.map(lineHtml).join("");
    }
    if (subtotalEl) {
      subtotalEl.textContent = App.Data.formatPrice(subtotal());
    }
    if (shippingText) {
      var remaining = Math.max(0, FREE_SHIPPING - subtotal());
      shippingText.textContent = remaining > 0
        ? App.I18n.t("cart.freeProgress", { amount: App.Data.formatPrice(remaining) })
        : App.I18n.t("cart.freeDone");
    }
    if (shippingBar) {
      var pct = Math.min(100, (subtotal() / FREE_SHIPPING) * 100);
      shippingBar.style.width = pct + "%";
    }
  }

  function open() {
    var drawer = document.querySelector("[data-cart-drawer]");
    var overlay = document.querySelector("[data-cart-overlay]");
    if (!drawer) {
      return;
    }
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    if (overlay) {
      overlay.classList.add("is-open");
    }
    document.body.classList.add("is-locked");
  }

  function close() {
    var drawer = document.querySelector("[data-cart-drawer]");
    var overlay = document.querySelector("[data-cart-overlay]");
    if (drawer) {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
    }
    if (overlay) {
      overlay.classList.remove("is-open");
    }
    document.body.classList.remove("is-locked");
  }

  function bind() {
    if (bound) {
      return;
    }
    bound = true;

    document.addEventListener("click", function (event) {
      if (event.target.closest("[data-cart-toggle]")) {
        event.preventDefault();
        open();
        return;
      }
      if (event.target.closest("[data-cart-close]") || event.target.closest("[data-cart-overlay]")) {
        close();
        return;
      }

      var removeBtn = event.target.closest("[data-cart-remove]");
      if (removeBtn) {
        removeAt(Number(removeBtn.getAttribute("data-cart-remove")));
        return;
      }

      var decBtn = event.target.closest("[data-cart-dec]");
      if (decBtn) {
        changeQty(Number(decBtn.getAttribute("data-cart-dec")), -1);
        return;
      }

      var incBtn = event.target.closest("[data-cart-inc]");
      if (incBtn) {
        changeQty(Number(incBtn.getAttribute("data-cart-inc")), 1);
        return;
      }

      if (event.target.closest("[data-cart-checkout]")) {
        if (App.toast) {
          App.toast(App.I18n.t("cart.demo"), "success");
        }
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        close();
      }
    });

    document.addEventListener("languagechange", function () {
      render();
    });
  }

  function init() {
    load();
    bind();
    render();
  }

  App.Cart = {
    init: init,
    add: add,
    open: open,
    close: close,
    render: render,
    count: count,
    subtotal: subtotal,
    items: function () {
      return items.slice();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
