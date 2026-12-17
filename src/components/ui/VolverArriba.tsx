"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { scrollToTop } from "@/components/providers/LenisProvider";

// Botón flotante para volver arriba: azul de la marca con un anillo amarillo
// que se va completando según lo que se ha leído. Aparece tras el primer pantallazo.
export default function VolverArriba() {
    const { scrollY, scrollYProgress } = useScroll();
    const [visible, setVisible] = useState(false);

    useMotionValueEvent(scrollY, "change", (y) => {
        const v = y > window.innerHeight * 0.8;
        if (v !== visible) setVisible(v);
    });

    return (
        <AnimatePresence>
            {visible && (
                <motion.button
                    type="button"
                    onClick={() => {
                        scrollToTop();
                        // El botón desaparece arriba: el foco pasa al logo para no perderse
                        document.querySelector<HTMLElement>("#main-navbar a")?.focus({ preventScroll: true });
                    }}
                    aria-label="Volver arriba"
                    initial={{ opacity: 0, y: 16, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 16, scale: 0.9 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="group fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-[calc(1.25rem+env(safe-area-inset-right))] z-40 flex h-14 w-14 items-center justify-center rounded-full bg-azul-primary text-white shadow-[0_12px_30px_-10px_rgba(2,53,102,0.7)] transition-colors duration-300 hover:bg-amarillo hover:text-azul-primary md:bottom-8 md:right-8"
                >
                    <svg viewBox="0 0 56 56" aria-hidden="true" className="absolute inset-0 -rotate-90">
                        <circle cx="28" cy="28" r="26" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                        <motion.circle
                            cx="28"
                            cy="28"
                            r="26"
                            fill="none"
                            stroke="#FFED00"
                            strokeWidth="2"
                            strokeLinecap="round"
                            style={{ pathLength: scrollYProgress }}
                            className="transition-colors group-hover:stroke-azul-primary"
                        />
                    </svg>
                    <ArrowUp size={20} aria-hidden="true" className="relative transition-transform duration-300 group-hover:-translate-y-0.5" />
                </motion.button>
            )}
        </AnimatePresence>
    );
}
