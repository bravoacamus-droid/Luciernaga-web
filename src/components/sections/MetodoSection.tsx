"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { methodSteps } from "@/content/home";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

const TOTAL = methodSteps.length;

// Escritorio: el bloque queda fijo y el propio scroll recorre las 7 fases; el
// riel superior se va llenando en amarillo. Sin clics.
function RielFijo() {
    const ref = useRef<HTMLDivElement>(null);
    const rielRef = useRef<HTMLDivElement>(null);
    const [activo, setActivo] = useState(0);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

    useMotionValueEvent(scrollYProgress, "change", (p) => {
        rielRef.current?.style.setProperty("--p", String(p * TOTAL));
        const i = Math.min(TOTAL - 1, Math.floor(p * TOTAL));
        if (i !== activo) setActivo(i);
    });

    return (
        <div ref={ref} className="metodo-riel relative" style={{ height: `${TOTAL * 55 + 60}vh` }}>
            <div className="sticky top-0 flex h-[100svh] flex-col justify-center pt-[calc(var(--header-height)+0.5rem)]">
                <div ref={rielRef} className="grid grid-cols-7 border-t border-white/20">
                    {methodSteps.map((s, i) => (
                        <div key={s.char} className="relative pb-5 pt-6 [@media(max-height:760px)]:pb-3 [@media(max-height:760px)]:pt-4">
                            <span aria-hidden="true" className="absolute inset-x-0 -top-px h-[2px] overflow-hidden">
                                <span
                                    className="block h-full origin-left bg-amarillo"
                                    style={{ scale: `clamp(0, calc(var(--p, 0) - ${i}), 1) 1` }}
                                />
                            </span>
                            <span className={`block font-heading text-5xl font-bold transition-colors duration-500 [@media(max-height:760px)]:text-4xl ${i === activo ? "text-amarillo" : i < activo ? "text-white/75" : "text-white/35"}`}>
                                {s.char}
                            </span>
                            <span className={`mt-2 block text-sm font-semibold transition-colors duration-500 ${i === activo ? "text-white" : "text-white/60"}`}>
                                {s.title}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="grid pt-10 [@media(max-height:760px)]:pt-5">
                    {methodSteps.map((s, i) => {
                        const on = i === activo;
                        const prev = methodSteps[i - 1];
                        const next = methodSteps[i + 1];
                        return (
                            <div
                                key={s.char}
                                className={`col-start-1 row-start-1 grid grid-cols-12 items-center gap-10 transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                    on ? "translate-y-0 opacity-100" : i < activo ? "pointer-events-none -translate-y-5 opacity-0" : "pointer-events-none translate-y-5 opacity-0"
                                }`}
                            >
                                {/* Letra de la fase: contorno y brillo en el color de la fase */}
                                <div aria-hidden="true" className="relative col-span-4 flex items-center justify-center">
                                    <span
                                        className={`absolute h-56 w-56 rounded-full blur-3xl transition-[opacity,scale] duration-1000 ${on ? "scale-100 opacity-35" : "scale-75 opacity-0"}`}
                                        style={{ backgroundColor: s.color }}
                                    />
                                    <span
                                        className="relative font-heading text-[clamp(9rem,15vw,14rem)] font-bold leading-[0.8] text-transparent [@media(max-height:760px)]:text-[clamp(7rem,11vw,10rem)]"
                                        style={{ WebkitTextStroke: `2px ${s.color}` }}
                                    >
                                        {s.char}
                                    </span>
                                </div>

                                <article className="relative col-span-8 overflow-hidden border border-white/10 bg-white/[0.04] p-8 xl:p-12 [@media(max-height:760px)]:p-7">
                                    <span
                                        aria-hidden="true"
                                        className={`absolute inset-x-0 top-0 h-[3px] origin-left transition-transform delay-200 duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? "scale-x-100" : "scale-x-0"}`}
                                        style={{ backgroundColor: s.color }}
                                    />
                                    <div className="flex items-center justify-between gap-4">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="border border-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/70">Fase 0{i + 1}</span>
                                            <span className="bg-amarillo px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-azul-primary">{s.subtitle}</span>
                                        </div>
                                        <span className="font-heading text-sm font-bold tabular-nums text-white/60">
                                            0{i + 1} / 0{TOTAL}
                                        </span>
                                    </div>
                                    <h3 className="mt-6 text-4xl font-bold text-white xl:text-5xl">{s.title}</h3>
                                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80 xl:text-xl">{s.text}</p>

                                    <div className="mt-8 flex items-center justify-between gap-6 border-t border-white/10 pt-5 text-sm [@media(max-height:760px)]:mt-6">
                                        <span className="w-1/3 text-white/60">{prev ? <>← {prev.title}</> : null}</span>
                                        <span aria-hidden="true" className="flex gap-1.5">
                                            {methodSteps.map((d, k) => (
                                                <span key={d.char} className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-6 bg-amarillo" : k < i ? "w-1.5 bg-white/60" : "w-1.5 bg-white/20"}`} />
                                            ))}
                                        </span>
                                        <span className="w-1/3 text-right text-white/60">{next ? <>{next.title} →</> : "Fin del recorrido"}</span>
                                    </div>
                                </article>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

// Móvil y tablet: todas las fases una debajo de otra, apareciendo al bajar.
function ListaFases() {
    return (
        <ol className="metodo-lista mt-14 border-t border-white/15">
            {methodSteps.map((s, i) => (
                <li key={s.char} className="border-b border-white/15">
                    <Reveal className="grid grid-cols-[3.5rem_1fr] gap-x-5 py-8">
                        <span className="font-heading text-5xl font-bold leading-none text-amarillo">{s.char}</span>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/60">
                                Fase 0{i + 1} <span aria-hidden="true">·</span> <span className="text-amarillo">{s.subtitle}</span>
                            </p>
                            <h3 className="mt-2 text-2xl font-bold text-white">{s.title}</h3>
                            <p className="mt-3 leading-relaxed text-white/70">{s.text}</p>
                        </div>
                    </Reveal>
                </li>
            ))}
        </ol>
    );
}

export default function MetodoSection() {
    return (
        <section id="metodologia" className="fondo-fijo fondo-abismo section-spacing">
            <div className="wrapper">
                <SectionHeader
                    dark
                    label="Nuestro framework"
                    title="Método S.E.N.T.I.D.O."
                    intro="Framework de Posicionamiento Estratégico. Un proceso lineal y evolutivo."
                />
                <RielFijo />
                <ListaFases />
            </div>
        </section>
    );
}
