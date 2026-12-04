import type { CSSProperties } from "react";
import { services } from "@/content/site";
import { serviceIcons } from "./icons";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

// Hover: lift 4px, deeper shadow. `transform` (not `translate`) so it composes
// with the scroll reveal, which animates `translate`.
const lift =
  "transition-[transform,box-shadow] duration-300 ease-out motion-safe:hover:[transform:translateY(-4px)] dark:hover:shadow-[0_22px_44px_-18px_rgba(0,0,0,0.8)]";

// The logo's two colours, plus a plain card. White text on the logo teal (#038385) is 4.6:1.
const tones = {
  plum: { card: "bg-plum text-white hover:shadow-[0_22px_44px_-18px_rgba(107,29,92,0.55)]", text: "text-plum-tint" },
  teal: { card: "bg-[#038385] text-white hover:shadow-[0_22px_44px_-18px_rgba(3,131,133,0.55)]", text: "text-white" },
  plain: {
    card: "bg-surface ring-1 ring-line hover:shadow-[0_22px_44px_-20px_rgba(15,13,16,0.22)] hover:ring-plum/25 dark:hover:ring-accent/30",
    text: "text-muted",
  },
};

export function Services() {
  return (
    <Section id="services" tone="mist" className="flex flex-col gap-10">
      <SectionHeading title="Three services, one goal: systems that fit how you work." label="01 — What we do" />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.icon];
          const tone = tones[s.tone];
          return (
            <article
              key={s.title}
              style={{ "--i": i } as CSSProperties}
              className={`reveal flex min-h-[340px] flex-col gap-3.5 rounded-3xl p-9 ${lift} ${tone.card}`}
            >
              <Icon />
              <h3 className="mt-auto text-2xl font-semibold tracking-[-0.02em]">{s.title}</h3>
              <p className={`text-[15px] leading-[1.6] ${tone.text}`}>{s.text}</p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
