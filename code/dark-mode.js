// dark-mode.js — Isko har page ke end mein add karo

(function () {
  // Check saved preference
  const savedTheme = localStorage.getItem("theme");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  // Apply saved theme or system preference
  if (savedTheme === "dark" || (!savedTheme && systemDark)) {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  // Toggle function
  window.toggleDarkMode = function () {
    const html = document.documentElement;
    const current = html.getAttribute("data-theme");

    if (current === "dark") {
      html.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
    } else {
      html.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    }
  };
})();
