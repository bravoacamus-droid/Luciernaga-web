import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import { Cabeza, Confianza, Llamada } from "@/components/Bloques";
import Flecha from "@/components/Flecha";
import Luciernagas from "@/components/Luciernagas";
import MetodoPrevio from "@/components/MetodoPrevio";
import Escena from "@/components/Escena";
import FondoPortada from "@/components/FondoPortada";
import { consultorias, frentes, portada } from "@/data/sitio";

/** Palabras animadas del titular de portada; "desde" continúa la cuenta del retraso. */
function palabras(texto: string, desde: number) {
  return texto.split(" ").map((p, k) => (
    <Fragment key={k}>
      {k > 0 && " "}
      <span className="palabra">
        <span style={{ "--i": desde + k } as CSSProperties}>{p}</span>
      </span>
    </Fragment>
  ));
}

export default function Inicio() {
  return (
    <>
      {/* 1 · Portada: Lima en la hora azul, de fondo; el texto sobre el mar. */}
      <section className="portada" aria-labelledby="portada-titulo">
        <FondoPortada />
        <div className="contenedor">
          <div className="portada-texto">
            <span className="rotulo" data-entra style={{ "--retraso": "0.2s" } as CSSProperties}>
              Consultora de comunicación · Lima
            </span>
            <h1 id="portada-titulo" aria-label="Es momento de liderar con estrategia.">
              <span aria-hidden="true">
                <span className="linea">{palabras("Es momento", 0)}</span>
                <span className="linea">{palabras("de liderar con", 2)}</span>
                <span className="linea brilla">{palabras("estrategia.", 5)}</span>
              </span>
            </h1>
            <p className="portada-bajada" data-entra>{portada.hero.descripcion}</p>
            <div className="portada-acciones" data-entra style={{ "--retraso": "1.1s" } as CSSProperties}>
              <Link href="/contacto" className="boton">
                Cuéntanos tu desafío <Flecha />
              </Link>
              <Link href="/servicios" className="enlace">
                Ver servicios <Flecha />
              </Link>
            </div>
            <ul className="portada-frentes" data-entra style={{ "--retraso": "1.3s" } as CSSProperties}>
              {frentes.map((f, i) => (
                <li key={f.titulo}>
                  <small>0{i + 1}</small>
                  {f.titulo}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2 · El reto y la respuesta: la pregunta del visitante y los tres frentes. */}
      <section className="seccion tono-marfil" aria-labelledby="reto-titulo">
        <div className="contenedor">
          <div className="cabeza-fila">
            <Cabeza id="reto-titulo" rotulo="El reto" titulo="¿Tu marca comunica|con *estrategia?*" />
            <p className="lead" data-revelar="bloque">
              Si tu marca no se comunica con estrategia, no conecta digitalmente y no evoluciona con inteligencia,
              pierde relevancia.
            </p>
          </div>
          <p className="soluciones-rotulo rotulo relleno" data-revelar="bloque">
            Nuestra respuesta: comunicación, marketing y tecnología integrados
          </p>
          <ol className="soluciones">
            {frentes.map((f, i) => (
              <li key={f.titulo} data-revelar="bloque">
                <span className="soluciones-num">0{i + 1}</span>
                <h3>{f.titulo}</h3>
                <p className="soluciones-corto">{f.corto}</p>
                <p className="relleno">{f.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3 · ¿A quién acompañamos? Las consultorías por tipo de cliente. */}
      <section className="seccion tono-papel" aria-labelledby="para-titulo">
        <div className="contenedor">
          <div className="cabeza-fila">
            <Cabeza id="para-titulo" rotulo="Consultorías" titulo="¿A quién|*acompañamos?*" />
            <p data-revelar="bloque">
              <Link href="/servicios#consultorias" className="enlace">
                Ver consultorías <Flecha />
              </Link>
            </p>
          </div>
          <ul className="para-quien">
            {consultorias.map((c) => (
              <li key={c.titulo} data-revelar="bloque">
                <span className="rotulo">{c.para}</span>
                <h3>{c.titulo}</h3>
                <p className="relleno">{c.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4 · Servicios con vídeo. */}
      <section className="seccion tono-marfil" aria-labelledby="servicios-titulo">
        <div className="contenedor">
          <div className="cabeza-fila">
            <Cabeza id="servicios-titulo" rotulo="Servicios" titulo="¿Qué necesita|tu *marca?*" />
            <p className="relleno" data-revelar="bloque">Cinco especialidades para construir, proteger y proyectar tu marca.</p>
          </div>
          <Escena />
          <p style={{ marginTop: 40 }}>
            <Link href="/servicios" className="enlace">
              Todos los servicios <Flecha />
            </Link>
          </p>
        </div>
      </section>

      {/* 5 · Método SENTIDO. */}
      <section className="seccion tono-noche grano" aria-labelledby="metodo-titulo">
        <Luciernagas cantidad={20} />
        <div className="contenedor">
          <div className="cabeza-fila" style={{ marginBottom: "clamp(48px, 6vw, 88px)" }}>
            <Cabeza id="metodo-titulo" rotulo="Método" titulo="¿Cómo|*trabajamos?*" />
            <p data-revelar="bloque">
              S.E.N.T.I.D.O. resume cómo trabajamos: siete fases, un proceso lineal y evolutivo.
            </p>
          </div>
          <MetodoPrevio />
        </div>
      </section>

      {/* 6 · Confianza. */}
      <section className="seccion tono-arena" aria-labelledby="confianza-titulo">
        <Confianza rotulo="Clientes" />
      </section>

      <Llamada />
    </>
  );
}
