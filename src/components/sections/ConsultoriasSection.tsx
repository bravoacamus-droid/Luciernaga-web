"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { consultorias } from "@/content/home";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";

export default function ConsultoriasSection() {
    return (
        <section id="consultorias" className="relative bg-azul-primary section-spacing overflow-hidden">
            <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-azul-electric/40 blur-[140px]" />
            <div className="wrapper relative">
                <Reveal className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
                    <h2 className="max-w-3xl uppercase">Consultorías Especializadas</h2>
                    <div aria-hidden="true" className="flex items-center gap-3 pb-3">
                        <span className="h-px w-16 bg-gradient-to-r from-transparent to-amarillo" />
                        <span className="h-2.5 w-2.5 rotate-45 bg-amarillo" />
                        <span className="h-px w-16 bg-gradient-to-l from-transparent to-amarillo" />
                    </div>
                </Reveal>

                <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {consultorias.map((c, i) => (
                        <motion.article
                            key={c.title}
                            initial={{ opacity: 0, y: 48 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                            transition={{ duration: 0.85, delay: (i % 2) * 0.12, ease: EASE_OUT }}
                            className="group flex flex-col bg-bg-dark/60 border border-white/10 transition-colors duration-500 hover:border-amarillo/50 sm:flex-row"
                        >
                            <div className="relative aspect-[4/3] shrink-0 overflow-hidden sm:aspect-auto sm:w-[42%]">
                                <Image
                                    src={c.image}
                                    alt=""
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 280px"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <span className="absolute left-0 top-4 bg-amarillo px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-widest text-black">
                                    {c.tag}
                                </span>
                            </div>
                            <div className="flex flex-1 flex-col p-7 md:p-8">
                                <h3 className="text-2xl md:text-3xl font-bold uppercase">{c.title}</h3>
                                <p className="mt-2 text-sm text-white/55">{c.target}</p>
                                <blockquote className="mt-5 border-l-2 border-magenta pl-4 text-white/90 italic leading-relaxed">{c.quote}</blockquote>
                                <p className="mt-5 text-sm leading-relaxed text-white/70">{c.desc}</p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
