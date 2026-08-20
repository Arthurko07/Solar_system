import type { Body, StatIcon } from "../data/planets";
import {
  AgeIcon,
  DistanceIcon,
  MassIcon,
  MoonsIcon,
  PeriodIcon,
  RulerIcon,
  SpinIcon,
  TempIcon,
  XIcon,
} from "./icons";

const ICONS: Record<StatIcon, (p: { className?: string }) => JSX.Element> = {
  ruler: RulerIcon,
  distance: DistanceIcon,
  period: PeriodIcon,
  spin: SpinIcon,
  moons: MoonsIcon,
  temp: TempIcon,
  mass: MassIcon,
  age: AgeIcon,
};

interface Props {
  body: Body;
  onClose: () => void;
}

export default function InfoPanel({ body, onClose }: Props) {
  return (
    <aside
      key={body.id}
      className="panel-enter absolute z-30 flex flex-col overflow-hidden rounded-xl border border-[#2a3a68]/70 bg-gradient-to-b from-[#0d1530]/95 to-[#090e20]/95 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-md max-md:inset-x-3 max-md:bottom-3 max-md:max-h-[58vh] md:bottom-[150px] md:right-5 md:top-24 md:w-[340px]"
    >
      {/* шапка */}
      <header className="border-b border-white/[0.07] p-5 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <span
              className="h-11 w-11 shrink-0 rounded-full"
              style={{
                background: `radial-gradient(circle at 35% 32%, ${body.colorLight}, ${body.color} 58%, ${body.colorDark})`,
                boxShadow: `0 0 26px ${body.color}66, inset -4px -4px 10px rgba(0,0,0,0.35)`,
              }}
            />
            <div>
              <h2 className="font-display text-[21px] font-bold leading-tight text-white">
                {body.name}
              </h2>
              <span className="mt-1.5 inline-block rounded-full border border-cyan-300/25 bg-cyan-400/10 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-cyan-200/90">
                {body.type}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Закрыть"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-white/30 hover:text-white active:scale-90"
          >
            <XIcon />
          </button>
        </div>
      </header>

      {/* содержимое */}
      <div className="panel-scroll min-h-0 flex-1 space-y-5 overflow-y-auto p-5">
        <dl>
          {body.stats.map((st) => {
            const Ic = ICONS[st.icon];
            return (
              <div
                key={st.label}
                className="flex items-start justify-between gap-4 border-b border-white/[0.06] py-2.5 last:border-0"
              >
                <dt className="flex items-center gap-2.5 pt-0.5 text-xs text-slate-400">
                  <span className="text-amber-300/80">
                    <Ic className="h-4 w-4" />
                  </span>
                  {st.label}
                </dt>
                <dd className="text-right">
                  <div className="text-sm font-semibold text-slate-100">
                    {st.value}
                  </div>
                  {st.sub && (
                    <div className="mt-0.5 text-[11px] leading-snug text-slate-500">
                      {st.sub}
                    </div>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>

        {body.sizePct !== undefined && (
          <div>
            <div className="mb-1.5 flex items-baseline justify-between text-[11px]">
              <span className="uppercase tracking-[0.14em] text-slate-400">
                Размер относительно Земли
              </span>
              <span className="font-semibold text-amber-200">
                {body.sizeNote}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
              <div
                className="bar-grow h-full rounded-full"
                style={{
                  width: `${body.sizePct}%`,
                  background: `linear-gradient(90deg, ${body.colorDark}, ${body.color})`,
                  boxShadow: `0 0 10px ${body.color}55`,
                }}
              />
            </div>
          </div>
        )}

        <div className="rounded-r-lg border-l-2 border-amber-400/80 bg-amber-400/[0.05] p-3.5">
          <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-300/90">
            Знаете ли вы?
          </div>
          <p className="text-[13px] leading-relaxed text-slate-200">
            {body.fact}
          </p>
        </div>

        <p className="pb-1 text-[10.5px] leading-relaxed text-slate-600">
          Орбитальные периоды в модели точные; расстояния и размеры сжаты для
          наглядности.
        </p>
      </div>
    </aside>
  );
}
