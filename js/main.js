(function () {
  "use strict";

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Mobile menu
  var menuToggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("nav");

  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  menuToggle.addEventListener("click", function () {
    setMenu(!nav.classList.contains("open"));
  });
  nav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      setMenu(false);
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setMenu(false);
    }
  });

  // Theme toggle
  var themeToggle = document.getElementById("theme-toggle");
  var root = document.documentElement;

  function updateThemeButton() {
    var dark = root.getAttribute("data-theme") === "dark";
    themeToggle.textContent = dark ? "Light mode" : "Dark mode";
  }

  themeToggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem("theme", next);
    } catch (e) {
      /* ignore storage errors */
    }
    updateThemeButton();
  });
  updateThemeButton();

  // Contact form validation (demo: nothing is sent)
  var form = document.getElementById("contact-form");
  var success = document.getElementById("form-success");
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var rules = {
    name: function (value) {
      return value.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters).";
    },
    email: function (value) {
      return emailPattern.test(value.trim()) ? "" : "Please enter a valid email address.";
    },
    message: function (value) {
      return value.trim().length >= 10 ? "" : "Please write a message (at least 10 characters).";
    }
  };

  function validateField(field) {
    var message = rules[field.name](field.value);
    document.getElementById(field.name + "-error").textContent = message;
    field.setAttribute("aria-invalid", message ? "true" : "false");
    return message === "";
  }

  Object.keys(rules).forEach(function (name) {
    form.elements[name].addEventListener("blur", function (event) {
      validateField(event.target);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    success.textContent = "";

    var allValid = true;
    var firstInvalid = null;
    Object.keys(rules).forEach(function (name) {
      var field = form.elements[name];
      if (!validateField(field)) {
        allValid = false;
        if (!firstInvalid) {
          firstInvalid = field;
        }
      }
    });

    if (!allValid) {
      firstInvalid.focus();
      return;
    }

    form.reset();
    success.textContent = "Thanks! Your message passed validation (demo: nothing was sent).";
  });
})();
