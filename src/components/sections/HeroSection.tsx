"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useIntroDone } from "@/components/ui/IntroLoader";
import { EASE_OUT } from "@/components/ui/Reveal";

export default function HeroSection() {
    const ready = useIntroDone();
    const enter = (delay: number) => ({
        initial: { opacity: 0, y: 18 },
        animate: ready ? { opacity: 1, y: 0 } : {},
        transition: { duration: 0.9, delay, ease: EASE_OUT },
    });

    return (
        <section id="inicio" className="relative overflow-hidden bg-azul-primary">
            <div className="wrapper grid min-h-[100svh] grid-cols-1 items-center gap-14 pb-16 pt-32 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-28">
                <div className="lg:col-span-7">
                    <motion.p {...enter(0)} className="flex items-center gap-3 font-heading text-xs font-bold uppercase tracking-[0.22em] text-white/60">
                        <span aria-hidden="true" className="h-px w-8 bg-amarillo" />
                        Deja de pensar en pequeño
                    </motion.p>
                    <motion.h1 {...enter(0.1)} className="mt-7 font-heading text-[clamp(2.6rem,5.4vw,5rem)] font-bold leading-[1.02] tracking-tight text-white">
                        Es momento de liderar con <span className="text-amarillo">estrategia</span>.
                    </motion.h1>
                    <motion.p {...enter(0.2)} className="mt-7 max-w-xl text-lg leading-relaxed text-white/70">
                        Diseñamos la arquitectura de influencia para el top 1% de líderes que exigen resultados medibles donde la comunicación convencional se detiene.
                    </motion.p>
                    <motion.div {...enter(0.3)} className="mt-10 flex flex-wrap gap-4">
                        <a href="#contacto" className="btn-primary">Comenzar Proyecto</a>
                        <a href="#servicios" className="btn-outline">Ver servicios</a>
                    </motion.div>
                </div>

                <motion.figure {...enter(0.25)} className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:ml-auto lg:mr-0">
                    <div className="relative aspect-[4/5] overflow-hidden">
                        <Image
                            src="/images/ceo.webp"
                            alt="Biluz Fernández, Founder & CEO de Luciérnaga"
                            fill
                            priority
                            sizes="(max-width: 1024px) 80vw, 400px"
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
