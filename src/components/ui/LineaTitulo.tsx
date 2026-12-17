"use client";

import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

type LineaTituloProps = {
    text: string;
    as?: "h2" | "h3";
    className?: string;
};

// Título que sube línea por línea al entrar en pantalla y termina con un trazo
// amarillo. Las líneas se calculan con el ancho real, justo antes de animar.
export default function LineaTitulo({ text, as: Tag = "h2", className = "" }: LineaTituloProps) {
    const ref = useRef<HTMLHeadingElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });

    useEffect(() => {
        const el = ref.current;
        if (!el || !inView) return;
        let line = -1;
        let lastTop = -Infinity;
        el.querySelectorAll<HTMLElement>(".lt-w").forEach((w) => {
            if (w.offsetTop > lastTop + 2) {
                line++;
                lastTop = w.offsetTop;
            }
            w.style.setProperty("--l", String(line));
        });
        el.style.setProperty("--lineas-total", String(line + 1));
        el.dataset.visto = "";
    }, [inView]);

    return (
        <Tag ref={ref} className={`linea-titulo ${className}`}>
            {/* El lector de pantalla lee la frase completa, no palabra por palabra */}
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
                {text.split(" ").map((word, i) => (
                    <span key={i}>
                        {i > 0 && " "}
                        <span className="lt-w">
                            <span className="lt-i">{word}</span>
                        </span>
                    </span>
                ))}
            </span>
        </Tag>
    );
}
