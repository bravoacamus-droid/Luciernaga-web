"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef } from "react";

/**
 * «Luciérnaga ilumina»: la portada muestra Lima con la ciudad apagada y el
 * cursor es una luciérnaga que enciende las luces a su paso. Al cargar, la
 * ciudad se enciende entera un instante y la luz se recoge en el cursor.
 * Sin puntero (móvil) la luz recorre sola la Costa Verde. Con «reducir
 * movimiento», la ciudad queda encendida y quieta.
 */
/** Foto con dirección de arte: vertical en móvil, horizontal desde 700 px. */
function Foto({ horizontal, vertical, className }: { horizontal: string; vertical: string; className?: string }) {
  const comun = { alt: "", fill: true, priority: true, quality: 90 } as const;
  const { props: h } = getImageProps({ ...comun, src: horizontal, sizes: "100vw" });
  const { props: v } = getImageProps({ ...comun, src: vertical, sizes: "100vw" });
  return (
    <picture>
      <source media="(max-width: 699px)" srcSet={v.srcSet} sizes={v.sizes} />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...h} className={className} />
    </picture>
  );
}

export default function FondoPortada() {
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = raiz.current;
    const seccion = el?.parentElement;
    if (!el || !seccion) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.quieto = "";
      return;
    }

    const conPuntero = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let inicio = performance.now();
    let x = 0.72, y = 0.55, tx = x, ty = y;
    let r = 0, base = 0;
    let usado = false, visible = true, cuadro = 0;

    // Recorrido automático: una elipse lenta sobre la costa y la ciudad.
    const paseo = (t: number) => {
      const a = t / 5200;
      if (el.clientHeight > el.clientWidth) return [0.62 + Math.cos(a) * 0.2, 0.74 + Math.sin(a * 1.3) * 0.12];
      return [0.7 + Math.cos(a) * 0.14, 0.56 + Math.sin(a * 1.3) * 0.2];
    };

    const pintar = (ahora: number) => {
      // Mientras corre la intro, la luz espera a que se retire el telón.
      if (document.documentElement.dataset.intro === "activo") inicio = ahora;
      const t = ahora - inicio;
      // Entrada: la ciudad se enciende entera (0–1,6 s) y la luz se recoge (1,6–3 s).
      const abre = Math.min(1, t / 1600);
      const recoge = Math.min(1, Math.max(0, (t - 1800) / 1400));
      const suave = (v: number) => 1 - Math.pow(1 - v, 3);
      const radioMax = Math.hypot(el.clientWidth, el.clientHeight) * 1.1;
      const radioLuz = Math.min(el.clientWidth, el.clientHeight) * (conPuntero ? 0.42 : 0.55);
      const objetivoR = suave(abre) * radioMax * (1 - suave(recoge)) + radioLuz * suave(recoge);
      r += (objetivoR - r) * 0.2;
      base += (0.1 * suave(recoge) - base) * 0.05;

      if (!usado || !conPuntero) [tx, ty] = paseo(t);
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;

      el.style.setProperty("--x", `${(x * 100).toFixed(2)}%`);
      el.style.setProperty("--y", `${(y * 100).toFixed(2)}%`);
      el.style.setProperty("--r", `${r.toFixed(0)}px`);
      el.style.setProperty("--base", base.toFixed(3));
      if (visible) cuadro = requestAnimationFrame(pintar);
    };

    const mover = (e: PointerEvent) => {
      const caja = seccion.getBoundingClientRect();
      tx = (e.clientX - caja.left) / caja.width;
      ty = (e.clientY - caja.top) / caja.height;
      usado = true;
    };
    const vista = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(cuadro);
      if (visible) cuadro = requestAnimationFrame(pintar);
    });
    vista.observe(seccion);
    if (conPuntero) seccion.addEventListener("pointermove", mover);
    cuadro = requestAnimationFrame(pintar);
    return () => {
      vista.disconnect();
      cancelAnimationFrame(cuadro);
      seccion.removeEventListener("pointermove", mover);
    };
  }, []);

  return (
    <div ref={raiz} className="portada-fondo" aria-hidden="true">
      <Foto className="foto-apagada" horizontal="/images/hero-apagada.webp" vertical="/images/hero-movil-apagada.webp" />
      <div className="foto-encendida">
        <Foto horizontal="/images/hero-encendida.webp" vertical="/images/hero-movil-encendida.webp" />
      </div>
      <span className="halo-luz" />
      <span className="luciernaga-cursor" />
    </div>
  );
}
