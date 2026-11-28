/* ==========================================================================
   BlueThread — shared UI builders used by the home, shop and detail pages
   ========================================================================== */
window.App = window.App || {};

(function () {
  "use strict";

  var I18n = App.I18n;
  var Data = App.Data;
  var Artwork = App.Artwork;

  function escapeHtml(value) {
    return String(value === undefined || value === null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function badgeHtml(product) {
    if (!product.badge) {
      return "";
    }
    var map = {
      new: { key: "badge.new", cls: "bg-brand-600 text-white" },
      sale: { key: "badge.sale", cls: "bg-rose-500 text-white" },
      best: { key: "badge.best", cls: "bg-slate-900 text-white" }
    };
    var item = map[product.badge];
    if (!item) {
      return "";
    }
    return (
      '<span class="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ' +
      item.cls +
      '">' +
      escapeHtml(I18n.t(item.key)) +
      "</span>"
    );
  }

  function categoryLabel(product) {
    return I18n.t("cat." + product.category);
  }

  function ratingHtml(product, extraClass) {
    return (
      '<div class="flex items-center gap-1.5 text-xs text-slate-500 ' +
      (extraClass || "") +
      '">' +
      '<i class="fa-solid fa-star text-[11px] text-amber-400"></i>' +
      '<span class="font-semibold text-slate-700">' +
      product.rating.toFixed(1) +
      "</span>" +
      '<span class="text-slate-400">(' +
      product.reviews +
      ")</span>" +
      "</div>"
    );
  }

  function priceHtml(product) {
    var html =
      '<span class="text-sm font-bold text-slate-900">' +
      Data.formatPrice(product.price) +
      "</span>";
    if (product.compareAt) {
      html +=
        '<s class="ml-1.5 text-xs font-medium text-slate-400">' +
        Data.formatPrice(product.compareAt) +
        "</s>";
    }
    return html;
  }

  function swatchesHtml(product, sizeClass) {
    return product.colors
      .slice(0, 4)
      .map(function (key) {
        var color = Data.color(key);
        return (
          '<span class="block rounded-full border-2 border-white ring-1 ring-slate-200 ' +
          (sizeClass || "h-4 w-4") +
          '" style="background-color:' +
          color.hex +
          '" title="' +
          escapeHtml(I18n.t("detail.color")) +
          '"></span>'
        );
      })
      .join("");
  }

  function productCard(product) {
    var href = "./product-detail.html?id=" + encodeURIComponent(product.id);
    var color = Data.color(product.colors[0]);

    return (
      '<article class="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white transition duration-300 hover:border-brand-200 hover:shadow-[0_26px_50px_-34px_rgba(15,23,42,0.5)]" data-reveal>' +
      '<div class="relative overflow-hidden">' +
      '<a href="' + href + '" class="block focus:outline-none" aria-label="' + escapeHtml(I18n.localize(product.name)) + '">' +
      '<div class="art-card aspect-[4/5] w-full p-2 sm:p-3">' +
      Artwork.photo({
        src: Data.image(product),
        alt: I18n.localize(product.name),
        art: product.art,
        color: color.hex,
        bg: product.bg
      }) +
      "</div>" +
      "</a>" +
      '<div class="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">' +
      badgeHtml(product) +
      "</div>" +
      '<button type="button" data-quick-add="' + product.id + '" class="quick-add absolute bottom-3 right-3 z-20 inline-flex h-10 items-center gap-2 rounded-full bg-white/95 px-4 text-xs font-semibold text-slate-900 shadow-lg backdrop-blur transition hover:bg-brand-600 hover:text-white" aria-label="' + escapeHtml(I18n.t("common.quickAdd")) + '">' +
      '<i class="fa-solid fa-plus text-[11px]"></i>' +
      '<span>' + escapeHtml(I18n.t("common.quickAdd")) + "</span>" +
      "</button>" +
      "</div>" +
      '<div class="flex flex-1 flex-col p-4 sm:p-5">' +
      '<p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">' + escapeHtml(categoryLabel(product)) + "</p>" +
      '<h3 class="mt-1.5 text-[15px] font-semibold leading-snug text-slate-900">' +
      '<a href="' + href + '" class="transition hover:text-brand-700">' + escapeHtml(I18n.localize(product.name)) + "</a>" +
      "</h3>" +
      '<div class="mt-2">' + ratingHtml(product) + "</div>" +
      '<div class="mt-auto flex items-end justify-between gap-3 pt-4">' +
      "<p>" + priceHtml(product) + "</p>" +
      '<div class="flex -space-x-1.5">' + swatchesHtml(product) + "</div>" +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function emptyState(messageKey, descKey, actionKey) {
    return (
      '<div class="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-6 py-16 text-center">' +
      '<span class="grid h-14 w-14 place-items-center rounded-full bg-white text-brand-600 shadow-sm"><i class="fa-solid fa-magnifying-glass text-lg"></i></span>' +
      '<h3 class="mt-4 text-lg font-semibold text-slate-900">' + escapeHtml(I18n.t(messageKey)) + "</h3>" +
      '<p class="mt-1.5 max-w-sm text-sm text-slate-500">' + escapeHtml(I18n.t(descKey)) + "</p>" +
      (actionKey
        ? '<button type="button" data-reset-filters class="btn btn-primary btn-sm mt-5">' + escapeHtml(I18n.t(actionKey)) + "</button>"
        : "") +
      "</div>"
    );
  }

  App.Components = {
    escapeHtml: escapeHtml,
    productCard: productCard,
    badgeHtml: badgeHtml,
    ratingHtml: ratingHtml,
    priceHtml: priceHtml,
    swatchesHtml: swatchesHtml,
    categoryLabel: categoryLabel,
    emptyState: emptyState
  };
})();
