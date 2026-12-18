import Image from "next/image";
import { Linkedin } from "lucide-react";
import { team } from "@/content/home";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import Descubre from "@/components/ui/Descubre";
import EquipoLaminas from "./EquipoLaminas";

export default function EquipoSection() {
    return (
        <section id="equipo" className="fondo-fijo fondo-noche section-spacing">
            <div className="wrapper">
                <SectionHeader
                    dark
                    label="Mentes maestras"
                    title="Define, potencia y genera resultados en cada nivel."
                    intro={
                        <>
                            Somos líderes: un equipo multidisciplinario que transforma visiones en resultados. <span className="font-semibold text-amarillo">Estrategia · Creatividad · Tecnología.</span>
                        </>
                    }
                />

                <EquipoLaminas />

                {/* Pantallas bajas o movimiento reducido: todo el equipo en tarjetas */}
                <ul className="equipo-lista mt-14 grid-cols-1 gap-5 md:grid-cols-2 lg:mt-20 xl:grid-cols-3">
                    {team.map((member, i) => (
                        <li key={member.name}>
                            <Reveal
                                delay={(i % 3) * 0.08}
                                className="group relative grid h-full grid-cols-[6.5rem_1fr] gap-5 border border-white/12 bg-white/[0.04] p-5 transition-colors duration-500 hover:border-white/25 hover:bg-white/[0.07] sm:grid-cols-[8rem_1fr] md:p-6"
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-x-0 -top-px h-[2px] origin-left scale-x-0 bg-amarillo transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                                />
                                <Descubre forma="filas" className="relative aspect-[4/5] self-start overflow-hidden bg-[linear-gradient(180deg,#e6ebf2,#d3dbe6)]">
                                    <Image
                                        src={member.image}
                                        alt={`${member.name}, ${member.role}`}
                                        fill
                                        quality={90}
                                        sizes="(max-width: 640px) 104px, 128px"
                                        className="object-cover object-top transition-[scale] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                                    />
                                </Descubre>
                                <div className="min-w-0">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="text-lg font-bold leading-tight text-white md:text-xl">{member.name}</h3>
                                            <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-amarillo">{member.role}</p>
                                        </div>
                                        {member.linkedin && (
                                            <a
                                                href={member.linkedin}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`LinkedIn de ${member.name} (abre en una pestaña nueva)`}
                                                className="-m-3 flex h-11 w-11 shrink-0 items-center justify-center text-white/60 transition-colors hover:text-amarillo"
                                            >
                                                <Linkedin size={18} aria-hidden="true" />
                                            </a>
                                        )}
                                    </div>
                                    <p className="mt-3 border-t border-white/10 pt-3 text-sm leading-relaxed text-white/65">{member.description}</p>
                                </div>
                            </Reveal>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
