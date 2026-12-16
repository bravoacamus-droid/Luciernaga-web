"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, motion, useInView, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { clientLogos, projectImages } from "@/content/home";
import Reveal from "@/components/ui/Reveal";
import useMediaQuery from "@/components/ui/useMediaQuery";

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

// Rotaciones fijas para la pila inicial (mismas en servidor y cliente)
const pileRotation = (i: number) => ((i * 37) % 26) - 13;

function MosaicTile({ src, index, cols, rows, progress }: { src: string; index: number; cols: number; rows: number; progress: MotionValue<number> }) {
    const col = index % cols;
    const row = Math.floor(index / cols);
    // Desplazamiento (en % del propio tile) desde su celda hasta el centro de la pila
    const dx = ((cols - 1) / 2 - col) * 100;
    const dy = ((rows - 1) / 2 - row) * 100;
    // Todas se abren juntas, con un desfase mínimo para que se sienta orgánico
    const start = 0.12 + (index % 6) * 0.012;
    const k = useTransform(progress, [start, start + 0.5], [1, 0], { clamp: true });
    const x = useTransform(k, (v) => `${v * dx}%`);
    const y = useTransform(k, (v) => `${v * dy}%`);
    const rotate = useTransform(k, (v) => v * pileRotation(index));
    const scale = useTransform(k, [1, 0], [0.86, 1]);

    return (
        <motion.div
            className="group absolute p-[3px] md:p-1.5"
            style={{ left: `${(col / cols) * 100}%`, top: `${(row / rows) * 100}%`, width: `${100 / cols}%`, height: `${100 / rows}%`, x, y, rotate, scale, zIndex: index }}
        >
            <div className="relative h-full w-full overflow-hidden border border-white/10 bg-bg-card shadow-[0_20px_40px_-12px_rgba(0,0,0,0.7)] transition-colors duration-500 group-hover:border-amarillo/70">
                <Image
                    src={src}
                    alt={`Proyecto de Luciérnaga ${index + 1}`}
                    fill
                    quality={90}
                    sizes="(max-width: 768px) 50vw, 420px"
                    className="object-cover grayscale transition-[filter,transform] duration-[1.2s] ease-out group-hover:scale-[1.06] group-hover:grayscale-0"
                />
            </div>
        </motion.div>
    );
}

// Las fotos empiezan apiladas al centro y se abren todas juntas con el scroll.
function Mosaic() {
    const ref = useRef<HTMLDivElement>(null);
    const isDesktop = useMediaQuery("(min-width: 768px)");
    const cols = isDesktop ? 6 : 3;
    const rows = Math.ceil(projectImages.length / cols);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
    // Suavizado: la pila sigue al scroll con inercia, sin saltos
    const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 22, mass: 0.6 });
    const hintOpacity = useTransform(scrollYProgress, [0.05, 0.25], [1, 0]);

    return (
        <div ref={ref} className="relative h-[240vh]">
            <div className="sticky top-0 flex h-screen flex-col items-center justify-center gap-8 overflow-hidden px-5 pt-16">
                <h3 className="text-center text-3xl md:text-5xl font-extrabold uppercase">Donde la estrategia cobra vida</h3>
                <div
                    className="relative w-full"
                    style={{
                        aspectRatio: `${cols} / ${rows}`,
                        maxWidth: isDesktop ? "min(1280px, calc((100vh - 220px) * 2))" : "min(100%, calc((100vh - 200px) / 2))",
                    }}
                >
                    {projectImages.map((src, i) => (
                        <MosaicTile key={`${src}-${cols}`} src={src} index={i} cols={cols} rows={rows} progress={progress} />
                    ))}
                </div>
                <motion.p style={{ opacity: hintOpacity }} className="text-xs uppercase tracking-[0.2em] text-white/45">
                    Sigue bajando
                </motion.p>
            </div>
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

            <div className="mt-16 md:mt-20">
                <Mosaic />
            </div>
        </section>
    );
}
