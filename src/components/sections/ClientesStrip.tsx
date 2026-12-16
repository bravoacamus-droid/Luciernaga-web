import Image from "next/image";
import { clientLogos } from "@/content/home";

// Franja de logos de clientes: una sola fila, en gris, que se desplaza despacio.
export default function ClientesStrip() {
    return (
        <section aria-label="Clientes" className="border-b border-azul-primary/10 bg-white py-12">
            <div className="wrapper flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12">
                <p className="shrink-0 font-heading text-xs font-bold uppercase tracking-[0.2em] text-azul-primary/50">Confían en nosotros</p>
                <div className="marquee min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
                    <div className="marquee-track items-center" style={{ ["--t" as string]: "90s" }}>
                        {[...clientLogos, ...clientLogos].map((src, i) => (
                            <div key={`${src}-${i}`} aria-hidden={i >= clientLogos.length} className={`mx-7 flex h-14 w-28 shrink-0 items-center justify-center ${i >= clientLogos.length ? "motion-reduce:hidden" : ""}`}>
                                <Image
                                    src={src}
                                    alt={i >= clientLogos.length ? "" : "Logo de cliente de Luciérnaga"}
                                    width={112}
                                    height={56}
                                    sizes="112px"
                                    className="max-h-full w-auto object-contain opacity-60 grayscale transition-[filter,opacity] duration-500 hover:opacity-100 hover:grayscale-0"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
