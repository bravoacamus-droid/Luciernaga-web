import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { courses } from "@/content/home";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

export default function CursosSection() {
    return (
        <section id="cursos" className="bg-white section-spacing">
            <div className="wrapper">
                <SectionHeader label="Formación" title="Cursos y talleres" />

                <ul className="mt-14 border-t border-azul-primary/10 lg:mt-20">
                    {courses.map((course, i) => (
                        <li key={course.id} className="border-b border-azul-primary/10">
                            <Reveal delay={i * 0.05} className="group grid grid-cols-[3.5rem_1fr] gap-x-5 gap-y-4 py-9 transition-colors duration-500 md:grid-cols-[4rem_14rem_1fr_auto] md:items-start md:gap-x-10">
                                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-azul-primary/10 bg-white p-2.5 md:h-16 md:w-16">
                                    <Image src={course.logo} alt="" width={48} height={48} className="h-auto w-full object-contain" />
                                </div>
                                <div className="col-start-2 md:col-start-auto">
                                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-azul-primary/55">{course.type}</p>
                                    {course.detail !== course.type && <p className="mt-1 font-heading text-lg font-bold text-azul-electric">{course.detail}</p>}
                                </div>
                                <div className="col-span-2 md:col-span-1">
                                    <h3 className="text-2xl font-bold text-azul-primary">{course.title}</h3>
                                    <p className="mt-3 max-w-2xl leading-relaxed text-azul-primary/65">{course.description}</p>
                                    <p className="mt-3 text-sm text-azul-primary/55">
                                        <span className="font-semibold text-azul-primary/75">Dirigido a:</span> {course.target}
                                    </p>
                                </div>
                                <a
                                    href="#contacto"
                                    className="col-span-2 inline-flex items-center gap-2 self-start font-heading text-sm font-bold uppercase tracking-widest text-azul-primary transition-colors hover:text-azul-electric md:col-span-1 md:pt-1"
                                >
                                    Saber más
                                    <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                                    <span className="sr-only">sobre {course.title}</span>
                                </a>
                            </Reveal>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
