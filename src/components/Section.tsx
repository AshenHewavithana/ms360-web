import type { ReactNode } from "react";

const tones = {
  white: "bg-page",
  mist: "bg-mist",
};

/**
 * A full-screen page band: at least one viewport tall, content centred vertically.
 * The top padding (py-28) clears the fixed header, so anchor links land with the
 * whole section in view. Its content recedes slightly as it scrolls away (scroll-motion.css).
 */
export function Section({
  id,
  tone = "white",
  className = "",
  children,
}: {
  id: string;
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`flex min-h-svh items-center border-t border-line/70 py-28 ${tones[tone]}`}>
      <div className={`recede mx-auto w-full max-w-290 px-6 ${className}`}>{children}</div>
    </section>
  );
}
