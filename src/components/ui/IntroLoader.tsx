"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useLayoutEffect, useState, useSyncExternalStore } from "react";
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

/** true cuando el intro ya terminó o no hay intro en la página (p. ej. /blog). */
export function useIntroDone() {
    return useSyncExternalStore(
        subscribe,
        () => document.documentElement.dataset.intro !== "pending",
        () => false
    );
}

// Intro de ~3 s: solo la primera vez por sesión, se salta con clic o tecla,
// y no aparece con "reducir movimiento".
export default function IntroLoader() {
    const [show, setShow] = useState(true);
    const [step, setStep] = useState(0);

    useIsoLayoutEffect(() => {
        const seen = sessionStorage.getItem(SESSION_KEY);
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (seen || reduced) {
            setShow(false);
            markDone();
            return;
        }

        document.documentElement.dataset.intro = "pending";
        document.documentElement.style.overflow = "hidden";
        const finish = () => {
            sessionStorage.setItem(SESSION_KEY, "1");
            document.documentElement.style.overflow = "";
            setShow(false);
            markDone();
        };

        const timers = [
            setTimeout(() => setStep(1), 750),
            setTimeout(() => setStep(2), 1500),
            setTimeout(finish, 3000),
        ];
        const skip = () => {
            timers.forEach(clearTimeout);
            finish();
        };
        window.addEventListener("keydown", skip, { once: true });
        window.addEventListener("pointerdown", skip, { once: true });

        return () => {
            timers.forEach(clearTimeout);
            window.removeEventListener("keydown", skip);
            window.removeEventListener("pointerdown", skip);
            document.documentElement.style.overflow = "";
        };
    }, []);

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    key="intro"
                    className="intro-overlay fixed inset-0 z-[100] flex flex-col items-center justify-center bg-azul-primary px-6"
                    exit={{ clipPath: "inset(0 0 100% 0)" }}
                    initial={{ clipPath: "inset(0 0 0% 0)" }}
                    transition={{ duration: 0.9, ease: EASE_OUT }}
                    aria-hidden="true"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: EASE_OUT }}
                    >
                        <Image src="/logo1.png" alt="" width={260} height={62} priority className="h-auto w-48 md:w-64" />
                    </motion.div>

                    <div className="relative mt-10 h-16 md:h-24 w-full overflow-hidden text-center">
                        <AnimatePresence mode="popLayout" initial={false}>
                            <motion.span
                                key={step >= 1 ? words[1] : words[0]}
                                className="absolute inset-0 font-heading text-5xl md:text-8xl font-extrabold uppercase tracking-tight text-white"
                                initial={{ y: "100%" }}
                                animate={{ y: "0%" }}
                                exit={{ y: "-100%" }}
                                transition={{ duration: 0.6, ease: EASE_OUT }}
                            >
                                {step >= 1 ? words[1] : words[0]}
                            </motion.span>
                        </AnimatePresence>
                    </div>

                    <motion.p
                        className="mt-4 text-center font-heading text-lg md:text-2xl text-white/80"
                        initial={{ opacity: 0, y: 12 }}
                        animate={step >= 2 ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, ease: EASE_OUT }}
                    >
                        <span className="text-amarillo font-bold">Construye</span> una marca que brilla diferente
                    </motion.p>

                    <p className="absolute bottom-8 text-xs uppercase tracking-[0.2em] text-white/40">Toca para saltar</p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
