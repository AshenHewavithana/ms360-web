import type { CSSProperties, ReactNode } from "react";
import type { ModuleId } from "@/content/site";
import { Accountant, Cheerer, Developer, FactoryWorker, Relaxer, StockWorker } from "./characters";

/*
 * The six hover-card pictures. Each fills the card's 208 × 116 px stage.
 * `mv-*` classes (module-visuals.css) play once when the card mounts;
 * `--d` staggers them. With reduced motion they render at their final state.
 */

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function Skel({ w, soft = false, className = "" }: { w: string | number; soft?: boolean; className?: string }) {
  return <span className={`block h-1 rounded-sm ${soft ? "bg-line" : "bg-skel"} ${className}`} style={{ width: w }} />;
}

const raised = "bg-white shadow-[0_1px_2px_rgba(15,13,16,0.08)]";

function MiniCard({ a, b }: { a: string; b: string }) {
  return (
    <div className={`flex flex-col gap-1 rounded-md p-1.5 ${raised}`}>
      <Skel w={a} />
      <Skel w={b} soft />
    </div>
  );
}

function ColumnLabel({ children }: { children: ReactNode }) {
  return (
    <span className="flex items-center justify-between text-[9px] font-semibold tracking-[0.06em] text-subtle uppercase">
      {children}
    </span>
  );
}

