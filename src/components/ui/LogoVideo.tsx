"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

// Animación 3D del logo sin caja: el fondo del video se funde con la sección
// (multiply + bordes difuminados), flota suave, tiene un halo con los colores
// de la marca y se inclina siguiendo el cursor. Primero corre la intro
// (escena 1) una vez y luego queda en bucle la escena 2. Los videos solo se
// descargan al acercarse; con "reducir movimiento" se muestra el cuadro final.
export default function LogoVideo({ className = "" }: { className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const introRef = useRef<HTMLVideoElement>(null);
    const loopRef = useRef<HTMLVideoElement>(null);
    const near = useInView(ref, { once: true, margin: "300px 0px" });
    const visible = useInView(ref, { margin: "-15% 0px" });
    const reduced = useReducedMotion();
    const [stage, setStage] = useState<"intro" | "loop">("intro");

    useEffect(() => {
        if (reduced || !near) return;
        const v = stage === "intro" ? introRef.current : loopRef.current;
        if (!v) return;
        if (visible) v.play().catch(() => {});
        else v.pause();
    }, [near, visible, stage, reduced]);

    // Inclinación 3D con el cursor (solo con mouse)
    const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (reduced || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        e.currentTarget.style.setProperty("--ry", `${x * 16}deg`);
        e.currentTarget.style.setProperty("--rx", `${-y * 16}deg`);
        e.currentTarget.style.setProperty("--gx", `${50 + x * 30}%`);
        e.currentTarget.style.setProperty("--gy", `${50 + y * 30}%`);
    };
    const onPointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
        for (const p of ["--rx", "--ry", "--gx", "--gy"]) e.currentTarget.style.removeProperty(p);
    };

    const video = "absolute inset-0 h-full w-full object-cover transition-opacity duration-500";

    return (
        <div ref={ref} className={`logo-vivo ${near ? "is-visto" : ""} ${visible ? "" : "is-pausado"} ${className}`} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
            <div className="logo-flota">
                <div aria-hidden="true" className="logo-halo" />
                <div className="logo-giro relative aspect-square">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/media/nosotros-poster.webp" alt="" loading="lazy" decoding="async" className={video} />
                    {near && !reduced && (
                        <>
                            <video
                                ref={loopRef}
                                src="/media/nosotros-escena2.mp4"
                                muted
                                loop
                                playsInline
                                preload="auto"
                                aria-hidden="true"
                                className={`${video} ${stage === "loop" ? "opacity-100" : "opacity-0"}`}
                            />
                            <video
                                ref={introRef}
                                src="/media/nosotros-escena1.mp4"
                                muted
                                playsInline
                                preload="auto"
                                aria-hidden="true"
                                onEnded={() => setStage("loop")}
                                className={`${video} ${stage === "intro" ? "opacity-100" : "opacity-0"}`}
                            />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
