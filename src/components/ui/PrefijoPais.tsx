"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

const PAISES = [
    { code: "+51", iso: "PE", name: "Perú" },
    { code: "+54", iso: "AR", name: "Argentina" },
    { code: "+591", iso: "BO", name: "Bolivia" },
    { code: "+55", iso: "BR", name: "Brasil" },
    { code: "+56", iso: "CL", name: "Chile" },
    { code: "+57", iso: "CO", name: "Colombia" },
    { code: "+593", iso: "EC", name: "Ecuador" },
    { code: "+52", iso: "MX", name: "México" },
    { code: "+595", iso: "PY", name: "Paraguay" },
    { code: "+598", iso: "UY", name: "Uruguay" },
    { code: "+58", iso: "VE", name: "Venezuela" },
    { code: "+34", iso: "ES", name: "España" },
];

// Selector de código de país con el estilo de la marca (el <select> nativo se
// veía con fondo negro y texto ilegible en Windows). Teclado: flechas, Enter,
// Esc, Inicio/Fin y una letra para saltar al país.
export default function PrefijoPais({ name, className = "" }: { name: string; className?: string }) {
    // Id fijo (hay un solo selector): useId generaba ids distintos en servidor y cliente
    const listId = "prefijo-pais-lista";
    const boxRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const [sel, setSel] = useState(0);
    const [open, setOpen] = useState(false);
    const [act, setAct] = useState(0);
    const p = PAISES[sel];

    useEffect(() => {
        if (!open) return;
        const onDown = (e: PointerEvent) => !boxRef.current?.contains(e.target as Node) && setOpen(false);
        document.addEventListener("pointerdown", onDown);
        return () => document.removeEventListener("pointerdown", onDown);
    }, [open]);

    useEffect(() => {
        if (open) listRef.current?.querySelector<HTMLElement>(`[data-i="${act}"]`)?.scrollIntoView({ block: "nearest" });
    }, [open, act]);

    const abrir = () => {
        setAct(sel);
        setOpen(true);
    };
    const elegir = (i: number) => {
        setSel(i);
        setOpen(false);
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
        const letra = /^[a-záéíóúñ]$/i.test(e.key) ? PAISES.findIndex((c) => c.name.toLowerCase().startsWith(e.key.toLowerCase())) : -1;
        if (!open) {
            if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
                e.preventDefault();
                abrir();
            } else if (letra >= 0) {
                // Con la lista cerrada, una letra elige directamente el país
                setSel(letra);
            }
            return;
        }
        if (e.key === "Escape") {
            e.preventDefault();
            setOpen(false);
        } else if (e.key === "Tab") {
            // Tab confirma la opción resaltada (patrón estándar de combobox)
            elegir(act);
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            setAct((a) => Math.min(PAISES.length - 1, a + 1));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setAct((a) => Math.max(0, a - 1));
        } else if (e.key === "Home" || e.key === "End") {
            e.preventDefault();
            setAct(e.key === "Home" ? 0 : PAISES.length - 1);
        } else if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            elegir(act);
        } else if (letra >= 0) {
            setAct(letra);
        }
    };

    return (
        <div ref={boxRef} className={`relative ${className}`}>
            <input type="hidden" name={name} value={p.code} />
            <button
                type="button"
                role="combobox"
                aria-label={`Código de país: ${p.name} ${p.code}`}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={listId}
                aria-activedescendant={open ? `${listId}-${act}` : undefined}
                onClick={() => (open ? setOpen(false) : abrir())}
                onKeyDown={onKeyDown}
                className={`flex h-full w-full items-center gap-2 border bg-white/[0.06] px-3 py-3.5 text-left text-white outline-none transition-[border-color,background-color,box-shadow] duration-300 hover:border-white/30 focus-visible:border-amarillo focus-visible:shadow-[0_0_0_4px_rgba(255,237,0,0.12)] ${
                    open ? "border-amarillo bg-white/[0.09]" : "border-white/15"
                }`}
            >
                <span className="text-[10px] font-bold tracking-[0.12em] text-amarillo">{p.iso}</span>
                <span className="font-medium tabular-nums">{p.code}</span>
                <ChevronDown size={15} aria-hidden="true" className={`ml-auto shrink-0 text-white/60 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
                {open && (
                    <motion.ul
                        ref={listRef}
                        id={listId}
                        role="listbox"
                        aria-label="Código de país"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        data-lenis-prevent
                        className="absolute left-0 top-[calc(100%+6px)] z-30 max-h-72 w-64 overflow-y-auto border-t-2 border-amarillo bg-white py-1.5 shadow-[0_24px_50px_-20px_rgba(1,11,20,0.6)]"
                    >
                        {PAISES.map((c, i) => (
                            <li
                                key={c.code + c.iso}
                                id={`${listId}-${i}`}
                                data-i={i}
                                role="option"
                                aria-selected={i === sel}
                                onPointerEnter={() => setAct(i)}
                                onClick={() => elegir(i)}
                                className={`flex cursor-pointer items-center gap-3 px-4 py-3 text-sm transition-colors ${i === act ? "bg-[#F4F6F9]" : ""}`}
                            >
                                <span className="w-6 text-[10px] font-bold tracking-[0.12em] text-azul-primary/70">{c.iso}</span>
                                <span className={`flex-1 ${i === sel ? "font-bold text-azul-primary" : "text-azul-primary/85"}`}>{c.name}</span>
                                <span className="tabular-nums text-azul-primary/70">{c.code}</span>
                                <span className={`flex h-4 w-4 items-center justify-center ${i === sel ? "bg-amarillo text-azul-primary" : ""}`}>
                                    {i === sel && <Check size={11} strokeWidth={3} aria-hidden="true" />}
                                </span>
                            </li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
        </div>
    );
}
