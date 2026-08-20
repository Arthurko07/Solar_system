import { PLANETS, SUN, type Body } from "../data/planets";

interface Props {
  selectedId: string | null;
  hoverId: string | null;
  onSelect: (id: string) => void;
}

function RailItem({
  body,
  active,
  hot,
  onSelect,
}: {
  body: Body;
  active: boolean;
  hot: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      onClick={() => onSelect(body.id)}
      title={body.name}
      className="group flex shrink-0 flex-col items-center gap-1.5 rounded-lg px-1.5 py-1 transition active:scale-90"
    >
      <span
        className="block rounded-full transition-transform duration-200"
        style={{
          width: body.id === SUN.id ? 15 : Math.round(8 + body.visualR * 0.5),
          height: body.id === SUN.id ? 15 : Math.round(8 + body.visualR * 0.5),
          background: `radial-gradient(circle at 35% 32%, ${body.colorLight}, ${body.color} 58%, ${body.colorDark})`,
          boxShadow:
            active || hot
              ? `0 0 14px 2px ${body.color}aa`
              : `0 0 6px ${body.color}44`,
          outline: active
            ? "1.5px solid rgba(255,203,125,0.85)"
            : "1.5px solid transparent",
          outlineOffset: 3,
          transform: hot && !active ? "scale(1.25)" : undefined,
        }}
      />
      <span
        className={`whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.13em] transition-colors max-sm:hidden ${
          active
            ? "text-amber-200"
            : "text-slate-500 group-hover:text-slate-200"
        }`}
      >
        {body.name}
      </span>
    </button>
  );
}

export default function PlanetRail({ selectedId, hoverId, onSelect }: Props) {
  const bodies = [SUN, ...PLANETS];
  return (
    <nav
      aria-label="Быстрый выбор небесного тела"
      className="pointer-events-none absolute inset-x-0 bottom-[86px] z-10 flex justify-center md:bottom-[92px]"
    >
      <div className="no-scrollbar fade-up pointer-events-auto flex max-w-full items-end gap-0.5 overflow-x-auto px-4 md:gap-1.5">
        {bodies.map((b) => (
          <RailItem
            key={b.id}
            body={b}
            active={selectedId === b.id}
            hot={hoverId === b.id}
            onSelect={onSelect}
          />
        ))}
      </div>
    </nav>
  );
}
