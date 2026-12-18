import type { Metadata } from "next";
import { CabezaPagina, Notas } from "@/components/Bloques";

export const metadata: Metadata = {
  title: "Blog",
  description: "Artículos sobre estrategia, diseño y tecnología para entender el futuro digital.",
};

export default function Blog() {
  return (
    <>
      <CabezaPagina
        rotulo="Blog"
        titulo="Pensamiento *futuro.*"
        lead="Las intersecciones entre la estrategia de marca, la cultura visual y las tecnologías emergentes."
        fondo="/images/blog/Agentica.webp"
      />
      <section className="seccion tono-papel" aria-label="Artículos">
        <div className="contenedor">
          <Notas />
        </div>
      </section>
    </>
  );
}
