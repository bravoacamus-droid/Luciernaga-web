"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Luciernagas from "./Luciernagas";

/**
 * Se ejecuta antes de pintar: la intro corre en cada carga de Inicio (también
 * al recargar). Sin JavaScript la intro nunca se muestra.
 */
export const PREVIO_INTRO = `document.documentElement.dataset.intro = location.pathname === "/" ? "activo" : "visto";`;

const FRASE = ["Construye", "una", "marca", "que", "brilla", "diferente."];

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Intro de unos cuatro segundos: el logo aparece en la noche, un brillo dorado
 * lo recorre, la frase de la marca aparece palabra a palabra y luego el logo vuela a su sitio en la cabecera mientras el fondo se
 * retira y deja ver la portada.
 */
export default function IntroLoader() {
  const capa = useRef<HTMLDivElement>(null);
  const fondo = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const frase = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const raiz = document.documentElement;
    if (raiz.dataset.intro !== "activo") return;
    const marca = logo.current;
    const telon = fondo.current;
    if (!marca || !telon || !capa.current) return;

    let vivo = true;
    raiz.style.overflow = "hidden";
    const terminar = () => {
      raiz.dataset.intro = "visto";
      raiz.style.overflow = "";
    };

    (async () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        await espera(Math.max(0, 900 - performance.now()));
        if (!vivo) return;
        await capa.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }).finished;
        terminar();
        return;
      }

      // Medido desde la carga de la página (las animaciones CSS ya corren desde entonces).
      await espera(Math.max(0, 2700 - performance.now()));
      if (!vivo) return;
      // La frase se despide un instante antes de que el logo despegue.
      frase.current?.animate(
        [{ opacity: 1, transform: "none", filter: "blur(0)" }, { opacity: 0, transform: "translateY(-10px)", filter: "blur(6px)" }],
        { duration: 350, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "forwards" },
      );
      await espera(180);
      if (!vivo) return;
      const destino = document.querySelector<HTMLElement>(".cabecera .marca-clara");
      const a = marca.getBoundingClientRect();
      const b = destino?.getBoundingClientRect();

      // El fondo se retira hacia arriba mientras el logo viaja.
      telon.animate(
        [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-4%)" }],
        { duration: 850, delay: 250, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "forwards" },
      );

      if (b && b.width && a.width) {
        const dx = b.left + b.width / 2 - (a.left + a.width / 2);
        const dy = b.top + b.height / 2 - (a.top + a.height / 2);
        const s = b.width / a.width;
        await marca.animate(
          [{ transform: "none" }, { transform: `translate(${dx}px, ${dy}px) scale(${s})` }],
          { duration: 1000, easing: "cubic-bezier(0.76, 0, 0.24, 1)", fill: "forwards" },
        ).finished;
      } else {
        await marca.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).finished;
      }
      if (vivo) terminar();
    })();

    return () => {
      vivo = false;
      terminar();
    };
  }, []);

  return (
    <div ref={capa} className="intro" aria-hidden="true">
      <div ref={fondo} className="intro-fondo">
        <Luciernagas cantidad={16} />
        <span className="intro-linea" />
      </div>
      <p ref={frase} className="intro-frase">
        {FRASE.map((p, i) => (
          <span key={p} style={{ animationDelay: `${0.6 + i * 0.14}s` }} className={p === "brilla" ? "brilla-intro" : undefined}>
            {p}
          </span>
        ))}
      </p>
      <div ref={logo} className="intro-logo">
        <Image src="/logo-clara.png" alt="" width={1114} height={242} priority />
      </div>
    </div>
  );
}
