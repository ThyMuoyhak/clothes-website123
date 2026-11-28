/* ==========================================================================
   BlueThread — product detail page
   ========================================================================== */
window.App = window.App || {};

(function () {
  "use strict";

  var I18n = App.I18n;
  var Data = App.Data;
  var Artwork = App.Artwork;
  var UI = App.Components;

  var SIZE_TABLE = [
    { size: "XS", chest: "86–89", waist: "68–71", length: "66" },
    { size: "S", chest: "90–94", waist: "72–76", length: "68" },
    { size: "M", chest: "95–99", waist: "77–81", length: "70" },
    { size: "L", chest: "100–105", waist: "82–87", length: "72" },
    { size: "XL", chest: "106–111", waist: "88–93", length: "74" },
    { size: "XXL", chest: "112–117", waist: "94–99", length: "76" }
  ];

  var state = { product: null, color: null, size: null, qty: 1 };

  function t(key, vars) {
    return I18n.t(key, vars);
  }

  function el(selector) {
    return document.querySelector(selector);
  }

  function sizeLabel(size) {
    return size === "One Size" ? t("size.one") : size;
  }

  function sku() {
    if (!state.product) {
      return "";
    }
    return (
      "BT-" +
      state.product.id.toUpperCase() +
      "-" +
      String(state.color).toUpperCase() +
      "-" +
      String(state.size).toUpperCase()
    );
  }

  function renderGallery() {
    var main = el("[data-detail-gallery]");
    var thumbs = el("[data-detail-thumbs]");
    if (!main || !state.product) {
      return;
    }

    var active = Data.color(state.color);
    main.innerHTML = Artwork.photo({
      src: Data.image(state.product),
      alt: I18n.localize(state.product.name),
      art: state.product.art,
      color: active.hex,
      bg: state.product.bg,
      loading: "eager"
    });

    if (thumbs) {
      thumbs.innerHTML = state.product.colors
        .map(function (key) {
          var color = Data.color(key);
          var activeClass = key === state.color ? " ring-2 ring-brand-600" : " ring-1 ring-slate-200";
          return (
            '<button type="button" data-detail-color="' + key + '" class="overflow-hidden rounded-xl bg-slate-50' + activeClass + '" aria-label="' + UI.escapeHtml(I18n.localize(color.name)) + '">' +
            '<span class="art block h-20 w-16 p-1 sm:h-24 sm:w-20">' + Artwork.render(state.product.art, color.hex, state.product.bg) + "</span>" +
            "</button>"
          );
        })
        .join("");
    }
  }

  function renderSwatches() {
    var holder = el("[data-detail-colors]");
    var label = el("[data-color-name]");
    if (!holder || !state.product) {
      return;
    }

    holder.innerHTML = state.product.colors
      .map(function (key) {
        var color = Data.color(key);
        var active = key === state.color ? " is-active" : "";
        return (
          '<button type="button" class="swatch' + active + '" data-detail-color="' + key + '" style="background-color:' + color.hex + '" aria-label="' + UI.escapeHtml(I18n.localize(color.name)) + '"></button>'
        );
      })
      .join("");

    if (label) {
      label.textContent = I18n.localize(Data.color(state.color).name);
    }
  }

  function renderSizes() {
    var holder = el("[data-detail-sizes]");
    if (!holder || !state.product) {
      return;
    }
    holder.innerHTML = state.product.sizes
      .map(function (size) {
        var active = size === state.size ? " is-active" : "";
        return (
          '<button type="button" class="size-chip' + active + '" data-detail-size="' + size + '" aria-pressed="' + (size === state.size) + '">' +
          UI.escapeHtml(sizeLabel(size)) +
          "</button>"
        );
      })
      .join("");
  }

  function renderQty() {
    var value = el("[data-qty-value]");
    if (value) {
      value.textContent = state.qty;
    }
  }

  function renderInfo() {
    var product = state.product;
    if (!product) {
      return;
    }
    var category = el("[data-detail-category]");
    var name = el("[data-detail-name]");
    var crumb = el("[data-detail-crumb]");
    var rating = el("[data-detail-rating]");
    var price = el("[data-detail-price]");
    var summary = el("[data-detail-summary]");
    var bullets = el("[data-detail-bullets]");
    var skuEl = el("[data-detail-sku]");

    if (category) {
      category.textContent = t("cat." + product.category);
    }
    if (name) {
      name.textContent = I18n.localize(product.name);
    }
    if (crumb) {
      crumb.textContent = I18n.localize(product.name);
    }
    if (rating) {
      rating.innerHTML =
        UI.ratingHtml(product) +
        '<span class="ml-2 text-xs text-slate-400">' +
        UI.escapeHtml(t("detail.reviews", { count: product.reviews })) +
        "</span>";
    }
    if (price) {
      price.innerHTML =
        UI.priceHtml(product) +
        (product.compareAt
          ? '<span class="ml-2 rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-rose-600">-' +
            Math.round((1 - product.price / product.compareAt) * 100) +
            "%</span>"
          : "");
    }
    if (summary) {
      summary.textContent = I18n.localize(product.summary);
    }
    if (bullets) {
      bullets.innerHTML = product.bullets
        .map(function (key) {
          return (
            '<li class="flex items-start gap-2.5 text-sm text-slate-600">' +
            '<i class="fa-solid fa-check mt-1 text-[11px] text-brand-600"></i>' +
            "<span>" + UI.escapeHtml(t(key)) + "</span>" +
            "</li>"
          );
        })
        .join("");
    }
    if (skuEl) {
      skuEl.textContent = sku();
    }

    var desc = el("[data-detail-description]");
    if (desc) {
      desc.textContent = I18n.localize(product.description);
    }

    var highlights = el("[data-detail-highlights]");
    if (highlights) {
      highlights.innerHTML = product.bullets
        .map(function (key) {
          return (
            '<li class="flex items-start gap-2.5">' +
            '<i class="fa-solid fa-check mt-1 text-[11px] text-brand-600"></i>' +
            "<span>" + UI.escapeHtml(t(key)) + "</span>" +
            "</li>"
          );
        })
        .join("");
    }

    var secondary = el("[data-detail-bullets-secondary]");
    if (secondary) {
      secondary.innerHTML = product.bullets
        .map(function (key) {
          return (
            '<li class="flex items-start gap-2.5">' +
            '<i class="fa-solid fa-check mt-1 text-[11px] text-brand-600"></i>' +
            "<span>" + UI.escapeHtml(t(key)) + "</span>" +
            "</li>"
          );
        })
        .join("");
    }

    document.title = I18n.localize(product.name) + " — BlueThread";
  }

  function renderRelated() {
    var grid = el("[data-related]");
    if (!grid || !state.product) {
      return;
    }
    var current = state.product;
    var sameCategory = Data.PRODUCTS.filter(function (product) {
      return product.category === current.category && product.id !== current.id;
    });
    var others = Data.PRODUCTS.filter(function (product) {
      return product.category !== current.category && product.id !== current.id;
    });
    var related = sameCategory.concat(others).slice(0, 4);
    grid.innerHTML = related.map(UI.productCard).join("");
    if (App.UI) {
      App.UI.observeReveal(grid);
    }
  }

  function renderSizeGuide() {
    var body = el("[data-size-guide-body]");
    if (!body || !state.product) {
      return;
    }
    var rows =
      state.product.sizes.indexOf("One Size") > -1
        ? [{ size: t("size.one"), chest: "–", waist: "–", length: "–" }]
        : SIZE_TABLE.filter(function (row) {
            return state.product.sizes.indexOf(row.size) > -1;
          });

    body.innerHTML =
      '<table class="w-full text-left text-sm">' +
      '<thead class="text-[11px] uppercase tracking-wider text-slate-400"><tr>' +
      '<th class="pb-3 font-semibold">' + UI.escapeHtml(t("detail.colSize")) + "</th>" +
      '<th class="pb-3 font-semibold">' + UI.escapeHtml(t("detail.colChest")) + "</th>" +
      '<th class="pb-3 font-semibold">' + UI.escapeHtml(t("detail.colWaist")) + "</th>" +
      '<th class="pb-3 font-semibold">' + UI.escapeHtml(t("detail.colLength")) + "</th>" +
      "</tr></thead>" +
      '<tbody class="divide-y divide-slate-100 text-slate-600">' +
      rows
        .map(function (row) {
          return (
            "<tr>" +
            '<td class="py-3 font-semibold text-slate-900">' + row.size + "</td>" +
            '<td class="py-3">' + row.chest + "</td>" +
            '<td class="py-3">' + row.waist + "</td>" +
            '<td class="py-3">' + row.length + "</td>" +
            "</tr>"
          );
        })
        .join("") +
      "</tbody></table>";
  }

  function render() {
    if (!state.product) {
      return;
    }
    renderGallery();
    renderSwatches();
    renderSizes();
    renderInfo();
    renderRelated();
    renderSizeGuide();
    renderQty();
  }

  function switchTab(name) {
    document.querySelectorAll("[data-tab]").forEach(function (button) {
      var isActive = button.getAttribute("data-tab") === name;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", isActive ? "true" : "false");
    });
    document.querySelectorAll("[data-tab-panel]").forEach(function (panel) {
      panel.classList.toggle("hidden", panel.getAttribute("data-tab-panel") !== name);
    });
  }

  function openSizeGuide() {
    var modal = el("[data-size-guide-modal]");
    if (modal) {
      modal.classList.remove("hidden");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-locked");
    }
  }

  function closeSizeGuide() {
    var modal = el("[data-size-guide-modal]");
    if (modal) {
      modal.classList.add("hidden");
      modal.setAttribute("aria-hidden", "true");
      if (!document.querySelector("[data-cart-drawer].is-open")) {
        document.body.classList.remove("is-locked");
      }
    }
  }

  function bind() {
    document.addEventListener("click", function (event) {
      var colorBtn = event.target.closest("[data-detail-color]");
      if (colorBtn && state.product && state.product.colors.indexOf(colorBtn.getAttribute("data-detail-color")) > -1) {
        state.color = colorBtn.getAttribute("data-detail-color");
        renderGallery();
        renderSwatches();
        renderInfo();
        return;
      }

      var sizeBtn = event.target.closest("[data-detail-size]");
      if (sizeBtn && state.product && state.product.sizes.indexOf(sizeBtn.getAttribute("data-detail-size")) > -1) {
        state.size = sizeBtn.getAttribute("data-detail-size");
        renderSizes();
        renderInfo();
        return;
      }

      if (event.target.closest("[data-qty-inc]")) {
        state.qty = Math.min(9, state.qty + 1);
        renderQty();
        return;
      }

      if (event.target.closest("[data-qty-dec]")) {
        state.qty = Math.max(1, state.qty - 1);
        renderQty();
        return;
      }

      if (event.target.closest("[data-add-to-bag]")) {
        if (state.product) {
          App.Cart.add(state.product.id, state.size, state.color, state.qty);
        }
        return;
      }

      var wishlist = event.target.closest("[data-wishlist]");
      if (wishlist) {
        wishlist.classList.toggle("is-active");
        var icon = wishlist.querySelector("i");
        if (icon) {
          icon.classList.toggle("fa-regular");
          icon.classList.toggle("fa-solid");
          icon.classList.toggle("text-rose-500");
        }
        App.toast(t("detail.wishlistSaved"), "success");
        return;
      }

      var tab = event.target.closest("[data-tab]");
      if (tab) {
        switchTab(tab.getAttribute("data-tab"));
        return;
      }

      if (event.target.closest("[data-size-guide-open]")) {
        openSizeGuide();
        return;
      }

      if (event.target.closest("[data-size-guide-close]") || event.target.closest("[data-size-guide-overlay]")) {
        closeSizeGuide();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeSizeGuide();
      }
    });

    document.addEventListener("languagechange", render);
  }

  function init() {
    var params = new URLSearchParams(window.location.search);
    var id = params.get("id") || "p1";
    var product = Data.get(id);
    var main = el("[data-detail-main]");
    var notFound = el("[data-detail-notfound]");

    if (!product) {
      if (main) {
        main.classList.add("hidden");
      }
      if (notFound) {
        notFound.classList.remove("hidden");
      }
      return;
    }

    state.product = product;
    state.color = product.colors[0];
    state.size = product.sizes[0];
    state.qty = 1;

    if (notFound) {
      notFound.classList.add("hidden");
    }

    render();
    bind();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
