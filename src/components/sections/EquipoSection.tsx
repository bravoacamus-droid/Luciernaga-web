import Image from "next/image";
import { Linkedin } from "lucide-react";
import { team } from "@/content/home";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

export default function EquipoSection() {
    return (
        <section id="equipo" className="bg-[#F4F6F9] section-spacing">
            <div className="wrapper">
                <SectionHeader
                    label="Mentes maestras"
                    title="Define, potencia y genera resultados en cada nivel."
                    intro={
                        <>
                            Somos líderes: un equipo multidisciplinario que transforma visiones en resultados. <span className="font-semibold text-azul-primary">Estrategia · Creatividad · Tecnología.</span>
                        </>
                    }
                />

                <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:gap-x-8 lg:mt-20 lg:grid-cols-3">
                    {team.map((member, i) => (
                        <li key={member.name}>
                            <Reveal delay={(i % 3) * 0.08} className="group">
                                <div className="relative aspect-[4/5] overflow-hidden bg-[linear-gradient(180deg,#e6ebf2,#d3dbe6)]">
                                    <Image
                                        src={member.image}
                                        alt={`${member.name}, ${member.role}`}
                                        fill
                                        quality={90}
                                        sizes="(max-width: 1024px) 50vw, 440px"
                                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                    />
                                </div>
                                <div className="mt-5 flex items-start justify-between gap-3 border-t border-azul-primary/10 pt-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-azul-primary md:text-xl">{member.name}</h3>
                                        <p className="mt-0.5 text-sm font-semibold text-azul-primary/55">{member.role}</p>
                                    </div>
                                    {member.linkedin && (
                                        <a
                                            href={member.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`LinkedIn de ${member.name} (abre en una pestaña nueva)`}
                                            className="text-azul-primary/50 transition-colors hover:text-azul-electric"
                                        >
                                            <Linkedin size={18} aria-hidden="true" />
                                        </a>
                                    )}
                                </div>
                                <p className="mt-3 text-sm leading-relaxed text-azul-primary/65">{member.description}</p>
                            </Reveal>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
