"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { animate, useInView } from "framer-motion";
import { projectImages } from "@/content/home";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import Descubre from "@/components/ui/Descubre";
import TunelProyectos from "./TunelProyectos";

function CountUp({ to, prefix = "" }: { to: number; prefix?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

    useEffect(() => {
        const el = ref.current;
        if (!el || !inView) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            el.textContent = `${prefix}${to}`;
            return;
        }
        const controls = animate(0, to, {
            duration: 1.6,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: (v) => (el.textContent = `${prefix}${Math.round(v)}`),
        });
        return () => controls.stop();
    }, [inView, to, prefix]);

    return (
        <>
            <span className="sr-only">{`${prefix}${to}`}</span>
            <span ref={ref} aria-hidden="true">
                {prefix}0
            </span>
        </>
    );
}

export default function ProyectosSection() {
    return (
        <section id="proyectos" className="fondo-fijo fondo-dia section-spacing">
            <div className="wrapper">
                <SectionHeader
                    label="Experiencia comprobada"
                    title="Donde la estrategia cobra vida"
                    intro="Desde emprendimientos audaces hasta agencias, consultoras, campañas políticas y entidades del Estado. En Luciérnaga hemos iluminado el camino digital de múltiples sectores, transformando desafíos en impacto real. Nuestro portafolio es la evidencia de una metodología que funciona."
                />

                <Reveal className="mt-14 grid grid-cols-1 items-end gap-8 border-y border-azul-primary/10 py-10 lg:grid-cols-12 lg:mt-20">
                    <p className="font-heading text-7xl font-bold leading-none text-azul-primary tabular-nums lg:col-span-3 lg:col-start-5 md:text-8xl">
                        <CountUp to={10} prefix="+" />
                    </p>
                    <div className="lg:col-span-5">
                        <p className="font-heading text-xl font-bold text-azul-primary">Años de experiencia</p>
                        <p className="mt-1 text-azul-primary/75">Transformando marcas con estrategias de alto impacto.</p>
                        <a href="#contacto" className="enlace-marca mt-6">
                            Contáctanos ahora
                            <span aria-hidden="true" className="enlace-marca-flecha">
                                <ArrowRight size={14} />
                            </span>
                        </a>
                    </div>
                </Reveal>

                {/* Con movimiento reducido, las fotos van en rejilla en vez del túnel */}
                <ul className="tunel-rejilla mt-14 grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
                    {projectImages.map((src, i) => (
                        <li key={src}>
                            <Descubre className="group relative aspect-[4/3] overflow-hidden bg-azul-primary/5">
                                <Image
                                    src={src}
                                    alt={`Proyecto de Luciérnaga ${i + 1}`}
                                    fill
                                    quality={90}
                                    sizes="(max-width: 768px) 50vw, 440px"
                                    className="foto-bn object-cover"
                                />
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-azul-primary/70 via-azul-primary/0 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                                />
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute bottom-4 left-4 flex translate-y-2 items-center gap-3 font-heading text-sm font-bold text-white opacity-0 transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100"
                                >
                                    <span className="h-[2px] w-8 bg-amarillo" />
                                    0{i + 1}
                                </span>
                            </Descubre>
                        </li>
                    ))}
                </ul>
            </div>

            <TunelProyectos />
        </section>
    );
}
