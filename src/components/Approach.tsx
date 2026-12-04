import { steps } from "@/content/site";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function Approach() {
  return (
    <Section id="approach" className="flex flex-col gap-10">
      <SectionHeading title="A clear path from first meeting to go-live." label="02 — Our approach" />

      <ol className="flex flex-col border-b border-line">
        {steps.map((s) => (
          <li key={s.num} className="draw-row flex flex-wrap items-baseline gap-x-8 gap-y-2 py-7">
            <span className="flex-[0_0_64px] text-sm font-medium text-teal">{s.num}</span>
            <h3 className="flex-[1_1_260px] text-2xl font-semibold tracking-[-0.02em]">{s.title}</h3>
            <p className="flex-[2_1_380px] text-base leading-[1.6] text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
