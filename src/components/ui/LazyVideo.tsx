"use client";

import { useEffect, useRef } from "react";

type LazyVideoProps = {
    /** Ruta sin extensión: se usan `${src}.mp4` y `${src}.webp` (portada). */
    src: string;
    className?: string;
    /** "view": se reproduce al estar en pantalla. "hover": solo mientras `playing` sea true. */
    mode?: "view" | "hover";
    playing?: boolean;
    loop?: boolean;
    onEnded?: () => void;
};

// Video liviano: no descarga nada hasta que hace falta, muestra una portada
// y se pausa al salir de pantalla. Con "reducir movimiento" queda en la portada.
export default function LazyVideo({ src, className = "", mode = "view", playing = false, loop = true, onEnded }: LazyVideoProps) {
    const ref = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = ref.current;
        if (!video || mode !== "view") return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) video.play().catch(() => {});
                else video.pause();
            },
            { threshold: 0.35 }
        );
        observer.observe(video);
        return () => observer.disconnect();
    }, [mode, src]);

    useEffect(() => {
        const video = ref.current;
        if (!video || mode !== "hover") return;
        if (playing && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            video.play().catch(() => {});
        } else {
            video.pause();
        }
    }, [mode, playing]);

    return (
        <video
            ref={ref}
            className={className}
            poster={`${src}.webp`}
            muted
            loop={loop}
            playsInline
            preload="none"
            aria-hidden="true"
            onEnded={onEnded}
        >
            <source src={`${src}.mp4`} type="video/mp4" />
        </video>
    );
}
