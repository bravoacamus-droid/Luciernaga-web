import { consultorias } from "@/content/home";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ConsultoriasSection() {
    return (
        <section id="consultorias" className="bg-white section-spacing">
            <div className="wrapper">
                <SectionHeader label="Consultorías" title="Consultorías especializadas" />

                <div className="mt-14 grid grid-cols-1 border-l border-t border-azul-primary/10 md:grid-cols-2 lg:mt-20">
                    {consultorias.map((c, i) => (
                        <Reveal
                            key={c.title}
                            delay={(i % 2) * 0.08}
                            className="group flex flex-col border-b border-r border-azul-primary/10 p-8 transition-colors duration-500 hover:bg-[#F4F6F9] md:p-12"
                        >
                            <div className="flex items-center justify-between gap-4">
                                <span className="font-heading text-sm font-bold text-azul-primary/35">0{i + 1}</span>
                                <span className="text-xs font-bold uppercase tracking-[0.16em] text-azul-primary/55">{c.tag}</span>
                            </div>
                            <h3 className="mt-8 text-3xl font-bold text-azul-primary">{c.title}</h3>
                            <p className="mt-2 text-sm text-azul-primary/55">{c.target}</p>
                            <blockquote className="mt-8 border-l-2 border-amarillo pl-5 text-lg italic leading-relaxed text-azul-primary/85">{c.quote}</blockquote>
                            <p className="mt-6 leading-relaxed text-azul-primary/65">{c.desc}</p>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
