"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { contact, navLinks } from "@/content/site";
import { useIntroDone } from "@/components/ui/IntroLoader";

// Enlaces visibles en escritorio (el menú móvil muestra todos)
const desktopLinks = navLinks.filter((l) => !["/#inicio", "/#contacto", "/#proyectos"].includes(l.href));

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const introDone = useIntroDone();
    const pathname = usePathname();
    // Claro (fondo blanco) al bajar o fuera de la home; transparente sobre el Hero
    const light = (isScrolled || pathname !== "/") && !isOpen;

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 40);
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
                className={`fixed inset-x-0 top-0 z-50 safe-top transition-[background-color,box-shadow,padding] duration-500 ${
                    light ? "bg-white/95 py-3 shadow-[0_1px_0_rgba(2,53,102,0.08)] backdrop-blur-md" : "bg-transparent py-6"
                } ${introDone ? "opacity-100" : "opacity-0"}`}
            >
                <div className="wrapper flex items-center justify-between gap-8 safe-x">
                    <Link href="/" className="relative z-50 shrink-0" aria-label="Luciérnaga, ir al inicio">
                        <Image src={light ? "/logo2.png" : "/logo1.png"} alt="Luciérnaga" width={150} height={36} priority className="h-auto w-32 md:w-[150px]" />
                    </Link>

                    <nav aria-label="Principal" className="hidden xl:block">
                        <ul className="flex items-center gap-8">
                            {desktopLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className={`relative py-1 text-sm font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                                            light ? "text-azul-primary/80 hover:text-azul-primary" : "text-white/80 hover:text-white"
                                        }`}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="flex items-center gap-3">
                        <Link
                            href="/#contacto"
                            className={`hidden px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-widest transition-colors sm:inline-flex ${
                                light ? "bg-azul-primary text-white hover:bg-azul-electric" : "bg-amarillo text-black hover:bg-white"
                            }`}
                        >
                            Hablemos
                        </Link>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5 xl:hidden"
                            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                            aria-expanded={isOpen}
                            aria-controls="menu-principal"
                        >
                            {[0, 1].map((i) => (
                                <span
                                    key={i}
                                    className={`h-[2px] w-6 transition-all duration-300 ${light ? "bg-azul-primary" : "bg-white"} ${
                                        isOpen ? (i === 0 ? "translate-y-[4px] rotate-45" : "-translate-y-[4px] -rotate-45") : ""
                                    }`}
                                />
                            ))}
                        </button>
                    </div>
                </div>
            </header>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="menu-principal"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-40 overflow-y-auto bg-azul-primary xl:hidden"
                    >
                        <nav aria-label="Menú" className="wrapper flex min-h-full flex-col pb-10 pt-28">
                            <ul className="border-t border-white/10">
                                {navLinks.map((link, i) => (
                                    <motion.li
                                        key={link.href}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.05 + i * 0.03, duration: 0.4 }}
                                        className="border-b border-white/10"
                                    >
                                        <a href={link.href} onClick={() => setIsOpen(false)} className="block py-3.5 font-heading text-2xl font-bold text-white">
                                            {link.label}
                                        </a>
                                    </motion.li>
                                ))}
                            </ul>
                            <div className="mt-auto space-y-1 pt-10 text-sm text-white/70">
                                <a href={`mailto:${contact.email}`} className="block">{contact.email}</a>
                                <a href={contact.phoneHref} className="block">{contact.phone}</a>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
