"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { courses } from "@/content/home";
import Reveal from "@/components/ui/Reveal";

type Course = (typeof courses)[number];

function CourseCard({ course, hidden }: { course: Course; hidden: boolean }) {
    return (
        <li
            data-spotlight
            aria-hidden={hidden}
            className={`group mx-3 flex w-[82vw] max-w-[360px] shrink-0 flex-col bg-white text-azul-primary transition-transform duration-500 hover:-translate-y-2 ${hidden ? "motion-reduce:hidden" : ""}`}
        >
            <div className="relative aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#1F3FEA,#023566_75%)]">
                <Image src={course.image} alt="" fill sizes="360px" className="object-contain p-4 transition-transform duration-700 group-hover:scale-105 group-hover:-rotate-1" />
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
                    tabIndex={hidden ? -1 : undefined}
                    className="mt-6 inline-flex items-center justify-between border-t border-azul-primary/15 pt-5 font-heading text-sm font-bold uppercase tracking-widest text-azul-electric transition-colors hover:text-magenta"
                >
                    Saber más
                    <ChevronRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </a>
            </div>
        </li>
    );
}

// Carrusel infinito: los cursos pasan solos y se detienen al pasar el mouse o con el foco.
export default function CursosSection() {
    const marqueeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = marqueeRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => {
            el.dataset.paused = entry.isIntersecting ? "false" : "true";
        });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="cursos" className="relative overflow-hidden bg-[linear-gradient(180deg,#1F3FEA_0%,#023566_100%)] section-spacing">
            <div className="wrapper">
                <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <h2 className="uppercase">Cursos y talleres</h2>
                    <p className="hidden max-w-sm text-white/70 md:block">Pasa el mouse sobre un curso para detenerlo.</p>
                </Reveal>
            </div>

            <div
                ref={marqueeRef}
                className="marquee mt-12 [&:focus-within_.marquee-track]:[animation-play-state:paused] [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)]"
            >
                <ul className="marquee-track py-4" style={{ ["--t" as string]: "55s" }}>
                    {[...courses, ...courses].map((course, i) => (
                        <CourseCard key={`${course.id}-${i}`} course={course} hidden={i >= courses.length} />
                    ))}
                </ul>
            </div>
        </section>
    );
}
