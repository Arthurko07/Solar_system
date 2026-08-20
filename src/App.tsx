import { useEffect, useRef, useState } from "react";
import ControlBar from "./components/ControlBar";
import InfoPanel from "./components/InfoPanel";
import PlanetRail from "./components/PlanetRail";
import SolarCanvas from "./components/SolarCanvas";
import { PLANETS, SPEEDS, SPEED_LABELS, SUN } from "./data/planets";

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(30);
  const [showOrbits, setShowOrbits] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);

  const simDaysRef = useRef(0);
  const elapsedRef = useRef<HTMLSpanElement | null>(null);

  const selectedBody =
    selectedId === SUN.id
      ? SUN
      : PLANETS.find((p) => p.id === selectedId) ?? null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        setPlaying((v) => !v);
      } else if (e.key === "Escape") {
        setSelectedId(null);
      } else if (e.key === "+" || e.key === "=") {
        setSpeed((s) => SPEEDS[Math.min(SPEEDS.length - 1, SPEEDS.indexOf(s) + 1)]);
      } else if (e.key === "-" || e.key === "_") {
        setSpeed((s) => SPEEDS[Math.max(0, SPEEDS.indexOf(s) - 1)]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative h-dvh w-full select-none overflow-hidden bg-[#04060f] text-slate-100">
      <SolarCanvas
        playing={playing}
        speed={speed}
        showOrbits={showOrbits}
        showLabels={showLabels}
        selectedId={selectedId}
        resetSignal={resetSignal}
        simDaysRef={simDaysRef}
        elapsedRef={elapsedRef}
        onSelect={setSelectedId}
        onHover={setHoverId}
      />

      {/* заголовок */}
      <header className="fade-up pointer-events-none absolute left-5 top-5 z-10 md:left-7 md:top-6">
        <div className="flex items-center gap-2">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-amber-400" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-amber-300/90">
            интерактивная модель
          </span>
        </div>
        <h1 className="font-display mt-2.5 text-[22px] font-extrabold leading-[1.08] tracking-tight text-white md:text-[32px]">
          СОЛНЕЧНАЯ
          <br />
          СИСТЕМА
        </h1>
        <div className="mt-2.5 h-[3px] w-12 bg-amber-400/90" />
        <p className="mt-2.5 hidden max-w-[250px] text-[11px] leading-relaxed text-slate-400 sm:block">
          Восемь планет вокруг Солнца. Периоды обращения точные, расстояния и
          размеры сжаты для наглядности.
        </p>
      </header>

      {/* табло времени */}
      <div
        className="fade-up absolute right-5 top-5 z-10 text-right md:right-7 md:top-6"
        style={{ animationDelay: "0.12s" }}
      >
        <div className="text-[9px] font-semibold uppercase tracking-[0.26em] text-slate-500">
          прошло в симуляции
        </div>
        <div className="font-display mt-1 text-lg font-bold tabular-nums text-amber-100 md:text-xl">
          <span ref={elapsedRef}>0 д</span>
        </div>
        <div className="mt-0.5 text-[11px] text-slate-500">
          скорость · <span className="text-slate-300">{SPEED_LABELS[speed]}</span>
          {!playing && (
            <span className="ml-1.5 text-amber-300">· пауза</span>
          )}
        </div>
      </div>

      {/* подсказка */}
      <div className="fade-up absolute bottom-6 left-7 z-10 hidden text-[11px] leading-relaxed text-slate-500 lg:block">
        <span className="kbd">клик</span>выбрать планету
        <span className="mx-2 text-slate-700">·</span>
        <span className="kbd">колесо</span>масштаб
        <span className="mx-2 text-slate-700">·</span>
        <span className="kbd">пробел</span>пауза
        <span className="mx-2 text-slate-700">·</span>
        <span className="kbd">Esc</span>сброс выбора
      </div>

      <PlanetRail
        selectedId={selectedId}
        hoverId={hoverId}
        onSelect={setSelectedId}
      />

      <ControlBar
        playing={playing}
        onTogglePlay={() => setPlaying((v) => !v)}
        speed={speed}
        onSpeed={setSpeed}
        showOrbits={showOrbits}
        onToggleOrbits={() => setShowOrbits((v) => !v)}
        showLabels={showLabels}
        onToggleLabels={() => setShowLabels((v) => !v)}
        onResetView={() => setResetSignal((n) => n + 1)}
      />

      {selectedBody && (
        <InfoPanel body={selectedBody} onClose={() => setSelectedId(null)} />
      )}
    </div>
  );
}
