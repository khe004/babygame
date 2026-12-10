// Light / dark switch shared by every page. Loaded in <head> so the saved choice
// applies before the page paints; with no saved choice the page follows the system.
(function () {
  const root = document.documentElement;
  const dark = matchMedia("(prefers-color-scheme: dark)");
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (saved === "light" || saved === "dark") root.dataset.theme = saved;

  const current = () => root.dataset.theme || (dark.matches ? "dark" : "light");

  document.addEventListener("DOMContentLoaded", () => {
    const style = document.createElement("style");
    style.textContent =
      ".theme-toggle { position: absolute; top: max(12px, env(safe-area-inset-top, 0px)); right: max(16px, env(safe-area-inset-right, 0px));" +
      " width: 44px; height: 44px; display: grid; place-items: center; padding: 0; cursor: pointer; font-size: 20px; line-height: 1;" +
      " color: var(--fg); background: var(--card); border: 2px solid var(--line); border-radius: 999px; box-shadow: 0 3px 0 var(--line); }" +
      ".theme-toggle:hover { border-color: var(--muted); }" +
      ".theme-toggle:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }";
    document.head.appendChild(style);

    const b = document.createElement("button");
    b.type = "button";
    b.className = "theme-toggle";
    const show = () => {
      const isDark = current() === "dark";
      b.textContent = isDark ? "☀️" : "🌙";
      b.title = isDark ? "切换到浅色" : "切换到深色";
      b.setAttribute("aria-label", b.title);
    };
    b.addEventListener("click", () => {
      const next = current() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
      show();
    });
    dark.addEventListener("change", show);
    show();
    document.body.appendChild(b);
  });
})();
