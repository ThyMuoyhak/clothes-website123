/* ==========================================================================
   BlueThread — shop page: filtering, sorting, searching, load more
   ========================================================================== */
window.App = window.App || {};

(function () {
  "use strict";

  var I18n = App.I18n;
  var Data = App.Data;
  var UI = App.Components;

  var MIN_PRICE = 20;
  var MAX_PRICE = 130;
  var PAGE_SIZE = 8;
  var SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL", "One Size"];

  var state = {
    category: "all",
    sizes: [],
    price: MAX_PRICE,
    sort: "featured",
    search: "",
    visible: PAGE_SIZE
  };

  function t(key, vars) {
    return I18n.t(key, vars);
  }

  function sizeLabel(size) {
    return size === "One Size" ? t("common.oneSize") : size;
  }

  function filtersHtml() {
    var categories = [{ id: "all", label: t("common.all") }].concat(
      Data.CATEGORIES.map(function (category) {
        return { id: category.id, label: t("cat." + category.id) };
      })
    );

    var categoryChips = categories
      .map(function (category) {
        var active = state.category === category.id ? " is-active" : "";
        return (
          '<button type="button" class="chip' + active + '" data-filter-category="' + category.id + '">' +
          UI.escapeHtml(category.label) +
          "</button>"
        );
      })
      .join("");

    var sizeChips = SIZE_ORDER.map(function (size) {
      var active = state.sizes.indexOf(size) > -1 ? " is-active" : "";
      return (
        '<button type="button" class="chip' + active + '" data-filter-size="' + size + '">' +
        UI.escapeHtml(sizeLabel(size)) +
        "</button>"
      );
    }).join("");

    return (
      '<div class="space-y-6">' +
      "<div>" +
      '<div class="flex items-center justify-between gap-3">' +
      '<h3 class="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">' + UI.escapeHtml(t("shop.category")) + "</h3>" +
      '<button type="button" data-clear-filters class="text-xs font-semibold text-brand-700 transition hover:text-brand-900">' + UI.escapeHtml(t("shop.clear")) + "</button>" +
      "</div>" +
      '<div class="mt-3 flex flex-wrap gap-2">' + categoryChips + "</div>" +
      "</div>" +
      '<div class="h-px bg-slate-100"></div>' +
      "<div>" +
      '<h3 class="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">' + UI.escapeHtml(t("shop.size")) + "</h3>" +
      '<div class="mt-3 flex flex-wrap gap-2">' + sizeChips + "</div>" +
      "</div>" +
      '<div class="h-px bg-slate-100"></div>' +
      "<div>" +
      '<div class="flex items-center justify-between gap-3">' +
      '<h3 class="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">' + UI.escapeHtml(t("shop.price")) + "</h3>" +
      '<span class="text-xs font-semibold text-slate-700" data-price-value>' + Data.formatPrice(state.price) + "</span>" +
      "</div>" +
      '<input type="range" min="' + MIN_PRICE + '" max="' + MAX_PRICE + '" step="5" value="' + state.price + '" data-filter-price class="mt-4 w-full" aria-label="' + UI.escapeHtml(t("shop.maxPrice")) + '">' +
      '<div class="mt-1 flex items-center justify-between text-[11px] text-slate-400">' +
      "<span>" + Data.formatPrice(MIN_PRICE) + "</span>" +
      "<span>" + Data.formatPrice(MAX_PRICE) + "</span>" +
      "</div>" +
      "</div>" +
      "</div>"
    );
  }

  function matches(product) {
    if (state.category !== "all" && product.category !== state.category) {
      return false;
    }
    if (state.sizes.length) {
      var hasSize = state.sizes.some(function (size) {
        return product.sizes.indexOf(size) > -1;
      });
      if (!hasSize) {
        return false;
      }
    }
    if (product.price > state.price) {
      return false;
    }
    if (state.search) {
      var haystack = [
        product.name.en,
        product.name.km,
        product.name.zh,
        product.summary.en,
        product.summary.km,
        product.summary.zh,
        product.category
      ]
        .join(" ")
        .toLowerCase();
      if (haystack.indexOf(state.search.toLowerCase()) === -1) {
        return false;
      }
    }
    return true;
  }

  function sortProducts(products) {
    var list = products.slice();
    if (state.sort === "priceAsc") {
      list.sort(function (a, b) {
        return a.price - b.price;
      });
    } else if (state.sort === "priceDesc") {
      list.sort(function (a, b) {
        return b.price - a.price;
      });
    } else if (state.sort === "newest") {
      list.sort(function (a, b) {
        return b.added - a.added;
      });
    } else if (state.sort === "rating") {
      list.sort(function (a, b) {
        return b.rating - a.rating || b.reviews - a.reviews;
      });
    }
    return list;
  }

  function filtered() {
    return sortProducts(Data.PRODUCTS.filter(matches));
  }

  function activeFilterCount() {
    var count = state.sizes.length;
    if (state.category !== "all") {
      count += 1;
    }
    if (state.price < MAX_PRICE) {
      count += 1;
    }
    return count;
  }

  function syncPriceUI() {
    document.querySelectorAll("[data-filter-price]").forEach(function (input) {
      input.value = state.price;
    });
    document.querySelectorAll("[data-price-value]").forEach(function (label) {
      label.textContent = Data.formatPrice(state.price);
    });
  }

  function updateToolbar(total) {
    var badge = document.querySelector("[data-filter-count]");
    if (badge) {
      var count = activeFilterCount();
      badge.textContent = count;
      badge.classList.toggle("hidden", count === 0);
    }
    var applyLabel = document.querySelector("[data-filter-apply-label]");
    if (applyLabel) {
      applyLabel.textContent = t("shop.apply", { count: total });
    }
  }

  function renderGrid() {
    var grid = document.querySelector("[data-product-grid]");
    if (!grid) {
      return;
    }

    var list = filtered();
    var shown = list.slice(0, state.visible);

    grid.innerHTML = shown.length
      ? shown.map(UI.productCard).join("")
      : UI.emptyState("shop.noResults", "shop.noResultsDesc", "shop.reset");

    var results = document.querySelector("[data-results-count]");
    if (results) {
      results.textContent = t("shop.showing", { shown: shown.length, total: list.length });
    }

    var more = document.querySelector("[data-load-more]");
    if (more) {
      var hasMore = list.length > shown.length;
      more.classList.toggle("hidden", !hasMore);
      var label = more.querySelector("[data-load-more-label]");
      if (label) {
        label.textContent = t("shop.loadMore");
      }
    }

    updateToolbar(list.length);

    if (App.UI) {
      App.UI.observeReveal(grid);
    }
  }

  function renderFilters() {
    document.querySelectorAll("[data-filters-desktop], [data-filters-mobile]").forEach(function (holder) {
      holder.innerHTML = filtersHtml();
    });
  }

  function renderAll() {
    renderFilters();
    syncPriceUI();
    renderGrid();
  }

  function openFilters() {
    var drawer = document.querySelector("[data-filter-drawer]");
    var overlay = document.querySelector("[data-filter-overlay]");
    if (!drawer) {
      return;
    }
    drawer.classList.add("is-open");
    if (overlay) {
      overlay.classList.add("is-open");
    }
    document.body.classList.add("is-locked");
  }

  function closeFilters() {
    var drawer = document.querySelector("[data-filter-drawer]");
    var overlay = document.querySelector("[data-filter-overlay]");
    if (drawer) {
      drawer.classList.remove("is-open");
    }
    if (overlay) {
      overlay.classList.remove("is-open");
    }
    if (!document.querySelector("[data-cart-drawer].is-open")) {
      document.body.classList.remove("is-locked");
    }
  }

  function resetFilters() {
    state.category = "all";
    state.sizes = [];
    state.price = MAX_PRICE;
    state.search = "";
    state.visible = PAGE_SIZE;
    var search = document.querySelector("[data-shop-search]");
    if (search) {
      search.value = "";
    }
    renderAll();
  }

  function bind() {
    document.addEventListener("click", function (event) {
      var categoryBtn = event.target.closest("[data-filter-category]");
      if (categoryBtn) {
        state.category = categoryBtn.getAttribute("data-filter-category");
        state.visible = PAGE_SIZE;
        renderFilters();
        syncPriceUI();
        renderGrid();
        return;
      }

      var sizeBtn = event.target.closest("[data-filter-size]");
      if (sizeBtn) {
        var size = sizeBtn.getAttribute("data-filter-size");
        var index = state.sizes.indexOf(size);
        if (index > -1) {
          state.sizes.splice(index, 1);
        } else {
          state.sizes.push(size);
        }
        state.visible = PAGE_SIZE;
        renderFilters();
        syncPriceUI();
        renderGrid();
        return;
      }

      if (event.target.closest("[data-clear-filters]") || event.target.closest("[data-reset-filters]")) {
        resetFilters();
        return;
      }

      if (event.target.closest("[data-load-more]")) {
        state.visible += 4;
        renderGrid();
        return;
      }

      if (event.target.closest("[data-filter-open]")) {
        openFilters();
        return;
      }

      if (
        event.target.closest("[data-filter-close]") ||
        event.target.closest("[data-filter-overlay]") ||
        event.target.closest("[data-filter-apply]")
      ) {
        closeFilters();
      }
    });

    document.addEventListener("input", function (event) {
      if (event.target.matches("[data-filter-price]")) {
        state.price = Number(event.target.value);
        state.visible = PAGE_SIZE;
        syncPriceUI();
        renderGrid();
        return;
      }

      if (event.target.matches("[data-shop-search]")) {
        var input = event.target;
        window.clearTimeout(input._searchTimer);
        input._searchTimer = window.setTimeout(function () {
          state.search = input.value.trim();
          state.visible = PAGE_SIZE;
          renderGrid();
        }, 140);
      }
    });

    document.addEventListener("change", function (event) {
      if (event.target.matches("[data-sort]")) {
        state.sort = event.target.value;
        state.visible = PAGE_SIZE;
        renderGrid();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeFilters();
      }
    });

    document.addEventListener("languagechange", renderAll);
  }

  function init() {
    var params = new URLSearchParams(window.location.search);
    var category = params.get("category");
    var search = params.get("q");

    if (
      category &&
      (category === "all" ||
        Data.CATEGORIES.some(function (item) {
          return item.id === category;
        }))
    ) {
      state.category = category;
    }

    if (search) {
      state.search = search;
      var input = document.querySelector("[data-shop-search]");
      if (input) {
        input.value = search;
      }
    }

    var sortSelect = document.querySelector("[data-sort]");
    if (sortSelect && sortSelect.value) {
      state.sort = sortSelect.value;
    }

    renderAll();
    bind();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
