/* ==========================================================================
   BlueThread — homepage rendering
   ========================================================================== */
window.App = window.App || {};

(function () {
  "use strict";

  var I18n = App.I18n;
  var Data = App.Data;
  var Artwork = App.Artwork;
  var UI = App.Components;

  function renderHero() {
    var frame = document.querySelector("[data-hero-art]");
    if (!frame) {
      return;
    }
    frame.innerHTML = Artwork.render("dress", "#1E3A8A", "#E9EFFB");
    var secondary = document.querySelector("[data-hero-art-secondary]");
    if (secondary) {
      secondary.innerHTML = Artwork.render("jacket", "#4A6EA9", "#F2EFE8");
    }
    var tertiary = document.querySelector("[data-hero-art-tertiary]");
    if (tertiary) {
      tertiary.innerHTML = Artwork.render("tote", "#D8C6A8", "#F4F0E7");
    }
  }

  function renderCategories() {
    Data.CATEGORIES.forEach(function (category) {
      var holder = document.querySelector('[data-cat-art="' + category.id + '"]');
      if (holder) {
        holder.innerHTML = Artwork.render(category.art, category.color, category.bg);
      }
      var count = document.querySelector('[data-cat-count="' + category.id + '"]');
      if (count) {
        count.textContent = Data.byCategory(category.id).length + " " + I18n.t("common.styles");
      }
    });
  }

  function renderBannerArt() {
    var holder = document.querySelector("[data-banner-art]");
    if (holder) {
      holder.innerHTML = Artwork.render("hoodie", "#93C5FD", "#1E3A8A");
    }
  }

  function renderNewArrivals() {
    var grid = document.querySelector("[data-new-arrivals]");
    if (!grid) {
      return;
    }
    var products = Data.PRODUCTS.slice()
      .sort(function (a, b) {
        return b.added - a.added;
      })
      .slice(0, 4);
    grid.innerHTML = products.map(UI.productCard).join("");
  }

  function renderBestsellers() {
    var grid = document.querySelector("[data-bestsellers]");
    if (!grid) {
      return;
    }
    var products = Data.PRODUCTS.slice()
      .sort(function (a, b) {
        return b.reviews - a.reviews;
      })
      .slice(0, 4);
    grid.innerHTML = products.map(UI.productCard).join("");
  }

  function render() {
    renderHero();
    renderCategories();
    renderBannerArt();
    renderNewArrivals();
    renderBestsellers();
    if (App.UI) {
      App.UI.observeReveal(document);
    }
  }

  function init() {
    render();
    document.addEventListener("languagechange", render);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
