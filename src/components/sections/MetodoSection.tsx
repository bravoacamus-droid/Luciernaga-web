"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { methodSteps } from "@/content/home";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import Fireflies from "@/components/ui/Fireflies";

// La línea de luz amarilla avanza con el scroll y "enciende" cada fase.
export default function MetodoSection() {
    const timelineRef = useRef<HTMLOListElement>(null);
    const [lit, setLit] = useState(-1);
    const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 65%", "end 65%"] });
    const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
    useMotionValueEvent(scrollYProgress, "change", (v) => {
        setLit(v <= 0.005 ? -1 : Math.min(methodSteps.length - 1, Math.floor(v * methodSteps.length + 0.35)));
    });

    return (
        <section id="metodologia" className="relative bg-[linear-gradient(180deg,#010b14_0%,#041424_100%)] section-spacing">
            <Fireflies count={8} className="opacity-40" />
            <div className="wrapper relative">
                <Reveal className="max-w-3xl">
                    <Eyebrow>Nuestro Framework</Eyebrow>
                    <h2 className="mt-5">Método S.E.N.T.I.D.O.</h2>
                    <p className="mt-5 text-lg text-white/70">Framework de Posicionamiento Estratégico. Un proceso lineal y evolutivo.</p>
                </Reveal>

                {/* Índice de letras: se iluminan a medida que avanza la línea */}
                <div aria-hidden="true" className="sticky top-16 z-10 -mx-5 mt-12 flex justify-between bg-bg-dark/85 px-5 py-3 backdrop-blur-md md:top-20 lg:mx-0 lg:px-6">
                    {methodSteps.map((s, i) => (
                        <span
                            key={s.char}
                            className="font-heading text-3xl md:text-5xl font-extrabold transition-[color,text-shadow] duration-500"
                            style={{
                                color: i <= lit ? s.color : "rgba(255,255,255,0.15)",
                                textShadow: i === lit ? `0 0 24px ${s.color}` : "none",
                            }}
                        >
                            {s.char}
                        </span>
                    ))}
                </div>

                <ol ref={timelineRef} className="relative mt-10 md:mt-16">
                    {/* Riel y línea de luz */}
                    <span aria-hidden="true" className="absolute bottom-0 left-[23px] top-0 w-px bg-white/10 md:left-[31px]" />
                    <motion.span
                        aria-hidden="true"
                        className="absolute bottom-0 left-[22px] top-0 w-[3px] origin-top bg-amarillo shadow-[0_0_16px_rgba(255,237,0,0.8)] md:left-[30px]"
                        style={{ scaleY: lineScale }}
                    />

                    {methodSteps.map((step, i) => (
                        <li
                            key={step.char}
                            className="relative grid grid-cols-[48px_1fr] gap-5 pb-14 md:grid-cols-[64px_1fr] md:gap-10 lg:pb-20"
                        >
                            <span
                                className="relative z-10 flex h-12 w-12 items-center justify-center border-2 font-heading text-2xl font-extrabold transition-colors duration-500 md:h-16 md:w-16 md:text-3xl"
                                style={{
                                    borderColor: i <= lit ? step.color : "rgba(255,255,255,0.2)",
                                    backgroundColor: i <= lit ? step.color : "#010b14",
                                    color: i <= lit ? (step.color === "#FFED00" ? "#000" : "#fff") : "rgba(255,255,255,0.5)",
                                }}
                            >
                                {step.char}
                            </span>

                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                                transition={{ duration: 0.8, ease: EASE_OUT }}
                                className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-center lg:gap-12"
                            >
                                <div>
                                    <p className="font-heading text-xs md:text-sm font-bold uppercase tracking-[0.18em] text-white/50">
                                        Fase 0{i + 1} <span className="mx-2 text-white/25" aria-hidden="true">|</span>
                                        <span style={{ color: step.color }}>{step.subtitle}</span>
                                    </p>
                                    <h3 className="mt-3 text-3xl md:text-5xl font-extrabold uppercase">{step.title}</h3>
                                    <p className="mt-4 max-w-lg text-base md:text-lg leading-relaxed text-white/70">{step.text}</p>
                                </div>
                                <div className="relative aspect-[16/9] overflow-hidden border border-white/10">
                                    <Image
                                        src={step.image}
                                        alt=""
                                        fill
                                        sizes="(max-width: 1024px) 90vw, 560px"
                                        className={`object-cover transition-[filter,transform] duration-700 ${i <= lit ? "" : "grayscale brightness-50"}`}
                                    />
                                </div>
                            </motion.div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
