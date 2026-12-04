"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { modules, type Module, type ModuleId } from "@/content/site";
import { moduleVisuals } from "./visuals";

const OPEN_DELAY = 80; // ms before a card opens from a cold hover
const CLOSE_DELAY = 120; // ms grace so sweeping across the row doesn't flicker
const EDGE = 12; // min px between the card and the viewport edge
const HEADER_CLEARANCE = 88; // fixed header height + gap; flip below if the card would sit under it

/**
 * Hero module chips. Each chip opens a small illustrated card:
 * mouse hover (with open/close delays), keyboard focus, or tap on touch.
 * One card at a time; Escape or a tap outside closes it.
 */
export function ModuleChips() {
  const [open, setOpen] = useState<ModuleId | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const lastPointer = useRef("");
  const listRef = useRef<HTMLUListElement>(null);
  const baseId = useId();

  const setNow = useCallback((next: ModuleId | null) => {
    window.clearTimeout(timer.current);
    setOpen(next);
  }, []);

  const setLater = useCallback((next: ModuleId | null, ms: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(next), ms);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!listRef.current?.contains(e.target as Node)) setNow(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, setNow]);

  return (
    <ul
      ref={listRef}
      aria-label="Odoo modules we work with"
      className="flex max-w-[760px] flex-wrap justify-center gap-2 pt-12"
      onKeyDown={(e) => e.key === "Escape" && setNow(null)}
    >
      {modules.map((m) => {
        const isOpen = open === m.id;
        const descId = `${baseId}-${m.id}`;
        return (
          <li key={m.id} className="relative">
            <button
              type="button"
              aria-describedby={descId}
              onPointerDown={(e) => {
                lastPointer.current = e.pointerType;
              }}
              onPointerEnter={(e) => {
                // Moving between chips switches instantly; a cold hover waits briefly.
                if (e.pointerType === "mouse") setLater(m.id, open ? 0 : OPEN_DELAY);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") setLater(null, CLOSE_DELAY);
              }}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) setNow(m.id);
              }}
              onBlur={() => setLater(null, CLOSE_DELAY)}
              onClick={() => {
                const pointer = lastPointer.current;
                lastPointer.current = "";
                // Touch/pen tap toggles; mouse click or keyboard just keeps it open.
                if (pointer === "touch" || pointer === "pen") setNow(isOpen ? null : m.id);
                else setNow(m.id);
              }}
              className={`min-h-11 cursor-pointer rounded-full border bg-surface px-4 py-[9px] text-sm transition-[color,border-color,translate,box-shadow] duration-150 outline-none focus-visible:ring-2 focus-visible:ring-plum/40 ${
                isOpen
                  ? "-translate-y-px border-accent font-medium text-accent shadow-[0_4px_12px_-6px_rgba(107,29,92,0.4)]"
                  : "border-line text-ink-soft hover:border-accent/40"
              }`}
            >
              {m.label}
            </button>
            <span id={descId} className="sr-only">
              {m.title}. {m.caption}
            </span>
            {isOpen && <ModuleCard module={m} />}
          </li>
        );
      })}
    </ul>
  );
}

function ModuleCard({ module }: { module: Module }) {
  const ref = useRef<HTMLDivElement>(null);
  const Visual = moduleVisuals[module.id];

  // Before paint: keep the card on screen horizontally, and flip it below the
  // chip if it would otherwise sit under the fixed header.
  useLayoutEffect(() => {
    const el = ref.current;
    const chip = el?.parentElement;
    if (!el || !chip) return;
    const anchor = chip.getBoundingClientRect();
    const center = anchor.left + anchor.width / 2;
    const half = el.offsetWidth / 2;
    const clamped = Math.min(Math.max(center, EDGE + half), window.innerWidth - EDGE - half);
    el.style.setProperty("--shift", `${clamped - center}px`);
    el.dataset.side = anchor.top - el.offsetHeight - 12 < HEADER_CLEARANCE ? "bottom" : "top";
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      data-side="top"
      className="theme-light group/card pointer-events-none text-ink absolute bottom-full left-1/2 z-20 mb-3 w-64 translate-x-[calc(-50%+var(--shift,0px))] text-left data-[side=bottom]:top-full data-[side=bottom]:bottom-auto data-[side=bottom]:mt-3 data-[side=bottom]:mb-0"
    >
      <div className="mv-card relative flex origin-bottom flex-col gap-3 rounded-[18px] border border-line bg-white p-3 shadow-[0_18px_40px_-16px_rgba(15,13,16,0.28),0_2px_6px_rgba(15,13,16,0.04)] group-data-[side=bottom]/card:origin-top">
        <div className="relative h-[140px] overflow-hidden rounded-xl bg-mist p-3">
          <Visual />
        </div>
        <div className="flex flex-col gap-[3px] px-1 pb-0.5">
          <p className="text-[13px] font-semibold tracking-[-0.01em]">{module.title}</p>
          <p className="text-xs leading-[1.45] text-muted">{module.caption}</p>
        </div>
        {/* Pointer: stays over the chip even when the card is shifted inward. */}
        <span className="absolute -bottom-[7px] left-[calc(50%-var(--shift,0px))] size-3.5 -translate-x-1/2 rotate-45 rounded-br-[3px] border-r border-b border-line bg-white group-data-[side=bottom]/card:-top-[7px] group-data-[side=bottom]/card:bottom-auto group-data-[side=bottom]/card:rotate-[225deg]" />
      </div>
    </div>
  );
}
