"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { webs } from "@/data/sitio";
import Flecha from "./Flecha";

const DURACION = 6000;

/**
 * Vitrina de webs: un proyecto en pantalla y el resto en la lista. Avanza solo
 * cada pocos segundos; se detiene con el puntero encima, con el foco dentro,
 * fuera de la vista o con «reducir movimiento».
 */
export default function Vitrina() {
  const [actual, setActual] = useState(0);
  const [pausa, setPausa] = useState(false);
  const [visible, setVisible] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const reducido = useRef(false);

  useEffect(() => {
    reducido.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vista = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    if (raiz.current) vista.observe(raiz.current);
    return () => vista.disconnect();
  }, []);

  useEffect(() => {
    if (pausa || !visible || reducido.current) return;
    const reloj = setTimeout(() => setActual((a) => (a + 1) % webs.length), DURACION);
    return () => clearTimeout(reloj);
  }, [actual, pausa, visible]);

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === actual && visible) {
        v.preload = "auto";
        v.currentTime = 0;
        if (!reducido.current) v.play().catch(() => {});
      } else v.pause();
    });
  }, [actual, visible]);

  const ir = (paso: number) => setActual((a) => (a + paso + webs.length) % webs.length);
  const toque = useRef<number | null>(null);
  const w = webs[actual];
  const dominio = w.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <div
      ref={raiz}
      className="vitrina"
      data-pausa={pausa || !visible}
      style={{ "--duracion": `${DURACION}ms` } as CSSProperties}
      onPointerEnter={() => setPausa(true)}
      onPointerLeave={() => setPausa(false)}
      onFocus={() => setPausa(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPausa(false);
      }}
    >
      <div className="vitrina-lista" role="tablist" aria-label="Webs desarrolladas">
        {webs.map((p, i) => (
          <button
            key={p.titulo}
            type="button"
            role="tab"
            id={`web-${i}`}
            aria-selected={i === actual}
            aria-controls="web-panel"
            onClick={() => setActual(i)}
          >
            <strong>{p.titulo}</strong>
            <small>{String(i + 1).padStart(2, "0")}</small>
            <small style={{ gridColumn: "1 / -1" }}>{p.rubro}</small>
          </button>
        ))}
      </div>

      <div className="vitrina-escenario" id="web-panel" role="tabpanel" aria-labelledby={`web-${actual}`}>
        {/* Cabecera táctil (solo tablet): proyecto actual, contador y flechas. */}
        <div className="vitrina-titular">
          <div aria-hidden="true">
            <span className="vitrina-contador">{String(actual + 1).padStart(2, "0")} / {String(webs.length).padStart(2, "0")}</span>
            <strong>{w.titulo}</strong>
            <small>{w.rubro}</small>
          </div>
          <div className="vitrina-flechas">
            <button type="button" aria-label="Proyecto anterior" onClick={() => ir(-1)}><Flecha /></button>
            <button type="button" aria-label="Proyecto siguiente" onClick={() => ir(1)}><Flecha /></button>
          </div>
        </div>
        <div
          className="navegador"
          onPointerDown={(e) => { toque.current = e.pointerType === "touch" ? e.clientX : null; }}
          onPointerUp={(e) => {
            if (toque.current === null) return;
            const dx = e.clientX - toque.current;
            toque.current = null;
            if (Math.abs(dx) > 48) ir(dx < 0 ? 1 : -1);
          }}
        >
          <div className="navegador-barra" aria-hidden="true">
            <i /><i /><i />
            <span>{dominio}</span>
          </div>
          <div className="navegador-pantalla">
            {webs.map((p, i) => (
              <video
                key={p.video}
                ref={(el) => {
                  videos.current[i] = el;
                }}
                src={encodeURI(p.video) + "#t=0.1"}
                muted
                loop
                playsInline
                preload={i === 0 ? "metadata" : "none"}
                data-activo={i === actual}
                aria-label={`Recorrido por la web de ${p.titulo}`}
              />
            ))}
          </div>
        </div>
        <div className="vitrina-detalle">
          <p>{w.texto}</p>
          <a className="enlace" href={w.url} target="_blank" rel="noopener noreferrer" style={{ justifySelf: "start" }}>
            Visitar {dominio} <Flecha />
          </a>
        </div>
      </div>
    </div>
  );
}
