"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useIntroDone } from "@/components/ui/IntroLoader";
import { EASE_OUT } from "@/components/ui/Reveal";
import Estela from "@/components/ui/Estela";

// Titular en tramos para poder resaltar "estrategia" en amarillo
const TITULAR = [
    { text: "Es momento de liderar con ", className: "" },
    { text: "estrategia", className: "text-amarillo" },
    { text: ".", className: "" },
];

// Luciérnagas del fondo: posición, deriva (x, y), duración y retraso
const LUCES = [
    ["12%", "78%", "40px", "-70px", "11s", "0s"],
    ["34%", "22%", "-30px", "-50px", "13s", "-4s"],
    ["52%", "64%", "50px", "-40px", "10s", "-7s"],
    ["66%", "18%", "-40px", "60px", "14s", "-2s"],
    ["88%", "72%", "-50px", "-60px", "12s", "-9s"],
    ["94%", "30%", "30px", "50px", "15s", "-5s"],
    ["24%", "50%", "60px", "30px", "16s", "-11s"],
];

// Cada letra aparece en su turno (--i); las palabras no se cortan entre líneas.
function Escribe() {
    let i = 0;
    const total = TITULAR.reduce((n, t) => n + t.text.replace(/ /g, "").length, 0);
    const tramos = TITULAR.map((tramo, t) => (
        <span key={t} className={tramo.className}>
            {tramo.text.split(/( )/).map((word, w) =>
                word === " " ? (
                    " "
                ) : word ? (
                    <span key={w} className="inline-block whitespace-nowrap">
                        {[...word].map((ch, c) => {
                            const idx = i++;
                            return (
                                <span key={c} className={`letra ${idx === total - 1 ? "letra-final" : ""}`} style={{ "--i": idx } as React.CSSProperties}>
                                    {ch}
                                </span>
                            );
                        })}
                    </span>
                ) : null
            )}
        </span>
    ));
    // "estrategia" y el punto final van juntos: el punto nunca queda solo en una línea
    return (
        <>
            {tramos[0]}
            <span className="whitespace-nowrap">{tramos.slice(1)}</span>
        </>
    );
}

export default function HeroSection() {
    const ready = useIntroDone();
    const enter = (delay: number) => ({
        initial: { opacity: 0, y: 18 },
        animate: ready ? { opacity: 1, y: 0 } : {},
        transition: { duration: 0.9, delay, ease: EASE_OUT },
    });

    return (
        <section id="inicio" className="relative isolate overflow-hidden bg-azul-primary">
            {/* Fondo propio: la estela del isotipo sale de detrás del retrato, con luz y luciérnagas */}
            <div aria-hidden="true" className="hero-fondo">
                <Estela id="estela-hero" dibuja={ready} gira className="hero-estela" />
                {LUCES.map((l, i) => (
                    <span key={i} className="lucecita" style={{ left: l[0], top: l[1], "--x": l[2], "--y": l[3], "--d": l[4], "--r": l[5] } as React.CSSProperties} />
                ))}
            </div>
            <div className="wrapper grid min-h-[100svh] grid-cols-1 items-center gap-14 pb-16 pt-32 sm:pt-40 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-44">
                <div className="lg:col-span-7">
                    <motion.p {...enter(0)} className="flex items-center gap-3 font-heading text-xs font-bold uppercase tracking-[0.22em] text-white/60">
                        <span aria-hidden="true" className="h-px w-8 bg-amarillo" />
                        Deja de pensar en pequeño
                    </motion.p>
                    <h1
                        data-escribe={ready ? "" : undefined}
                        className="escribe mt-7 font-heading text-[clamp(2.6rem,5.4vw,5rem)] font-bold leading-[1.02] tracking-tight text-white"
                    >
                        <span className="sr-only">Es momento de liderar con estrategia.</span>
                        <span aria-hidden="true">
                            <Escribe />
                        </span>
                    </h1>
                    <motion.p {...enter(0.55)} className="mt-7 max-w-xl text-lg leading-relaxed text-white/70">
                        Diseñamos la arquitectura de influencia para el top 1% de líderes que exigen resultados medibles donde la comunicación convencional se detiene.
                    </motion.p>
                    <motion.div {...enter(0.7)} className="mt-10 flex flex-wrap gap-4">
                        <a href="#contacto" className="btn-primary">Comenzar Proyecto</a>
                        <a href="#servicios" className="btn-outline">Ver servicios</a>
                    </motion.div>
                </div>

                <motion.figure {...enter(0.2)} className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:ml-auto lg:mr-0">
                    <div className="relative aspect-[4/5] overflow-hidden">
                        <Image
                            src="/images/ceo.webp"
                            alt="Biluz Fernández, Founder & CEO de Luciérnaga"
                            fill
                            priority
                            sizes="(max-width: 480px) 90vw, 400px"
                            className="object-cover grayscale"
                        />
                    </div>
                    <figcaption className="mt-4 flex items-baseline justify-between border-t border-white/15 pt-4 text-sm">
                        <span className="font-heading font-bold text-white">Biluz Fernández</span>
                        <span className="text-white/60">Founder & CEO</span>
                    </figcaption>
                </motion.figure>
            </div>
        </section>
    );
}
