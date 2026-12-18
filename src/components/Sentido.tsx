"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { fases } from "@/data/sitio";

/**
 * Método SENTIDO: la sigla queda fija y cada letra se enciende cuando su fase
 * cruza el centro de la pantalla. En escritorio, junto a la sigla se ve la
 * imagen de la fase activa y los textos pasan a la derecha.
 */
export default function Sentido({ fotos = true }: { fotos?: boolean }) {
  const [activa, setActiva] = useState(0);
  const pasos = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) setActiva(Number((e.target as HTMLElement).dataset.indice));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    pasos.current.forEach((p) => p && obs.observe(p));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="sentido">
      <div className="sentido-fijo" aria-hidden="true">
        <p className="sigla">
          {fases.map((f, i) => (
            <span key={f.letra} data-estado={i === activa ? "activa" : i < activa ? "pasada" : undefined}>
              {f.letra}
            </span>
          ))}
        </p>
        {/* Escritorio: la imagen de la fase activa, fija junto a la sigla. */}
        {fotos && (
          <div className="sentido-visor">
            {fases.map((f, i) => (
              <Image key={f.letra} className="cubre" src={`/images/metodo/${f.img}horizontal.webp`} alt="" fill sizes="40vw" data-activa={i === activa} />
            ))}
            <span className="sentido-visor-rotulo">{String(activa + 1).padStart(2, "0")} / 07 · {fases[activa].titulo}</span>
          </div>
        )}
      </div>
      <ol className="pasos">
        {fases.map((f, i) => (
          <li
            key={f.letra}
            className="paso"
            data-activa={i === activa}
            data-letra={f.letra}
            id={`fase-${f.letra}`}
            data-indice={i}
            ref={(el) => {
              pasos.current[i] = el;
            }}
          >
            <div className="paso-cabeza">
              <b>{String(i + 1).padStart(2, "0")}</b>
              <span className="rotulo">{f.sub}</span>
            </div>
            <h3>
              <span className="brilla">{f.letra}</span>
              {f.titulo.slice(1)}
            </h3>
            <p>{f.texto}</p>
            {fotos && (
              <figure data-revelar="medio">
                <Image className="cubre" src={`/images/metodo/${f.img}horizontal.webp`} alt="" fill sizes="(max-width: 1024px) 100vw, 45vw" />
              </figure>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
