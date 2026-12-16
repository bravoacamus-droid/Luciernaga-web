"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { clientLogos, projectImages } from "@/content/home";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";

function LogoRow({ logos, reverse = false, duration }: { logos: string[]; reverse?: boolean; duration: string }) {
    return (
        <div className={`marquee-track ${reverse ? "reverse" : ""}`} style={{ ["--t" as string]: duration }}>
            {[...logos, ...logos].map((src, i) => (
                <div
                    key={`${src}-${i}`}
                    aria-hidden={i >= logos.length}
                    className={`mx-2.5 flex h-20 w-36 shrink-0 items-center justify-center bg-white p-3 md:h-24 md:w-44 ${i >= logos.length ? "motion-reduce:hidden" : ""}`}
                >
                    <Image src={src} alt={i >= logos.length ? "" : "Logo de cliente de Luciérnaga"} width={150} height={80} sizes="176px" className="max-h-full w-auto object-contain" />
                </div>
            ))}
        </div>
    );
}

export default function ProyectosSection() {
    const marqueeRef = useRef<HTMLDivElement>(null);

    // Los logos solo se animan mientras están en pantalla
    useEffect(() => {
        const el = marqueeRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => {
            el.dataset.paused = entry.isIntersecting ? "false" : "true";
        });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const half = Math.ceil(clientLogos.length / 2);

    return (
        <section id="proyectos" className="relative bg-bg-dark section-spacing overflow-hidden">
            <div className="wrapper">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
                    <Reveal className="lg:col-span-7">
                        <h2 className="uppercase">Experiencia comprobada</h2>
                        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
                            Desde emprendimientos audaces hasta agencias, consultoras, campañas políticas y entidades del Estado. En Luciérnaga hemos iluminado el camino digital de múltiples sectores, transformando desafíos en impacto real. Nuestro portafolio es la evidencia de una metodología que funciona.
                        </p>
                        <a href="#contacto" className="btn-primary mt-8">Contáctanos Ahora</a>
                    </Reveal>
                    <Reveal delay={0.15} className="lg:col-span-5">
                        <div className="border-l-4 border-amarillo pl-6">
                            <p className="font-heading text-[clamp(5rem,12vw,10rem)] font-extrabold leading-[0.85] text-glow">+10</p>
                            <p className="mt-3 font-heading text-2xl md:text-3xl font-bold uppercase text-white">Años de experiencia</p>
                            <p className="mt-2 text-white/65">Transformando marcas con estrategias de alto impacto.</p>
                        </div>
                    </Reveal>
                </div>
            </div>

            {/* Logos de clientes */}
            <div className="mt-20 md:mt-24">
                <p className="wrapper mb-6 font-heading text-sm font-bold uppercase tracking-[0.2em] text-white/50">Confían en nosotros</p>
                <div
                    ref={marqueeRef}
                    className="marquee space-y-5 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
                >
                    <LogoRow logos={clientLogos.slice(0, half)} duration="55s" />
                    <LogoRow logos={clientLogos.slice(half)} duration="60s" reverse />
                </div>
            </div>

            {/* Mosaico: entra en blanco y negro y se enciende a color */}
            <div className="wrapper mt-24 md:mt-32">
                <Reveal>
                    <h3 className="text-center text-3xl md:text-5xl font-extrabold uppercase">Donde la estrategia cobra vida</h3>
                </Reveal>
                <div className="mt-12 grid grid-cols-3 gap-1.5 md:grid-cols-6 md:gap-2">
                    {projectImages.map((src, i) => (
                        <motion.div
                            key={src}
                            initial={{ clipPath: "inset(100% 0 0 0)", filter: "grayscale(1) brightness(0.6)" }}
                            whileInView={{ clipPath: "inset(0% 0 0 0)", filter: "grayscale(0) brightness(1)" }}
                            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                            transition={{
                                clipPath: { duration: 0.9, delay: (i % 6) * 0.07 + Math.floor(i / 6) * 0.12, ease: EASE_OUT },
                                filter: { duration: 1.2, delay: 0.9 + i * 0.05 },
                            }}
                            className="group relative aspect-square overflow-hidden"
                        >
                            <Image
                                src={src}
                                alt={`Proyecto de Luciérnaga ${i + 1}`}
                                fill
                                sizes="(max-width: 768px) 33vw, 16vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
