"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";

export default function LenisProvider({ children }: { children: ReactNode }) {
    useEffect(() => {
        // Scroll suave solo con mouse en escritorio. En táctil o con
        // "reducir movimiento" se deja el scroll nativo.
        const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (isTouch || reduced) return;

        const lenis = new Lenis({
            duration: 0.9,
            easing: (t) => 1 - Math.pow(1 - t, 3),
            smoothWheel: true,
            anchors: { offset: -72 },
        });

        let frame = requestAnimationFrame(function raf(time) {
            lenis.raf(time);
            frame = requestAnimationFrame(raf);
        });

        return () => {
            cancelAnimationFrame(frame);
            lenis.destroy();
        };
    }, []);

    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
