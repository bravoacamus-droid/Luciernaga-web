"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Facebook, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { contact, navLinks, socials } from "@/content/site";
import { useIntroDone } from "@/components/ui/IntroLoader";

const socialIcons = { LinkedIn: Linkedin, Facebook, Instagram };
const EASE = [0.16, 1, 0.3, 1] as const;

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const introDone = useIntroDone();
    const pathname = usePathname();
    // Fuera de la home (p. ej. /blog, fondo blanco) el navbar siempre lleva fondo
    const solid = isScrolled || isOpen || pathname !== "/";
    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
        document.documentElement.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => {
            document.documentElement.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [isOpen]);

    return (
        <>
            <header
                id="main-navbar"
                className={`fixed top-0 left-0 right-0 z-50 border-b safe-top transition-[background-color,border-color,padding] duration-300 ${
                    solid ? "bg-bg-dark/85 backdrop-blur-md border-white/10 py-3" : "bg-transparent border-transparent py-5"
                }`}
            >
                <div className="wrapper flex items-center justify-between relative safe-x">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="group z-50 flex flex-col gap-1.5 bg-azul-primary p-3 border border-white/20 transition-colors hover:bg-[#034482]"
                        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                        aria-expanded={isOpen}
                        aria-controls="menu-principal"
                    >
                        <span className={`h-[2px] w-7 bg-white transition-transform duration-300 group-hover:bg-amarillo ${isOpen ? "translate-y-[8px] rotate-45" : ""}`} />
                        <span className={`h-[2px] w-7 bg-white transition-opacity duration-300 group-hover:bg-amarillo ${isOpen ? "opacity-0" : ""}`} />
                        <span className={`h-[2px] w-7 bg-white transition-transform duration-300 group-hover:bg-amarillo ${isOpen ? "-translate-y-[8px] -rotate-45" : ""}`} />
                    </button>

                    <Link
                        href="/"
                        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 transition-opacity duration-500 ${introDone ? "opacity-100" : "opacity-0"}`}
                    >
                        <Image src="/logo1.png" alt="Luciérnaga, ir al inicio" width={150} height={36} className="h-auto w-32 md:w-[150px]" priority />
                    </Link>

                    <Link
                        href="/#contacto"
                        onClick={() => setIsOpen(false)}
                        className="hidden lg:inline-flex font-heading text-xs font-bold uppercase tracking-widest border border-white/20 px-6 py-3 transition-colors hover:bg-amarillo hover:border-amarillo hover:text-black"
                    >
                        Hablemos
                    </Link>
                </div>

                {/* Progreso de lectura: la "luz" que avanza con la página */}
                <motion.div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-amarillo shadow-[0_0_12px_rgba(255,237,0,0.7)]"
                    style={{ scaleX: progress }}
                />
            </header>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="menu-principal"
                        initial={{ clipPath: "circle(0% at 40px 40px)" }}
                        animate={{ clipPath: "circle(150% at 40px 40px)" }}
                        exit={{ clipPath: "circle(0% at 40px 40px)" }}
                        transition={{ duration: 0.7, ease: EASE }}
                        className="fixed inset-0 z-40 overflow-y-auto bg-azul-primary"
                    >
                        {/* Resplandor de fondo (fijo, no agrega scroll) */}
                        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
                            <div className="absolute -bottom-40 -right-40 h-[520px] w-[520px] rounded-full bg-azul-electric/50 blur-[140px]" />
                            <div className="absolute left-1/3 top-1/4 h-[260px] w-[260px] rounded-full bg-amarillo/10 blur-[120px]" />
                        </div>

                        <div className="wrapper relative grid min-h-full grid-cols-1 gap-12 pb-12 pt-28 lg:grid-cols-12 lg:gap-16 lg:pt-32">
                            <nav aria-label="Principal" className="lg:col-span-8">
                                <ol className="grid grid-cols-1 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-5 sm:gap-x-10">
                                    {navLinks.map((link, i) => (
                                        <li key={link.href} className="overflow-hidden border-b border-white/10">
                                            <motion.a
                                                href={link.href}
                                                onClick={() => setIsOpen(false)}
                                                initial={{ y: "100%" }}
                                                animate={{ y: "0%" }}
                                                transition={{ delay: 0.2 + i * 0.04, duration: 0.6, ease: EASE }}
                                                className="group flex items-baseline gap-4 py-3 lg:py-[clamp(0.6rem,1.6vh,1.1rem)]"
                                            >
                                                <span className="font-heading text-xs font-bold tabular-nums text-amarillo/70">{String(i + 1).padStart(2, "0")}</span>
                                                <span className="font-heading text-[clamp(1.6rem,4.2vh,2.6rem)] font-extrabold uppercase leading-none tracking-tight text-white transition-[color,transform] duration-300 group-hover:translate-x-2 group-hover:text-amarillo">
                                                    {link.label}
                                                </span>
                                            </motion.a>
                                        </li>
                                    ))}
                                </ol>
                            </nav>

                            <motion.aside
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.45, duration: 0.6, ease: EASE }}
                                className="flex flex-col gap-10 lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-12"
                            >
                                <div>
                                    <div className="h-1 w-12 bg-amarillo" />
                                    <p className="mt-6 text-2xl font-light leading-snug text-white">
                                        &ldquo;Iluminamos el camino hacia la <span className="font-bold text-amarillo">excelencia empresarial</span> con estrategias que transforman.&rdquo;
                                    </p>
                                </div>

                                <ul className="space-y-3 text-sm">
                                    <li>
                                        <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 text-white/80 hover:text-amarillo">
                                            <Mail size={16} aria-hidden="true" /> {contact.email}
                                        </a>
                                    </li>
                                    <li>
                                        <a href={contact.phoneHref} className="inline-flex items-center gap-3 text-white/80 hover:text-amarillo">
                                            <Phone size={16} aria-hidden="true" /> {contact.phone}
                                        </a>
                                    </li>
                                </ul>

                                <div>
                                    <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-white/50">Síguenos</p>
                                    <div className="mt-4 flex gap-3">
                                        {socials.map((s) => {
                                            const Icon = socialIcons[s.name];
                                            return (
                                                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}
                                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-amarillo hover:bg-amarillo hover:text-azul-primary">
                                                    <Icon size={18} aria-hidden="true" />
                                                </a>
                                            );
                                        })}
                                    </div>
                                </div>

                                <Link href="/#contacto" onClick={() => setIsOpen(false)} className="btn-primary self-start">
                                    Hablemos
                                </Link>
                                <p className="text-xs text-white/40">© 2026 Luciérnaga Comunicaciones.</p>
                            </motion.aside>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
