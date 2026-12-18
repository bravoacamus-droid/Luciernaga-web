"use client";

import { useEffect, useRef } from "react";

/** Hace que la luz de `.foco` siga al puntero dentro de su sección. */
export default function Foco() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const seccion = ref.current?.parentElement;
    if (!seccion || !matchMedia("(hover: hover)").matches) return;
    let cuadro = 0;
    const mover = (e: PointerEvent) => {
      cancelAnimationFrame(cuadro);
      cuadro = requestAnimationFrame(() => {
        const r = seccion.getBoundingClientRect();
        seccion.style.setProperty("--x", `${e.clientX - r.left}px`);
        seccion.style.setProperty("--y", `${e.clientY - r.top}px`);
      });
    };
    seccion.addEventListener("pointermove", mover);
    return () => { seccion.removeEventListener("pointermove", mover); cancelAnimationFrame(cuadro); };
  }, []);
  return <span ref={ref} hidden />;
}
