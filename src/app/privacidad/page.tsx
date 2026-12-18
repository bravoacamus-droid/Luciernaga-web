import type { Metadata } from "next";
import { CabezaPagina } from "@/components/Bloques";
import { contacto } from "@/data/sitio";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo trata Luciérnaga Comunicaciones los datos que recibe por su web.",
};

const bloques = [
  { titulo: "Responsable del tratamiento", texto: `Los datos personales recogidos serán tratados por Luciérnaga Comunicaciones, con domicilio en ${contacto.ciudad}.` },
  { titulo: "Finalidad", texto: "Gestionar las solicitudes de contacto, presupuestos y comunicaciones comerciales relacionadas con nuestros servicios." },
  { titulo: "Derechos", texto: `Tienes derecho a acceder, rectificar y suprimir tus datos, así como otros derechos, escribiendo a ${contacto.correo}.` },
  { titulo: "Seguridad", texto: "Aplicamos medidas técnicas y organizativas para proteger tus datos contra el acceso no autorizado o la pérdida." },
];

export default function Privacidad() {
  return (
    <>
      <CabezaPagina rotulo="Legal" titulo="Política de *privacidad.*" lead="En Luciérnaga Comunicaciones la integridad y privacidad de tus datos son pilares fundamentales." />
      <section className="seccion tono-papel">
        <div className="contenedor legal">
          {bloques.map((b) => (
            <div key={b.titulo} data-revelar="bloque">
              <h2>{b.titulo}</h2>
              <p>{b.texto}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
