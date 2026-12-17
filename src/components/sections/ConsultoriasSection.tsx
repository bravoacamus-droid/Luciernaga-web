"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { consultorias } from "@/content/home";
import SectionHeader from "@/components/ui/SectionHeader";

type Consultoria = (typeof consultorias)[number];

// Cada tarjeta se "despliega" con el scroll: llega inclinada hacia atrás y se
// asienta plana; la etiqueta entra desde el costado y una línea amarilla se
// dibuja sobre el borde superior. La columna derecha va un poco desfasada.
function Tarjeta({ c, i }: { c: Consultoria; i: number }) {
    const ref = useRef<HTMLLIElement>(null);
    const reduced = useReducedMotion();
    const desfase = i % 2 === 1 ? 0.12 : 0;
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 100%", "start 45%"] });
    const p = useTransform(scrollYProgress, [desfase, 1], [0, 1]);

    const rotateX = useTransform(p, [0, 1], reduced ? [0, 0] : [16, 0]);
    const y = useTransform(p, [0, 1], reduced ? [0, 0] : [50, 0]);
    const opacity = useTransform(p, [0, 0.6], reduced ? [1, 1] : [0, 1]);
    const tagX = useTransform(p, [0.3, 1], reduced ? [0, 0] : [40, 0]);
    const tagOpacity = useTransform(p, [0.3, 0.9], reduced ? [1, 1] : [0, 1]);
    const linea = useTransform(p, [0.45, 1], [0, 1]);

    return (
        <li ref={ref} className="overflow-x-clip [perspective:1200px]">
            <motion.article
                style={{ rotateX, y, opacity, transformOrigin: "50% 0%" }}
                className="group relative flex h-full flex-col border border-white/12 bg-white/[0.035] p-8 transition-colors duration-500 hover:bg-white/[0.07] lg:p-12"
            >
                <motion.span aria-hidden="true" style={{ scaleX: linea }} className="absolute inset-x-0 -top-px h-[2px] origin-left bg-amarillo" />
                <div className="flex items-center justify-between gap-4">
                    <span className="font-heading text-5xl font-bold leading-none text-white/10 transition-colors duration-500 group-hover:text-amarillo/40">0{i + 1}</span>
                    <motion.span style={{ x: tagX, opacity: tagOpacity }} className="border border-amarillo/40 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-amarillo">
                        {c.tag}
                    </motion.span>
                </div>
                <h3 className="mt-8 text-3xl font-bold text-white">{c.title}</h3>
                <p className="mt-2 text-sm text-white/65">{c.target}</p>
                <blockquote className="mt-8 border-l-2 border-amarillo pl-5 text-lg italic leading-relaxed text-white/90">{c.quote}</blockquote>
                <p className="mt-6 leading-relaxed text-white/65">{c.desc}</p>
            </motion.article>
        </li>
    );
}

export default function ConsultoriasSection() {
    return (
        <section id="consultorias" className="fondo-fijo fondo-noche section-spacing">
            <div className="wrapper">
                <SectionHeader dark label="Consultorías" title="Consultorías especializadas" />

                <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-20 lg:gap-8">
                    {consultorias.map((c, i) => (
                        <Tarjeta key={c.title} c={c} i={i} />
                    ))}
                </ul>
            </div>
        </section>
    );
}
