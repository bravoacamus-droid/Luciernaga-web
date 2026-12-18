import type { Metadata } from "next";
import Image from "next/image";
import { Cabeza, CabezaPagina, Llamada } from "@/components/Bloques";
import Flecha from "@/components/Flecha";
import Foco from "@/components/Foco";
import Luciernagas from "@/components/Luciernagas";
import { directora, equipo } from "@/data/sitio";

export const metadata: Metadata = {
  title: "Equipo",
  description: "Las personas detrás de Luciérnaga: estrategia, creatividad y tecnología.",
};

export default function Equipo() {
  return (
    <>
      <CabezaPagina
        rotulo="Equipo"
        titulo="¿Quién está *detrás?*"
        lead="Un equipo multidisciplinario que une estrategia, creatividad y tecnología."
        fondo="/images/metodo/fase6horizontal.webp"
      />

      <section className="seccion tono-noche grano foco" aria-labelledby="fundadora">
        <Foco />
        <Luciernagas />
        <div className="contenedor fundadora">
          <figure className="fundadora-foto" data-revelar="medio">
            <Image className="cubre" src={directora.foto} alt={`Retrato de ${directora.nombre}`} fill sizes="(max-width: 1024px) 100vw, 42vw" />
          </figure>
          <div className="fundadora-texto">
            <span className="rotulo" data-revelar="bloque">Fundadora</span>
            <blockquote style={{ marginTop: 24 }} data-revelar="bloque">
              <p>
                «Si tu marca no comunica con intención, <em>otros llenarán el silencio</em> por ti.»
              </p>
            </blockquote>
            <div className="fundadora-firma" data-revelar="bloque">
              <strong id="fundadora">{directora.nombre}</strong>
              <span className="meta">{directora.cargo} de Luciérnaga</span>
              <p style={{ marginTop: 10, maxWidth: "56ch" }}>{directora.bio}</p>
              <a className="enlace" href={directora.linkedin} target="_blank" rel="noopener noreferrer" style={{ justifySelf: "start" }}>
                LinkedIn <Flecha />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="seccion tono-papel" aria-labelledby="equipo-titulo">
        <div className="contenedor">
          <Cabeza id="equipo-titulo" rotulo="El equipo" titulo="Estrategia, creatividad|y *tecnología.*" />
          <ul className="equipo">
            {equipo.map((p, i) => (
              <li key={p.nombre} className="persona" data-revelar="bloque" style={{ ["--retraso" as string]: `${(i % 5) * 0.08}s` }}>
                <div className="persona-foto">
                  <Image className="cubre" src={p.foto} alt="" fill sizes="(max-width: 1024px) 45vw, 18vw" />
                </div>
                <h3>
                  {p.linkedin ? (
                    <a href={p.linkedin} target="_blank" rel="noopener noreferrer">{p.nombre}</a>
                  ) : (
                    p.nombre
                  )}
                </h3>
                <p className="meta">{p.rol}</p>
                <p style={{ marginTop: 8, fontSize: "0.9375rem" }}>{p.bio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Llamada titulo="Sumemos tu *luz* al equipo." />
    </>
  );
}
