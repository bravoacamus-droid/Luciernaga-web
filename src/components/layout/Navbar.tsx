"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { contact, navLinks } from "@/content/site";
import { useIntroDone } from "@/components/ui/IntroLoader";
import { startScroll, stopScroll } from "@/components/providers/LenisProvider";

// Enlaces visibles en escritorio (el menú móvil muestra todos)
const desktopLinks = navLinks.filter((l) => !["/#inicio", "/#contacto", "/#proyectos"].includes(l.href));

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState("");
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

    // Marca en el menú la sección que se está leyendo
    useEffect(() => {
        if (pathname !== "/") return;
        // Se observan todas las secciones; las que no están en el menú (Inicio,
        // Experiencia, Contacto) dejan el menú sin marcar.
        const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: "-45% 0px -50% 0px" }
        );
        sections.forEach((s) => io.observe(s));
        return () => io.disconnect();
    }, [pathname]);

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
        document.documentElement.style.overflow = "hidden";
        stopScroll();
        // El resto de la página queda inactivo mientras el menú está abierto
        const fondo = document.querySelectorAll<HTMLElement>("main, footer");
        fondo.forEach((el) => (el.inert = true));
        const toggle = document.querySelector<HTMLElement>('[aria-controls="menu-principal"]');
        requestAnimationFrame(() => document.querySelector<HTMLElement>("#menu-principal a")?.focus());
        window.addEventListener("keydown", onKey);
        return () => {
            document.documentElement.style.overflow = "";
            startScroll();
            fondo.forEach((el) => (el.inert = false));
            toggle?.focus({ preventScroll: true });
            window.removeEventListener("keydown", onKey);
        };
    }, [isOpen]);

    return (
        <>
            <header
                id="main-navbar"
                className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,opacity] duration-500 ${
                    light ? "bg-white/90 shadow-[0_1px_0_rgba(2,53,102,0.08),0_12px_32px_-24px_rgba(2,53,102,0.35)] backdrop-blur-xl" : "bg-transparent"
                } ${introDone ? "opacity-100" : "opacity-0"}`}
            >
                <div
                    className={`wrapper flex items-center justify-between gap-8 transition-[padding] duration-500 ${
                        light ? "pb-3.5 pt-[calc(0.875rem+env(safe-area-inset-top))]" : "pb-6 pt-[calc(1.75rem+env(safe-area-inset-top))] md:pt-[calc(2.25rem+env(safe-area-inset-top))]"
                    }`}
                >
                    <Link href="/" className="relative z-50 shrink-0" aria-label="Luciérnaga, ir al inicio">
                        <Image
                            src={light ? "/logo2.png" : "/logo1.png"}
                            alt="Luciérnaga"
                            width={150}
                            height={36}
                            priority
                            className={`h-auto transition-[width] duration-500 ${light ? "w-32 md:w-[140px]" : "w-36 md:w-[164px]"}`}
                        />
                    </Link>

                    <nav aria-label="Principal" className="hidden min-[1360px]:block">
                        <ul className="flex items-center gap-7 2xl:gap-9">
                            {desktopLinks.map((link) => {
                                const on = active === link.href.slice(2);
                                return (
                                    <li key={link.href}>
                                        <a
                                            href={link.href}
                                            aria-current={on ? "location" : undefined}
                                            className={`relative block py-2 font-heading text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:bg-amarillo after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:scale-x-100 ${
                                                on ? "after:scale-x-100" : "after:scale-x-0"
                                            } ${
                                                light
                                                    ? on ? "text-azul-primary" : "text-azul-primary/70 hover:text-azul-primary"
                                                    : on ? "text-white" : "text-white/65 hover:text-white"
                                            }`}
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    <div className="flex items-center gap-3">
                        <Link
                            href="/#contacto"
                            className={`group hidden items-center gap-2.5 px-6 py-3 font-heading text-xs font-bold uppercase tracking-[0.16em] transition-colors duration-300 sm:inline-flex ${
                                light ? "bg-azul-primary text-white hover:bg-azul-electric" : "bg-amarillo text-black hover:bg-white"
                            }`}
                        >
                            Hablemos
                            <ArrowUpRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5 min-[1360px]:hidden"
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
                {/* Línea fina editorial sobre el Hero */}
                <div aria-hidden="true" className={`wrapper transition-opacity duration-500 ${light ? "opacity-0" : "opacity-100"}`}>
                    <div className="h-px bg-white/15" />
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
                        data-lenis-prevent
                        className="fixed inset-0 z-[45] overflow-y-auto overscroll-contain bg-azul-primary min-[1360px]:hidden"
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
