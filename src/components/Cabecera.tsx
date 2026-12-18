"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { contacto, menu, redes } from "@/data/sitio";
import Flecha from "./Flecha";
import IconoRed from "./IconoRed";
import Luciernagas from "./Luciernagas";

const activa = (ruta: string, href: string) =>
  href === "/" ? ruta === "/" : ruta === href || ruta.startsWith(`${href}/`);

/** Vista previa de cada destino del mega menú. */
const VISTAS: Record<string, { src: string; video?: boolean }> = {
  "/": { src: "/escena2.mp4", video: true },
  "/nosotros": { src: "/images/metodo/fase7horizontal.webp" },
  "/metodo": { src: "/images/metodo/fase1horizontal.webp" },
  "/servicios": { src: "/images/metodo/fase6horizontal.webp" },
  "/equipo": { src: "/images/ceo.webp" },
  "/cursos": { src: "/images/metodo/fase5horizontal.webp" },
  "/blog": { src: "/images/blog/marca.webp" },
  "/contacto": { src: "/images/fondocontact3.webp" },
};

type Estado = "arriba" | "fija" | "oculta";

/**
 * Cabecera: menú a la izquierda, marca al centro y contacto a la derecha.
 * El menú abre un índice a pantalla completa con vista previa, contacto y redes.
 */
export default function Cabecera() {
  const ruta = usePathname();
  const [abierta, setAbierta] = useState(false);
  const [estado, setEstado] = useState<Estado>("arriba");
  const [noche, setNoche] = useState(false);
  const [vista, setVista] = useState("/");
  const boton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Al cambiar de página el menú se cierra.
  const [rutaPrevia, setRutaPrevia] = useState(ruta);
  if (ruta !== rutaPrevia) {
    setRutaPrevia(ruta);
    setAbierta(false);
  }

  useEffect(() => {
    let ultimo = scrollY;
    let cuadro = 0;
    const leer = () => {
      const y = scrollY;
      const delta = y - ultimo;
      // Nunca transparente fuera del tope: con fondo al subir, oculta al bajar.
      if (y < 24) setEstado("arriba");
      else if (delta > 6) setEstado(y > 90 ? "oculta" : "fija");
      else if (delta < -6) setEstado("fija");
      else setEstado((e) => (e === "arriba" ? "fija" : e));
      if (Math.abs(delta) > 6 || y < 24) ultimo = y;
      const bajo = document.elementsFromPoint(innerWidth / 2, 30).find((el) => !el.closest(".cabecera"));
      setNoche(y < 24 && !!bajo?.closest(".tono-noche, .cabeza-pagina, .portada"));
    };
    const alMover = () => {
      cancelAnimationFrame(cuadro);
      cuadro = requestAnimationFrame(leer);
    };
    cuadro = requestAnimationFrame(leer);
    addEventListener("scroll", alMover, { passive: true });
    return () => {
      removeEventListener("scroll", alMover);
      cancelAnimationFrame(cuadro);
    };
  }, [ruta]);

  useEffect(() => {
    const raiz = document.documentElement;
    raiz.style.overflow = abierta ? "hidden" : "";
    if (!abierta) return;
    const cuerpo = panel.current?.querySelector<HTMLElement>(".megamenu-cuerpo");
    const reloj = setTimeout(() => cuerpo?.focus({ preventScroll: true }), 350);
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAbierta(false);
        boton.current?.focus();
      }
    };
    addEventListener("keydown", alTeclear);
    return () => {
      clearTimeout(reloj);
      raiz.style.overflow = "";
      removeEventListener("keydown", alTeclear);
    };
  }, [abierta]);

  const alternar = () => {
    setVista(menu.find((m) => activa(ruta, m.href))?.href ?? "/");
    setAbierta((v) => !v);
  };
  const cerrar = () => setAbierta(false);
  const visible: Estado = abierta ? "arriba" : estado;

  return (
    <>
      <header className="cabecera" data-estado={visible} data-noche={noche} data-abierta={abierta}>
        <div className="contenedor barra">
          <button
            ref={boton}
            type="button"
            className="abrir"
            aria-expanded={abierta}
            aria-controls="megamenu"
            onClick={alternar}
          >
            <span className="abrir-icono" aria-hidden="true">
              <i />
              <i />
            </span>
            <span className="abrir-texto">{abierta ? "Cerrar" : "Menú"}</span>
            <span className="solo-lectores">{abierta ? "Cerrar menú" : "Abrir menú"}</span>
          </button>

          <Link href="/" className="marca" aria-label="Luciérnaga, inicio" onClick={cerrar}>
            <Image className="marca-oscura" src="/logo-oscura.png" alt="" width={1114} height={242} priority />
            <Image className="marca-clara" src="/logo-clara.png" alt="" width={1114} height={242} priority />
          </Link>

          {/* En la propia página de contacto el botón sobra. */}
          {ruta !== "/contacto" && (
            <Link href="/contacto" className="contactar" onClick={cerrar}>
              Contáctanos <Flecha />
            </Link>
          )}
        </div>
      </header>

      <div
        id="megamenu"
        ref={panel}
        className="megamenu"
        data-abierto={abierta}
        aria-hidden={!abierta}
        inert={!abierta}
      >
        <Luciernagas cantidad={26} />
        <div className="contenedor megamenu-cuerpo" tabIndex={-1}>
          <div className="megamenu-rejilla">
            <nav aria-label="Principal">
              <ol className="indice">
                {menu.map((m, i) => (
                  <li key={m.href}>
                    <Link
                      href={m.href}
                      onClick={cerrar}
                      onPointerEnter={() => setVista(m.href)}
                      onFocus={() => setVista(m.href)}
                      aria-current={activa(ruta, m.href) ? "page" : undefined}
                      style={{ "--i": i } as CSSProperties}
                    >
                      <small>{String(i + 1).padStart(2, "0")}</small>
                      {m.texto}
                      <span className="flecha-indice" aria-hidden="true">
                        <Flecha />
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>

            <aside className="megamenu-lado" aria-label="Contacto y redes">
              <div className="vista" aria-hidden="true">
                {Object.entries(VISTAS).map(([href, v]) =>
                  v.video ? (
                    abierta && <video key={href} src={v.src} muted loop autoPlay playsInline data-activa={vista === href} />
                  ) : (
                    <Image key={href} src={v.src} alt="" fill sizes="30vw" data-activa={vista === href} />
                  ),
                )}
                <span className="vista-rotulo">{menu.find((m) => m.href === vista)?.texto}</span>
              </div>

              <div className="megamenu-info">
                <div className="info-bloque">
                  <span className="rotulo">Escríbenos</span>
                  <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a>
                </div>
                <div className="info-bloque">
                  <span className="rotulo">Llámanos</span>
                  <a href={contacto.telefonoHref}>{contacto.telefono}</a>
                  <p>{contacto.ciudad}</p>
                </div>
                <div className="info-bloque">
                  <span className="rotulo">Síguenos</span>
                  <div className="redes-texto">
                    {redes.map((r) => (
                      <a key={r.nombre} href={r.url} target="_blank" rel="noopener noreferrer">
                        <IconoRed nombre={r.nombre} />
                        {r.nombre}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>

          <div className="megamenu-pie">
            <span>© {new Date().getFullYear()} Luciérnaga Comunicaciones</span>
            <Link href="/privacidad" onClick={cerrar}>Política de privacidad</Link>
          </div>
        </div>
      </div>
    </>
  );
}
