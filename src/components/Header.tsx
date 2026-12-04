"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type MouseEvent, type RefObject } from "react";
import { basePath } from "@/lib/paths";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "#services", label: "Services" },
  { href: "#approach", label: "Approach" },
  { href: "#why", label: "Why MS360" },
];

function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** True once the page has scrolled past the top; false during server render. */
function useScrolled(threshold = 12) {
  return useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > threshold,
    () => false,
  );
}

/** Tracks which page section sits in the middle of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return active;
}

/**
 * Slides one shared highlight pill to the active nav link, instead of each
 * link switching its own background. It appears in place (fading, not
 * sliding) when no link was active before, and re-measures on resize.
 */
function useNavPill(navRef: RefObject<HTMLElement | null>, active: string | null) {
  const pillRef = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;

    const place = (slide: boolean) => {
      const link = active ? nav.querySelector<HTMLElement>(`a[data-nav-link="${active}"]`) : null;
      if (!link) {
        pill.style.opacity = "0";
        return;
      }
      const jump = !slide || pill.style.opacity !== "1";
      if (jump) pill.style.transitionProperty = "opacity";
      pill.style.translate = `${link.offsetLeft}px ${link.offsetTop}px`;
      pill.style.width = `${link.offsetWidth}px`;
      pill.style.height = `${link.offsetHeight}px`;
      pill.style.opacity = "1";
      if (jump) {
        pill.getBoundingClientRect(); // commit the new position before transitions return
        pill.style.transitionProperty = "";
      }
    };

    place(true);
    const observer = new ResizeObserver(() => place(false));
    observer.observe(nav);
    return () => observer.disconnect();
  }, [navRef, active]);
  return pillRef;
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      {open ? (
        <>
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </>
      ) : (
        <>
          <line x1="4" y1="8" x2="20" y2="8" />
          <line x1="4" y1="16" x2="20" y2="16" />
        </>
      )}
    </svg>
  );
}

export function Header() {
  const scrolled = useScrolled();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const floating = scrolled || open;
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useNavPill(navRef, active);

  /** Logo click: on the home page, scroll back to the hero; elsewhere, navigate home. */
  function goHome(e: MouseEvent<HTMLAnchorElement>) {
    setOpen(false);
    if (pathname !== "/") return;
    // Leave modified clicks (new tab/window) to the browser.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    if (window.location.hash) history.replaceState(null, "", "/");
  }

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      {/* Clear at the top of the page; frosted glass with a full gradient lining once scrolled. */}
      <div
        data-floating={floating}
        className={`nav-lining mx-auto flex items-center justify-between gap-3 rounded-full py-1.5 pr-1.5 pl-5 transition-[max-width,background-color,box-shadow,backdrop-filter] duration-300 ease-out ${
          floating
            ? "max-w-260 bg-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_12px_40px_-12px_rgba(15,13,16,0.28)] backdrop-blur-xl backdrop-saturate-[1.8] dark:bg-[#1a161d]/60 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_40px_-12px_rgba(0,0,0,0.7)]"
            : "max-w-290 bg-transparent backdrop-blur-none"
        }`}
      >
        <Link href="/" onClick={goHome} aria-label="MS360 home" className="shrink-0">
          <Image src={`${basePath}/ms360-logo.png`} alt="MS360" width={451} height={96} priority className="h-6 w-auto sm:h-7 dark:hidden" />
          <Image src={`${basePath}/ms360-logo-white.png`} alt="MS360" width={450} height={96} priority className="hidden h-6 w-auto sm:h-7 dark:block" />
        </Link>

        <nav ref={navRef} aria-label="Main" className="relative hidden items-center gap-1 text-sm font-medium md:flex">
          <span
            ref={pillRef}
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 rounded-full bg-ink/6 opacity-0 transition-[translate,width,height,opacity] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-[opacity]"
          />
          {links.map((l) => {
            const isActive = active === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                data-nav-link={l.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative rounded-full px-4 py-3 ${isActive ? "text-accent" : "hover:text-accent"}`}
              >
                {l.label}
              </a>
            );
          })}
          <span className="mx-1">
            <ThemeToggle />
          </span>
          <a href="#contact" className="rounded-full bg-ink px-5 py-3 text-page hover:bg-plum hover:text-white">
            Contact us
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-ink/5"
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="nav-lining mx-auto mt-2 flex max-w-260 flex-col rounded-3xl bg-white/80 p-2 shadow-[0_12px_40px_-12px_rgba(15,13,16,0.28)] backdrop-blur-xl backdrop-saturate-[1.8] md:hidden dark:bg-[#1a161d]/85"
          data-floating="true"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={active === l.href ? "location" : undefined}
              className={`rounded-2xl px-4 py-3.5 text-[15px] font-medium hover:bg-ink/5 ${
                active === l.href ? "text-accent" : ""
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-2xl bg-ink px-4 py-3.5 text-center text-[15px] font-medium text-page hover:bg-plum hover:text-white"
          >
            Contact us
          </a>
        </nav>
      )}
    </header>
  );
}
