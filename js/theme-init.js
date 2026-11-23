// Runs in <head> before the page is drawn, so the saved theme applies without a flash.
(function () {
  var theme = null;
  try {
    theme = window.localStorage.getItem("theme");
  } catch (e) {
    /* storage may be blocked; fall back to the system setting */
  }
  if (!theme) {
    theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.setAttribute("data-theme", theme);
})();
