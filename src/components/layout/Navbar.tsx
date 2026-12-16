"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, ArrowUpRight } from "lucide-react";
import { navLinks, socials } from "@/content/site";
import { useIntroDone } from "@/components/ui/IntroLoader";

const socialIcons = { LinkedIn: Linkedin, Facebook, Instagram };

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
                    solid
                        ? "bg-bg-dark/85 backdrop-blur-md border-white/10 py-3"
                        : "bg-transparent border-transparent py-5"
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
                        initial={{ clipPath: "inset(0 0 100% 0)" }}
                        animate={{ clipPath: "inset(0 0 0% 0)" }}
                        exit={{ clipPath: "inset(0 0 100% 0)" }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed inset-0 z-40 bg-azul-primary flex items-center justify-center p-6 pt-24 lg:p-20 overflow-y-auto"
                    >
                        <div className="w-full h-full max-w-screen-2xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
                            <div className="hidden lg:flex lg:col-span-5 flex-col justify-between h-full border-r border-white/10 pr-12">
                                <div className="space-y-6 pt-20">
                                    <p className="text-white/50 text-sm font-bold uppercase tracking-widest">Síguenos</p>
                                    <div className="flex gap-4">
                                        {socials.map((s) => {
                                            const Icon = socialIcons[s.name];
                                            return (
                                                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}
                                                    className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white transition-colors duration-300 hover:bg-amarillo hover:text-azul-primary hover:border-amarillo">
                                                    <Icon size={20} aria-hidden="true" />
                                                </a>
                                            );
                                        })}
                                    </div>
                                </div>
                                <div className="pb-10">
                                    <div className="w-12 h-1 bg-amarillo mb-6" />
                                    <p className="text-3xl font-light text-white leading-tight">
                                        &ldquo;Iluminamos el camino hacia la <span className="font-bold text-amarillo">excelencia empresarial</span> con estrategias que transforman.&rdquo;
                                    </p>
                                    <p className="text-white/40 text-sm mt-4">© 2026 Luciérnaga Comunicaciones.</p>
                                </div>
                            </div>

                            <nav className="lg:col-span-7 flex flex-col justify-center" aria-label="Principal">
                                {navLinks.map((link, i) => (
                                    <motion.a
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        initial={{ y: 30, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.15 + i * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                        className="group flex items-center justify-between border-b border-white/10 py-3 lg:py-3.5 transition-colors hover:border-amarillo"
                                    >
                                        <span className="font-heading text-3xl lg:text-5xl font-bold uppercase tracking-tight text-white transition-colors group-hover:text-amarillo">
                                            {link.label}
                                        </span>
                                        <ArrowUpRight aria-hidden="true" className="text-white/20 transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:text-amarillo" size={30} />
                                    </motion.a>
                                ))}
                                <div className="lg:hidden mt-10 flex gap-4 justify-center">
                                    {socials.map((s) => {
                                        const Icon = socialIcons[s.name];
                                        return (
                                            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}
                                                className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white">
                                                <Icon size={18} aria-hidden="true" />
                                            </a>
                                        );
                                    })}
                                </div>
                            </nav>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
