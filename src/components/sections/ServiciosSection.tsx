"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services, webProjects } from "@/content/home";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";
import LazyVideo from "@/components/ui/LazyVideo";

function ProjectCard({ project, index }: { project: (typeof webProjects)[number]; index: number }) {
    const [hover, setHover] = useState(false);
    return (
        <motion.a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
            onPointerLeave={() => setHover(false)}
            onFocus={() => setHover(true)}
            onBlur={() => setHover(false)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: EASE_OUT }}
            className="group block bg-azul-primary"
        >
            <div className="relative aspect-[16/10] overflow-hidden">
                <LazyVideo
                    src={project.media}
                    mode="hover"
                    playing={hover}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 bg-bg-dark/80 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white/80 backdrop-blur-sm">
                    {project.category}
                </span>
            </div>
            <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                    <h4 className="text-xl font-bold transition-colors group-hover:text-amarillo">{project.title}</h4>
                    <ArrowUpRight aria-hidden="true" size={22} className="shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-amarillo" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{project.longDesc}</p>
                <span className="sr-only"> (abre en una pestaña nueva)</span>
            </div>
        </motion.a>
    );
}

export default function ServiciosSection() {
    const [active, setActive] = useState(0);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const service = services[active];

    // Navegación con flechas entre pestañas (patrón ARIA tabs)
    const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
        const delta = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!delta) return;
        e.preventDefault();
        const next = (active + delta + services.length) % services.length;
        setActive(next);
        tabRefs.current[next]?.focus();
    };

    return (
        <section id="servicios" className="relative">
            {/* Intro en blanco */}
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

            {/* Servicios en pestañas */}
            <div className="bg-azul-electric section-spacing">
                <div className="wrapper grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <div
                        role="tablist"
                        aria-label="Servicios"
                        aria-orientation="vertical"
                        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:sticky lg:top-28 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-0 lg:self-start lg:overflow-visible lg:px-0"
                    >
                        {services.map((s, i) => {
                            const selected = i === active;
                            return (
                                <button
                                    key={s.id}
                                    ref={(el) => { tabRefs.current[i] = el; }}
                                    role="tab"
                                    id={`tab-${s.id}`}
                                    aria-selected={selected}
                                    aria-controls={`panel-servicio`}
                                    tabIndex={selected ? 0 : -1}
                                    onClick={() => setActive(i)}
                                    onKeyDown={onTabKey}
                                    className={`relative shrink-0 text-left font-heading font-bold uppercase transition-colors lg:border-b lg:border-white/15 lg:py-5 lg:pl-8 ${
                                        selected
                                            ? "bg-white px-4 py-2.5 text-azul-electric lg:bg-transparent lg:text-white"
                                            : "bg-white/10 px-4 py-2.5 text-white/70 hover:text-white lg:bg-transparent lg:text-white/55"
                                    }`}
                                >
                                    {selected && (
                                        <motion.span
                                            layoutId="tab-light"
                                            aria-hidden="true"
                                            className="absolute bottom-3 left-0 top-3 hidden w-1 bg-amarillo shadow-[0_0_14px_rgba(255,237,0,0.8)] lg:block"
                                            transition={{ type: "spring", stiffness: 380, damping: 34 }}
                                        />
                                    )}
                                    <span className="mr-3 text-xs opacity-60">{s.id}</span>
                                    <span className="text-sm lg:text-2xl">{s.title}</span>
                                </button>
                            );
                        })}
                    </div>

                    <div id="panel-servicio" role="tabpanel" aria-labelledby={`tab-${service.id}`} className="lg:col-span-8">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -16 }}
                                transition={{ duration: 0.45, ease: EASE_OUT }}
                            >
                                <p className="font-heading text-sm font-bold text-amarillo">{service.id} / 06</p>
                                <h3 className="mt-3 text-4xl md:text-6xl font-extrabold uppercase">{service.title}</h3>
                                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{service.description}</p>

                                {service.video ? (
                                    <div className="relative mt-10 aspect-video overflow-hidden bg-azul-primary">
                                        <LazyVideo src={service.video} className="absolute inset-0 h-full w-full object-cover" />
                                        <span className="absolute bottom-4 left-4 bg-bg-dark/80 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white/80">
                                            Reel · {service.title}
                                        </span>
                                    </div>
                                ) : (
                                    <a href="#casos" className="group mt-10 grid grid-cols-3 gap-2">
                                        {webProjects.slice(0, 3).map((p) => (
                                            <span key={p.title} className="relative aspect-[4/3] overflow-hidden bg-azul-primary">
                                                <Image src={`${p.media}.webp`} alt="" fill sizes="(max-width: 1024px) 33vw, 260px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                                            </span>
                                        ))}
                                        <span className="col-span-3 mt-3 inline-flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-widest text-amarillo">
                                            Ver casos de éxito <ArrowUpRight size={18} aria-hidden="true" className="rotate-90" />
                                        </span>
                                    </a>
                                )}

                                <ul className="mt-10 grid grid-cols-1 gap-px bg-white/15 sm:grid-cols-2">
                                    {service.items.map((item, i) => (
                                        <motion.li
                                            key={item.name}
                                            initial={{ opacity: 0, y: 16 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5, delay: 0.15 + i * 0.06, ease: EASE_OUT }}
                                            className="bg-azul-electric p-6"
                                        >
                                            <h4 className="text-lg font-bold">{item.name}</h4>
                                            <p className="mt-2 text-sm leading-relaxed text-white/75">{item.description}</p>
                                        </motion.li>
                                    ))}
                                </ul>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Casos de éxito (Desarrollo & Posicionamiento Web) */}
            <div id="casos" className="scroll-mt-20 bg-bg-dark section-spacing">
                <div className="wrapper">
                    <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="font-heading text-sm font-bold text-amarillo">06 · Desarrollo & Posicionamiento Web</p>
                            <h3 className="mt-3 text-4xl md:text-6xl font-extrabold uppercase">Casos de éxito</h3>
                        </div>
                        <p className="max-w-md text-white/65">
                            Diseñamos experiencias digitales que posicionan tu marca y convierten visitantes en clientes.
                        </p>
                    </Reveal>
                    <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {webProjects.map((p, i) => (
                            <ProjectCard key={p.title} project={p} index={i} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
