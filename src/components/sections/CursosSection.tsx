"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { courses } from "@/content/home";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";

export default function CursosSection() {
    const trackRef = useRef<HTMLUListElement>(null);
    const [edges, setEdges] = useState({ start: true, end: false });

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        const update = () =>
            setEdges({
                start: track.scrollLeft < 8,
                end: track.scrollLeft + track.clientWidth > track.scrollWidth - 8,
            });
        update();
        track.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            track.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, []);

    const scrollBy = (dir: 1 | -1) => {
        const track = trackRef.current;
        const card = track?.querySelector("li");
        if (!track || !card) return;
        track.scrollBy({ left: dir * (card.clientWidth + 24), behavior: "smooth" });
    };

    return (
        <section id="cursos" className="relative overflow-hidden bg-[linear-gradient(180deg,#1F3FEA_0%,#023566_100%)] section-spacing">
            <div className="wrapper">
                <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <h2 className="uppercase">Cursos y talleres</h2>
                    <div className="flex gap-3">
                        <button
                            onClick={() => scrollBy(-1)}
                            disabled={edges.start}
                            aria-label="Ver curso anterior"
                            className="flex h-12 w-12 items-center justify-center border border-white/30 text-white transition-colors hover:border-amarillo hover:bg-amarillo hover:text-black disabled:pointer-events-none disabled:opacity-30"
                        >
                            <ChevronLeft aria-hidden="true" />
                        </button>
                        <button
                            onClick={() => scrollBy(1)}
                            disabled={edges.end}
                            aria-label="Ver curso siguiente"
                            className="flex h-12 w-12 items-center justify-center border border-white/30 text-white transition-colors hover:border-amarillo hover:bg-amarillo hover:text-black disabled:pointer-events-none disabled:opacity-30"
                        >
                            <ChevronRight aria-hidden="true" />
                        </button>
                    </div>
                </Reveal>
            </div>

            <ul
                ref={trackRef}
                className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-5 px-5 pb-4 md:scroll-px-8 md:px-8 xl:px-[max(2rem,calc((100vw-1440px)/2+2rem))] xl:scroll-px-[max(2rem,calc((100vw-1440px)/2+2rem))]"
            >
                {courses.map((course, i) => (
                    <motion.li
                        key={course.id}
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.08, ease: EASE_OUT }}
                        className="group flex w-[85vw] max-w-[380px] shrink-0 snap-start flex-col bg-white text-azul-primary"
                    >
                        <div className="relative aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#1F3FEA,#023566_75%)]">
                            <Image
                                src={course.image}
                                alt=""
                                fill
                                sizes="380px"
                                className="object-contain p-4 transition-transform duration-700 group-hover:scale-105 group-hover:-rotate-1"
                            />
                            <div className="absolute bottom-3 right-3 flex h-14 w-14 items-center justify-center rounded-full bg-white p-2 shadow-lg">
                                <Image src={course.logo} alt="" width={48} height={48} className="h-auto w-full object-contain" />
                            </div>
                        </div>
                        <div className="flex flex-1 flex-col p-6 md:p-7">
                            <div className="flex flex-wrap gap-2">
                                <span className="bg-amarillo px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-widest text-black">{course.type}</span>
                                {course.detail !== course.type && (
                                    <span className="border border-azul-primary/20 px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-widest">{course.detail}</span>
                                )}
                            </div>
                            <h3 className="mt-5 text-2xl font-extrabold uppercase leading-tight text-azul-primary">{course.title}</h3>
                            <dl className="mt-5 flex-1 space-y-4 text-sm">
                                <div>
                                    <dt className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-magenta">Descripción</dt>
                                    <dd className="mt-1 leading-relaxed text-azul-primary/75">{course.description}</dd>
                                </div>
                                <div>
                                    <dt className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-magenta">Dirigido a</dt>
                                    <dd className="mt-1 leading-relaxed text-azul-primary/75">{course.target}</dd>
                                </div>
                            </dl>
                            <a
                                href="#contacto"
                                className="mt-6 inline-flex items-center justify-between border-t border-azul-primary/15 pt-5 font-heading text-sm font-bold uppercase tracking-widest text-azul-electric transition-colors hover:text-magenta"
                            >
                                Saber más
                                <ChevronRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                            </a>
                        </div>
                    </motion.li>
                ))}
            </ul>
        </section>
    );
}
