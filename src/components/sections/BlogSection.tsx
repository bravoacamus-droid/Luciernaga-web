import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { posts } from "@/content/blog";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

export default function BlogSection() {
    return (
        <section id="blog" className="bg-[#F4F6F9] section-spacing">
            <div className="wrapper">
                <SectionHeader
                    label="Últimas noticias"
                    title="Para continuar tu lectura"
                    intro="Nuestros artículos decodifican la comunicación, el diseño y lo digital para ayudarte a ver más claro."
                />

                <ul className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3 lg:mt-20">
                    {posts.slice(0, 3).map((post, i) => (
                        <li key={post.slug}>
                            <Reveal delay={i * 0.08}>
                                <Link href={`/blog/${post.slug}`} className="group block">
                                    <div className="relative aspect-[3/2] overflow-hidden bg-azul-primary/5">
                                        <Image
                                            src={post.image}
                                            alt=""
                                            fill
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                        />
                                    </div>
                                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-azul-primary/50">
                                        <time dateTime={post.isoDate}>{post.date}</time>
                                        <span className="mx-2" aria-hidden="true">·</span>
                                        <span>{post.category}</span>
                                    </p>
                                    <h3 className="mt-3 text-xl font-bold leading-snug text-azul-primary transition-colors group-hover:text-azul-electric">{post.title}</h3>
                                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-azul-primary">
                                        Leer artículo <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                                    </span>
                                </Link>
                            </Reveal>
                        </li>
                    ))}
                </ul>

                <Reveal className="mt-14">
                    <Link href="/blog" className="btn-dark">Visita nuestro Blog</Link>
                </Reveal>
            </div>
        </section>
    );
}
