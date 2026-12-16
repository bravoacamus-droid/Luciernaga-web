"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import { clientLogos, projectImages } from "@/content/home";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";

function CountUp({ to, prefix = "" }: { to: number; prefix?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

    useEffect(() => {
        const el = ref.current;
        if (!el || !inView) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            el.textContent = `${prefix}${to}`;
            return;
        }
        const controls = animate(0, to, {
            duration: 2,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: (v) => (el.textContent = `${prefix}${Math.round(v)}`),
        });
        return () => controls.stop();
    }, [inView, to, prefix]);

    return (
        <span ref={ref} aria-label={`${prefix}${to}`}>
            {prefix}0
        </span>
    );
}

function LogoRow({ logos, reverse = false, duration }: { logos: string[]; reverse?: boolean; duration: string }) {
    return (
        <div className={`marquee-track ${reverse ? "reverse" : ""}`} style={{ ["--t" as string]: duration }}>
            {[...logos, ...logos].map((src, i) => (
                <div
                    key={`${src}-${i}`}
                    aria-hidden={i >= logos.length}
                    className={`mx-2.5 flex h-20 w-36 shrink-0 items-center justify-center bg-white p-3 md:h-24 md:w-44 ${i >= logos.length ? "motion-reduce:hidden" : ""}`}
                >
                    <Image src={src} alt={i >= logos.length ? "" : "Logo de cliente de Luciérnaga"} width={150} height={80} sizes="176px" className="max-h-full w-auto object-contain" />
                </div>
            ))}
        </div>
    );
}

// Fotos destacadas (2x2) dentro de la grilla editorial
const FEATURED = new Set([0, 9]);

function MosaicTile({ src, index }: { src: string; index: number }) {
    const featured = FEATURED.has(index);
    return (
        <motion.div
            className={`group relative overflow-hidden bg-bg-card ${featured ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`}
            initial={{ opacity: 0, scale: 1.12, filter: "blur(12px)", clipPath: "inset(8% 8% 8% 8%)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)", clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 1.4, ease: EASE_OUT, delay: (index % 4) * 0.09 + Math.floor(index / 4) * 0.05 }}
        >
            <Image
                src={src}
                alt={`Proyecto de Luciérnaga ${index + 1}`}
                fill
                sizes={featured ? "(max-width: 768px) 100vw, 600px" : "(max-width: 768px) 50vw, 300px"}
                className="object-cover grayscale transition-[filter,transform] duration-[1.2s] ease-out group-hover:scale-[1.06] group-hover:grayscale-0"
            />
            {/* Velo y borde de luz al pasar el mouse */}
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg-dark/70 via-transparent to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-0" />
            <span aria-hidden="true" className="absolute inset-0 border border-white/10 transition-colors duration-500 group-hover:border-amarillo/70" />
        </motion.div>
    );
}

// Grilla editorial en blanco y negro; un haz de luz la recorre mientras se hace scroll.
function Mosaic() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const beamX = useTransform(scrollYProgress, [0.15, 0.85], ["-60%", "160%"]);
    const gridY = useTransform(scrollYProgress, [0, 1], [60, -60]);

    return (
        <div ref={ref} className="wrapper relative pb-[7.5rem] max-sm:pb-[4.5rem]">
            <Reveal>
                <h3 className="text-center text-3xl md:text-5xl font-extrabold uppercase">Donde la estrategia cobra vida</h3>
            </Reveal>
            <motion.div style={{ y: gridY }} className="relative mx-auto mt-14 max-w-[1200px]">
                <div className="grid grid-flow-dense grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3">
                    {projectImages.map((src, i) => (
                        <MosaicTile key={src} src={src} index={i} />
                    ))}
                </div>
                {/* Haz de luz diagonal */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-soft-light">
                    <motion.div
                        style={{ x: beamX }}
                        className="absolute -inset-y-20 left-0 w-1/3 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.28),rgba(255,248,200,0.4),rgba(255,255,255,0.28),transparent)] blur-2xl"
                    />
                </div>
            </motion.div>
        </div>
    );
}

export default function ProyectosSection() {
    const marqueeRef = useRef<HTMLDivElement>(null);

    // Los logos solo se animan mientras están en pantalla
    useEffect(() => {
        const el = marqueeRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => {
            el.dataset.paused = entry.isIntersecting ? "false" : "true";
        });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const half = Math.ceil(clientLogos.length / 2);

    return (
        <section id="proyectos" className="relative bg-bg-dark pt-[7.5rem] max-sm:pt-[4.5rem]">
            <div className="wrapper">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
                    <Reveal className="lg:col-span-7">
                        <h2 className="uppercase">Experiencia comprobada</h2>
                        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
                            Desde emprendimientos audaces hasta agencias, consultoras, campañas políticas y entidades del Estado. En Luciérnaga hemos iluminado el camino digital de múltiples sectores, transformando desafíos en impacto real. Nuestro portafolio es la evidencia de una metodología que funciona.
                        </p>
                        <a href="#contacto" className="btn-primary mt-8">Contáctanos Ahora</a>
                    </Reveal>
                    <Reveal delay={0.15} className="lg:col-span-5">
                        <div className="border-l-4 border-amarillo pl-6">
                            <p className="font-heading text-[clamp(5rem,12vw,10rem)] font-extrabold leading-[0.85] tabular-nums text-glow">
                                <CountUp to={10} prefix="+" />
                            </p>
                            <p className="mt-3 font-heading text-2xl md:text-3xl font-bold uppercase text-white">Años de experiencia</p>
                            <p className="mt-2 text-white/65">Transformando marcas con estrategias de alto impacto.</p>
                        </div>
                    </Reveal>
                </div>
            </div>

            <div className="mt-20 md:mt-24">
                <p className="wrapper mb-6 font-heading text-sm font-bold uppercase tracking-[0.2em] text-white/50">Confían en nosotros</p>
                <div ref={marqueeRef} className="marquee space-y-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
                    <LogoRow logos={clientLogos.slice(0, half)} duration="55s" />
                    <LogoRow logos={clientLogos.slice(half)} duration="60s" reverse />
                </div>
            </div>

            <div className="mt-24 md:mt-32">
                <Mosaic />
            </div>
        </section>
    );
}
