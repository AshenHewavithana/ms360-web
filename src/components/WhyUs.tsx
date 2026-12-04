import type { CSSProperties } from "react";
import { reasons } from "@/content/site";
import { Section } from "./Section";

export function WhyUs() {
  return (
    <Section id="why" tone="mist" className="flex flex-wrap gap-12">
      <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-4.5">
        <p className="reveal text-sm text-subtle">03 — Why MS360</p>
        <h2 className="reveal text-[32px] leading-[1.08] font-semibold tracking-[-0.03em] sm:text-[44px]">
          Small team.
          <br />
          Full picture.
        </h2>
        <p className="reveal max-w-[420px] text-[17px] leading-[1.6] text-muted">
          You work directly with the consultants and developers doing the work — no hand-offs, no layers. We look
          at your business as a whole before we touch the system.
        </p>
      </div>

      <div className="grid min-w-0 flex-[1_1_540px] grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-8 gap-y-10">
        {reasons.map((r, i) => (
          <div key={r.title} className="reveal flex flex-col gap-2.5" style={{ "--i": i % 2 } as CSSProperties}>
            <span className="grow-bar h-[3px] w-7 rounded-sm bg-teal" style={{ "--i": (i % 2) + 1 } as CSSProperties} aria-hidden />
            <h3 className="mt-1 text-[19px] font-semibold tracking-[-0.01em]">{r.title}</h3>
            <p className="text-[15px] leading-[1.6] text-muted">{r.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
