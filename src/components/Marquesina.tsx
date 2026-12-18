"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Cinta infinita de logotipos en dos filas que avanzan en sentidos opuestos.
 * El cursor la dirige: hacia la derecha acelera en ese sentido, hacia la
 * izquierda invierte la marcha, y al centro casi se detiene. También se puede
 * arrastrar con el dedo o el ratón. Cada logo se enciende a color al pasar.
 */
export default function Marquesina({ logos }: { logos: string[] }) {
  const raiz = useRef<HTMLDivElement>(null);
  const filas = useRef<(HTMLDivElement | null)[]>([]);
  const mitad = Math.ceil(logos.length / 2);
  const grupos = [logos.slice(0, mitad), logos.slice(mitad)];

  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const BASE = 0.45;
    const pos = [0, 0];
    let vel = BASE, objetivo = quieto ? 0 : BASE;
    let arrastre: { x: number; inicio: number[] } | null = null;
    let visible = false, cuadro = 0;

    const ancho = (i: number) => (filas.current[i]?.scrollWidth ?? 0) / 2;
    const pintar = () => {
      filas.current.forEach((f, i) => {
        if (!f) return;
        const w = ancho(i) || 1;
        pos[i] = ((pos[i] % w) + w) % w;
        f.style.transform = `translate3d(${-pos[i]}px, 0, 0)`;
      });
    };
    const bucle = () => {
      vel += (objetivo - vel) * 0.06;
      if (!arrastre) {
        pos[0] += vel;
        pos[1] -= vel;
      }
      pintar();
      if (visible) cuadro = requestAnimationFrame(bucle);
    };

    const mover = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (arrastre) {
        const d = e.clientX - arrastre.x;
        pos[0] = arrastre.inicio[0] - d;
        pos[1] = arrastre.inicio[1] + d;
        pintar();
        return;
      }
      if (e.pointerType !== "mouse" || quieto) return;
      const dx = ((e.clientX - r.left) / r.width) * 2 - 1; // -1 … 1
      objetivo = Math.abs(dx) < 0.12 ? 0.08 : dx * 3.2;
    };
    const salir = () => { objetivo = quieto ? 0 : BASE; };
    const bajar = (e: PointerEvent) => {
      arrastre = { x: e.clientX, inicio: [...pos] };
      el.setPointerCapture(e.pointerId);
      el.dataset.arrastrando = "";
    };
    const soltar = (e: PointerEvent) => {
      if (!arrastre) return;
      arrastre = null;
      el.releasePointerCapture(e.pointerId);
      delete el.dataset.arrastrando;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(cuadro);
      if (visible) cuadro = requestAnimationFrame(bucle);
    });
    io.observe(el);
    el.addEventListener("pointermove", mover);
    el.addEventListener("pointerleave", salir);
    el.addEventListener("pointerdown", bajar);
    el.addEventListener("pointerup", soltar);
    el.addEventListener("pointercancel", soltar);
    return () => {
      io.disconnect();
      cancelAnimationFrame(cuadro);
      el.removeEventListener("pointermove", mover);
      el.removeEventListener("pointerleave", salir);
      el.removeEventListener("pointerdown", bajar);
      el.removeEventListener("pointerup", soltar);
      el.removeEventListener("pointercancel", soltar);
    };
  }, []);

  return (
    <div ref={raiz} className="marquesina" role="region" aria-label="Organizaciones que han confiado en Luciérnaga">
      {grupos.map((grupo, f) => (
        <div
          key={f}
          className="marquesina-fila"
          ref={(el) => {
            filas.current[f] = el;
          }}
        >
          {[...grupo, ...grupo].map((src, i) => (
            <div key={i} className="logo-celda" aria-hidden={i >= grupo.length || undefined}>
              <Image src={src} alt="" width={240} height={160} sizes="200px" draggable={false} />
            </div>
          ))}
        </div>
      ))}
      <p className="marquesina-pista" aria-hidden="true">Mueve el cursor para dirigir · arrastra para explorar</p>
    </div>
  );
}
