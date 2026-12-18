import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cabeza, CabezaPagina, Confianza, Llamada } from "@/components/Bloques";
import Flecha from "@/components/Flecha";
import { frentes } from "@/data/sitio";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Quiénes somos, nuestros tres frentes de trabajo y las organizaciones que han confiado en Luciérnaga.",
};

export default function Nosotros() {
  return (
    <>
      <CabezaPagina
        rotulo="Nosotros"
        titulo="Una marca que *brilla* diferente"
        lead="Acompañamos a líderes, empresas y organizaciones a posicionarse, crecer y evolucionar en el ecosistema digital."
        fondo="/images/metodo/fase7horizontal.webp"
      />

      <section className="seccion tono-papel" aria-labelledby="quienes">
        <div className="contenedor par">
          <div style={{ display: "grid", gap: 28 }}>
            <Cabeza id="quienes" rotulo="Quiénes somos" titulo="¿Quiénes *somos?*" className="titulo-m" />
            <p className="lead" data-revelar="bloque">
              Luciérnaga es una consultora que integra comunicación, marketing y tecnología con un enfoque cercano y profesional.
            </p>
            <p className="relleno" data-revelar="bloque">
              Hoy no basta con tener un buen producto o un cargo importante. Si tu marca no se comunica con estrategia, no
              conecta digitalmente y no evoluciona con inteligencia, pierde relevancia en un mercado que avanza más rápido
              que nunca.
            </p>
            <p data-revelar="bloque">
              <Link href="/equipo" className="enlace">Conoce al equipo <Flecha /></Link>
            </p>
          </div>
          <div className="dupla">
            <figure data-revelar="medio">
              <Image className="cubre" src="/images/proyects/15.png" alt="Entrevista grabada en estudio para un cliente." fill sizes="(max-width: 1024px) 60vw, 34vw" />
            </figure>
            <figure data-revelar="medio" style={{ ["--retraso" as string]: "0.15s" }}>
              <Image className="cubre" src="/images/proyects/16.png" alt="Producción para un programa de televisión." fill sizes="(max-width: 1024px) 40vw, 22vw" />
            </figure>
          </div>
        </div>
      </section>

      <section className="seccion tono-marfil" aria-labelledby="frentes">
        <div className="contenedor">
          <div className="cabeza-fila">
            <Cabeza id="frentes" rotulo="Qué hacemos" titulo="¿Qué *hacemos?*" />
            <p data-revelar="bloque">
              <Link href="/servicios" className="enlace">Ver servicios y consultorías <Flecha /></Link>
            </p>
          </div>
          <ul className="lista-ed frentes-tres" style={{ marginTop: "clamp(32px, 4vw, 56px)" }}>
            {frentes.map((f) => (
              <li key={f.titulo} data-revelar="bloque">
                <h3>{f.titulo}</h3>
                <div style={{ display: "grid", gap: 10 }}>
                  <p className="frase">{f.corto}</p>
                  <p className="relleno">{f.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="clientes" className="seccion tono-arena" aria-labelledby="clientes-titulo">
        <Confianza id="clientes-titulo" rotulo="Clientes" muro />
      </section>

      <Llamada />
    </>
  );
}
