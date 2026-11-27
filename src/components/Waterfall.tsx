"use client";
import { useEffect, useRef } from "react";
export default function Waterfall({ running }: { running: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    if (
      !running ||
      !el ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const ctx = el.getContext("2d", { alpha: true });
    if (!ctx) return;
    let frame = 0,
      last = 0,
      w = innerWidth,
      h = innerHeight;
    const ratio = Math.min(devicePixelRatio, 1.4);
    function resize() {
      w = innerWidth;
      h = innerHeight;
      el!.width = w * ratio;
      el!.height = h * ratio;
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);
    const count = w < 700 ? 145 : 260;
    let seed = 518;
    function rnd() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }
    const drops = Array.from({ length: count }, () => ({
      x: rnd() * w,
      y: rnd() * h,
      r: 1 + rnd() * (rnd() > 0.83 ? 12 : 3),
      v: 300 + rnd() * 1000,
      drift: (rnd() - 0.5) * 35,
      phase: rnd() * 6.28,
    }));
    let time = 0;
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (now - last < 22) return;
      const dt = Math.min((now - last) / 1000, 0.045);
      last = now;
      time += dt;
      ctx.clearRect(0, 0, w, h);
      const background = ctx.createLinearGradient(0, 0, w, h);
      background.addColorStop(0, "#080b11");
      background.addColorStop(0.5, "#0b1520");
      background.addColorStop(1, "#100b13");
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, w, h);
      // Continuous falling sheets: transparent bodies, bright refractive ridges and foam.
      const center = w * 0.5,
        span = w < 700 ? w * 0.95 : w * 0.7;
      for (let j = 0; j < 48; j++) {
        const base = center - span / 2 + (span * j) / 47;
        const width = 4 + (j % 5) * 3;
        ctx.beginPath();
        ctx.moveTo(base, -40);
        for (let y = 0; y < h + 60; y += 35) {
          const bend =
            Math.sin(y * 0.012 - time * 3.5 + j * 0.7) * (5 + (j % 4)) +
            Math.sin(y * 0.026 - time * 6 + j) * 2;
          ctx.lineTo(base + bend, y);
        }
        const g = ctx.createLinearGradient(
          base - width,
          0,
          base + width * 3,
          0,
        );
        g.addColorStop(0, "rgba(124,180,208,0)");
        g.addColorStop(0.4, "rgba(181,224,244,.045)");
        g.addColorStop(0.55, "rgba(235,250,255,.19)");
        g.addColorStop(0.64, "rgba(148,198,225,.025)");
        g.addColorStop(1, "rgba(125,188,218,0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = width * 3;
        ctx.stroke();
        ctx.strokeStyle = `rgba(210,241,255,${0.04 + (j % 4) * 0.018})`;
        ctx.lineWidth = 0.5 + (j % 3) * 0.45;
        ctx.stroke();
      }
      // Longitudinal highlights travel downward, so the flow is unambiguous.
      for (let j = 0; j < 60; j++) {
        const x = center - span / 2 + span * ((j * 0.618) % 1);
        const y = ((time * (250 + (j % 8) * 40) + j * 173) % (h + 280)) - 140;
        const streak = ctx.createLinearGradient(0, y, 0, y + 100);
        streak.addColorStop(0, "rgba(213,242,255,0)");
        streak.addColorStop(0.75, "rgba(213,242,255,.32)");
        streak.addColorStop(1, "rgba(213,242,255,0)");
        ctx.strokeStyle = streak;
        ctx.lineWidth = 0.5 + (j % 3);
        ctx.beginPath();
        ctx.moveTo(x + Math.sin(time + j) * 7, y);
        ctx.quadraticCurveTo(
          x + 4,
          y + 50,
          x + Math.sin(time + j + 0.8) * 7,
          y + 100,
        );
        ctx.stroke();
      }
      // Individual droplets: gravity, lens body, white rim and a small specular highlight.
      for (const d of drops) {
        d.v += dt * 90;
        d.y += d.v * dt;
        d.x += d.drift * dt;
        if (d.y > h + 45) {
          d.y = -20 - rnd() * 100;
          d.x = rnd() * w;
          d.v = 300 + rnd() * 800;
        }
        const x = d.x + Math.sin(time * 2 + d.phase) * 3,
          y = d.y;
        const ry = d.r * (1.3 + Math.min(d.v / 1100, 0.9));
        ctx.save();
        ctx.translate(x, y);
        const lens = ctx.createRadialGradient(
          -d.r * 0.35,
          -ry * 0.4,
          0.1,
          0,
          0,
          ry,
        );
        lens.addColorStop(0, "rgba(249,255,255,.72)");
        lens.addColorStop(0.15, "rgba(196,232,249,.23)");
        lens.addColorStop(0.6, "rgba(91,159,201,.035)");
        lens.addColorStop(0.86, "rgba(202,237,252,.2)");
        lens.addColorStop(1, "rgba(243,252,255,.56)");
        ctx.fillStyle = lens;
        ctx.beginPath();
        ctx.moveTo(0, -ry * 1.7);
        ctx.bezierCurveTo(d.r * 0.3, -ry * 0.7, d.r, 0, d.r, ry * 0.25);
        ctx.bezierCurveTo(d.r, ry * 1.2, -d.r, ry * 1.2, -d.r, ry * 0.25);
        ctx.bezierCurveTo(-d.r, 0, -d.r * 0.3, -ry * 0.7, 0, -ry * 1.7);
        ctx.fill();
        ctx.strokeStyle = "rgba(219,245,255,.36)";
        ctx.lineWidth = 0.7;
        ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,.7)";
        ctx.beginPath();
        ctx.ellipse(
          -d.r * 0.35,
          0,
          Math.max(0.5, d.r * 0.13),
          Math.max(1, ry * 0.3),
          -0.2,
          0,
          Math.PI * 2,
        );
        ctx.fill();
        ctx.restore();
      }
      // Fine spray and the pool at the foot of the waterfall.
      const mist = ctx.createRadialGradient(
        center,
        h,
        5,
        center,
        h,
        span * 0.65,
      );
      mist.addColorStop(0, "rgba(190,232,249,.13)");
      mist.addColorStop(1, "rgba(120,190,222,0)");
      ctx.fillStyle = mist;
      ctx.fillRect(0, h - span * 0.7, w, span * 0.7);
      for (let j = 0; j < 36; j++) {
        const x = center + Math.sin(j * 19.2) * span * 0.6;
        const y = h - ((time * 75 + j * 18) % 95);
        ctx.fillStyle = `rgba(219,244,255,${0.06 + (j % 3) * 0.025})`;
        ctx.beginPath();
        ctx.ellipse(
          x + Math.sin(time * 2 + j) * 10,
          y,
          1 + (j % 3),
          0.6 + (j % 2),
          0,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, w, h);
    };
  }, [running]);
  return (
    <canvas ref={canvas} className="waterfall-canvas" aria-hidden="true" />
  );
}
