import Link from "next/link";
import type { CSSProperties } from "react";
import { fases } from "@/data/sitio";
import Flecha from "./Flecha";

/**
 * Avance del método en Inicio: la sigla completa, una luz que la recorre letra
 * a letra y el nombre de cada fase. El detalle vive en /metodo.
 */
export default function MetodoPrevio() {
  return (
    <div className="previo">
      <ol className="previo-sigla" aria-label="Las siete fases del método SENTIDO">
        {fases.map((f, i) => (
          <li key={f.letra} style={{ "--i": i } as CSSProperties} data-revelar="bloque">
            <Link href={`/metodo#fase-${f.letra}`}>
              <span className="previo-letra" aria-hidden="true">{f.letra}</span>
              <strong>{f.titulo}</strong>
              <small>{f.sub}</small>
            </Link>
          </li>
        ))}
      </ol>
      <div className="previo-pie" data-revelar="bloque">
        <p className="relleno">Este es solo el mapa. En la página del método descubrirás qué hacemos en cada fase, del diagnóstico a la mejora continua.</p>
        <Link href="/metodo" className="enlace">
          Conoce el método completo <Flecha />
        </Link>
      </div>
    </div>
  );
}
