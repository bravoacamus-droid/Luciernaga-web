import AreasLista from "./AreasLista";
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

                <AreasLista />
            </div>
        </section>
    );
}
