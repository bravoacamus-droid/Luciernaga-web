"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { webProjects } from "@/content/home";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";
import LazyVideo from "@/components/ui/LazyVideo";

const AUTOPLAY_MS = 5500;
const n = webProjects.length;

// Carrusel de casos: la tarjeta activa al centro (con su video), las vecinas
// más pequeñas a los lados. Avanza solo y se pausa al pasar el mouse.
export default function CasosCarousel() {
    const [active, setActive] = useState(0);
    const [hovered, setHovered] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    // Solo avanza mientras el carrusel está en pantalla y sin el mouse encima
    const inView = useInView(rootRef, { amount: 0.4 });
    const paused = hovered || !inView;
    const project = webProjects[active];

    const go = useCallback((dir: number) => setActive((a) => (a + dir + n) % n), []);

    useEffect(() => {
        if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const t = setTimeout(() => go(1), AUTOPLAY_MS);
        return () => clearTimeout(t);
    }, [active, paused, go]);

    return (
        <div id="casos" className="scroll-mt-20 overflow-hidden bg-bg-dark section-spacing">
            <div className="wrapper">
                <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="font-heading text-sm font-bold text-amarillo">06 · Desarrollo & Posicionamiento Web</p>
                        <h3 className="mt-3 text-4xl md:text-6xl font-extrabold uppercase">Casos de éxito</h3>
                    </div>
                    <p className="max-w-md text-white/65">Diseñamos experiencias digitales que posicionan tu marca y convierten visitantes en clientes.</p>
                </Reveal>
            </div>

            <div
                className="relative mt-14"
                ref={rootRef}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
                onPointerLeave={() => setHovered(false)}
                onFocus={() => setHovered(true)}
                onBlur={() => setHovered(false)}
                aria-roledescription="carrusel"
                aria-label="Casos de éxito"
            >
                <motion.div
                    className="relative mx-auto aspect-[16/10] w-[82vw] max-w-[860px] touch-pan-y"
                    onPanEnd={(_, info) => {
                        if (Math.abs(info.offset.x) > 60) go(info.offset.x < 0 ? 1 : -1);
                    }}
                >
                    {webProjects.map((p, i) => {
                        // Distancia circular a la activa: -3..2
                        const offset = ((i - active + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
                        const isActive = offset === 0;
                        const visible = Math.abs(offset) <= 1;
                        return (
                            <motion.button
                                key={p.title}
                                type="button"
                                onClick={() => (isActive ? window.open(p.url, "_blank", "noopener") : setActive(i))}
                                aria-label={isActive ? `Visitar ${p.title} (abre en una pestaña nueva)` : `Ver caso ${p.title}`}
                                tabIndex={visible ? 0 : -1}
                                aria-hidden={!visible}
                                className="absolute inset-0 overflow-hidden border border-white/10 bg-azul-primary text-left shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
                                initial={false}
                                animate={{
                                    x: `${offset * 78}%`,
                                    scale: isActive ? 1 : 0.78,
                                    opacity: visible ? (isActive ? 1 : 0.35) : 0,
                                    zIndex: 10 - Math.abs(offset),
                                    filter: isActive ? "grayscale(0)" : "grayscale(1)",
                                }}
                                transition={{ type: "spring", stiffness: 170, damping: 28, mass: 0.9 }}
                            >
                                <LazyVideo src={p.media} mode="hover" playing={isActive} className="absolute inset-0 h-full w-full object-cover" />
                                <span className="absolute left-4 top-4 bg-bg-dark/80 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white/85 backdrop-blur-sm">
                                    {p.category}
                                </span>
                            </motion.button>
                        );
                    })}
                </motion.div>

                {/* Barra de tiempo hasta el siguiente caso */}
                <div className="mx-auto mt-8 h-[2px] w-[82vw] max-w-[860px] bg-white/10">
                    {!paused && (
                        <motion.div
                            key={active}
                            className="h-full origin-left bg-amarillo shadow-[0_0_10px_rgba(255,237,0,0.7)]"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                        />
                    )}
                </div>

                <div className="mx-auto mt-8 grid w-[82vw] max-w-[860px] grid-cols-1 gap-6 md:grid-cols-[1fr_auto] md:items-start">
                    <div aria-live="polite" className="min-h-[150px]">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={project.title}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.45, ease: EASE_OUT }}
                            >
                                <h4 className="text-2xl md:text-3xl font-bold">{project.title}</h4>
                                <p className="mt-3 max-w-2xl text-white/70 leading-relaxed">{project.longDesc}</p>
                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-4 inline-flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-widest text-amarillo hover:underline underline-offset-4"
                                >
                                    Visitar sitio <ArrowUpRight size={16} aria-hidden="true" />
                                    <span className="sr-only">(abre en una pestaña nueva)</span>
                                </a>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="font-heading text-sm font-bold tabular-nums text-white/60">
                            {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                        </span>
                        <button type="button" onClick={() => go(-1)} aria-label="Caso anterior" className="flex h-11 w-11 items-center justify-center border border-white/20 transition-colors hover:border-amarillo hover:text-amarillo">
                            <ChevronLeft aria-hidden="true" />
                        </button>
                        <button type="button" onClick={() => go(1)} aria-label="Caso siguiente" className="flex h-11 w-11 items-center justify-center border border-white/20 transition-colors hover:border-amarillo hover:text-amarillo">
                            <ChevronRight aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
