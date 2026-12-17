"use client";

import { useRef } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";

// Párrafo que se va iluminando palabra por palabra mientras se baja.
// Solo actualiza una variable CSS: no re-renderiza React en cada scroll.
export default function TextoScroll({ text, className = "" }: { text: string; className?: string }) {
    const ref = useRef<HTMLParagraphElement>(null);
    const reduced = useReducedMotion();
    const words = text.split(" ");
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });

    useMotionValueEvent(scrollYProgress, "change", (p) => {
        if (!reduced) ref.current?.style.setProperty("--p", String(p * (words.length + 2)));
    });

    return (
        <p ref={ref} className={`texto-scroll ${className}`}>
            {words.map((w, i) => (
                <span key={i}>
                    {i > 0 && " "}
                    <span className="ts-w" style={{ "--i": i } as React.CSSProperties}>
                        {w}
                    </span>
                </span>
            ))}
        </p>
    );
}
