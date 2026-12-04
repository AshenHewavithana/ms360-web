// Shared by the server layout (inline script) and the client ThemeToggle.

export const THEME_KEY = "ms360-theme";

/** Runs in <head> before first paint: applies the saved theme, else the system preference. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;
