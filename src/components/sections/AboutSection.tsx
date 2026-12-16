"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Megaphone, TrendingUp, Brain } from "lucide-react";
import { areas } from "@/content/home";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import LazyVideo from "@/components/ui/LazyVideo";

const icons = [Megaphone, TrendingUp, Brain];

export default function AboutSection() {
    // Primero la escena 1 (una vez) y luego la escena 2 en bucle, como en la versión original.
    const [scene, setScene] = useState<1 | 2>(1);

    return (
        <section id="nosotros" className="relative bg-bg-dark section-spacing">
            <div className="wrapper">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-7">
                        <Reveal>
                            <Eyebrow>Quiénes Somos</Eyebrow>
                            <h2 className="sr-only">Nosotros</h2>
                            <p className="mt-6 font-heading text-[clamp(1.6rem,2.8vw,2.6rem)] font-medium leading-[1.2] text-white">
                                <span className="text-amarillo font-bold">Luciérnaga</span> es una consultora que acompaña a líderes, empresas y organizaciones a posicionarse, crecer y evolucionar en el ecosistema digital. Con un enfoque cercano y profesional, integramos comunicación, marketing y tecnología.
                            </p>
                        </Reveal>
                    </div>

                    <Reveal delay={0.15} className="lg:col-span-5">
                        <div className="relative aspect-[4/5] overflow-hidden border border-white/10 lg:-skew-x-3">
                            <LazyVideo
                                key={scene}
                                src={scene === 1 ? "/media/nosotros-1" : "/media/nosotros-2"}
                                loop={scene === 2}
                                onEnded={() => setScene(2)}
                                className="absolute inset-0 h-full w-full scale-110 object-cover lg:skew-x-3"
                            />
                            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(2,53,102,0.55))]" />
                        </div>
                    </Reveal>
                </div>

                <Reveal className="mt-20 lg:mt-28">
                    <blockquote className="relative mx-auto max-w-4xl border-l-4 border-magenta pl-6 md:pl-10">
                        <span aria-hidden="true" className="absolute -top-10 left-4 font-heading text-8xl leading-none text-amarillo/30 md:left-8">&ldquo;</span>
                        <p className="font-heading text-xl md:text-3xl italic leading-snug text-white/90">
                            Hoy no basta con tener un buen producto o un cargo importante. Si tu marca no se comunica con estrategia, no conecta digitalmente y no evoluciona con inteligencia, pierde relevancia en un mercado que avanza más rápido que nunca.
                        </p>
                    </blockquote>
                </Reveal>

                <div className="mt-20 grid grid-cols-1 gap-px bg-white/10 md:grid-cols-3 lg:mt-28">
                    {areas.map((area, i) => {
                        const Icon = icons[i];
                        return (
                            <motion.article
                                key={area.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                                transition={{ duration: 0.8, delay: i * 0.12, ease: EASE_OUT }}
                                data-spotlight
                                className="group relative bg-bg-dark p-8 md:p-10"
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute left-0 right-0 top-0 h-[3px] origin-left scale-x-[0.25] transition-transform duration-500 group-hover:scale-x-100"
                                    style={{ backgroundColor: area.color }}
                                />
                                <Icon size={30} aria-hidden="true" style={{ color: area.color }} className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_currentColor]" />
                                <h3 className="mt-6 text-2xl md:text-3xl font-bold">{area.title}</h3>
                                <p className="mt-2 font-heading text-sm font-semibold uppercase tracking-wider" style={{ color: area.color }}>
                                    {area.enfoque}
                                </p>
                                <dl className="mt-8 space-y-5">
                                    <div>
                                        <dt className="text-xs font-bold uppercase tracking-[0.18em] text-white/40">Qué hacemos</dt>
                                        <dd className="mt-1.5 text-white/80 leading-relaxed">{area.queHace}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs font-bold uppercase tracking-[0.18em] text-white/40">Incluye</dt>
                                        <dd className="mt-1.5 text-white/80 leading-relaxed">{area.incluye}</dd>
                                    </div>
                                </dl>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