function Check() {
  return (
    <svg width={10} height={10} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function Legend({ swatch, children }: { swatch: string; children: ReactNode }) {
  return (
    <span className="flex items-center gap-[3px]">
      <span className={`size-1.5 rounded-[2px] ${swatch}`} />
      {children}
    </span>
  );
}

function SalesVisual() {
  return (
    <div className="grid h-full grid-cols-3 gap-2">
      <div className="flex flex-col gap-[5px]">
        <ColumnLabel>New</ColumnLabel>
        <MiniCard a="80%" b="50%" />
        <MiniCard a="65%" b="40%" />
        <MiniCard a="75%" b="55%" />
      </div>
      <div className="flex flex-col gap-[5px]">
        <ColumnLabel>Qualified</ColumnLabel>
        <MiniCard a="70%" b="45%" />
        <div className="h-6 rounded-md border border-dashed border-[#c9c4cd]" />
      </div>
      <div className="flex flex-col gap-[5px]">
        <ColumnLabel>
          Won
          <span className="mv-pop-in rounded-full bg-teal px-[5px] py-px text-[8px] tracking-normal text-white" style={delay(520)}>
            +1
          </span>
        </ColumnLabel>
        <div className="mv-deal flex flex-col gap-1 rounded-md border-[1.5px] border-plum bg-white p-[5px] shadow-[0_8px_14px_-6px_rgba(107,29,92,0.45)]">
          <Skel w="70%" className="bg-plum!" />
          <Skel w="45%" soft />
        </div>
        <Cheerer className="mv-cheer mt-auto self-center" />
      </div>
    </div>
  );
}

function InventoryVisual() {
  const bars = [80, 62, 22, 72];
  return (
    <div className="flex h-full gap-1">
      <div className="relative h-full flex-1">
        <span className="absolute top-0 left-0 flex items-center gap-[5px] text-[9px] font-medium text-plum">
          <span className="w-3.5 border-t border-dashed border-plum" />
          Reorder point
        </span>
        <div className="absolute inset-x-0 bottom-9 border-t border-dashed border-plum/60" />
        <div className="absolute inset-x-1 bottom-0 flex h-full items-end gap-2.5">
          {bars.map((h, i) =>
            i === 2 ? (
              <span key={i} className="mv-low relative flex-1 rounded-t-[5px] rounded-b-[2px] bg-plum" style={{ height: h, ...delay(i * 40) }}>
                <span
                  className="mv-pop-in absolute bottom-[42px] left-1/2 -translate-x-1/2 rounded-full bg-plum px-1.5 py-0.5 text-[8px] font-semibold text-white"
                  style={delay(520)}
                >
                  Low
                </span>
              </span>
            ) : (
              <span key={i} className="mv-grow-y flex-1 rounded-t-[5px] rounded-b-[2px] bg-teal" style={{ height: h, ...delay(i * 40) }} />
            ),
          )}
        </div>
      </div>
      <StockWorker className="mv-roll-in shrink-0 self-end" />
    </div>
  );
}

function ManufacturingVisual() {
  const step = (label: string, done: boolean, d: number) => (
    <div className="flex w-12 flex-col items-center gap-1">
      {done ? (
        <span className="mv-pop-in flex size-[18px] items-center justify-center rounded-full bg-teal" style={delay(d)}>
          <Check />
        </span>
      ) : (
        <span className="flex size-[18px] items-center justify-center rounded-full border-2 border-plum bg-white">
          <span className="size-1.5 rounded-full bg-plum" />
        </span>
      )}
      <span className={`text-[9px] ${done ? "text-ink-soft" : "font-semibold text-plum"}`}>{label}</span>
    </div>
  );

  return (
    <div className="flex h-full flex-col gap-1.5">
      <div className="flex items-center gap-2">
        <span className="flex size-[26px] items-center justify-center rounded-lg bg-white">
          <svg className="mv-spin" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#6B1D5C" strokeWidth={2} strokeLinecap="round" aria-hidden>
            <circle cx={12} cy={12} r={3} />
            <circle cx={12} cy={12} r={6.5} />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
          </svg>
        </span>
        <span className="flex flex-col gap-px">
          <span className="text-[10px] font-semibold">WO/0042</span>
          <span className="text-[9px] text-subtle">Work order</span>
        </span>
        <span className="ml-auto text-[10px] font-semibold text-teal">66%</span>
      </div>
      <div className="flex items-start">
        {step("Cut", true, 250)}
        <span className="mt-2 h-0.5 flex-1 rounded-[1px] bg-teal" />
        {step("Assemble", true, 480)}
        <span className="mt-2 h-0.5 flex-1 rounded-[1px] bg-skel" />
        {step("Quality", false, 0)}
      </div>
      <div className="relative flex-1">
        <div className="absolute inset-x-0 bottom-4 h-2 overflow-hidden rounded-full bg-track">
          <div className="mv-fill h-full w-[66%] rounded-full bg-teal" />
        </div>
        {/* Hands sit at x≈29 px of the 32 px figure; 108 + 29 ≈ the fill's end (66% of 208). */}
        <FactoryWorker className="mv-push absolute bottom-0 left-[108px]" />
      </div>
    </div>
  );
}

function AccountingVisual() {
  const groups = [
    [44, 30],
    [58, 38],
    [76, 40],
  ];
  return (
    <div className="flex h-full gap-2">
      <div className={`relative flex w-[92px] shrink-0 flex-col gap-1.5 rounded-lg p-2 ${raised}`}>
        <span className="text-[9px] font-semibold">INV/0118</span>
        <Skel w="80%" />
        <Skel w="60%" soft />
        <Skel w="70%" soft />
        <Skel w="50%" soft />
        <span className="mt-auto flex items-center justify-between">
          <Skel w="30%" />
          <span className="h-[5px] w-[36%] rounded-sm bg-plum" />
        </span>
        <span className="mv-stamp absolute top-10 right-1 -rotate-[14deg] rounded border-[1.5px] border-teal bg-white/90 px-[5px] py-px text-[10px] font-bold tracking-[0.08em] text-teal">
          PAID
        </span>
      </div>
      <Accountant className="shrink-0 self-end" coinClassName="mv-coin" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex gap-1.5 text-[9px] text-muted">
          <Legend swatch="bg-teal">In</Legend>
          <Legend swatch="bg-out">Out</Legend>
        </div>
        <div className="mt-auto flex h-[86px] items-end gap-1.5 border-b border-skel">
          {groups.map(([inH, outH], i) => (
            <div key={i} className="flex flex-1 items-end gap-0.5">
              <span className="mv-grow-y flex-1 rounded-t-[2px] bg-teal" style={{ height: inH, ...delay(i * 60) }} />
              <span className="mv-grow-y flex-1 rounded-t-[2px] bg-out" style={{ height: outH, ...delay(i * 60 + 30) }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HrVisual() {
  const row = (label: string, w: number, d: number, soft = false) => (
    <div className="mv-rise flex items-center justify-between" style={delay(d)}>
      <span className="text-[9px] text-subtle">{label}</span>
      <Skel w={w} soft={soft} />
    </div>
  );
  const days = ["M", "T", "W", "T", "F"];
  const leave = ["free", "free", "approved", "approved", "pending"] as const;

  return (
    <div className="flex h-full gap-2.5">
      <div className={`flex w-[108px] shrink-0 flex-col gap-[7px] rounded-lg p-2 ${raised}`}>
        <div className="flex items-center gap-1.5">
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-plum-soft text-[8px] font-bold text-plum">AK</span>
          <span className="flex flex-1 flex-col gap-[3px]">
            <Skel w="80%" />
            <Skel w="50%" soft />
          </span>
        </div>
        {row("Basic", 30, 80)}
        {row("Allowances", 20, 160)}
        {row("Deductions", 14, 240, true)}
        <span className="mt-auto h-px bg-line" />
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-semibold">Net pay</span>
          <span className="mv-grow-x h-1.5 w-[34px] rounded-full bg-teal" style={delay(360)} />
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-[5px]">
        <span className="text-[9px] font-semibold text-ink-soft">Leave this week</span>
        <div className="grid grid-cols-5 gap-[3px] text-center text-[9px] text-subtle">
          {days.map((d, i) => (
            <span key={i}>{d}</span>
          ))}
          {leave.map((kind, i) => (
            <span
              key={i}
              className={`mv-fade h-[18px] rounded ${
                kind === "approved"
                  ? "bg-teal"
                  : kind === "pending"
                    ? "border-[1.5px] border-dashed border-plum bg-white"
                    : "bg-white"
              }`}
              style={delay(300 + i * 50)}
            />
          ))}
        </div>
        <Relaxer className="mt-auto" umbrellaClassName="mv-sway" />
      </div>
    </div>
  );
}

function CustomVisual() {
  const tiles = ["Sales", "Stock", "MRP", "Books", "HR"];
  return (
    <div className="flex h-full gap-2">
      <div className="grid min-w-0 flex-1 grid-cols-3 gap-1.5 self-center">
        {tiles.map((t) => (
          <div key={t} className={`flex h-[34px] items-center gap-[5px] rounded-lg px-1.5 ${raised}`}>
            <span className="size-2 shrink-0 rounded-[2px] bg-skel" />
            <span className="text-[9px] font-medium text-ink-soft">{t}</span>
          </div>
        ))}
        <div className="mv-slot flex h-[34px] items-center justify-center rounded-lg border-[1.5px] border-dashed border-out text-[9px] font-medium text-plum">
          Yours
        </div>
      </div>
      <Developer className="mv-walk-in shrink-0 self-end" />
    </div>
  );
}

export const moduleVisuals: Record<ModuleId, () => ReactNode> = {
  sales: SalesVisual,
  inventory: InventoryVisual,
  manufacturing: ManufacturingVisual,
  accounting: AccountingVisual,
  hr: HrVisual,
  custom: CustomVisual,
};
