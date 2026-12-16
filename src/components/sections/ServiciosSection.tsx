"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { services, webProjects } from "@/content/home";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

function ServiceRow({ service, open, onToggle }: { service: (typeof services)[number]; open: boolean; onToggle: () => void }) {
    const panelId = `servicio-${service.id}`;
    return (
        <li className="border-b border-azul-primary/10">
            <h3>
                <button
                    type="button"
                    onClick={onToggle}
                    aria-expanded={open}
                    aria-controls={panelId}
                    className="group grid w-full grid-cols-[3rem_1fr_auto] items-start gap-4 py-7 text-left md:grid-cols-[5rem_1fr_1.2fr_auto] md:gap-8"
                >
                    <span className="pt-1 font-heading text-sm font-bold text-azul-primary/40">{service.id}</span>
                    <span className="font-heading text-2xl font-bold text-azul-primary transition-colors group-hover:text-azul-electric md:text-3xl">{service.title}</span>
                    <span className="hidden pt-1 text-[15px] leading-relaxed text-azul-primary/65 md:block">{service.description}</span>
                    <span
                        aria-hidden="true"
                        className={`mt-1 flex h-9 w-9 items-center justify-center border border-azul-primary/20 text-azul-primary transition-[transform,background-color,color] duration-300 group-hover:border-azul-primary ${open ? "rotate-45 bg-azul-primary text-white" : ""}`}
                    >
                        <Plus size={16} />
                    </span>
                </button>
            </h3>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE_OUT }}
                        className="overflow-hidden"
                    >
                        <div className="grid grid-cols-1 gap-x-8 pb-10 md:grid-cols-[5rem_1fr]">
                            <p className="mb-6 text-azul-primary/70 md:col-start-2 md:hidden">{service.description}</p>
                            <ul className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 md:col-start-2">
                                {service.items.map((item) => (
                                    <li key={item.name} className="border-l border-amarillo pl-4">
                                        <p className="font-heading font-bold text-azul-primary">{item.name}</p>
                                        <p className="mt-1 text-sm leading-relaxed text-azul-primary/65">{item.description}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </li>
    );
}

export default function ServiciosSection() {
    const [open, setOpen] = useState<string[]>([services[0].id]);
    const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));

    return (
        <section id="servicios" className="bg-[#F4F6F9] section-spacing">
            <div className="wrapper">
                <SectionHeader label="Servicios" title="Transformamos ideas en impacto, estrategia en resultados." />

                <Reveal className="mt-14 lg:mt-20">
                    <ul className="border-t border-azul-primary/10">
                        {services.map((s) => (
                            <ServiceRow key={s.id} service={s} open={open.includes(s.id)} onToggle={() => toggle(s.id)} />
                        ))}
                    </ul>
                </Reveal>

                {/* Casos de éxito de Desarrollo & Posicionamiento Web */}
                <div id="casos" className="scroll-mt-24 pt-24 lg:pt-32">
                    <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-azul-primary/50">Desarrollo & Posicionamiento Web</p>
                            <h3 className="mt-3 text-3xl font-bold text-azul-primary md:text-4xl">Casos de éxito</h3>
                        </div>
                        <p className="max-w-md text-azul-primary/65">Diseñamos experiencias digitales que posicionan tu marca y convierten visitantes en clientes.</p>
                    </Reveal>

                    <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                        {webProjects.map((p, i) => (
                            <li key={p.title}>
                                <Reveal delay={(i % 3) * 0.08}>
                                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block">
                                        <div className="relative aspect-[16/10] overflow-hidden bg-azul-primary/5">
                                            <Image
                                                src={`${p.media}.webp`}
                                                alt={`Sitio web de ${p.title}`}
                                                fill
                                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                                                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                            />
                                        </div>
                                        <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-azul-primary/50">{p.category}</p>
                                        <p className="mt-2 flex items-center gap-2 font-heading text-xl font-bold text-azul-primary">
                                            {p.title}
                                            <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                        </p>
                                        <p className="mt-2 text-sm leading-relaxed text-azul-primary/65">{p.longDesc}</p>
                                        <span className="sr-only">(abre en una pestaña nueva)</span>
                                    </a>
                                </Reveal>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
