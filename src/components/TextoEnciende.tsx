"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/**
 * Frase que se enciende palabra a palabra mientras se recorre con el scroll.
 * Las palabras entre *asteriscos* se encienden en oro. Sin JS o con movimiento
 * reducido se ve completa.
 */
export default function TextoEnciende({ texto, className = "" }: { texto: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const palabras: { p: string; oro: boolean }[] = [];
  texto.split("*").forEach((tramo, k) =>
    tramo.split(" ").filter(Boolean).forEach((p) => palabras.push({ p, oro: k % 2 === 1 })),
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const spans = [...el.querySelectorAll<HTMLSpanElement>(":scope > span")];
    let cuadro = 0;
    const pintar = () => {
      const r = el.getBoundingClientRect();
      const vh = innerHeight;
      const avance = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = avance * spans.length;
      spans.forEach((s, i) => s.style.setProperty("--on", String(Math.min(1, Math.max(0, n - i)))));
    };
    const alMover = () => { cancelAnimationFrame(cuadro); cuadro = requestAnimationFrame(pintar); };
    pintar();
    addEventListener("scroll", alMover, { passive: true });
    addEventListener("resize", alMover);
    return () => { removeEventListener("scroll", alMover); removeEventListener("resize", alMover); cancelAnimationFrame(cuadro); };
  }, []);

  return (
    <p ref={ref} className={`enciende ${className}`}>
      {palabras.map(({ p, oro }, i) => (
        <span key={i} data-oro={oro ? "" : undefined} style={{ "--on": 1 } as CSSProperties}>
          {p}{" "}
        </span>
      ))}
    </p>
  );
}
