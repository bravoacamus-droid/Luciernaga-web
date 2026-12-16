"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { webProjects } from "@/content/home";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";
import LazyVideo from "@/components/ui/LazyVideo";
import Fireflies from "@/components/ui/Fireflies";

const AUTOPLAY_MS = 5500;
const n = webProjects.length;

// Carrusel de casos: la tarjeta activa al centro (con su video), las vecinas
// más pequeñas a los lados. Avanza solo, con una barra segmentada tipo "historias".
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
        <div id="casos" className="relative scroll-mt-20 overflow-hidden bg-bg-dark section-spacing">
            <Fireflies count={7} className="opacity-60" />
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-azul-electric/20 blur-[160px]" />

            <div className="wrapper relative">
                <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="font-heading text-sm font-bold text-amarillo">06 · Desarrollo & Posicionamiento Web</p>
                        <h3 className="mt-3 text-4xl md:text-6xl font-extrabold uppercase">Casos de éxito</h3>
                    </div>
                    <p className="max-w-md text-white/65">Diseñamos experiencias digitales que posicionan tu marca y convierten visitantes en clientes.</p>
                </Reveal>
            </div>

            <div
                ref={rootRef}
                className="relative mt-14"
                onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
                onPointerLeave={() => setHovered(false)}
                onFocus={() => setHovered(true)}
                onBlur={() => setHovered(false)}
                aria-roledescription="carrusel"
                aria-label="Casos de éxito"
            >
                <motion.div
                    className="relative mx-auto aspect-[16/10] w-[82vw] max-w-[860px] touch-pan-y"
                    style={{ perspective: 1400 }}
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
                                className="absolute inset-0 overflow-hidden border border-white/10 bg-azul-primary text-left shadow-[0_40px_90px_-25px_rgba(0,0,0,0.9)]"
                                initial={false}
                                animate={{
                                    x: `${offset * 76}%`,
                                    scale: isActive ? 1 : 0.76,
                                    rotateY: offset * -18,
                                    opacity: visible ? (isActive ? 1 : 0.4) : 0,
                                    zIndex: 10 - Math.abs(offset),
                                    filter: isActive ? "grayscale(0) brightness(1)" : "grayscale(1) brightness(0.7)",
                                }}
                                transition={{ duration: 0.9, ease: EASE_OUT }}
                            >
                                <LazyVideo src={p.media} mode="hover" playing={isActive && inView} className="absolute inset-0 h-full w-full object-cover" />
                                <span className="absolute left-4 top-4 z-10 bg-bg-dark/80 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white/85 backdrop-blur-sm">
                                    {p.category}
                                </span>
                                {/* Reflejo de luz que cruza la tarjeta cada vez que pasa al centro */}
                                <span key={isActive ? `on-${active}` : "off"} className={`sheen ${isActive ? "is-on" : ""}`} />
                            </motion.button>
                        );
                    })}
                </motion.div>

                <div className="mx-auto mt-10 w-[82vw] max-w-[860px]">
                    {/* Barra segmentada: cada proyecto es un tramo; el activo se llena solo */}
                    <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
                        {webProjects.map((p, i) => (
                            <button key={p.title} type="button" onClick={() => setActive(i)} aria-label={`Ver caso ${p.title}`} aria-current={i === active} className="group text-left">
                                <span className="block h-[3px] w-full overflow-hidden bg-white/12">
                                    {i < active && <span className="block h-full w-full bg-amarillo/60" />}
                                    {i === active && (
                                        <motion.span
                                            key={`${active}-${paused}`}
                                            className="block h-full w-full origin-left bg-amarillo shadow-[0_0_10px_rgba(255,237,0,0.8)]"
                                            initial={{ scaleX: paused ? 1 : 0 }}
                                            animate={{ scaleX: 1 }}
                                            transition={{ duration: paused ? 0 : AUTOPLAY_MS / 1000, ease: "linear" }}
                                        />
                                    )}
                                </span>
                                <span
                                    className={`mt-2.5 hidden truncate font-heading text-[11px] font-bold uppercase tracking-[0.14em] transition-colors duration-500 md:block ${
                                        i === active ? "text-amarillo" : "text-white/35 group-hover:text-white/70"
                                    }`}
                                >
                                    {p.title}
                                </span>
                            </button>
                        ))}
                    </div>

                    <div aria-live="polite" className="mt-8 min-h-[170px]">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={project.title} className="grid grid-cols-[auto_1fr] gap-6 md:gap-10">
                                {/* Número grande que cambia con desenfoque */}
                                <motion.span
                                    aria-hidden="true"
                                    className="font-heading text-6xl md:text-8xl font-extrabold leading-none text-white/10"
                                    initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                    exit={{ opacity: 0, y: -30, filter: "blur(8px)" }}
                                    transition={{ duration: 0.6, ease: EASE_OUT }}
                                >
                                    {String(active + 1).padStart(2, "0")}
                                </motion.span>
                                <motion.div
                                    initial={{ opacity: 0, x: 24, filter: "blur(6px)" }}
                                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                    exit={{ opacity: 0, x: -16, filter: "blur(6px)" }}
                                    transition={{ duration: 0.55, ease: EASE_OUT, delay: 0.05 }}
                                >
                                    <h4 className="text-2xl md:text-3xl font-bold">{project.title}</h4>
                                    <p className="mt-3 max-w-2xl text-white/70 leading-relaxed">{project.longDesc}</p>
                                    <a
                                        href={project.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group mt-4 inline-flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-widest text-amarillo"
                                    >
                                        <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                                            Visitar sitio
                                        </span>
                                        <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                        <span className="sr-only">(abre en una pestaña nueva)</span>
                                    </a>
                                </motion.div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
}
