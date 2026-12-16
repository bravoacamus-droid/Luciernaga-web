import { methodSteps } from "@/content/home";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

export default function MetodoSection() {
    return (
        <section id="metodologia" className="bg-azul-primary section-spacing">
            <div className="wrapper">
                <SectionHeader
                    dark
                    label="Nuestro framework"
                    title="Método S.E.N.T.I.D.O."
                    intro="Framework de Posicionamiento Estratégico. Un proceso lineal y evolutivo."
                />

                <ol className="mt-16 grid grid-cols-1 border-t border-white/15 sm:grid-cols-2 lg:mt-20 lg:grid-cols-7">
                    {methodSteps.map((step, i) => (
                        <li key={step.char} className={`border-b border-white/15 lg:border-b-0 ${i > 0 ? "lg:border-l" : ""} ${i % 2 === 1 ? "sm:border-l lg:border-l" : ""}`}>
                            <Reveal delay={i * 0.06} className="group h-full py-8 sm:px-6 lg:px-5 lg:py-10 xl:px-6">
                                <span className="block font-heading text-5xl font-bold text-white transition-colors duration-500 group-hover:text-amarillo">{step.char}</span>
                                <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-white/45">Fase 0{i + 1}</p>
                                <h3 className="mt-2 text-xl font-bold text-white">{step.title}</h3>
                                <p className="mt-1 text-sm font-semibold text-amarillo/90">{step.subtitle}</p>
                                <p className="mt-4 text-sm leading-relaxed text-white/65">{step.text}</p>
                            </Reveal>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
