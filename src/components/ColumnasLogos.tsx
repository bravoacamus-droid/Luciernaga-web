"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Columnas de logos que suben y bajan (3 en móvil, 5 en tablet, 7 en escritorio). Cada logo se pone a color
 * solo mientras cruza la línea central de la ventana; al pasar vuelve a gris.
 */
export default function ColumnasLogos({ logos, columnas = 3 }: { logos: string[]; columnas?: number }) {
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = raiz.current;
    if (!el || getComputedStyle(el).display === "none") return;
    const celdas = [...el.querySelectorAll<HTMLElement>("span")];
    let cuadro = 0;
    let visible = false;
    const pintar = () => {
      const caja = el.getBoundingClientRect();
      const linea = caja.top + caja.height / 2;
      for (const c of celdas) {
        const r = c.getBoundingClientRect();
        const cruza = r.top <= linea && r.bottom >= linea;
        if (cruza !== (c.dataset.linea === "1")) c.dataset.linea = cruza ? "1" : "";
      }
      if (visible) cuadro = requestAnimationFrame(pintar);
    };
    const vista = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(cuadro);
      if (visible) cuadro = requestAnimationFrame(pintar);
    });
    vista.observe(el);
    return () => {
      vista.disconnect();
      cancelAnimationFrame(cuadro);
    };
  }, []);

  return (
    <div ref={raiz} className="columnas-logos" data-cols={columnas} aria-hidden="true">
      {Array.from({ length: columnas }, (_, c) => {
        const col = logos.filter((_, i) => i % columnas === c);
        return (
          <div key={c} className="columna-logos" style={{ ["--dur" as string]: `${34 + c * 6}s` }}>
            {[...col, ...col].map((src, i) => (
              <span key={i}>
                <Image src={src} alt="" width={240} height={160} sizes="120px" />
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );
}
