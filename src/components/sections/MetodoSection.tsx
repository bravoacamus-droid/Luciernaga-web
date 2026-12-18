"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { methodSteps } from "@/content/home";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

const TOTAL = methodSteps.length;

const PALABRA = "SENTIDO";
const LETRA = PALABRA.length - 1; // la mirilla es la O
const INTRO = 130; // svh de scroll que dura la entrada por la O
const FASE = 55; // svh de scroll por fase
const RECORRIDO = INTRO + TOTAL * FASE;
const ACOTA = (v: number) => Math.max(0, Math.min(1, v));

// Escritorio: el bloque queda fijo. Primero, el efecto "Mirilla" (Moxen): delante
// está la palabra SENTIDO con la O hueca y, al bajar, la página se amplía desde
// el centro de la O hasta que el hueco ocupa toda la pantalla. Dentro, el propio
// scroll recorre las 7 fases y el riel superior se llena en amarillo. Sin clics.
function RielFijo() {
    const ref = useRef<HTMLDivElement>(null);
    const escenaRef = useRef<HTMLDivElement>(null);
    const frenteRef = useRef<HTMLDivElement>(null);
    const palabraRef = useRef<SVGTextElement>(null);
    const huecoRef = useRef<SVGEllipseElement>(null);
    const zoomRef = useRef<SVGGElement>(null);
    const rielRef = useRef<HTMLDivElement>(null);
    // el centro del hueco, la escala final y el punto del viaje (0 fuera → 1 dentro)
    const geo = useRef({ cx: 0, cy: 0, S: 1, p: 0 });
    const [activo, setActivo] = useState(0);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

    // Un punto del viaje. La escala avanza en logaritmo: así cada momento se
    // siente igual de rápido, sin que el final se dispare. La palabra y su hueco
    // son SVG y se escalan por atributo: se redibujan nítidos a cualquier escala.
    const pinta = useCallback((v: number) => {
        const g = geo.current;
        g.p = v;
        const e = v * v * (3 - 2 * v);
        const s = Math.exp(Math.log(g.S) * e);
        const t = `translate(${g.cx} ${g.cy}) scale(${s.toFixed(4)}) translate(${-g.cx} ${-g.cy})`;
        huecoRef.current?.setAttribute("transform", t);
        zoomRef.current?.setAttribute("transform", t);
        escenaRef.current?.style.setProperty("--e", e.toFixed(4));
        if (frenteRef.current) frenteRef.current.style.visibility = v >= 1 ? "hidden" : "";
    }, []);

    useEffect(() => {
        const escena = escenaRef.current;
        const palabra = palabraRef.current;
        const hueco = huecoRef.current;
        if (!escena || !palabra || !hueco) return;
        let forma: { dx: number; dy: number; rx: number; ry: number; Rx: number; Ry: number } | null = null;

        // El hueco de la O, medido de verdad: se dibuja la letra en un lienzo
        // aparte y se recorre desde su centro hasta tocar tinta. Sale el centro y
        // los radios del hueco y de la letra, en fracciones del tamaño de letra.
        function mideLetra() {
            const F = 400;
            const lienzo = document.createElement("canvas");
            lienzo.width = lienzo.height = 600;
            const c = lienzo.getContext("2d", { willReadFrequently: true });
            if (!c || !palabra) return;
            c.font = `700 ${F}px ${getComputedStyle(palabra).fontFamily}`;
            c.fillText(PALABRA.charAt(LETRA), 100, 500);
            const px = c.getImageData(0, 0, 600, 600).data;
            const tinta = (x: number, y: number) => px[(y * 600 + x) * 4 + 3] > 127;
            let x0 = 600, x1 = 0, y0 = 600, y1 = 0;
            for (let y = 0; y < 600; y += 2)
                for (let x = 0; x < 600; x += 2) {
                    if (tinta(x, y)) {
                        x0 = Math.min(x0, x);
                        x1 = Math.max(x1, x);
                        y0 = Math.min(y0, y);
                        y1 = Math.max(y1, y);
                    }
                }
            if (x1 <= x0) return;
            const mx = Math.round((x0 + x1) / 2), my = Math.round((y0 + y1) / 2);
            let a = mx, b = mx, d = my, e = my;
            while (a > x0 && !tinta(a, my)) a--;
            while (b < x1 && !tinta(b, my)) b++;
            while (d > y0 && !tinta(mx, d)) d--;
            while (e < y1 && !tinta(mx, e)) e++;
            forma = {
                dx: (mx - 100) / F, dy: (my - 500) / F, // el centro, desde el origen de la letra
                rx: (b - a) / 2 / F, ry: (e - d) / 2 / F, // el hueco
                Rx: (x1 - x0) / 2 / F, Ry: (y1 - y0) / 2 / F, // la letra entera
            };
        }

        // Coloca la palabra (lo más grande que quepa) y su mirilla. La escala
        // final S hace que el hueco contenga la pantalla entera, esquinas incluidas.
        function coloca() {
            if (!escena || !palabra || !hueco) return;
            const W = escena.clientWidth, H = escena.clientHeight;
            if (!W || !H) return; // oculta (móvil o movimiento reducido)
            if (!forma) mideLetra();
            if (!forma) return;
            let fs = Math.min(W * 0.46, H * 0.8);
            palabra.setAttribute("font-size", fs.toFixed(1));
            const largo = palabra.getComputedTextLength();
            if (largo > W * 0.84) {
                fs *= (W * 0.84) / largo;
                palabra.setAttribute("font-size", fs.toFixed(1));
            }
            // las mayúsculas miden unas 0,7 em: la línea base va 0,35 em bajo el centro
            const base = H / 2 + fs * 0.35 + 16;
            palabra.setAttribute("y", base.toFixed(1));
            const c = palabra.getExtentOfChar(LETRA);
            const cx = c.x + forma.dx * fs, cy = base + forma.dy * fs;
            const rx = forma.rx * fs, ry = forma.ry * fs;
            // la elipse de la máscara va a medio camino entre el hueco y el borde: la letra tapa su contorno
            hueco.setAttribute("cx", cx.toFixed(1));
            hueco.setAttribute("cy", cy.toFixed(1));
            hueco.setAttribute("rx", (((forma.rx + forma.Rx) / 2) * fs).toFixed(1));
            hueco.setAttribute("ry", (((forma.ry + forma.Ry) / 2) * fs).toFixed(1));
            const fx = Math.max(cx, W - cx), fy = Math.max(cy, H - cy);
            geo.current.cx = +cx.toFixed(1);
            geo.current.cy = +cy.toFixed(1);
            geo.current.S = Math.hypot(fx / rx, fy / ry) * 1.03;
            escena.style.setProperty("--mi-ox", `${cx.toFixed(1)}px`);
            escena.style.setProperty("--mi-oy", `${cy.toFixed(1)}px`);
            escena.style.setProperty("--mi-r", `${rx.toFixed(1)}px`);
            pinta(geo.current.p);
        }

        coloca();
        // con la letra ya cargada hay que volver a medirla
        document.fonts?.ready.then(() => {
            forma = null;
            coloca();
        });
        window.addEventListener("resize", coloca);
        return () => window.removeEventListener("resize", coloca);
    }, [pinta]);

    useMotionValueEvent(scrollYProgress, "change", (P) => {
        const y = P * RECORRIDO;
        pinta(ACOTA(y / INTRO));
        const q = ACOTA((y - INTRO) / (TOTAL * FASE));
        rielRef.current?.style.setProperty("--p", String(q * TOTAL));
        const i = Math.min(TOTAL - 1, Math.floor(q * TOTAL));
        if (i !== activo) setActivo(i);
    });

    return (
        <div ref={ref} className="metodo-riel relative" style={{ height: `${RECORRIDO + 100}svh` }}>
            <div ref={escenaRef} className="mi-escena sticky top-0 h-[100svh] overflow-hidden">
                {/* delante: la página con la palabra; el hueco de la O es la mirilla */}
                <div ref={frenteRef} className="mi-frente">
                    <svg aria-hidden="true" className="absolute inset-0 h-full w-full">
                        <mask id="metodo-mascara" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
                            <rect width="100%" height="100%" fill="#fff" />
                            <ellipse ref={huecoRef} fill="#000" />
                        </mask>
                        <rect className="mi-telon" width="100%" height="100%" mask="url(#metodo-mascara)" />
                        <g ref={zoomRef}>
                            <text ref={palabraRef} className="mi-palabra" x="50%" textAnchor="middle">
                                {PALABRA}
                            </text>
                        </g>
                    </svg>
                    <div className="mi-rotulo wrapper absolute inset-x-0 top-[calc(var(--header-height)+2.5rem)]">
                        <p className="flex items-center gap-3 font-heading text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                            <span aria-hidden="true" className="h-px w-8 bg-amarillo" />
                            Nuestro framework
                        </p>
                        <h2 className="mt-4 text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.08] text-white">Método S.E.N.T.I.D.O.</h2>
                    </div>
                    <div className="mi-rotulo wrapper absolute inset-x-0 bottom-10 flex items-end justify-between gap-10">
                        <p className="max-w-md text-lg leading-relaxed text-white/75">Framework de Posicionamiento Estratégico. Un proceso lineal y evolutivo.</p>
                        <p aria-hidden="true" className="flex shrink-0 items-center gap-3 font-heading text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                            Sigue bajando
                            <span className="mi-pista h-10 w-px bg-amarillo" />
                        </p>
                    </div>
                </div>

                {/* detrás: la luz que se ve por la O y, al entrar, las 7 fases */}
                <span aria-hidden="true" className="mi-luz" />
                <div className="mi-paisaje wrapper flex h-full flex-col justify-center pt-[calc(var(--header-height)+0.5rem)]">
                <div ref={rielRef} className="grid grid-cols-7 border-t border-white/20">
                    {methodSteps.map((s, i) => (
                        <div key={s.char} className="relative pb-5 pt-6 [@media(max-height:760px)]:pb-3 [@media(max-height:760px)]:pt-4">
                            <span aria-hidden="true" className="absolute inset-x-0 -top-px h-[2px] overflow-hidden">
                                <span
                                    className="block h-full origin-left bg-amarillo"
                                    style={{ scale: `clamp(0, calc(var(--p, 0) - ${i}), 1) 1` }}
                                />
                            </span>
                            <span className={`block font-heading text-5xl font-bold transition-colors duration-500 [@media(max-height:760px)]:text-4xl ${i === activo ? "text-amarillo" : i < activo ? "text-white/75" : "text-white/35"}`}>
                                {s.char}
                            </span>
                            <span className={`mt-2 block text-sm font-semibold transition-colors duration-500 ${i === activo ? "text-white" : "text-white/60"}`}>
                                {s.title}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="grid pt-10 [@media(max-height:760px)]:pt-5">
                    {methodSteps.map((s, i) => {
                        const on = i === activo;
                        const prev = methodSteps[i - 1];
                        const next = methodSteps[i + 1];
                        return (
                            <div
                                key={s.char}
                                className={`col-start-1 row-start-1 grid grid-cols-12 items-center gap-10 transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                    on ? "translate-y-0 opacity-100" : i < activo ? "pointer-events-none -translate-y-5 opacity-0" : "pointer-events-none translate-y-5 opacity-0"
                                }`}
                            >
                                {/* Letra de la fase: contorno y brillo en el color de la fase */}
                                <div aria-hidden="true" className="relative col-span-4 flex items-center justify-center">
                                    <span
                                        className={`absolute h-56 w-56 rounded-full blur-3xl transition-[opacity,scale] duration-1000 ${on ? "scale-100 opacity-35" : "scale-75 opacity-0"}`}
                                        style={{ backgroundColor: s.color }}
                                    />
                                    <span
                                        className="relative font-heading text-[clamp(9rem,15vw,14rem)] font-bold leading-[0.8] text-transparent [@media(max-height:760px)]:text-[clamp(7rem,11vw,10rem)]"
                                        style={{ WebkitTextStroke: `2px ${s.color}` }}
                                    >
                                        {s.char}
                                    </span>
                                </div>

                                <article className="relative col-span-8 overflow-hidden border border-white/10 bg-white/[0.04] p-8 xl:p-12 [@media(max-height:760px)]:p-7">
                                    <span
                                        aria-hidden="true"
                                        className={`absolute inset-x-0 top-0 h-[3px] origin-left transition-transform delay-200 duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? "scale-x-100" : "scale-x-0"}`}
                                        style={{ backgroundColor: s.color }}
                                    />
                                    <div className="flex items-center justify-between gap-4">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="border border-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/70">Fase 0{i + 1}</span>
                                            <span className="bg-amarillo px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-azul-primary">{s.subtitle}</span>
                                        </div>
                                        <span className="font-heading text-sm font-bold tabular-nums text-white/60">
                                            0{i + 1} / 0{TOTAL}
                                        </span>
                                    </div>
                                    <h3 className="mt-6 text-4xl font-bold text-white xl:text-5xl">{s.title}</h3>
                                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80 xl:text-xl">{s.text}</p>

                                    <div className="mt-8 flex items-center justify-between gap-6 border-t border-white/10 pt-5 text-sm [@media(max-height:760px)]:mt-6">
                                        <span className="w-1/3 text-white/60">{prev ? <>← {prev.title}</> : null}</span>
                                        <span aria-hidden="true" className="flex gap-1.5">
                                            {methodSteps.map((d, k) => (
                                                <span key={d.char} className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-6 bg-amarillo" : k < i ? "w-1.5 bg-white/60" : "w-1.5 bg-white/20"}`} />
                                            ))}
                                        </span>
                                        <span className="w-1/3 text-right text-white/60">{next ? <>{next.title} →</> : "Fin del recorrido"}</span>
                                    </div>
                                </article>
                            </div>
                        );
                    })}
                </div>
                </div>
            </div>
        </div>
    );
}

// Móvil y tablet: todas las fases una debajo de otra, apareciendo al bajar.
function ListaFases() {
    return (
        <ol className="mt-14 border-t border-white/15">
            {methodSteps.map((s, i) => (
                <li key={s.char} className="border-b border-white/15">
                    <Reveal className="grid grid-cols-[3.5rem_1fr] gap-x-5 py-8">
                        <span className="font-heading text-5xl font-bold leading-none text-amarillo">{s.char}</span>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/60">
                                Fase 0{i + 1} <span aria-hidden="true">·</span> <span className="text-amarillo">{s.subtitle}</span>
                            </p>
                            <h3 className="mt-2 text-2xl font-bold text-white">{s.title}</h3>
                            <p className="mt-3 leading-relaxed text-white/70">{s.text}</p>
                        </div>
                    </Reveal>
                </li>
            ))}
        </ol>
    );
}

export default function MetodoSection() {
    return (
        <section id="metodologia" className="metodo-seccion fondo-fijo fondo-abismo section-spacing">
            {/* Escritorio: la cabecera va dentro de la mirilla y la escena ocupa todo el ancho */}
            <RielFijo />
            <div className="metodo-lista wrapper">
                <SectionHeader
                    dark
                    label="Nuestro framework"
                    title="Método S.E.N.T.I.D.O."
                    intro="Framework de Posicionamiento Estratégico. Un proceso lineal y evolutivo."
                />
                <ListaFases />
            </div>
        </section>
    );
}
