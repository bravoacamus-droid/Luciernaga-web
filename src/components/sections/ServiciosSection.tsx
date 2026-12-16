"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services, webProjects } from "@/content/home";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";
import LazyVideo from "@/components/ui/LazyVideo";
import useMediaQuery from "@/components/ui/useMediaQuery";
import CasosCarousel from "./CasosCarousel";

type Service = (typeof services)[number];
const n = services.length;

function ServiceMedia({ service }: { service: Service }) {
    if (service.video) {
        return (
            <div className="relative aspect-video overflow-hidden bg-azul-primary">
                <LazyVideo src={service.video} className="absolute inset-0 h-full w-full object-cover" />
                <span className="absolute bottom-3 left-3 bg-bg-dark/80 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white/80">
                    Reel · {service.title}
                </span>
            </div>
        );
    }
    return (
        <a href="#casos" className="group block">
            <span className="grid grid-cols-2 gap-1.5">
                {webProjects.slice(0, 4).map((p) => (
                    <span key={p.title} className="relative aspect-[4/3] overflow-hidden bg-azul-primary">
                        <Image src={`${p.media}.webp`} alt="" fill sizes="240px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </span>
                ))}
            </span>
            <span className="mt-3 inline-flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-widest text-amarillo">
                Ver casos de éxito <ArrowUpRight size={18} aria-hidden="true" className="rotate-90" />
            </span>
        </a>
    );
}

function ServiceItems({ service, compact = false }: { service: Service; compact?: boolean }) {
    return (
        <ul className={compact ? "divide-y divide-white/15 border-y border-white/15" : "grid grid-cols-1 gap-px bg-white/15 sm:grid-cols-2"}>
            {service.items.map((item, i) => (
                <motion.li
                    key={item.name}
                    initial={{ opacity: 0, x: compact ? 20 : 0, y: compact ? 0 : 16 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 + i * 0.07, ease: EASE_OUT }}
                    className={compact ? "py-3.5" : "bg-azul-electric p-5"}
                >
                    <h4 className="text-base md:text-lg font-bold">{item.name}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-white/75">{item.description}</p>
                </motion.li>
            ))}
        </ul>
    );
}

// Barrita de avance de cada pestaña: se llena mientras se recorre ese servicio.
function TabFill({ progress, index }: { progress: MotionValue<number>; index: number }) {
    const scaleY = useTransform(progress, (v) => Math.min(1, Math.max(0, v * n - index)));
    return (
        <span aria-hidden="true" className="absolute bottom-3 left-0 top-3 w-1 bg-white/15">
            <motion.span className="block h-full w-full origin-top bg-amarillo shadow-[0_0_14px_rgba(255,237,0,0.8)]" style={{ scaleY }} />
        </span>
    );
}

// Escritorio: la sección queda fija y el servicio cambia solo con el scroll.
function ServiciosDesktop() {
    const trackRef = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);
    const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
    useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(n - 1, Math.max(0, Math.floor(v * n)))));

    const goTo = (i: number) => {
        const track = trackRef.current;
        if (!track) return;
        const top = track.getBoundingClientRect().top + window.scrollY;
        const distance = track.offsetHeight - window.innerHeight;
        window.scrollTo({ top: top + distance * ((i + 0.35) / n), behavior: "smooth" });
    };

    const service = services[active];

    return (
        <div ref={trackRef} className="relative bg-azul-electric" style={{ height: `${n * 75 + 100}vh` }}>
            <div className="sticky top-0 flex h-screen items-center overflow-hidden pt-16">
                <div className="wrapper grid w-full grid-cols-12 gap-14">
                    <nav aria-label="Servicios" className="col-span-4 self-center">
                        <ol>
                            {services.map((s, i) => (
                                <li key={s.id}>
                                    <button
                                        type="button"
                                        onClick={() => goTo(i)}
                                        aria-current={i === active ? "true" : undefined}
                                        className={`relative w-full border-b border-white/15 py-4 pl-7 text-left font-heading font-bold uppercase transition-colors duration-300 ${
                                            i === active ? "text-white" : "text-white/50 hover:text-white/80"
                                        }`}
                                    >
                                        <TabFill progress={scrollYProgress} index={i} />
                                        <span className="mr-3 text-xs opacity-60">{s.id}</span>
                                        <span className="text-xl xl:text-2xl">{s.title}</span>
                                    </button>
                                </li>
                            ))}
                        </ol>
                        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-white/45">Sigue bajando para ver cada servicio</p>
                    </nav>

                    <div className="col-span-8 self-center" aria-live="polite">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 40, filter: "blur(6px)" }}
                                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                exit={{ opacity: 0, y: -30, filter: "blur(6px)" }}
                                transition={{ duration: 0.5, ease: EASE_OUT }}
                            >
                                <p className="font-heading text-sm font-bold text-amarillo">{service.id} / 06</p>
                                <h3 className="mt-2 text-[clamp(2.2rem,3.8vw,4rem)] font-extrabold uppercase leading-[0.95]">{service.title}</h3>
                                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">{service.description}</p>
                                <div className="mt-8 grid grid-cols-12 gap-8">
                                    <div className="col-span-7">
                                        <ServiceMedia service={service} />
                                    </div>
                                    <div className="col-span-5">
                                        <ServiceItems service={service} compact />
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Celular: los servicios uno debajo del otro, cada uno entra al llegar.
function ServiciosMobile() {
    return (
        <div className="bg-azul-electric section-spacing">
            <div className="wrapper space-y-16">
                {services.map((s) => (
                    <Reveal key={s.id}>
                        <article>
                            <p className="font-heading text-sm font-bold text-amarillo">{s.id} / 06</p>
                            <h3 className="mt-2 text-3xl font-extrabold uppercase">{s.title}</h3>
                            <p className="mt-3 text-white/85 leading-relaxed">{s.description}</p>
                            <div className="mt-6">
                                <ServiceMedia service={s} />
                            </div>
                            <div className="mt-6">
                                <ServiceItems service={s} />
                            </div>
                        </article>
                    </Reveal>
                ))}
            </div>
        </div>
    );
}

export default function ServiciosSection() {
    const isDesktop = useMediaQuery("(min-width: 1024px)");

    return (
        <section id="servicios" className="relative">
            <div className="bg-white py-20 md:py-28">
                <div className="wrapper">
                    <Reveal>
                        <p className="inline-block bg-azul-primary px-3 py-1 font-heading text-xs font-bold uppercase tracking-[0.2em] text-white">Servicios</p>
                        <h2 className="mt-6 max-w-5xl text-[clamp(2.4rem,6vw,5.5rem)] font-extrabold uppercase leading-[0.95] text-azul-primary">
                            Transformamos <span className="text-magenta">ideas</span> en impacto, estrategia en resultados.
                        </h2>
                    </Reveal>
                </div>
            </div>

            {isDesktop ? <ServiciosDesktop /> : <ServiciosMobile />}

            <CasosCarousel />
        </section>
    );
}
