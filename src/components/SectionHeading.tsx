import type { CSSProperties } from "react";

export function SectionHeading({ title, label }: { title: string; label: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <h2 className="reveal max-w-[560px] text-[32px] leading-[1.08] font-semibold tracking-[-0.03em] sm:text-[44px]">
        {title}
      </h2>
      <p className="reveal text-sm text-subtle" style={{ "--i": 1 } as CSSProperties}>
        {label}
      </p>
    </div>
  );
}
