import Image from "next/image";
import Link from "next/link";
import { articulos } from "@/data/articulos";
import { contacto, extractos, logosClientes } from "@/data/sitio";
import Flecha from "./Flecha";
import ColumnasLogos from "./ColumnasLogos";
import Foco from "./Foco";
import Luciernagas from "./Luciernagas";
import Marquesina from "./Marquesina";
import Titular from "./Titular";
import VideoQuieto from "./VideoQuieto";

/** Encabezado de página interior: noche, luciérnagas y un fondo vivo. */
export function CabezaPagina({
  rotulo,
  titulo,
  lead,
  fondo,
  video,
}: {
  rotulo: string;
  titulo: string;
  lead?: string;
  fondo?: string;
  video?: string;
}) {
  return (
    <header className="cabeza-pagina grano foco">
      <Foco />
      <div className="cabeza-pagina-fondo" aria-hidden="true">
        {video ? (
          <VideoQuieto src={video} etiqueta="" className="cubre" />
        ) : fondo ? (
          <Image className="cubre" src={fondo} alt="" fill priority sizes="100vw" />
        ) : null}
      </div>
      <Luciernagas cantidad={26} />
      <div className="contenedor">
        <div className="cabeza-pagina-texto">
          <span className="rotulo" data-revelar="bloque">{rotulo}</span>
          <Titular as="h1" className="titulo-xl" texto={titulo} />
        </div>
        {lead && <p className="lead" data-revelar="bloque" style={{ ["--retraso" as string]: "0.5s" }}>{lead}</p>}
      </div>
    </header>
  );
}

/** Rótulo + titular de sección. */
export function Cabeza({ rotulo, titulo, className = "titulo-l", id }: { rotulo: string; titulo: string; className?: string; id?: string }) {
  return (
    <div className="cabeza">
      <span className="rotulo" data-revelar="bloque">{rotulo}</span>
      <Titular id={id} className={className} texto={titulo} />
    </div>
  );
}

/** Confianza: los sectores y una cinta infinita de logotipos que responde al cursor. */
export function Confianza({ id = "confianza-titulo", rotulo = "Confianza", muro = false }: { id?: string; rotulo?: string; muro?: boolean }) {
  return (
    <div className={muro ? "confianza confianza-muro" : "confianza"}>
      <div className="contenedor cabeza-fila">
        <Cabeza id={id} rotulo={rotulo} titulo="Han confiado en *nosotros.*" />
        <div style={{ display: "grid", gap: 18 }}>
          <ul className="sectores" data-revelar="bloque">
            {["Universidades", "Sector público", "Política", "Empresas", "Emprendimientos"].map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </div>
      <Marquesina logos={logosClientes} />
      {/* Columnas de logos que suben y bajan (3 móvil, 5 tablet, 7 escritorio); a color al cruzar el centro. */}
      <ColumnasLogos logos={logosClientes} columnas={3} />
      <ColumnasLogos logos={logosClientes} columnas={5} />
      <ColumnasLogos logos={logosClientes} columnas={7} />
      {/* Muro de logos: en tablet sustituye a la cinta en la página Nosotros. */}
      {muro && (
        <ul className="contenedor muro" aria-label="Organizaciones que han confiado en Luciérnaga">
          {logosClientes.map((src, i) => (
            <li key={src} style={{ ["--i" as string]: i }}>
              <Image src={src} alt="" width={240} height={160} sizes="160px" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Notas({ limite }: { limite?: number }) {
  return (
    <ul className="notas">
      {articulos.slice(0, limite).map((a, i) => (
        <li key={a.slug} className="nota" data-revelar="bloque" style={{ ["--retraso" as string]: `${(i % 3) * 0.12}s` }}>
          <figure className="nota-foto">
            <Image className="cubre" src={a.image} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1024px) 80vw, (max-width: 1366px) 70vw, 30vw" />
          </figure>
          <p className="meta">{a.category} · {a.date.toLowerCase()} · {a.readTime}</p>
          <h3><Link href={`/blog/${a.slug}`}>{a.title}</Link></h3>
          <p>{extractos[a.slug]}</p>
        </li>
      ))}
    </ul>
  );
}

/** Llamada final: noche, luciérnagas y una sola acción. */
export function Llamada({ titulo = "¿Listo para|*brillar* diferente?" }: { titulo?: string }) {
  return (
    <section className="seccion tono-noche grano foco llamada" aria-labelledby="llamada-titulo">
      <Foco />
      <Luciernagas cantidad={44} />
      <div className="contenedor">
        <span className="rotulo" data-revelar="bloque">Hablemos</span>
        <Titular id="llamada-titulo" className="titulo-xl" texto={titulo} />
        <div className="llamada-pie" data-revelar="bloque">
          <Link href="/contacto" className="boton">
            Cuéntanos tu desafío <Flecha />
          </Link>
          <a className="correo-grande" href={`mailto:${contacto.correo}`}>{contacto.correo}</a>
        </div>
      </div>
    </section>
  );
}
