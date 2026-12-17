"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

type DescubreProps = {
    forma?: "columnas" | "filas";
    /** Permite esperar a otra condición (p. ej. que termine el preloader). */
    cuando?: boolean;
    className?: string;
    children: React.ReactNode;
};

// Contenedor de imagen que se descubre en escalones al entrar en pantalla.
export default function Descubre({ forma = "columnas", cuando = true, className = "", children }: DescubreProps) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });

    return (
        <div ref={ref} data-lineas={inView && cuando ? "activa" : "espera"} data-forma={forma} className={className}>
            {children}
        </div>
    );
}
