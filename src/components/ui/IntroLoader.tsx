"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useLayoutEffect, useState, useSyncExternalStore } from "react";
import { EASE_OUT } from "./Reveal";
import { startScroll, stopScroll } from "@/components/providers/LenisProvider";

const SESSION_KEY = "introShown";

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

// Preloader sobrio: logo y una línea fina, ~1,2 s, solo la primera vez por sesión.
export default function IntroLoader() {
    const [show, setShow] = useState(true);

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
        stopScroll();
        const finish = () => {
            sessionStorage.setItem(SESSION_KEY, "1");
            document.documentElement.style.overflow = "";
            startScroll();
            setShow(false);
            markDone();
        };
        const timer = setTimeout(finish, 1300);
        window.addEventListener("pointerdown", finish, { once: true });
        window.addEventListener("keydown", finish, { once: true });

        return () => {
            clearTimeout(timer);
            window.removeEventListener("pointerdown", finish);
            window.removeEventListener("keydown", finish);
            document.documentElement.style.overflow = "";
            startScroll();
        };
    }, []);

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    key="intro"
                    className="intro-overlay fixed inset-0 z-[100] flex flex-col items-center justify-center bg-azul-primary"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: EASE_OUT }}
                    aria-hidden="true"
                >
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE_OUT }}>
                        <Image src="/logo1.png" alt="" width={220} height={52} priority className="h-auto w-44 md:w-52" />
                    </motion.div>
                    <div className="mt-8 h-px w-40 overflow-hidden bg-white/15">
                        <motion.div
                            className="h-full w-full origin-left bg-amarillo"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
