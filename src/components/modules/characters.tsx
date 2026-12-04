/**
 * Small flat characters for the module hover cards.
 * Shared construction: round head, rounded torso, stroked limbs, no outlines.
 */

const INK = "#2A2530";
const TORSO = "M11 30 Q11 21 20 21 Q29 21 29 30 L29 45 Q29 47 27 47 L13 47 Q11 47 11 45 Z";
const HAIR = "M13 12 A7 7 0 0 1 27 12 Q21 7 13 12 Z";

type Props = { className?: string };

/** Sales: cheering, both arms up. */
export function Cheerer({ className }: Props) {
  return (
    <svg viewBox="0 0 40 64" width={34} height={54} aria-hidden className={className}>
      <path d="M17 44 L16 61 M23 44 L24 61" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M13 25 L7 11 M27 25 L33 11" stroke="#6B1D5C" strokeWidth={4.5} strokeLinecap="round" />
      <circle cx={6.5} cy={9.5} r={2.6} fill="#E9B48F" />
      <circle cx={33.5} cy={9.5} r={2.6} fill="#E9B48F" />
      <path d={TORSO} fill="#6B1D5C" />
      <circle cx={20} cy={12} r={7} fill="#E9B48F" />
      <path d={HAIR} fill={INK} />
      <circle cx={17.5} cy={13.5} r={0.9} fill={INK} />
      <circle cx={22.5} cy={13.5} r={0.9} fill={INK} />
      <path d="M18 16.2 Q20 17.8 22 16.2" stroke={INK} strokeWidth={0.9} fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Inventory: warehouse worker with a hand truck of boxes. */
export function StockWorker({ className }: Props) {
  return (
    <svg viewBox="0 0 64 64" width={60} height={60} aria-hidden className={className}>
      <path d="M21 12 L21 58 L6 58" stroke="#3D3842" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 12 Q21 8 25 8" stroke="#3D3842" strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <rect x={5} y={41} width={15} height={15} rx={1.5} fill="#D9B98C" stroke="#B8935F" strokeWidth={1} />
      <rect x={6.5} y={27} width={13} height={13} rx={1.5} fill="#E4C79F" stroke="#B8935F" strokeWidth={1} />
      <path d="M12.5 41 V47 M13 27 V32" stroke="#B8935F" strokeWidth={1.2} />
      <circle cx={14} cy={59} r={4} fill="#3D3842" />
      <circle cx={14} cy={59} r={1.4} fill="#FFFFFF" />
      <g transform="translate(24 0)">
        <path d="M17 44 L13 61 M23 44 L26 61" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <path d="M27 27 L-1 21" stroke="#00625F" strokeWidth={4.5} strokeLinecap="round" />
        <path d={TORSO} fill="#00807C" />
        <path d="M12 26 L-1 16" stroke="#00807C" strokeWidth={4.5} strokeLinecap="round" />
        <circle cx={-1.5} cy={15.5} r={2.6} fill="#C68B63" />
        <circle cx={-1.5} cy={21} r={2.6} fill="#C68B63" />
        <circle cx={20} cy={12} r={7} fill="#C68B63" />
        <path d={HAIR} fill={INK} />
        <circle cx={16.5} cy={13.5} r={0.9} fill={INK} />
        <circle cx={21} cy={13.5} r={0.9} fill={INK} />
      </g>
    </svg>
  );
}

/** Manufacturing: worker in a hard hat, leaning in to push (hands at the right edge). */
export function FactoryWorker({ className }: Props) {
  return (
    <svg viewBox="-2 -6 50 70" width={32} height={45} aria-hidden className={className}>
      <g transform="rotate(12 20 62)">
        <path d="M17 44 L11 61 M23 44 L25 61" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <path d="M14 28 L36 28 M14 32 L36 33" stroke="#2B2730" strokeWidth={4.5} strokeLinecap="round" />
        <path d={TORSO} fill="#3D3842" />
        <path d="M15 21.5 L15 36 M25 21.5 L25 36" stroke="#F2B544" strokeWidth={1.6} />
        <circle cx={36.5} cy={28} r={2.6} fill="#8D5B3F" />
        <circle cx={36.5} cy={33} r={2.6} fill="#8D5B3F" />
        <circle cx={20} cy={12} r={7} fill="#8D5B3F" />
        <path d="M12.5 11 A7.5 7.5 0 0 1 27.5 11 Z" fill="#F2B544" />
        <rect x={10.5} y={9.6} width={19} height={2.6} rx={1.3} fill="#E0A22E" />
        <circle cx={21.5} cy={14.5} r={0.9} fill={INK} />
        <circle cx={25.5} cy={14.5} r={0.9} fill={INK} />
      </g>
    </svg>
  );
}

/** Accounting: accountant holding up a coin. `coinClassName` animates the coin alone. */
export function Accountant({ className, coinClassName }: Props & { coinClassName?: string }) {
  return (
    <svg viewBox="0 0 40 64" width={32} height={51} aria-hidden className={className}>
      <path d="M17 44 L16 61 M23 44 L24 61" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M13 26 L10 40 M27 25 L32 14" stroke="#6B1D5C" strokeWidth={4.5} strokeLinecap="round" />
      <circle cx={9.8} cy={41} r={2.6} fill="#F1C7A5" />
      <circle cx={32.5} cy={13} r={2.6} fill="#F1C7A5" />
      <path d={TORSO} fill="#6B1D5C" />
      <circle cx={20} cy={3.8} r={3.6} fill="#5A3A2E" />
      <circle cx={20} cy={12} r={7} fill="#F1C7A5" />
      <path d="M13 12 A7 7 0 0 1 27 12 Q21 7.5 13 12 Z" fill="#5A3A2E" />
      <circle cx={17.3} cy={13.6} r={1.9} fill="none" stroke={INK} strokeWidth={0.8} />
      <circle cx={22.7} cy={13.6} r={1.9} fill="none" stroke={INK} strokeWidth={0.8} />
      <path d="M19.2 13.6 H20.8" stroke={INK} strokeWidth={0.8} />
      <g className={coinClassName}>
        <circle cx={33} cy={7.5} r={6} fill="#F2B544" stroke="#D9962A" strokeWidth={1.2} />
        <circle cx={33} cy={7.5} r={3.3} fill="none" stroke="#D9962A" strokeWidth={1} />
      </g>
    </svg>
  );
}

/** HR & Payroll: employee on leave, on a lounger under an umbrella. */
export function Relaxer({ className, umbrellaClassName }: Props & { umbrellaClassName?: string }) {
  return (
    <svg viewBox="0 0 86 50" width={88} height={51} aria-hidden className={className}>
      <circle cx={7} cy={7} r={4.5} fill="#F2B544" />
      <g className={umbrellaClassName}>
        <path d="M71 10 L71 48" stroke="#3D3842" strokeWidth={1.8} strokeLinecap="round" />
        <path d="M56 15 Q71 0 86 15 Z" fill="#00807C" />
        <path d="M66 15 Q68 4.5 71 3.8 Q74 4.5 76 15 Z" fill="#FFFFFF" opacity={0.9} />
      </g>
      <path d="M28 40 L26 48 M56 40 L58 48" stroke="#3D3842" strokeWidth={1.8} strokeLinecap="round" />
      <path d="M14 22 L24 40 L60 40" stroke="#C9A3BF" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 35 L56 34" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M22 24 L36 35" stroke="#00807C" strokeWidth={9} strokeLinecap="round" />
      <circle cx={18} cy={17} r={6} fill="#C68B63" />
      <path d="M12.6 20 A6 6 0 0 1 20.5 11.2 Q14.8 13.2 12.6 20 Z" fill={INK} />
      <rect x={17.6} y={15.2} width={6} height={2.2} rx={1} fill={INK} />
      <path d="M19 20 Q21 20.8 22.6 19.4" stroke={INK} strokeWidth={0.8} fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Custom modules: developer carrying a code tile overhead. */
export function Developer({ className }: Props) {
  return (
    <svg viewBox="0 0 44 84" width={40} height={76} aria-hidden className={className}>
      <path d="M13 47 L9 23 M31 47 L35 23" stroke="#00807C" strokeWidth={4.5} strokeLinecap="round" />
      <rect x={2} y={2} width={40} height={20} rx={4} fill="#6B1D5C" />
      <path
        d="M15 8 L11 12 L15 16 M29 8 L33 12 L29 16 M24 7 L20 17"
        stroke="#FFFFFF"
        strokeWidth={1.8}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={9} cy={22} r={2.6} fill="#E9B48F" />
      <circle cx={35} cy={22} r={2.6} fill="#E9B48F" />
      <path d="M19 66 L18 82 M25 66 L26 82" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M13 52 Q13 43 22 43 Q31 43 31 52 L31 67 Q31 69 29 69 L15 69 Q13 69 13 67 Z" fill="#00807C" />
      <circle cx={22} cy={34} r={7} fill="#E9B48F" />
      <path d="M15 34 A7 7 0 0 1 29 34 Q23 29 15 34 Z" fill={INK} />
      <circle cx={19.5} cy={35.5} r={0.9} fill={INK} />
      <circle cx={24.5} cy={35.5} r={0.9} fill={INK} />
    </svg>
  );
}
