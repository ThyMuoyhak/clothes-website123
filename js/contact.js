/* ==========================================================================
   BlueThread — contact page: FAQ accordion and form validation
   ========================================================================== */
window.App = window.App || {};

(function () {
  "use strict";

  function t(key) {
    return App.I18n.t(key);
  }

  function setupAccordion() {
    document.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-acc-trigger]");
      if (!trigger) {
        return;
      }
      var item = trigger.closest("[data-acc-item]");
      var isOpen = item.classList.contains("is-open");

      document.querySelectorAll("[data-acc-item].is-open").forEach(function (openItem) {
        openItem.classList.remove("is-open");
        var openTrigger = openItem.querySelector("[data-acc-trigger]");
        if (openTrigger) {
          openTrigger.setAttribute("aria-expanded", "false");
        }
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  }

  function markInvalid(field, invalid) {
    if (!field) {
      return;
    }
    field.classList.toggle("is-invalid", Boolean(invalid));
  }

  function setupForm() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) {
      return;
    }

    var nameField = form.querySelector('[name="name"]');
    var emailField = form.querySelector('[name="email"]');
    var subjectField = form.querySelector('[name="subject"]');
    var messageField = form.querySelector('[name="message"]');

    [nameField, emailField, subjectField, messageField].forEach(function (field) {
      if (!field) {
        return;
      }
      field.addEventListener("input", function () {
        markInvalid(field, false);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var missing = [nameField, emailField, subjectField, messageField].filter(function (field) {
        return !field || !String(field.value).trim();
      });

      if (missing.length) {
        missing.forEach(function (field) {
          markInvalid(field, true);
        });
        App.toast(t("contact.form.errorRequired"), "error");
        if (missing[0]) {
          missing[0].focus();
        }
        return;
      }

      if (!App.UI.isValidEmail(emailField.value)) {
        markInvalid(emailField, true);
        emailField.focus();
        App.toast(t("contact.form.errorEmail"), "error");
        return;
      }

      form.reset();
      App.toast(t("contact.form.success"), "success");
    });
  }

  function init() {
    setupAccordion();
    setupForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
