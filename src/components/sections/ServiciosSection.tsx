"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { services } from "@/content/home";
import Estela from "@/components/ui/Estela";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import CasosApilados from "./CasosApilados";

type Servicio = (typeof services)[number];
type Entregable = Servicio["items"][number];

// Tarjeta de entregable: se descubre con un barrido de cortina atado al
// scroll, alternando desde la izquierda y desde la derecha.
function Entregable({ item, num, i, total }: { item: Entregable; num: string; i: number; total: number }) {
    const ref = useRef<HTMLLIElement>(null);
    const reduced = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 62%"] });
    const desdeIzq = i % 2 === 0;
    const corte = useTransform(scrollYProgress, [0, 1], [100, 0]);
    // Al terminar se quita el recorte para que la sombra de la tarjeta se vea completa
    const clipPath = useTransform(corte, (c) => (reduced || c < 0.5 ? "none" : desdeIzq ? `inset(0 ${c}% 0 0)` : `inset(0 0 0 ${c}%)`));
    const y = useTransform(scrollYProgress, [0.3, 1], reduced ? [0, 0] : [16, 0]);
    const opacity = useTransform(scrollYProgress, [0.3, 1], reduced ? [1, 1] : [0, 1]);
    // Si el número de tarjetas es impar, la última ocupa todo el ancho
    const ancha = total % 2 === 1 && i === total - 1;

    return (
        <li ref={ref} className={ancha ? "sm:col-span-2" : ""}>
            <motion.article
                style={{ clipPath }}
                className="group relative h-full border border-azul-primary/10 bg-white p-6 shadow-[0_18px_40px_-34px_rgba(2,53,102,0.5)] transition-[border-color,translate,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-azul-primary/25 hover:shadow-[0_26px_50px_-30px_rgba(2,53,102,0.55)] md:p-8"
            >
                <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -top-px h-[2px] origin-left scale-x-0 bg-amarillo transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
                <motion.div style={{ y, opacity }}>
                    <span className="inline-flex border border-azul-primary/15 px-2 py-0.5 font-heading text-[11px] font-bold tracking-[0.12em] text-azul-primary/70 transition-colors duration-300 group-hover:border-amarillo group-hover:bg-amarillo group-hover:text-azul-primary">
                        {num}.{i + 1}
                    </span>
                    <p className="mt-4 font-heading text-xl font-bold text-azul-primary">{item.name}</p>
                    <p className="mt-2 leading-relaxed text-azul-primary/75">{item.description}</p>
                </motion.div>
            </motion.article>
        </li>
    );
}

// Cada servicio completo es un bloque: a la izquierda, un panel azul de marca
// (se descubre con un barrido al llegar) con la estela del isotipo, el número
// en contorno que se rellena de amarillo con el scroll, el nombre y la bajada;
// a la derecha, sus entregables. El panel manda: primero el servicio, luego el detalle.
function ServiceBlock({ service, total }: { service: Servicio; total: number }) {
    const ref = useRef<HTMLLIElement>(null);
    const reduced = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
    const relleno = useTransform(scrollYProgress, (p) => `inset(${(1 - p) * 100}% 0 0 0)`);
    const { scrollYProgress: llegada } = useScroll({ target: ref, offset: ["start 95%", "start 50%"] });
    const barrido = useTransform(llegada, (p) => (reduced || p > 0.995 ? "none" : `inset(0 ${(1 - p) * 100}% 0 0)`));
    const estelaGiro = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-25, 35]);

    return (
        <li ref={ref} id={`servicio-${service.id}`} className="grid scroll-mt-28 grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
            <div className="lg:col-span-5">
                <motion.div style={{ clipPath: barrido }} className="relative flex h-full flex-col overflow-hidden bg-azul-primary p-8 md:p-10 xl:p-12">
                    <motion.div aria-hidden="true" style={{ rotate: estelaGiro }} className="absolute -right-[45%] -top-[35%] w-[125%]">
                        <Estela id={`estela-servicio-${service.id}`} className="w-full opacity-60" />
                    </motion.div>
                    <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-amarillo" />

                    <p className="relative flex items-center justify-between gap-4 font-heading text-xs font-bold uppercase tracking-[0.2em] text-white/65">
                        <span className="flex items-center gap-3">
                            <span aria-hidden="true" className="h-px w-8 bg-amarillo" />
                            Servicio
                        </span>
                        <span className="tabular-nums">
                            <span className="text-white">{service.id}</span> / 0{total}
                        </span>
                    </p>

                    <span aria-hidden="true" className="relative mt-10 block w-fit font-heading text-[clamp(5.5rem,10vw,9rem)] font-bold leading-[0.8] tracking-tight lg:mt-14">
                        <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.3)]">{service.id}</span>
                        <motion.span style={{ clipPath: relleno }} className="absolute inset-0 text-amarillo">
                            {service.id}
                        </motion.span>
                    </span>

                    <Reveal className="relative mt-8">
                        <h3 className="text-[clamp(2rem,3.2vw,3rem)] font-bold leading-[1.04] text-white">{service.title}</h3>
                        <span aria-hidden="true" className="mt-6 block h-[3px] w-16 bg-amarillo" />
                        <p className="mt-6 max-w-md text-lg leading-relaxed text-white/80">{service.description}</p>
                    </Reveal>

                    <p className="relative mt-auto flex items-center gap-3 pt-10 font-heading text-xs font-bold uppercase tracking-[0.18em] text-white/65">
                        <span className="flex h-8 min-w-8 items-center justify-center bg-amarillo px-2 text-sm tabular-nums text-azul-primary">{service.items.length}</span>
                        Entregables
                    </p>
                </motion.div>
            </div>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
                {service.items.map((item, i) => (
                    <Entregable key={item.name} item={item} num={service.id} i={i} total={service.items.length} />
                ))}
            </ul>
        </li>
    );
}

