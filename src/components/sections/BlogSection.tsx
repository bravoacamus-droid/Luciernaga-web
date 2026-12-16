"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { posts } from "@/content/blog";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";

const titleWords = ["Para", "continuar", "tu", "lectura"];

function PostCard({ post, index, progress }: { post: (typeof posts)[number]; index: number; progress: MotionValue<number> }) {
    // Profundidad: cada tarjeta se desplaza a distinta velocidad con el scroll
    const y = useTransform(progress, [0, 1], [index * 70, -index * 30]);

    return (
        <motion.article style={{ y }}>
            <Link href={`/blog/${post.slug}`} className="group block">
                <motion.div
                    className="relative aspect-[4/3] overflow-hidden bg-azul-primary"
                    initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                    whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
                    viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                    transition={{ duration: 1.1, delay: index * 0.15, ease: EASE_OUT }}
                >
                    <motion.div
                        className="absolute inset-0"
                        initial={{ scale: 1.25 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                        transition={{ duration: 1.6, delay: index * 0.15, ease: EASE_OUT }}
                    >
                        <Image src={post.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </motion.div>
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-amarillo transition-transform duration-500 group-hover:scale-x-100" />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                    transition={{ duration: 0.8, delay: 0.3 + index * 0.15, ease: EASE_OUT }}
                >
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
                </motion.div>
            </Link>
        </motion.article>
    );
}

export default function BlogSection() {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

    return (
        <section ref={ref} id="blog" className="relative overflow-hidden bg-white section-spacing">
            <div className="wrapper">
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                        <Reveal>
                            <p className="inline-block bg-magenta px-3 py-1 font-heading text-xs font-bold uppercase tracking-[0.2em] text-white">Últimas noticias</p>
                        </Reveal>
                        {/* El título aparece palabra por palabra */}
                        <h2 className="mt-5 uppercase text-azul-primary" aria-label="Para continuar tu lectura">
                            {titleWords.map((word, i) => (
                                <span key={word} aria-hidden="true" className="mr-[0.25em] inline-block overflow-hidden pb-[0.08em] align-bottom">
                                    <motion.span
                                        className="inline-block"
                                        initial={{ y: "110%" }}
                                        whileInView={{ y: "0%" }}
                                        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                                        transition={{ duration: 0.8, delay: i * 0.09, ease: EASE_OUT }}
                                    >
                                        {word}
                                    </motion.span>
                                </span>
                            ))}
                        </h2>
                    </div>
                    <Reveal delay={0.3}>
                        <p className="max-w-md text-azul-primary/70">Nuestros artículos decodifican la comunicación, el diseño y lo digital para ayudarte a ver más claro.</p>
                    </Reveal>
                </div>

                <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
                    {posts.slice(0, 3).map((post, i) => (
                        <PostCard key={post.slug} post={post} index={i} progress={scrollYProgress} />
                    ))}
                </div>

                <Reveal className="mt-20 text-center">
                    <Link
                        href="/blog"
                        className="group inline-flex items-center gap-3 bg-azul-primary px-9 py-4 font-heading text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-azul-electric"
                    >
                        Visita nuestro Blog <ArrowUpRight size={18} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}
