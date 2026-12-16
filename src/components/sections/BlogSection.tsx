"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { posts } from "@/content/blog";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";

export default function BlogSection() {
    return (
        <section id="blog" className="relative bg-white section-spacing">
            <div className="wrapper">
                <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="inline-block bg-magenta px-3 py-1 font-heading text-xs font-bold uppercase tracking-[0.2em] text-white">Últimas noticias</p>
                        <h2 className="mt-5 uppercase text-azul-primary">Para continuar tu lectura</h2>
                    </div>
                    <p className="max-w-md text-azul-primary/70">
                        Nuestros artículos decodifican la comunicación, el diseño y lo digital para ayudarte a ver más claro.
                    </p>
                </Reveal>

                <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
                    {posts.slice(0, 3).map((post, i) => (
                        <motion.article
                            key={post.slug}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                            transition={{ duration: 0.8, delay: i * 0.1, ease: EASE_OUT }}
                        >
                            <Link href={`/blog/${post.slug}`} className="group block">
                                <div className="relative aspect-[4/3] overflow-hidden bg-azul-primary">
                                    <Image
                                        src={post.image}
                                        alt=""
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-amarillo transition-transform duration-500 group-hover:scale-x-100" />
                                </div>
                                <p className="mt-5 font-heading text-xs font-bold uppercase tracking-[0.16em] text-azul-primary/55">
                                    <time dateTime={post.isoDate}>{post.date}</time>
                                    <span className="mx-2" aria-hidden="true">/</span>
                                    <span className="text-magenta">{post.category}</span>
                                </p>
                                <h3 className="mt-3 text-2xl font-bold leading-tight text-azul-primary transition-colors group-hover:text-azul-electric">{post.title}</h3>
                                <span className="mt-4 inline-flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-widest text-azul-electric">
                                    Leer artículo
                                    <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </span>
                            </Link>
                        </motion.article>
                    ))}
                </div>

                <Reveal className="mt-14 text-center">
                    <Link href="/blog" className="inline-flex items-center gap-3 bg-azul-primary px-9 py-4 font-heading text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-azul-electric">
                        Visita nuestro Blog <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}
