"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useIntroDone } from "@/components/ui/IntroLoader";
import { EASE_OUT } from "@/components/ui/Reveal";

// Posiciones fijas (no aleatorias) para que servidor y cliente coincidan.
const fireflies = [
    { l: "8%", t: "72%", dx: "40px", dy: "-60px", tt: "11s", d: "0s" },
    { l: "18%", t: "30%", dx: "-30px", dy: "-40px", tt: "9s", d: "1.2s" },
    { l: "27%", t: "84%", dx: "25px", dy: "-70px", tt: "13s", d: "2.5s" },
    { l: "38%", t: "18%", dx: "50px", dy: "30px", tt: "10s", d: "0.6s" },
    { l: "47%", t: "62%", dx: "-45px", dy: "-35px", tt: "12s", d: "3s" },
    { l: "58%", t: "12%", dx: "30px", dy: "50px", tt: "9.5s", d: "1.8s" },
    { l: "66%", t: "78%", dx: "-20px", dy: "-60px", tt: "14s", d: "0.3s" },
    { l: "74%", t: "40%", dx: "35px", dy: "-25px", tt: "10.5s", d: "2.1s" },
    { l: "86%", t: "22%", dx: "-40px", dy: "40px", tt: "12.5s", d: "4s" },
    { l: "92%", t: "66%", dx: "-30px", dy: "-50px", tt: "11.5s", d: "1s" },
    { l: "52%", t: "90%", dx: "20px", dy: "-80px", tt: "15s", d: "2.8s" },
    { l: "4%", t: "16%", dx: "45px", dy: "35px", tt: "13.5s", d: "3.6s" },
];

const headline = ["Es momento", "de liderar con", "Estrategia"];

export default function HeroSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const lightRef = useRef<HTMLDivElement>(null);
    const ready = useIntroDone();

    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
    const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
    const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

    // Luz que sigue al cursor (solo con mouse). Se actualiza por CSS vars en un rAF.
    useEffect(() => {
        const section = sectionRef.current;
        const light = lightRef.current;
        if (!section || !light || !window.matchMedia("(hover: hover)").matches) return;
        let frame = 0;
        const onMove = (e: PointerEvent) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const r = section.getBoundingClientRect();
                light.style.setProperty("--x", `${e.clientX - r.left}px`);
                light.style.setProperty("--y", `${e.clientY - r.top}px`);
                light.style.opacity = "1";
            });
        };
        const onLeave = () => (light.style.opacity = "0");
        section.addEventListener("pointermove", onMove);
        section.addEventListener("pointerleave", onLeave);
        return () => {
            cancelAnimationFrame(frame);
            section.removeEventListener("pointermove", onMove);
            section.removeEventListener("pointerleave", onLeave);
        };
    }, []);

    return (
        <section
            id="inicio"
            ref={sectionRef}
            className="relative min-h-[100svh] overflow-hidden bg-[linear-gradient(170deg,#010b14_0%,#023566_55%,#1F3FEA_130%)]"
        >
            {/* Luz del cursor */}
            <div
                ref={lightRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500"
                style={{ background: "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgba(255,237,0,0.13), transparent 65%)" }}
            />

            {/* Luciérnagas */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                {fireflies.map((f, i) => (
                    <span
                        key={i}
                        className="firefly"
                        style={{ left: f.l, top: f.t, ["--dx" as string]: f.dx, ["--dy" as string]: f.dy, ["--t" as string]: f.tt, ["--d" as string]: f.d }}
                    />
                ))}
            </div>

            <div className="wrapper relative grid min-h-[100svh] grid-cols-1 items-end gap-10 pt-32 pb-14 lg:grid-cols-12 lg:items-center lg:pt-36 lg:pb-20">
                <motion.div style={{ y: textY }} className="relative z-10 lg:col-span-7">
                    {/* "Deja de pensar en pequeño": se tacha "en pequeño" */}
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={ready ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, ease: EASE_OUT }}
                        className="mb-6 font-heading text-lg md:text-2xl font-bold uppercase tracking-wide text-white/55"
                    >
                        Deja de pensar{" "}
                        <span className="relative inline-block">
                            en pequeño
                            <motion.span
                                aria-hidden="true"
                                className="absolute left-0 right-0 top-1/2 h-[3px] origin-left bg-magenta"
                                initial={{ scaleX: 0 }}
                                animate={ready ? { scaleX: 1 } : {}}
                                transition={{ duration: 0.6, delay: 0.9, ease: EASE_OUT }}
                            />
                        </span>
                    </motion.p>

                    <h1 className="font-heading text-[clamp(2.75rem,5.9vw,6rem)] font-extrabold uppercase leading-[0.9] tracking-tight">
                        {headline.map((line, i) => (
                            <span key={line} className="block overflow-hidden pb-[0.06em]">
                                <motion.span
                                    className={`block ${i === 2 ? "text-glow" : "text-white"}`}
                                    initial={{ y: "105%" }}
                                    animate={ready ? { y: "0%" } : {}}
                                    transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: EASE_OUT }}
                                >
                                    {line}
                                </motion.span>
                            </span>
                        ))}
                    </h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={ready ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.7, ease: EASE_OUT }}
                    >
                        <p className="mt-8 max-w-xl text-base md:text-lg leading-relaxed text-white/75">
                            Diseñamos la arquitectura de influencia para el top 1% de líderes que exigen resultados medibles donde la comunicación convencional se detiene.
                        </p>
                        <div className="mt-10 flex flex-wrap gap-4">
                            <a href="#contacto" className="btn-primary">Comenzar Proyecto</a>
                            <a href="#servicios" className="btn-outline">Ver servicios</a>
                        </div>
                    </motion.div>
                </motion.div>

                <motion.figure
                    style={{ y: photoY }}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={ready ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 1.2, delay: 0.3, ease: EASE_OUT }}
                    className="relative mx-auto w-[70%] max-w-[440px] lg:col-span-5 lg:w-full"
                >
                    <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-amarillo/25 blur-[90px]" />
                    <div className="relative aspect-[3/4] overflow-hidden border border-white/15">
                        <Image
                            src="/images/ceo.webp"
                            alt="Biluz Fernández, Founder & CEO de Luciérnaga"
                            fill
                            priority
                            sizes="(max-width: 1024px) 70vw, 440px"
                            className="object-cover grayscale"
                        />
                    </div>
                    <figcaption className="absolute -bottom-4 -left-4 bg-amarillo px-4 py-2 font-heading text-sm font-bold uppercase tracking-wide text-black">
                        Biluz Fernández · Founder & CEO
                    </figcaption>
                </motion.figure>
            </div>

            <a
                href="#nosotros"
                aria-label="Bajar a Nosotros"
                className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/50 transition-colors hover:text-amarillo lg:block"
            >
                <ArrowDown className="animate-bounce" size={22} aria-hidden="true" />
            </a>
        </section>
    );
}
