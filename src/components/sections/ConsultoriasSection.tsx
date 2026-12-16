"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { consultorias } from "@/content/home";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";
import Fireflies from "@/components/ui/Fireflies";

const textItem = {
    hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE_OUT } },
};

function ConsultoriaCard({ c, index }: { c: (typeof consultorias)[number]; index: number }) {
    const ref = useRef<HTMLElement>(null);
    const [lit, setLit] = useState(false);
    const fromLeft = index % 2 === 0;
    // Parallax de la imagen dentro de su marco
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

    return (
        <motion.article
            ref={ref}
            data-spotlight
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            onViewportEnter={() => setLit(true)}
            variants={{
                hidden: { opacity: 0, y: 60 },
                show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_OUT, delay: (index % 2) * 0.15, staggerChildren: 0.08, delayChildren: 0.35 + (index % 2) * 0.15 } },
            }}
            className="group flex flex-col border border-white/10 bg-bg-dark/60 backdrop-blur-sm sm:flex-row"
        >
            <motion.div
                className="relative aspect-[4/3] shrink-0 overflow-hidden sm:aspect-auto sm:w-[42%]"
                variants={{
                    hidden: { clipPath: fromLeft ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)" },
                    show: { clipPath: "inset(0 0% 0 0%)", transition: { duration: 1.2, ease: EASE_OUT, delay: 0.15 + (index % 2) * 0.15 } },
                }}
            >
                <motion.div className="absolute inset-[-10%]" style={{ y: imgY }}>
                    <Image
                        src={c.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 320px"
                        className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                    />
                </motion.div>
                <motion.span
                    variants={{ hidden: { x: "-100%" }, show: { x: "0%", transition: { duration: 0.7, ease: EASE_OUT, delay: 0.9 } } }}
                    className="absolute left-0 top-4 z-10 bg-amarillo px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-widest text-black"
                >
                    {c.tag}
                </motion.span>
            </motion.div>

            <div className="relative flex flex-1 flex-col p-7 md:p-8">
                <motion.h3 variants={textItem} className="text-2xl md:text-3xl font-bold uppercase">{c.title}</motion.h3>
                <motion.p variants={textItem} className="mt-2 text-sm text-white/55">{c.target}</motion.p>
                <motion.blockquote variants={textItem} className="relative mt-5 pl-4 italic leading-relaxed text-white/90">
                    <motion.span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 top-0 w-[2px] origin-top bg-magenta"
                        variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 0.9, ease: EASE_OUT, delay: 0.2 } } }}
                    />
                    {c.quote}
                </motion.blockquote>
                <motion.p variants={textItem} className="mt-5 text-sm leading-relaxed text-white/70">{c.desc}</motion.p>
            </div>

            <span className={`sheen ${lit ? "is-on" : ""}`} />
        </motion.article>
    );
}

export default function ConsultoriasSection() {
    return (
        <section id="consultorias" className="relative overflow-hidden bg-azul-primary section-spacing">
            <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-azul-electric/40 blur-[140px]" />
            <Fireflies count={6} className="opacity-50" />

            <div className="wrapper relative">
                <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
                    <Reveal>
                        <h2 className="max-w-3xl uppercase">Consultorías Especializadas</h2>
                    </Reveal>
                    {/* Separador que se enciende al entrar */}
                    <div aria-hidden="true" className="flex items-center gap-3 pb-3">
                        <motion.span
                            className="h-px w-16 origin-right bg-gradient-to-r from-transparent to-amarillo"
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: EASE_OUT, delay: 0.3 }}
                        />
                        <motion.span
                            className="h-2.5 w-2.5 bg-amarillo shadow-[0_0_14px_rgba(255,237,0,0.9)]"
                            initial={{ rotate: 0, scale: 0 }}
                            whileInView={{ rotate: 45, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.6 }}
                        />
                        <motion.span
                            className="h-px w-16 origin-left bg-gradient-to-l from-transparent to-amarillo"
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: EASE_OUT, delay: 0.3 }}
                        />
                    </div>
                </div>

                <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {consultorias.map((c, i) => (
                        <ConsultoriaCard key={c.title} c={c} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
