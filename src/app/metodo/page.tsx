import type { Metadata } from "next";
import { CabezaPagina, Llamada } from "@/components/Bloques";
import Foco from "@/components/Foco";
import Luciernagas from "@/components/Luciernagas";
import Sentido from "@/components/Sentido";

export const metadata: Metadata = {
  title: "Método",
  description: "Método S.E.N.T.I.D.O.: siete fases de posicionamiento estratégico, del diagnóstico a la mejora continua.",
};

export default function Metodo() {
  return (
    <>
      <CabezaPagina
        rotulo="Método"
        titulo="¿Cómo *trabajamos?*"
        lead="Siete fases de un proceso lineal y evolutivo para posicionar tu marca: del diagnóstico a la mejora continua."
        fondo="/images/metodo/fase1horizontal.webp"
      />
      <section className="seccion tono-noche grano foco" aria-label="Fases del método SENTIDO" style={{ paddingTop: "clamp(48px, 6vw, 96px)" }}>
        <Foco />
        <Luciernagas />
        <div className="contenedor">
          <Sentido />
        </div>
      </section>
      <Llamada titulo="Empecemos por tu *situación.*" />
    </>
  );
}
