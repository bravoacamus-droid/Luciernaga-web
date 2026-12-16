"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, useInView } from "framer-motion";
import { projectImages } from "@/content/home";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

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
        <span ref={ref} aria-label={`${prefix}${to}`}>
            {prefix}0
        </span>
    );
}

export default function ProyectosSection() {
    return (
        <section id="proyectos" className="bg-white section-spacing">
            <div className="wrapper">
                <SectionHeader
                    label="Experiencia comprobada"
                    title="Donde la estrategia cobra vida"
                    intro="Desde emprendimientos audaces hasta agencias, consultoras, campañas políticas y entidades del Estado. En Luciérnaga hemos iluminado el camino digital de múltiples sectores, transformando desafíos en impacto real. Nuestro portafolio es la evidencia de una metodología que funciona."
                />

                <Reveal className="mt-14 grid grid-cols-1 items-end gap-8 border-y border-azul-primary/10 py-10 md:grid-cols-12 lg:mt-20">
                    <p className="font-heading text-7xl font-bold leading-none text-azul-primary tabular-nums md:col-span-3 md:col-start-5 md:text-8xl">
                        <CountUp to={10} prefix="+" />
                    </p>
                    <div className="md:col-span-5">
                        <p className="font-heading text-xl font-bold text-azul-primary">Años de experiencia</p>
                        <p className="mt-1 text-azul-primary/65">Transformando marcas con estrategias de alto impacto.</p>
                        <a href="#contacto" className="mt-5 inline-flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-widest text-azul-electric hover:underline underline-offset-4">
                            Contáctanos ahora
                        </a>
                    </div>
                </Reveal>

                <ul className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
                    {projectImages.map((src, i) => (
                        <li key={src}>
                            <Reveal delay={(i % 3) * 0.08} className="group relative aspect-[4/3] overflow-hidden bg-azul-primary/5">
                                <Image
                                    src={src}
                                    alt={`Proyecto de Luciérnaga ${i + 1}`}
                                    fill
                                    quality={90}
                                    sizes="(max-width: 768px) 50vw, 440px"
                                    className="object-cover grayscale transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                                />
                            </Reveal>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
