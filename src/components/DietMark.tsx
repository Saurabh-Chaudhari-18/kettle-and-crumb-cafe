import type { Diet } from '@/data/menuData';

const LABEL: Record<Diet, string> = { veg: 'Vegetarian', egg: 'Contains egg', nonveg: 'Non-vegetarian' };
const COLOR: Record<Diet, string> = { veg: '#2e7d32', egg: '#d39b00', nonveg: '#b3261e' };

/** The square-with-dot mark used on Indian menus. */
export default function DietMark({ diet }: { diet: Diet }) {
  const c = COLOR[diet];
  return (
    <span
      title={LABEL[diet]}
      aria-label={LABEL[diet]}
      role="img"
      className="inline-grid h-4 w-4 shrink-0 place-items-center rounded-[3px] border-2 bg-white"
      style={{ borderColor: c }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
    </span>
  );
}