export default function ServiciosSection() {
    return (
        <section id="servicios" className="fondo-fijo fondo-dia section-spacing">
            <div className="wrapper">
                <SectionHeader label="Servicios" title="Transformamos ideas en impacto, estrategia en resultados." />

                {/* Índice: los seis servicios de un vistazo, cada uno lleva a su bloque */}
                <nav aria-label="Índice de servicios" className="mt-14 lg:mt-20">
                    <ol className="grid grid-cols-2 border-l border-t border-azul-primary/12 md:grid-cols-3 xl:grid-cols-6">
                        {services.map((s, i) => (
                            <li key={s.id} className="border-b border-r border-azul-primary/12">
                                <Reveal delay={i * 0.05} className="h-full">
                                    <a
                                        href={`#servicio-${s.id}`}
                                        className="group relative isolate flex h-full min-h-28 flex-col justify-between gap-4 overflow-hidden bg-white/70 p-4 transition-colors duration-500 hover:text-white md:p-5"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-azul-primary transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                                        />
                                        <span className="flex items-center justify-between font-heading text-sm font-bold tabular-nums text-azul-primary/60 transition-colors duration-500 group-hover:text-amarillo">
                                            {s.id}
                                            <ArrowDown size={14} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-y-1" />
                                        </span>
                                        <span className="font-heading text-base font-bold leading-tight text-azul-primary transition-colors duration-500 group-hover:text-white">{s.title}</span>
                                    </a>
                                </Reveal>
                            </li>
                        ))}
                    </ol>
                </nav>

                <ul className="mt-10 space-y-6 lg:mt-14 lg:space-y-8">
                    {services.map((s) => (
                        <ServiceBlock key={s.id} service={s} total={services.length} />
                    ))}
                </ul>

                {/* Casos de éxito de Desarrollo & Posicionamiento Web */}
                <div id="casos" className="scroll-mt-24 pt-24 lg:pt-32">
                    <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
                        <p className="flex items-center gap-3 font-heading text-xs font-bold uppercase tracking-[0.2em] text-azul-primary/70 lg:col-span-4">
                            <span aria-hidden="true" className="h-px w-8 bg-amarillo" />
                            Desarrollo & Posicionamiento Web
                        </p>
                        <div className="lg:col-span-8">
                            <h3 className="text-3xl font-bold text-azul-primary md:text-4xl">Casos de éxito</h3>
                            <p className="mt-4 max-w-xl text-lg text-azul-primary/75">Diseñamos experiencias digitales que posicionan tu marca y convierten visitantes en clientes.</p>
                        </div>
                    </Reveal>

                    <CasosApilados />
                </div>
            </div>
        </section>
    );
}
