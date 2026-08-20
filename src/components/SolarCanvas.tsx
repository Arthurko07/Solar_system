import { useEffect, useRef } from "react";
import { PLANETS, SUN } from "../data/planets";

const TAU = Math.PI * 2;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function hexToRgba(hex: string, alpha: number) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ringHalf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  a0: number,
  a1: number,
) {
  ctx.save();
  ctx.strokeStyle = "rgba(228,207,162,0.6)";
  ctx.lineWidth = r * 0.42;
  ctx.beginPath();
  ctx.ellipse(x, y, r * 2.05, r * 0.62, -0.35, a0, a1);
  ctx.stroke();
  ctx.strokeStyle = "rgba(178,158,118,0.38)";
  ctx.lineWidth = r * 0.15;
  ctx.beginPath();
  ctx.ellipse(x, y, r * 1.52, r * 0.46, -0.35, a0, a1);
  ctx.stroke();
  ctx.restore();
}

interface Props {
  playing: boolean;
  speed: number;
  showOrbits: boolean;
  showLabels: boolean;
  selectedId: string | null;
  resetSignal: number;
  simDaysRef: { current: number };
  elapsedRef: { current: HTMLSpanElement | null };
  onSelect: (id: string | null) => void;
  onHover: (id: string | null) => void;
}

