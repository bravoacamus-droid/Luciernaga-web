"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { clientLogos } from "@/content/home";

// Franja de logos de clientes: una sola fila, en gris, que se desplaza despacio.
// Se pausa con el cursor, con el foco o con el botón (WCAG 2.2.2).
export default function ClientesStrip() {
    const [pausado, setPausado] = useState(false);

    return (
        <section aria-label="Clientes" className="border-b border-azul-primary/10 bg-white py-12">
            <div className="wrapper flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12">
                <p className="shrink-0 font-heading text-xs font-bold uppercase tracking-[0.2em] text-azul-primary/70">Confían en nosotros</p>
                <div data-paused={pausado} role="group" aria-label="Logos de clientes" className="marquee min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
                    <div className="marquee-track items-center" style={{ ["--t" as string]: "90s" }}>
                        {[...clientLogos, ...clientLogos].map((src, i) => (
                            <div key={`${src}-${i}`} aria-hidden={i >= clientLogos.length} className={`mx-7 flex h-14 w-28 shrink-0 items-center justify-center ${i >= clientLogos.length ? "motion-reduce:hidden" : ""}`}>
                                <Image
                                    src={src}
                                    alt=""
                                    width={112}
                                    height={56}
                                    sizes="112px"
                                    className="logo-bn max-h-full w-auto object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
                <button
                    type="button"
                    onClick={() => setPausado((p) => !p)}
                    aria-label={pausado ? "Reanudar la cinta de clientes" : "Pausar la cinta de clientes"}
                    className="hidden h-11 w-11 shrink-0 items-center justify-center border border-azul-primary/15 text-azul-primary/70 transition-colors hover:border-azul-primary hover:text-azul-primary motion-safe:flex"
                >
                    {pausado ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
                </button>
            </div>
        </section>
    );
}
