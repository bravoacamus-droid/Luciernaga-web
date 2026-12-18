"use client";

import { useEffect, useRef } from "react";

/**
 * Luciérnagas: puntos de luz dorada que flotan y parpadean despacio.
 * Solo se animan mientras su sección está a la vista; con «reducir movimiento»
 * se dibujan una vez, quietas.
 */
export default function Luciernagas({ cantidad = 38 }: { cantidad?: number }) {
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = lienzo.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let w = 0, h = 0, cuadro = 0, visible = false;

    type P = { x: number; y: number; r: number; vx: number; vy: number; fase: number; vel: number };
    let ps: P[] = [];
    const sembrar = () => {
      const n = Math.round(cantidad * Math.min(1, (w * h) / (1280 * 800)) + 10);
      ps = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.8 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.05 - Math.random() * 0.22,
        fase: Math.random() * Math.PI * 2,
        vel: 0.006 + Math.random() * 0.014,
      }));
    };
    const medir = () => {
      const r = c.getBoundingClientRect();
      w = r.width; h = r.height;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sembrar();
    };
    const dibujar = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        if (!quieto) {
          p.fase += p.vel;
          p.x += p.vx + Math.sin(p.fase * 0.7) * 0.15;
          p.y += p.vy;
          if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
        }
        const brillo = 0.25 + 0.75 * Math.pow((Math.sin(p.fase) + 1) / 2, 3);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 9);
        g.addColorStop(0, `rgba(255, 226, 154, ${0.95 * brillo})`);
        g.addColorStop(0.25, `rgba(245, 194, 70, ${0.38 * brillo})`);
        g.addColorStop(1, "rgba(245, 194, 70, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 9, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const bucle = () => {
      dibujar();
      if (visible && !quieto) cuadro = requestAnimationFrame(bucle);
    };

    medir();
    dibujar();
    const ro = new ResizeObserver(() => { medir(); dibujar(); });
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(cuadro);
      if (visible && !quieto) cuadro = requestAnimationFrame(bucle);
    });
    io.observe(c);
    return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(cuadro); };
  }, [cantidad]);

  return <canvas ref={lienzo} className="luciernagas" aria-hidden="true" />;
}
