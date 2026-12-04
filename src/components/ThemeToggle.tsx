"use client";

import { useEffect, useId, useSyncExternalStore, type MouseEvent } from "react";
import { THEME_KEY } from "@/lib/theme";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const isDarkNow = () => document.documentElement.dataset.theme === "dark";

function readSaved() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

function applyTheme(theme: "light" | "dark", save: boolean) {
  document.documentElement.dataset.theme = theme;
  if (!save) return;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
}

const RAYS = [0, 45, 90, 135, 180, 225, 270, 315];
const EASE = "ease-[cubic-bezier(0.65,0,0.35,1)]";

/**
 * Theme switch: a single monochrome glyph. The sun's rays retract and rotate
 * away while the disc grows and an eclipse slides across it, leaving a
 * crescent. The new theme then spreads across the page as a circle growing
 * from the button (View Transitions, where supported).
 * Visuals key off html[data-theme] via `dark:` classes, so they are right
 * before hydration too.
 */
export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, isDarkNow, () => false);
  const maskId = `moon-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  // Follow the system setting until the visitor picks a theme themselves.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (!readSaved()) applyTheme(media.matches ? "dark" : "light", false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  function toggle(e: MouseEvent<HTMLButtonElement>) {
    const next = isDarkNow() ? "light" : "dark";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof document.startViewTransition !== "function" || reduceMotion) {
      applyTheme(next, true);
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const root = document.documentElement.style;
    root.setProperty("--reveal-x", `${x}px`);
    root.setProperty("--reveal-y", `${y}px`);
    root.setProperty("--reveal-r", `${radius}px`);
    document.startViewTransition(() => applyTheme(next, true));
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
      className="group grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-ink-soft outline-none transition-[color,background-color] hover:bg-ink/6 hover:text-accent focus-visible:ring-2 focus-visible:ring-plum/50 focus-visible:ring-offset-2 focus-visible:ring-offset-page"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className={`size-5 transition-[rotate,scale] duration-500 ${EASE} group-active:scale-85 dark:group-hover:-rotate-[18deg]`}
      >
        <mask id={maskId}>
          <rect width="24" height="24" fill="#fff" />
          {/* The eclipse: parked off the disc by day, slides in at night. */}
          <circle
            cx="17"
            cy="7"
            r="7"
            fill="#000"
            className={`translate-x-[7px] -translate-y-[7px] transition-[translate] duration-500 ${EASE} dark:translate-0`}
          />
        </mask>
        <circle
          cx="12"
          cy="12"
          r="8.5"
          fill="currentColor"
          mask={`url(#${maskId})`}
          className={`origin-center scale-[0.55] transition-[scale] duration-500 [transform-box:fill-box] ${EASE} dark:scale-90`}
        />
        <g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className={`origin-center transition-[rotate,scale,opacity] duration-500 [transform-box:view-box] ${EASE} group-hover:rotate-[22.5deg] group-hover:scale-110 dark:scale-50 dark:rotate-90 dark:opacity-0`}
        >
          {RAYS.map((deg) => (
            <line key={deg} x1="12" y1="2" x2="12" y2="3.5" transform={`rotate(${deg} 12 12)`} />
          ))}
        </g>
      </svg>
    </button>
  );
}
