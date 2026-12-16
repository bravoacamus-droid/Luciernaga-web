"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import { team } from "@/content/home";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";

// La "escalera" original: la frase baja un escalón por palabra.
const stairs = ["Define", "potencia", "y genera", "resultados", "en cada", "nivel"];
const pillars = ["Estrategia", "Creatividad", "Tecnología"];

export default function EquipoSection() {
    return (
        <section id="equipo" className="relative overflow-hidden bg-[linear-gradient(160deg,#023566_0%,#010b14_45%,#010b14_70%,#3a0d24_130%)] section-spacing">
            <div className="wrapper">
                <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7">
                        <Reveal>
                            <Eyebrow>Mentes Maestras</Eyebrow>
                            <h2 className="mt-5 uppercase">Nuestro Equipo</h2>
                        </Reveal>
                        <p className="mt-10 font-heading text-[clamp(1.8rem,4vw,3.6rem)] font-extrabold uppercase leading-[1.02] text-white" aria-label="Define, potencia y genera resultados en cada nivel">
                            {stairs.map((word, i) => (
                                <motion.span
                                    key={word}
                                    aria-hidden="true"
                                    className={`block ${i === stairs.length - 1 ? "text-glow" : ""}`}
                                    style={{ paddingLeft: `${i * 1.1}em` }}
                                    initial={{ opacity: 0, x: -40 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                                    transition={{ duration: 0.7, delay: i * 0.09, ease: EASE_OUT }}
                                >
                                    {word}
                                </motion.span>
                            ))}
                        </p>
                    </div>

                    {/* Tarjeta "Somos Líderes" */}
                    <Reveal delay={0.2} className="lg:col-span-5">
                        <div className="relative bg-white p-8 md:p-10 text-azul-primary lg:-skew-x-6">
                            <div className="lg:skew-x-6">
                                <Image src="/logo2.png" alt="Luciérnaga" width={160} height={40} className="h-auto w-36" />
                                <p className="mt-8 font-heading text-3xl font-bold uppercase text-azul-primary">Somos</p>
                                <p className="mt-1 inline-block bg-magenta px-4 py-1 font-heading text-4xl md:text-5xl font-extrabold uppercase text-white">Líderes</p>
                                <p className="mt-6 text-azul-primary/75">Un equipo multidisciplinario que transforma visiones en resultados.</p>
                                <ul className="mt-6 space-y-2 border-t border-azul-primary/15 pt-6">
                                    {pillars.map((p, i) => (
                                        <li key={p} className="flex items-center gap-3 font-heading text-sm font-bold uppercase tracking-widest">
                                            <span className="h-2 w-2" style={{ backgroundColor: ["#1F3FEA", "#F33869", "#FFED00"][i] }} aria-hidden="true" />
                                            {p}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </Reveal>
                </div>

                <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:mt-28 lg:grid-cols-3">
                    {team.map((member, i) => (
                        <motion.li
                            key={member.name}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                            transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: EASE_OUT }}
                            className="group"
                        >
                            <div className="relative aspect-[4/5] overflow-hidden">
                                {/* Lámina inclinada de la marca detrás del retrato */}
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-x-[8%] bottom-0 top-[12%] -skew-x-12 bg-[linear-gradient(160deg,#F33869,#023566)] transition-transform duration-700 group-hover:-skew-x-6"
                                />
                                {/* Halo de luz detrás del retrato */}
                                <div aria-hidden="true" className="absolute left-1/2 top-1/3 h-2/3 w-2/3 -translate-x-1/2 rounded-full bg-amarillo/0 blur-3xl transition-colors duration-700 group-hover:bg-amarillo/25" />
                                <Image
                                    src={member.image}
                                    alt={`${member.name}, ${member.role}`}
                                    fill
                                    quality={90}
                                    sizes="(max-width: 1024px) 50vw, 560px"
                                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                                />
                            </div>
                            <div className="mt-5 flex items-start justify-between gap-4">
                                <div>
                                    <h3 className="text-lg sm:text-2xl font-bold">{member.name}</h3>
                                    <p className="mt-1 font-heading text-xs sm:text-sm font-bold uppercase tracking-widest text-amarillo">{member.role}</p>
                                </div>
                                {member.linkedin && (
                                    <a
                                        href={member.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`LinkedIn de ${member.name} (abre en una pestaña nueva)`}
                                        className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center border border-white/20 text-white/70 transition-colors hover:border-amarillo hover:bg-amarillo hover:text-black"
                                    >
                                        <Linkedin size={18} aria-hidden="true" />
                                    </a>
                                )}
                            </div>
                            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-white/65">{member.description}</p>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
