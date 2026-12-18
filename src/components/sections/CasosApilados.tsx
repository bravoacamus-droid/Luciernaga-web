"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { webProjects } from "@/content/home";

// Efecto "Apilado" (Moxen) llevado al scroll de la página: cada caso se pega
// arriba un poco más abajo que el anterior y, mientras el siguiente sube a
// cubrirlo, se encoge, se oscurece y se gira: de los ya cubiertos asoma el
// borde de arriba, en abanico, como una baraja.
// Todo sale de la posición del scroll; cada tarjeta recibe tres variables:
//   --a  su llegada (0 asoma por abajo → 1 pegada): entra el texto y la imagen
//   --c  cuánto la cubre la siguiente (0 → 1): pasa el destello
//   --d  lo oscura que está por las tarjetas que tiene encima
const ENCOGE = 0.03; // cuánto se encoge por cada tarjeta que la cubre
const OSCURECE = 0.16; // velo azul por cada tarjeta encima
const GIRA = 1.5; // grados de giro al ser cubierta (alterna de signo)

const lim = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const suave = (u: number) => u * u * (3 - 2 * u);

export default function CasosApilados() {
    const ref = useRef<HTMLUListElement>(null);

    useEffect(() => {
        const ul = ref.current;
        if (!ul) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const cartas = Array.from(ul.children).map((li) => ({
            li: li as HTMLElement,
            art: li.firstElementChild as HTMLElement,
            off: 0,
            stick: 0,
            a: -1,
            c: -1,
            d: -1,
            t: "",
        }));
        const n = cartas.length;
        let H = 0;
        let apilado = false;
        let extra = 1;
        let alto = 0;
        let raf = 0;

        // Posiciones naturales de cada tarjeta (sin el sticky). La pila solo se
        // activa si todas las tarjetas caben enteras en la pantalla.
        function mide() {
            if (!ul) return;
            H = window.innerHeight;
            ul.dataset.pila = "on";
            const topUltima = parseFloat(getComputedStyle(cartas[n - 1].li).top) || 0;
            apilado = cartas.every((k) => k.art.scrollHeight <= k.art.clientHeight + 1 && k.li.offsetHeight <= H - topUltima - 8);
            if (!apilado) ul.dataset.pila = "off";
            const gap = parseFloat(getComputedStyle(ul).rowGap) || 0;
            let y = 0;
            cartas.forEach((k) => {
                k.off = y;
                y += k.li.offsetHeight + gap;
                k.stick = apilado ? parseFloat(getComputedStyle(k.li).top) || 0 : H * 0.45;
            });
            alto = ul.offsetHeight;
            extra = Math.max(1, alto - (y - gap));
            pinta(true);
        }

        function pinta(forzar = false) {
            raf = 0;
            if (!ul) return;
            const y0 = ul.getBoundingClientRect().top;
            if (!forzar && (y0 > H * 1.5 || y0 + alto < -H * 0.5)) return;
            const llegada = cartas.map((k) => lim((H - (y0 + k.off)) / (H - k.stick), 0, 1));
            cartas.forEach((k, i) => {
                // tarjetas que ya la cubren (en fracciones): cuantas más, más al fondo
                let sobre = 0;
                if (apilado) for (let j = i + 1; j < n; j++) sobre += llegada[j];
                const a = llegada[i];
                // la última "se cubre" con el tramo final de scroll
                const c = !apilado ? 0 : i < n - 1 ? llegada[i + 1] : lim((k.stick - (y0 + k.off)) / extra, 0, 1);
                const d = Math.min(0.5, sobre * OSCURECE);
                if (forzar || Math.abs(a - k.a) > 0.0015) {
                    k.a = a;
                    k.art.style.setProperty("--a", a.toFixed(4));
                }
                if (forzar || Math.abs(c - k.c) > 0.0015) {
                    k.c = c;
                    k.art.style.setProperty("--c", c.toFixed(4));
                }
                if (forzar || Math.abs(d - k.d) > 0.002) {
                    k.d = d;
                    k.art.style.setProperty("--d", d.toFixed(3));
                }
                let t = "";
                if (!reduce && sobre > 0.0005) {
                    const escala = 1 - sobre * ENCOGE;
                    const giro = (i % 2 ? 1 : -1) * GIRA * suave(Math.min(1, sobre));
                    t = `translate3d(0,${(sobre * -4).toFixed(1)}px,0) scale(${escala.toFixed(4)}) rotate(${giro.toFixed(3)}deg)`;
                }
                if (t !== k.t) {
                    k.t = t;
                    k.art.style.transform = t;
                }
            });
        }

        const alScroll = () => {
            if (!raf) raf = requestAnimationFrame(() => pinta());
        };
        mide();
        document.fonts?.ready.then(mide);
        window.addEventListener("scroll", alScroll, { passive: true });
        window.addEventListener("resize", mide, { passive: true });
        return () => {
            window.removeEventListener("scroll", alScroll);
            window.removeEventListener("resize", mide);
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    const total = webProjects.length;

    return (
        <ul ref={ref} className="pila mt-12" style={{ "--n": total } as CSSProperties}>
            {webProjects.map((caso, i) => (
                <li key={caso.title} style={{ "--i": i } as CSSProperties}>
                    <article className="pila-carta grid grid-cols-1 gap-8 border border-azul-primary/10 bg-white p-5 shadow-[0_-18px_50px_-30px_rgba(2,53,102,0.35),0_30px_70px_-45px_rgba(2,53,102,0.5)] md:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-10">
                        <a
                            href={caso.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={-1}
                            aria-hidden="true"
                            className={`pila-img group relative block aspect-[16/10] overflow-hidden bg-azul-primary/5 lg:col-span-7 ${i % 2 === 0 ? "" : "lg:order-2"}`}
                        >
                            <div className="pila-foto absolute inset-0">
                                <Image
                                    src={`${caso.media}.webp`}
                                    alt=""
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 760px"
                                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                />
                            </div>
                        </a>
                        <div className="pila-texto lg:col-span-5">
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-azul-primary/70">
                                <span className="tabular-nums">0{i + 1} / 0{total}</span>
                                <span className="mx-2" aria-hidden="true">·</span>
                                {caso.category}
                            </p>
                            <h4 className="mt-4 font-heading text-3xl font-bold text-azul-primary md:text-4xl">{caso.title}</h4>
                            <span aria-hidden="true" className="pila-linea mt-5 block h-[2px] w-14 bg-amarillo" />
                            <p className="mt-5 leading-relaxed text-azul-primary/75">{caso.longDesc}</p>
                            <a href={caso.url} target="_blank" rel="noopener noreferrer" className="enlace-marca mt-8">
                                Visitar sitio
                                <span aria-hidden="true" className="enlace-marca-flecha">
                                    <ArrowUpRight size={14} />
                                </span>
                                <span className="sr-only">de {caso.title} (abre en una pestaña nueva)</span>
                            </a>
                        </div>
                    </article>
                </li>
            ))}
        </ul>
    );
}
