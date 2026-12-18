"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { areas } from "@/content/home";
import Reveal from "@/components/ui/Reveal";

type Area = (typeof areas)[number];

// "Redes sociales, PR digital, storytelling." → ["Redes sociales", "PR digital", "Storytelling"]
const enLista = (texto: string) =>
    texto
        .replace(/\.$/, "")
        .split(", ")
        .map((t) => t.charAt(0).toUpperCase() + t.slice(1));

// Cada área es una fila editorial a todo el ancho: la raya de su color se
// traza con el scroll, el número entra desde el costado y, al pasar el cursor,
// la fila se llena de azul de abajo hacia arriba.
function Fila({ area, i }: { area: Area; i: number }) {
    const ref = useRef<HTMLLIElement>(null);
    const reduced = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 55%"] });
    const raya = useTransform(scrollYProgress, [0, 1], [reduced ? 1 : 0, 1]);
    const numX = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-40, 0]);
    const numOpacity = useTransform(scrollYProgress, [0, 0.7], reduced ? [1, 1] : [0, 1]);

    return (
        <li ref={ref} className="group relative isolate">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-azul-primary/12" />
            <motion.span aria-hidden="true" style={{ scaleX: raya, backgroundColor: area.color }} className="absolute inset-x-0 top-0 h-[3px] origin-left" />
            <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-azul-primary transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
            />

            <div className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-14">
                <div className="flex items-start gap-5 lg:col-span-5 lg:gap-7">
                    <motion.span
                        aria-hidden="true"
                        style={{ x: numX, opacity: numOpacity }}
                        className="font-heading text-6xl font-bold leading-[0.85] text-transparent transition-[-webkit-text-stroke-color] duration-500 [-webkit-text-stroke:1.5px_rgba(2,53,102,0.3)] group-hover:[-webkit-text-stroke-color:rgba(255,255,255,0.45)] lg:text-7xl"
                    >
                        0{i + 1}
                    </motion.span>
                    <Reveal>
                        <h3 className="text-3xl font-bold leading-[1.05] text-azul-primary transition-colors duration-500 group-hover:text-white lg:text-[2.5rem]">{area.title}</h3>
                        <p className="mt-4 flex items-center gap-3 font-semibold text-azul-primary/75 transition-colors duration-500 group-hover:text-white/80">
                            <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0" style={{ backgroundColor: area.color }} />
                            {area.enfoque}
                        </p>
                    </Reveal>
                </div>

                <Reveal delay={0.1} className="lg:col-span-3">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-azul-primary/60 transition-colors duration-500 group-hover:text-amarillo">Qué hacemos</p>
                    <p className="mt-3 leading-relaxed text-azul-primary/80 transition-colors duration-500 group-hover:text-white/85">{area.queHace}</p>
                </Reveal>

                <Reveal delay={0.2} className="lg:col-span-4">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-azul-primary/60 transition-colors duration-500 group-hover:text-amarillo">Incluye</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                        {enLista(area.incluye).map((item) => (
                            <li
                                key={item}
                                className="border border-azul-primary/15 px-3 py-1.5 text-sm font-semibold text-azul-primary/85 transition-colors duration-500 group-hover:border-white/25 group-hover:text-white"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </li>
    );
}

export default function AreasLista() {
    return (
        <ul className="mt-20 border-b border-azul-primary/12 lg:mt-24">
            {areas.map((area, i) => (
                <Fila key={area.title} area={area} i={i} />
            ))}
        </ul>
    );
}
