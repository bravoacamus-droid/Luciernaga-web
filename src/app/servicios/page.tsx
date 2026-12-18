import type { Metadata } from "next";
import Image from "next/image";
import { Cabeza, CabezaPagina, Llamada } from "@/components/Bloques";
import Escena from "@/components/Escena";
import Vitrina from "@/components/Vitrina";
import { consultorias, fotosProyectos } from "@/data/sitio";

export const metadata: Metadata = {
  title: "Servicios",
  description: "Branding, producción audiovisual, prevención de crisis, posicionamiento en medios, responsabilidad social, desarrollo web y consultorías.",
};

export default function Servicios() {
  return (
    <>
      <CabezaPagina
        rotulo="Servicios"
        titulo="¿Qué necesita tu *marca?*"
        lead="Transformamos ideas en impacto y estrategia en resultados, con piezas pensadas para cada canal."
        video="/images/servicios/medios.mp4"
      />

      <section className="seccion tono-papel" aria-label="Servicios" style={{ paddingTop: "clamp(24px, 4vw, 56px)" }}>
        <div className="contenedor">
          <Escena detalle />
        </div>
      </section>

      <section id="web" className="seccion tono-noche grano" aria-labelledby="web-titulo">
        <div className="contenedor">
          <div className="cabeza-fila">
            <Cabeza id="web-titulo" rotulo="Desarrollo y posicionamiento web" titulo="¿Necesitas una web que *convierta?*" />
            <p data-revelar="bloque">Sitios web, SEO, SEM y redacción de blog.</p>
          </div>
          <Vitrina />
        </div>
      </section>

      <section id="consultorias" className="seccion tono-marfil" aria-labelledby="consultorias-titulo">
        <div className="contenedor">
          <Cabeza id="consultorias-titulo" rotulo="Consultorías especializadas" titulo="¿Qué *liderazgo* quieres fortalecer?" />
          <ul className="lista-ed con-imagen" style={{ marginTop: "clamp(32px, 4vw, 56px)" }}>
            {consultorias.map((c) => (
              <li key={c.titulo} data-revelar="bloque">
                <div>
                  <h3>{c.titulo}</h3>
                  <p className="meta" style={{ marginTop: 8 }}>{c.para}</p>
                </div>
                <figure className="miniatura">
                  <Image className="cubre" src={c.img} alt="" fill sizes="(max-width: 1024px) 100vw, 22vw" style={c.img.endsWith(".png") ? { objectFit: "contain", objectPosition: "50% 100%" } : undefined} />
                </figure>
                <div style={{ display: "grid", gap: 12 }}>
                  <p className="frase">«{c.frase}»</p>
                  <p>{c.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="seccion tono-papel" aria-labelledby="proyectos-titulo">
        <div className="contenedor cabeza-fila">
          <Cabeza id="proyectos-titulo" rotulo="Proyectos" titulo="Donde la estrategia cobra *vida.*" />
          <p data-revelar="bloque">Emprendimientos, agencias, consultoras, campañas políticas y entidades del Estado.</p>
        </div>
        <div className="galeria" role="region" aria-label="Galería de proyectos" tabIndex={0}>
          {fotosProyectos.map((src, i) => (
            <figure key={src}>
              <Image className="cubre" src={src} alt={`Proyecto ${i + 1}`} fill sizes="(max-width: 1024px) 70vw, 23vw" />
            </figure>
          ))}
        </div>
      </section>

      <Llamada />
    </>
  );
}
