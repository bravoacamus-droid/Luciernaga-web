import type { Metadata } from "next";
import { CabezaPagina } from "@/components/Bloques";
import Foco from "@/components/Foco";
import Formulario from "@/components/Formulario";
import IconoRed from "@/components/IconoRed";
import Luciernagas from "@/components/Luciernagas";
import { contacto, redes } from "@/data/sitio";

export const metadata: Metadata = {
  title: "Contáctanos",
  description: "Cuéntanos tu desafío: escríbenos o llámanos.",
};

export default function Contacto() {
  return (
    <>
      <CabezaPagina
        rotulo="Contáctanos"
        titulo="¿Empezamos tu *proyecto?*"
        lead="Cuéntanos tu desafío. Nosotros ponemos la estrategia, el diseño y la tecnología."
        fondo="/images/fondocontact3.webp"
      />
      <section className="seccion tono-noche grano foco" aria-label="Formulario y datos de contacto" style={{ paddingTop: "clamp(40px, 5vw, 72px)" }}>
        <Foco />
        <Luciernagas />
        <div className="contenedor contacto">
          <div className="hoja" data-revelar="bloque">
            <Formulario />
          </div>
          <dl className="datos" data-revelar="bloque">
            <div><dt>Correo</dt><dd><a href={`mailto:${contacto.correo}`}>{contacto.correo}</a></dd></div>
            <div><dt>Teléfono</dt><dd><a href={contacto.telefonoHref}>{contacto.telefono}</a></dd></div>
            <div><dt>Ciudad</dt><dd>{contacto.ciudad}</dd></div>
            <div>
              <dt>Redes</dt>
              <dd>
                <ul className="redes">
                  {redes.map((r) => (
                    <li key={r.nombre}>
                      <a href={r.url} target="_blank" rel="noopener noreferrer" aria-label={r.nombre}>
                        <IconoRed nombre={r.nombre} />
                      </a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