export default function SolarCanvas(props: Props) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const propsRef = useRef(props);
  const userRef = useRef({ dx: 0, dy: 0, zoom: 1 });

  useEffect(() => {
    propsRef.current = props;
  });

  // сброс ручного смещения/зума при смене цели или по кнопке «Общий вид»
  useEffect(() => {
    userRef.current = { dx: 0, dy: 0, zoom: 1 };
  }, [props.selectedId, props.resetSignal]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let dpr = 1;

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
    };
    resize();
    window.addEventListener("resize", resize);

    // звёздное поле
    const stars = Array.from({ length: 240 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.15 + 0.35,
      p: Math.random() * TAU,
      s: Math.random() * 1.6 + 0.4,
      tint: Math.random(),
    }));

    let meteors: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      max: number;
    }[] = [];
    let meteorTimer = 2.5;

    const view = { scale: 1, cx: 0, cy: 0 };
    let hover: string | null = null;

    const fitScale = () =>
      Math.min(W, H) / (2 * (PLANETS[PLANETS.length - 1].orbitR + 48));
    view.scale = fitScale();
    view.cx = W / 2;
    view.cy = H / 2;

    const posOf = (
      orbitR: number,
      period: number,
      init: number,
      sim: number,
    ) => {
      const a = init - (sim / period) * TAU;
      return { x: Math.cos(a) * orbitR, y: Math.sin(a) * orbitR, a };
    };
    const toScr = (x: number, y: number) => ({
      x: view.cx + x * view.scale,
      y: view.cy + y * view.scale,
    });

    const hitTest = (px: number, py: number): string | null => {
      const sim = propsRef.current.simDaysRef.current;
      const ss = toScr(0, 0);
      const sunR = Math.max(16, SUN.visualR * view.scale);
      if (Math.hypot(px - ss.x, py - ss.y) <= sunR + 4) return SUN.id;
      for (const p of PLANETS) {
        const w = posOf(p.orbitR, p.periodDays, p.initialAngle, sim);
        const s = toScr(w.x, w.y);
        const r = Math.max(5, p.visualR * view.scale);
        if (Math.hypot(px - s.x, py - s.y) <= r + 7) return p.id;
      }
      return null;
    };

    // ---- указатель: панорамирование, наведение, выбор ----
    let dragging = false;
    let moved = false;
    let lx = 0;
    let ly = 0;

    const getPos = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onDown = (e: PointerEvent) => {
      canvas.setPointerCapture(e.pointerId);
      dragging = true;
      moved = false;
      lx = e.clientX;
      ly = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      const { x, y } = getPos(e);
      if (dragging) {
        const dx = e.clientX - lx;
        const dy = e.clientY - ly;
        if (!moved && Math.abs(dx) + Math.abs(dy) > 5) moved = true;
        if (moved) {
          userRef.current.dx += dx;
          userRef.current.dy += dy;
          lx = e.clientX;
          ly = e.clientY;
        }
      }
      const h = hitTest(x, y);
      if (h !== hover) {
        hover = h;
        propsRef.current.onHover(h);
      }
      canvas.style.cursor = h ? "pointer" : moved ? "grabbing" : "grab";
    };
    const onUp = (e: PointerEvent) => {
      if (dragging && !moved) {
        const { x, y } = getPos(e);
        propsRef.current.onSelect(hitTest(x, y));
      }
      dragging = false;
      moved = false;
    };
    const onLeave = () => {
      dragging = false;
      moved = false;
      if (hover) {
        hover = null;
        propsRef.current.onHover(null);
      }
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const f = Math.exp(-e.deltaY * 0.0012);
      userRef.current.zoom = clamp(userRef.current.zoom * f, 0.5, 7);
    };
    const onDbl = () => {
      userRef.current = { dx: 0, dy: 0, zoom: 1 };
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("wheel", onWheel, { passive: false });
    canvas.addEventListener("dblclick", onDbl);

    // ---- главный цикл ----
    let raf = 0;
    let last = performance.now();
    let dashOff = 0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const P = propsRef.current;
      if (P.playing) P.simDaysRef.current += dt * P.speed;
      const sim = P.simDaysRef.current;
      const sel = P.selectedId;
      dashOff += dt * 26;
      const t = now / 1000;

      // табло прошедшего времени
      if (P.elapsedRef.current) {
        const yrs = Math.floor(sim / 365.25);
        const dys = Math.floor(sim - yrs * 365.25);
        P.elapsedRef.current.textContent =
          yrs > 0 ? `${yrs} г ${dys} д` : `${dys} д`;
      }

      // метеоры
      meteorTimer -= dt;
      if (meteorTimer <= 0) {
        meteorTimer = 5 + Math.random() * 7;
        const fromLeft = Math.random() > 0.45;
        meteors.push({
          x: fromLeft ? -40 : W * (0.3 + Math.random() * 0.7),
          y: Math.random() * H * 0.35,
          vx: (fromLeft ? 1 : 0.55) * (420 + Math.random() * 280),
          vy: 190 + Math.random() * 170,
          life: 0,
          max: 1.1,
        });
      }
      meteors = meteors.filter((m) => (m.life += dt) < m.max);

      // цель камеры
      const fit = fitScale();
      const u = userRef.current;
      let ts = fit;
      let tx = W / 2;
      let ty = H / 2;
      if (sel === SUN.id) {
        ts = Math.min(fit * 2.4, 2.6);
      } else if (sel) {
        const p = PLANETS.find((pl) => pl.id === sel);
        if (p) {
          ts = clamp((Math.min(W, H) * 0.38) / p.orbitR, fit * 1.2, 3.2);
          const w = posOf(p.orbitR, p.periodDays, p.initialAngle, sim);
          tx = W / 2 - w.x * ts;
          ty = H / 2 - w.y * ts;
        }
      }
      ts *= u.zoom;
      tx += u.dx;
      ty += u.dy;
      const k = 1 - Math.exp(-dt * 3.6);
      view.scale += (ts - view.scale) * k;
      view.cx += (tx - view.cx) * k;
      view.cy += (ty - view.cy) * k;

      // ============ РИСОВАНИЕ ============
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // фон
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#04060f");
      bg.addColorStop(0.55, "#070b1c");
      bg.addColorStop(1, "#0b0f26");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // туманности
      let g = ctx.createRadialGradient(
        W * 0.16, H * 0.2, 0,
        W * 0.16, H * 0.2, Math.max(W, H) * 0.55,
      );
      g.addColorStop(0, "rgba(64,140,190,0.07)");
      g.addColorStop(1, "rgba(64,140,190,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      g = ctx.createRadialGradient(
        W * 0.86, H * 0.85, 0,
        W * 0.86, H * 0.85, Math.max(W, H) * 0.5,
      );
      g.addColorStop(0, "rgba(214,140,74,0.055)");
      g.addColorStop(1, "rgba(214,140,74,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // звёзды
      for (const st of stars) {
        const a = 0.2 + 0.5 * (0.5 + 0.5 * Math.sin(t * st.s + st.p));
        ctx.globalAlpha = a;
        ctx.fillStyle =
          st.tint < 0.12 ? "#ffd9a0" : st.tint > 0.85 ? "#a8c6ff" : "#e8f0ff";
        const sx = st.x * W;
        const sy = st.y * H;
        if (st.r > 1.05) {
          ctx.beginPath();
          ctx.arc(sx, sy, st.r, 0, TAU);
          ctx.fill();
        } else {
          ctx.fillRect(sx, sy, st.r + 0.5, st.r + 0.5);
        }
      }
      ctx.globalAlpha = 1;

      // метеоры
      for (const m of meteors) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        const fade = 1 - m.life / m.max;
        const tail = 0.14;
        const mg = ctx.createLinearGradient(
          m.x, m.y,
          m.x - m.vx * tail, m.y - m.vy * tail,
        );
        mg.addColorStop(0, `rgba(255,255,255,${0.85 * fade})`);
        mg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = mg;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.vx * tail, m.y - m.vy * tail);
        ctx.stroke();
      }

      const sunS = toScr(0, 0);
      const sunR =
        Math.max(15, SUN.visualR * view.scale) * (1 + 0.03 * Math.sin(t * 1.7));

      // орбиты
      for (const p of PLANETS) {
        const selected = sel === p.id;
        const active = hover === p.id;
        if (!P.showOrbits && !selected && !active) continue;
        ctx.beginPath();
        ctx.arc(sunS.x, sunS.y, p.orbitR * view.scale, 0, TAU);
        ctx.strokeStyle = selected
          ? "rgba(255,198,122,0.55)"
          : active
            ? "rgba(150,200,255,0.5)"
            : "rgba(140,160,220,0.17)";
        ctx.lineWidth = selected || active ? 1.4 : 1;
        ctx.stroke();
      }

      // шлейфы движения
      for (const p of PLANETS) {
        const w = posOf(p.orbitR, p.periodDays, p.initialAngle, sim);
        const R = p.orbitR * view.scale;
        const N = 22;
        const len = 1.05;
        for (let i = 0; i < N; i++) {
          const a0 = w.a + (len * i) / N;
          const a1 = w.a + (len * (i + 1)) / N;
          const f = 1 - i / N;
          ctx.beginPath();
          ctx.arc(sunS.x, sunS.y, R, a0, a1);
          ctx.strokeStyle = hexToRgba(p.color, 0.3 * f * f);
          ctx.lineWidth = Math.max(1, p.visualR * view.scale * 0.5 * f);
          ctx.stroke();
        }
      }

      // солнце: сияние
      let sg = ctx.createRadialGradient(
        sunS.x, sunS.y, sunR * 0.4,
        sunS.x, sunS.y, sunR * 6,
      );
      sg.addColorStop(0, "rgba(255,170,70,0.28)");
      sg.addColorStop(0.35, "rgba(255,140,50,0.1)");
      sg.addColorStop(1, "rgba(255,120,40,0)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sunS.x, sunS.y, sunR * 6, 0, TAU);
      ctx.fill();
      // корона
      ctx.strokeStyle = "rgba(255,180,90,0.1)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(sunS.x, sunS.y, sunR * 1.45, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,180,90,0.05)";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(sunS.x, sunS.y, sunR * 2.1, 0, TAU);
      ctx.stroke();
      // ядро
      sg = ctx.createRadialGradient(
        sunS.x - sunR * 0.25, sunS.y - sunR * 0.25, sunR * 0.1,
        sunS.x, sunS.y, sunR,
      );
      sg.addColorStop(0, "#fff8e3");
      sg.addColorStop(0.45, "#ffd98a");
      sg.addColorStop(0.8, "#ffab4a");
      sg.addColorStop(1, "#f97e2e");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sunS.x, sunS.y, sunR, 0, TAU);
      ctx.fill();

      if (sel === SUN.id) {
        ctx.setLineDash([5, 6]);
        ctx.lineDashOffset = -dashOff;
        ctx.strokeStyle = "rgba(255,205,130,0.9)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(sunS.x, sunS.y, sunR + 9, 0, TAU);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      if (P.showLabels) {
        ctx.font = '600 10px "Golos Text", sans-serif';
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(255,214,150,0.75)";
        ctx.fillText("СОЛНЦЕ", sunS.x, sunS.y + sunR + 17);
      }

      // планеты
      for (const p of PLANETS) {
        const w = posOf(p.orbitR, p.periodDays, p.initialAngle, sim);
        const s = toScr(w.x, w.y);
        const isSel = sel === p.id;
        const isHover = hover === p.id;
        let r = Math.max(4.5, p.visualR * view.scale);
        if (isHover) r *= 1.2;

        const dxs = sunS.x - s.x;
        const dys = sunS.y - s.y;
        const dl = Math.hypot(dxs, dys) || 1;
        const nx = dxs / dl;
        const ny = dys / dl;

        // задняя половина колец Сатурна
        if (p.ringed) ringHalf(ctx, s.x, s.y, r, Math.PI, TAU);

        if (isSel || isHover) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = isSel ? 22 : 14;
        }
        const pg = ctx.createRadialGradient(
          s.x + nx * r * 0.45, s.y + ny * r * 0.45, r * 0.12,
          s.x, s.y, r,
        );
        pg.addColorStop(0, p.colorLight);
        pg.addColorStop(0.55, p.color);
        pg.addColorStop(1, p.colorDark);
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, TAU);
        ctx.fill();
        ctx.shadowBlur = 0;

        // полосы облаков у гигантов
        if (p.id === "jupiter" || p.id === "saturn") {
          ctx.save();
          ctx.beginPath();
          ctx.arc(s.x, s.y, r * 1.01, 0, TAU);
          ctx.clip();
          ctx.translate(s.x, s.y);
          ctx.rotate(-0.14);
          ctx.strokeStyle = hexToRgba(p.colorDark, 0.5);
          ctx.lineWidth = r * 0.16;
          for (const kk of [-0.42, 0.12, 0.55]) {
            ctx.beginPath();
            ctx.moveTo(-r * 1.2, kk * r);
            ctx.lineTo(r * 1.2, kk * r);
            ctx.stroke();
          }
          ctx.strokeStyle = hexToRgba(p.colorLight, 0.5);
          ctx.lineWidth = r * 0.11;
          ctx.beginPath();
          ctx.moveTo(-r * 1.2, -0.12 * r);
          ctx.lineTo(r * 1.2, -0.12 * r);
          ctx.stroke();
          ctx.restore();
        }

        // передняя половина колец
        if (p.ringed) ringHalf(ctx, s.x, s.y, r, 0, Math.PI);

        // Луна у Земли
        if (p.id === "earth") {
          const ma = -(sim / 27.32) * TAU + 1.2;
          const mo = r + Math.max(5, 6.5 * view.scale);
          const mx = s.x + Math.cos(ma) * mo;
          const my = s.y + Math.sin(ma) * mo;
          ctx.fillStyle = "#c9ccd6";
          ctx.beginPath();
          ctx.arc(mx, my, Math.max(1.6, 2.1 * view.scale), 0, TAU);
          ctx.fill();
        }

        // кольцо выбора
        if (isSel) {
          ctx.setLineDash([5, 6]);
          ctx.lineDashOffset = -dashOff;
          ctx.strokeStyle = "rgba(255,200,120,0.9)";
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.arc(s.x, s.y, r + 8, 0, TAU);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // подписи
        if (P.showLabels || isHover || isSel) {
          ctx.font = '600 10px "Golos Text", sans-serif';
          ctx.textAlign = "center";
          ctx.fillStyle = isSel
            ? "rgba(255,214,150,0.95)"
            : isHover
              ? "rgba(255,255,255,0.95)"
              : "rgba(205,218,250,0.68)";
          ctx.fillText(p.name.toUpperCase(), s.x, s.y + r + 16);
        }

        // всплывающая подсказка
        if (isHover && !isSel) {
          ctx.font = '600 11px "Golos Text", sans-serif';
          const tw = ctx.measureText(p.name).width;
          const bw = tw + 18;
          const bh = 23;
          const bx = s.x - bw / 2;
          const by = s.y - r - 32;
          ctx.fillStyle = "rgba(9,14,30,0.92)";
          ctx.strokeStyle = "rgba(130,160,230,0.4)";
          ctx.lineWidth = 1;
          roundRectPath(ctx, bx, by, bw, bh, 7);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#dbe6ff";
          ctx.textAlign = "center";
          ctx.fillText(p.name, s.x, by + 15.5);
        }
      }

      // виньетка
      const vg = ctx.createRadialGradient(
        W / 2, H / 2, Math.min(W, H) * 0.35,
        W / 2, H / 2, Math.max(W, H) * 0.75,
      );
      vg.addColorStop(0, "rgba(3,5,12,0)");
      vg.addColorStop(1, "rgba(3,5,12,0.5)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("wheel", onWheel);
      canvas.removeEventListener("dblclick", onDbl);
    };
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <canvas ref={canvasRef} className="block h-full w-full touch-none" />
    </div>
  );
}
