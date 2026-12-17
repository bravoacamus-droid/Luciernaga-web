import { areas } from "@/content/home";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import LogoVideo from "@/components/ui/LogoVideo";
import TextoScroll from "@/components/ui/TextoScroll";

export default function AboutSection() {
    return (
        <section id="nosotros" className="bg-white section-spacing">
            <div className="wrapper">
                <SectionHeader
                    label="Quiénes somos"
                    title="Luciérnaga es una consultora que acompaña a líderes, empresas y organizaciones a posicionarse, crecer y evolucionar en el ecosistema digital."
                    intro="Con un enfoque cercano y profesional, integramos comunicación, marketing y tecnología."
                    aside={<LogoVideo className="mt-10 max-w-[420px] lg:mt-12 lg:pr-6" />}
                >
                    <Reveal delay={0.45} className="mt-12 lg:mt-14">
                        <blockquote className="border-l-2 border-amarillo pl-6">
                            <TextoScroll
                                className="text-xl leading-relaxed text-azul-primary md:text-2xl"
                                text="“Hoy no basta con tener un buen producto o un cargo importante. Si tu marca no se comunica con estrategia, no conecta digitalmente y no evoluciona con inteligencia, pierde relevancia en un mercado que avanza más rápido que nunca.”"
                            />
                        </blockquote>
                    </Reveal>
                </SectionHeader>

                <div className="mt-20 grid grid-cols-1 border-t border-azul-primary/10 lg:grid-cols-3 lg:mt-24">
                    {areas.map((area, i) => (
                        <Reveal
                            key={area.title}
                            delay={i * 0.08}
                            className={`py-10 lg:px-8 ${i > 0 ? "border-t border-azul-primary/10 lg:border-l lg:border-t-0" : "lg:pl-0"} ${i === areas.length - 1 ? "lg:pr-0" : ""}`}
                        >
                            <span aria-hidden="true" className="block h-1 w-8" style={{ backgroundColor: area.color }} />
                            <h3 className="mt-6 text-2xl font-bold text-azul-primary">{area.title}</h3>
                            <p className="mt-1 text-sm font-semibold text-azul-primary/70">{area.enfoque}</p>
                            <dl className="mt-6 space-y-4 text-[15px] leading-relaxed">
                                <div>
                                    <dt className="text-xs font-bold uppercase tracking-[0.16em] text-azul-primary/70">Qué hacemos</dt>
                                    <dd className="mt-1 text-azul-primary/80">{area.queHace}</dd>
                                </div>
                                <div>
                                    <dt className="text-xs font-bold uppercase tracking-[0.16em] text-azul-primary/70">Incluye</dt>
                                    <dd className="mt-1 text-azul-primary/80">{area.incluye}</dd>
                                </div>
                            </dl>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
