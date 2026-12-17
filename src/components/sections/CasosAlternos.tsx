"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { webProjects } from "@/content/home";

type Caso = (typeof webProjects)[number];

// Cada caso entra con el scroll desde un lado distinto: uno desde la derecha,
// el siguiente desde la izquierda, y se asienta al centro. La imagen también
// alterna de lado y hace un leve contra-movimiento (parallax).
function Caso({ caso, i, total }: { caso: Caso; i: number; total: number }) {
    const ref = useRef<HTMLLIElement>(null);
    const reduced = useReducedMotion();
    const desdeDerecha = i % 2 === 0;
    const movil = useSyncExternalStore(
        (cb) => {
            const mq = window.matchMedia("(max-width: 767px)");
            mq.addEventListener("change", cb);
            return () => mq.removeEventListener("change", cb);
        },
        () => window.matchMedia("(max-width: 767px)").matches,
        () => false
    );
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 55%"] });

    // Recorrido corto: entra desde el costado pero se lee casi todo el tiempo
    const lado = desdeDerecha ? 1 : -1;
    const x = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : [`${lado * (movil ? 12 : 28)}%`, "0%"]);
    const rotate = useTransform(scrollYProgress, [0, 1], reduced || movil ? [0, 0] : [lado * 2, 0]);
    const opacity = useTransform(scrollYProgress, [0, 0.55], reduced ? [1, 1] : [0, 1]);
    const imgX = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : [`${-lado * 8}%`, "0%"]);
    const linea = useTransform(scrollYProgress, [0.4, 1], [0, 1]);

    return (
        <li ref={ref}>
            <motion.article
                style={{ x, rotate, opacity }}
                className="grid grid-cols-1 gap-8 border border-azul-primary/10 bg-white p-5 shadow-[0_30px_70px_-45px_rgba(2,53,102,0.5)] md:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-10"
            >
                <a
                    href={caso.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden="true"
                    className={`group relative block aspect-[16/10] overflow-hidden bg-azul-primary/5 lg:col-span-7 ${desdeDerecha ? "" : "lg:order-2"}`}
                >
                    <motion.div style={{ x: imgX }} className="absolute -inset-x-[8%] inset-y-0">
                        <Image
                            src={`${caso.media}.webp`}
                            alt=""
                            fill
                            sizes="(max-width: 1024px) 100vw, 760px"
                            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                    </motion.div>
                </a>
                <div className="lg:col-span-5">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-azul-primary/70">
                        <span className="tabular-nums">0{i + 1} / 0{total}</span>
                        <span className="mx-2" aria-hidden="true">·</span>
                        {caso.category}
                    </p>
                    <h4 className="mt-4 font-heading text-3xl font-bold text-azul-primary md:text-4xl">{caso.title}</h4>
                    <motion.span aria-hidden="true" style={{ scaleX: linea }} className="mt-5 block h-[2px] w-14 origin-left bg-amarillo" />
                    <p className="mt-5 leading-relaxed text-azul-primary/75">{caso.longDesc}</p>
                    <a
                        href={caso.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="enlace-marca mt-8"
                    >
                        Visitar sitio
                        <span aria-hidden="true" className="enlace-marca-flecha">
                            <ArrowUpRight size={14} />
                        </span>
                        <span className="sr-only">de {caso.title} (abre en una pestaña nueva)</span>
                    </a>
                </div>
            </motion.article>
        </li>
    );
}

export default function CasosAlternos() {
    return (
        <ul className="mt-12 space-y-10 overflow-x-clip py-4 lg:space-y-16">
            {webProjects.map((caso, i) => (
                <Caso key={caso.title} caso={caso} i={i} total={webProjects.length} />
            ))}
        </ul>
    );
}
