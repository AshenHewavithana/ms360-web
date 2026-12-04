import { ModuleChips } from "./modules/ModuleChips";

export function Hero() {
  return (
    // No overflow-hidden here: chip hover cards may extend past the hero's edges.
    <section id="top" className="relative isolate flex min-h-svh items-center bg-page pt-32 pb-20">
      {/* Faint dot grid — gives the glass header something to blur over. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 [background-image:radial-gradient(var(--dot)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_25%,transparent_75%)]"
      />

      <div className="recede mx-auto flex w-full max-w-290 flex-col items-center gap-7 px-6 text-center">
        <h1 className="max-w-[900px] text-[44px] leading-[1.04] font-semibold tracking-[-0.04em] sm:text-6xl lg:text-[76px] lg:leading-[1.02]">
          Your business, seen from <span className="text-accent">every angle.</span>
        </h1>

        <p className="max-w-[580px] text-[17px] leading-[1.55] text-muted sm:text-[19px]">
          MS360 plans, implements and extends Odoo ERP — and builds the custom software your processes need
          around it.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <a
            href="#contact"
            className="rounded-full bg-plum px-[26px] py-[15px] text-[15px] font-medium text-white hover:bg-plum/90"
          >
            Talk to an ERP consultant
          </a>
          <a
            href="#services"
            className="rounded-full bg-mist px-[26px] py-[15px] text-[15px] font-medium hover:bg-line"
          >
            Explore services
          </a>
        </div>

        <ModuleChips />
      </div>
    </section>
  );
}
