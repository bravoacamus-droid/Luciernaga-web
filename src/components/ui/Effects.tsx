"use client";

import { useEffect, useRef } from "react";

// Efectos globales de puntero (solo con mouse y sin "reducir movimiento"):
// 1. Halo de luz que sigue al cursor con retardo suave y crece sobre elementos interactivos.
// 2. Foco de luz en tarjetas con [data-spotlight]: se actualizan --mx/--my para el CSS.
export default function Effects() {
    const haloRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const halo = haloRef.current;
        if (!halo) return;
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let x = -100, y = -100, hx = -100, hy = -100, frame = 0, active = false;

        const loop = () => {
            hx += (x - hx) * 0.18;
            hy += (y - hy) * 0.18;
            halo.style.transform = `translate3d(${hx}px, ${hy}px, 0) translate(-50%, -50%) scale(${active ? 1.9 : 1})`;
            frame = requestAnimationFrame(loop);
        };

        const onMove = (e: PointerEvent) => {
            x = e.clientX;
            y = e.clientY;
            halo.style.opacity = "1";
            const target = e.target as Element | null;
            active = !!target?.closest("a, button, [role=tab], input, textarea, select, label");
            const card = target?.closest<HTMLElement>("[data-spotlight]");
            if (card) {
                const r = card.getBoundingClientRect();
                card.style.setProperty("--mx", `${e.clientX - r.left}px`);
                card.style.setProperty("--my", `${e.clientY - r.top}px`);
            }
        };
        const onLeave = () => (halo.style.opacity = "0");

        frame = requestAnimationFrame(loop);
        window.addEventListener("pointermove", onMove, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("pointermove", onMove);
            document.documentElement.removeEventListener("pointerleave", onLeave);
        };
    }, []);

    return <div ref={haloRef} aria-hidden="true" className="cursor-halo" />;
}
