"use client";

import { useEffect, useRef, useState } from "react";
import { servicios } from "@/data/sitio";
import VideoQuieto from "./VideoQuieto";

/**
 * Servicios en escenario fijo: en escritorio la pantalla queda quieta y su
 * vídeo cambia cuando cada servicio cruza el centro de la vista. En tablet,
 * cada servicio lleva su vídeo; en móvil, cada deslizamiento pasa al siguiente.
 */
export default function Escena({ detalle = false }: { detalle?: boolean }) {
  const [activo, setActivo] = useState(0);
  const items = useRef<(HTMLElement | null)[]>([]);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const pantalla = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Móvil: la lista es una ventana con encaje; cada deslizamiento muestra un servicio.
    const movil = matchMedia("(max-width: 699px)").matches;
    const ventana = items.current[0]?.parentElement ?? null;
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActivo(Number((e.target as HTMLElement).dataset.indice));
      },
      movil ? { root: ventana, threshold: 0.6 } : { rootMargin: "-45% 0px -45% 0px" },
    );
    items.current.forEach((el) => el && obs.observe(el));
    const vista = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (pantalla.current) vista.observe(pantalla.current);
    return () => { obs.disconnect(); vista.disconnect(); };
  }, []);

  useEffect(() => {
    // La pantalla fija existe en escritorio y en móvil; en tablet cada servicio va en lista.
    if (!matchMedia("(min-width: 1025px), (max-width: 699px)").matches) return;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === activo && visible) {
        v.preload = "auto";
        if (!quieto) v.play().catch(() => {});
      } else v.pause();
    });
  }, [activo, visible]);

  return (
    <div className="escena">
      <div ref={pantalla} className="escena-pantalla" aria-hidden="true">
        {servicios.map((s, i) => (
          <video
            key={s.video}
            ref={(el) => {
              videos.current[i] = el;
            }}
            src={encodeURI(s.video) + "#t=0.1"}
            muted
            loop
            playsInline
            preload={i === 0 ? "metadata" : "none"}
            data-activo={i === activo}
          />
        ))}
        <div className="escena-rotulo">
          <strong>{servicios[activo].titulo}</strong>
          <span className="escena-marcas">
            {servicios.map((s, i) => <i key={s.id} data-activo={i === activo} />)}
          </span>
        </div>
      </div>

      <ol className="escena-lista">
        {servicios.map((s, i) => (
          <li
            key={s.id}
            id={detalle ? s.id : undefined}
            className="escena-item"
            data-indice={i}
            data-activo={i === activo}
            ref={(el) => {
              items.current[i] = el;
            }}
          >
            <div className="escena-movil">
              <VideoQuieto src={s.video} etiqueta={`Muestra de ${s.titulo.toLowerCase()}`} />
            </div>
            <span className="escena-num">{String(i + 1).padStart(2, "0")} / {String(servicios.length).padStart(2, "0")}</span>
            <h3>{s.titulo}</h3>
            <p>{s.texto}</p>
            {detalle && (
              <ul className="puntos">
                {s.puntos.map((p) => <li key={p}>{p}</li>)}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
