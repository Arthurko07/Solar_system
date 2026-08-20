import { SPEEDS } from "../data/planets";
import {
  CrosshairIcon,
  OrbitIcon,
  PauseIcon,
  PlayIcon,
  TagIcon,
} from "./icons";

interface Props {
  playing: boolean;
  onTogglePlay: () => void;
  speed: number;
  onSpeed: (n: number) => void;
  showOrbits: boolean;
  onToggleOrbits: () => void;
  showLabels: boolean;
  onToggleLabels: () => void;
  onResetView: () => void;
}

function Toggle({
  active,
  onClick,
  icon,
  label,
  title,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  title: string;
}) {
  return (
    <button
      title={title}
      onClick={onClick}
      className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition active:scale-95 ${
        active
          ? "border-cyan-300/50 bg-cyan-400/10 text-cyan-200"
          : "border-white/10 text-slate-400 hover:border-white/25 hover:text-slate-200"
      }`}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}

export default function ControlBar({
  playing,
  onTogglePlay,
  speed,
  onSpeed,
  showOrbits,
  onToggleOrbits,
  showLabels,
  onToggleLabels,
  onResetView,
}: Props) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex justify-center px-3">
      <div className="fade-up pointer-events-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-[20px] border border-[#24345e]/80 bg-[#0a1124]/90 px-3 py-2.5 shadow-[0_12px_44px_rgba(0,0,0,0.55)] backdrop-blur-sm md:flex-nowrap md:gap-4 md:rounded-full md:px-5">
        {/* воспроизведение */}
        <button
          onClick={onTogglePlay}
          aria-label={playing ? "Пауза" : "Воспроизвести"}
          title={playing ? "Пауза (пробел)" : "Воспроизвести (пробел)"}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-400 text-[#221603] shadow-[0_0_24px_rgba(251,191,36,0.35)] transition hover:bg-amber-300 hover:shadow-[0_0_32px_rgba(251,191,36,0.5)] active:scale-90"
        >
          {playing ? (
            <PauseIcon className="h-5 w-5" />
          ) : (
            <PlayIcon className="ml-0.5 h-5 w-5" />
          )}
        </button>

        <span className="hidden h-6 w-px bg-white/10 md:block" />

        {/* скорость времени */}
        <div className="flex items-center gap-2.5">
          <span className="hidden text-[9px] font-semibold uppercase leading-[1.35] tracking-[0.18em] text-slate-500 sm:block">
            дней
            <br />в сек
          </span>
          <div className="flex rounded-full bg-white/[0.06] p-0.5">
            {SPEEDS.map((s) => (
              <button
                key={s}
                onClick={() => onSpeed(s)}
                title={`${s} ${s === 1 ? "день" : "дней"} за секунду`}
                className={`rounded-full px-2.5 py-1 text-xs font-bold tabular-nums transition active:scale-90 ${
                  speed === s
                    ? "bg-amber-400/95 text-[#221603] shadow-[0_0_14px_rgba(251,191,36,0.35)]"
                    : "text-slate-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <span className="hidden h-6 w-px bg-white/10 md:block" />

        {/* переключатели */}
        <div className="flex items-center gap-2">
          <Toggle
            active={showOrbits}
            onClick={onToggleOrbits}
            icon={<OrbitIcon />}
            label="Орбиты"
            title="Показать или скрыть орбиты"
          />
          <Toggle
            active={showLabels}
            onClick={onToggleLabels}
            icon={<TagIcon />}
            label="Подписи"
            title="Показать или скрыть названия"
          />
        </div>

        <span className="hidden h-6 w-px bg-white/10 md:block" />

        <button
          onClick={onResetView}
          title="Вернуть общий вид (двойной клик по сцене)"
          className="flex items-center gap-1.5 rounded-full px-2 py-1.5 text-[11px] font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white active:scale-95"
        >
          <CrosshairIcon />
          <span className="hidden sm:inline">Общий вид</span>
        </button>
      </div>
    </div>
  );
}
