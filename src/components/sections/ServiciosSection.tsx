"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { services } from "@/content/home";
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
                className="group relative h-full border border-azul-primary/10 bg-white/80 p-6 shadow-[0_18px_40px_-34px_rgba(2,53,102,0.5)] transition-[border-color,translate,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-azul-primary/25 hover:shadow-[0_26px_50px_-30px_rgba(2,53,102,0.55)] md:p-7"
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

// Cada servicio completo: a la izquierda (fija al bajar) un número grande en
// contorno que se rellena de azul con el scroll; a la derecha sus entregables.
function ServiceBlock({ service }: { service: Servicio }) {
    const ref = useRef<HTMLLIElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
    const relleno = useTransform(scrollYProgress, (p) => `inset(${(1 - p) * 100}% 0 0 0)`);

    return (
        <li ref={ref} className="grid grid-cols-1 gap-8 border-t border-azul-primary/10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
            <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-32">
                    <span aria-hidden="true" className="relative block w-fit font-heading text-[clamp(4.5rem,8vw,7rem)] font-bold leading-[0.85] tracking-tight">
                        <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(2,53,102,0.22)]">{service.id}</span>
                        <motion.span style={{ clipPath: relleno }} className="absolute inset-0 text-azul-primary">
                            {service.id}
                        </motion.span>
                    </span>
                    <Reveal>
                        <h3 className="mt-6 text-3xl font-bold leading-[1.1] text-azul-primary xl:text-4xl">{service.title}</h3>
                        <span aria-hidden="true" className="mt-5 block h-[2px] w-12 bg-amarillo" />
                        <p className="mt-5 max-w-sm leading-relaxed text-azul-primary/75">{service.description}</p>
                    </Reveal>
                </div>
            </div>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 lg:gap-5">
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

                <ul className="mt-14 border-b border-azul-primary/10 lg:mt-20">
                    {services.map((s) => (
                        <ServiceBlock key={s.id} service={s} />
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
