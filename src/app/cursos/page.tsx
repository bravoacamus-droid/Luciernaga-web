import type { Metadata } from "next";
import Image from "next/image";
import { CabezaPagina, Llamada } from "@/components/Bloques";
import { cursos } from "@/data/sitio";

export const metadata: Metadata = {
  title: "Cursos",
  description: "Cursos, talleres y diplomados en marca personal, liderazgo e inteligencia artificial.",
};

export default function Cursos() {
  return (
    <>
      <CabezaPagina
        rotulo="Cursos y talleres"
        titulo="¿Quieres aprender a *brillar?*"
        lead="Talleres, diplomados y programas en marca personal, liderazgo e inteligencia artificial."
        fondo="/images/metodo/fase5horizontal.webp"
      />
      <section className="seccion tono-papel" aria-label="Cursos">
        <div className="contenedor">
          <ul className="cursos">
            {cursos.map((c) => (
              <li key={c.titulo} className="curso" data-revelar="bloque">
                <figure className="curso-foto">
                  <Image className="cubre" src={c.img} alt="" fill sizes="(max-width: 1024px) 100vw, 30vw" />
                </figure>
                <div className="curso-texto">
                  <div className="curso-cabeza">
                    <span className="curso-logo"><Image className="cubre" src={c.logo} alt="" fill sizes="52px" /></span>
                    <span className="etiqueta">{c.tipo}</span>
                  </div>
                  <h2 className="titulo-s" style={{ fontSize: "clamp(1.5rem, 2.6vw, 2.25rem)" }}>{c.titulo}</h2>
                  <p>{c.texto}</p>
                </div>
                <p className="meta meta-d">Dirigido a<br />{c.para}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Llamada titulo="Consulta fechas e *inscripciones.*" />
    </>
  );
}
