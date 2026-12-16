"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { EASE_OUT } from "./Reveal";

const SESSION_KEY = "introShown";
const words = ["Estrategia", "Impacto"];

// useLayoutEffect en el cliente, useEffect en el servidor (evita el warning de SSR)
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function markDone() {
    document.documentElement.dataset.intro = "done";
    window.dispatchEvent(new Event("intro-complete"));
}

function subscribe(onChange: () => void) {
    window.addEventListener("intro-complete", onChange);
    return () => window.removeEventListener("intro-complete", onChange);
}

/** true cuando el preloader ya terminó o no hay preloader en la página (p. ej. /blog). */
export function useIntroDone() {
    return useSyncExternalStore(
        subscribe,
        () => document.documentElement.dataset.intro !== "pending",
        () => false
    );
}

// Preloader en cada carga: contador 0-100 ligado a la carga real (fuentes + página),
// con un mínimo de ~2,6 s la primera vez y ~1,2 s en las siguientes. Se salta con clic
// o tecla y no aparece con "reducir movimiento".
export default function IntroLoader() {
    const [show, setShow] = useState(true);
    const [step, setStep] = useState(0);
    const [firstVisit, setFirstVisit] = useState(true);
    const countRef = useRef<HTMLSpanElement>(null);
    const barRef = useRef<HTMLDivElement>(null);

    useIsoLayoutEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setShow(false);
            markDone();
            return;
        }

        const first = !sessionStorage.getItem(SESSION_KEY);
        setFirstVisit(first);
        const minDuration = first ? 2600 : 1200;
        document.documentElement.dataset.intro = "pending";
        document.documentElement.style.overflow = "hidden";

        let loaded = false;
        Promise.all([
            document.fonts?.ready,
            document.readyState === "complete" ? null : new Promise((r) => window.addEventListener("load", r, { once: true })),
        ]).then(() => (loaded = true));

        const start = performance.now();
        let shown = 0;
        let frame = 0;
        let finished = false;

        const finish = () => {
            if (finished) return;
            finished = true;
            cancelAnimationFrame(frame);
            sessionStorage.setItem(SESSION_KEY, "1");
            document.documentElement.style.overflow = "";
            setShow(false);
            markDone();
        };

        const tick = (now: number) => {
            const elapsed = now - start;
            // El contador nunca va más rápido que el tiempo mínimo y se queda en 90 hasta que carga todo
            const cap = Math.min(100, (elapsed / minDuration) * 100);
            const target = Math.min(loaded ? 100 : 90, cap);
            shown += (target - shown) * 0.12;
            if (target - shown < 0.4) shown = target;
            if (countRef.current) countRef.current.textContent = String(Math.round(shown)).padStart(2, "0");
            if (barRef.current) barRef.current.style.transform = `scaleX(${shown / 100})`;
            if (first) setStep(elapsed > minDuration * 0.55 ? 2 : elapsed > minDuration * 0.28 ? 1 : 0);
            if (shown >= 100 && loaded) {
                setTimeout(finish, 250);
                return;
            }
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);

        const skip = () => finish();
        window.addEventListener("keydown", skip, { once: true });
        window.addEventListener("pointerdown", skip, { once: true });

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("keydown", skip);
            window.removeEventListener("pointerdown", skip);
            document.documentElement.style.overflow = "";
        };
    }, []);

    return (
        <AnimatePresence>
            {show && (
                <motion.div key="intro" className="intro-overlay fixed inset-0 z-[100]" aria-hidden="true" exit={{ opacity: 1 }} transition={{ duration: 1 }}>
                    {/* Telón: dos mitades que se abren hacia arriba y hacia abajo */}
                    <motion.div className="absolute inset-x-0 top-0 h-1/2 bg-azul-primary" exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} />
                    <motion.div className="absolute inset-x-0 bottom-0 h-1/2 bg-azul-primary" exit={{ y: "100%" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} />

                    <motion.div
                        className="absolute inset-0 flex flex-col items-center justify-center px-6"
                        exit={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
                        transition={{ duration: 0.4 }}
                    >
                        <div aria-hidden="true" className="absolute h-[420px] w-[420px] rounded-full bg-amarillo/10 blur-[120px]" />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                            transition={{ duration: 0.9, ease: EASE_OUT }}
                            className="relative"
                        >
                            <Image src="/logo1.png" alt="" width={260} height={62} priority className="h-auto w-48 md:w-64" />
                        </motion.div>

                        {firstVisit && (
                            <div className="relative mt-10 h-14 md:h-20 w-full overflow-hidden text-center">
                                <AnimatePresence mode="popLayout" initial={false}>
                                    <motion.span
                                        key={step >= 1 ? words[1] : words[0]}
                                        className="absolute inset-0 font-heading text-5xl md:text-7xl font-extrabold uppercase tracking-tight text-white"
                                        initial={{ y: "100%", filter: "blur(6px)" }}
                                        animate={{ y: "0%", filter: "blur(0px)" }}
                                        exit={{ y: "-100%", filter: "blur(6px)" }}
                                        transition={{ duration: 0.6, ease: EASE_OUT }}
                                    >
                                        {step >= 1 ? words[1] : words[0]}
                                    </motion.span>
                                </AnimatePresence>
                            </div>
                        )}

                        {firstVisit && (
                            <motion.p
                                className="mt-3 text-center font-heading text-lg md:text-2xl text-white/80"
                                initial={{ opacity: 0, y: 12 }}
                                animate={step >= 2 ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, ease: EASE_OUT }}
                            >
                                <span className="text-amarillo font-bold">Construye</span> una marca que brilla diferente
                            </motion.p>
                        )}

                        {/* Contador y línea de luz */}
                        <div className="absolute bottom-10 left-1/2 w-[min(420px,80vw)] -translate-x-1/2">
                            <div className="flex items-end justify-between font-heading text-white/60">
                                <span className="text-xs uppercase tracking-[0.25em]">Cargando</span>
                                <span className="text-4xl font-extrabold tabular-nums text-white">
                                    <span ref={countRef}>00</span>
                                    <span className="text-amarillo">%</span>
                                </span>
                            </div>
                            <div className="mt-3 h-[2px] w-full bg-white/10">
                                <div ref={barRef} className="h-full origin-left scale-x-0 bg-amarillo shadow-[0_0_14px_rgba(255,237,0,0.9)]" />
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
