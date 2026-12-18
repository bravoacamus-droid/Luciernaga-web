"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { Linkedin } from "lucide-react";
import { team } from "@/content/home";

const TOTAL = team.length;
const dos = (n: number) => String(n).padStart(2, "0");

// Efecto "Láminas" (Moxen): la foto cambia cortada en láminas verticales. Cada
// lámina sube a su turno empujando a la vieja y, por dentro, la foto se mueve
// a la mitad de velocidad (paralaje), así que parece que se descubre en vez de
// deslizarse; la nueva llega un poco acercada y se asienta. Al retroceder, el
// movimiento se invierte.
function creaLaminas(marco: HTMLElement, fotos: string[]) {
    const LAMINAS = 5; // en cuántas franjas se corta la foto
    const D = 950; // ms que tarda cada lámina
    const E = 70; // ms entre una lámina y la siguiente
    const EMPUJE = "cubic-bezier(.77, 0, .18, 1)"; // arranca con decisión y se posa lento

    let actual = 0;
    let capaActual: HTMLElement | null = null;
    let ocupado = false;
    let pendiente: number | null = null;
    let vivo = true;

    // Las fotos se cargan y decodifican antes de pintarse, para que ninguna
    // lámina suba vacía.
    const cargas: Promise<void>[] = [];
    const listas: boolean[] = [];
    function lista(i: number) {
        if (!cargas[i]) {
            const img = new Image();
            img.src = fotos[i];
            cargas[i] = img
                .decode()
                .catch(() => {})
                .then(() => {
                    listas[i] = true;
                });
        }
        return cargas[i];
    }
    const vecinas = (i: number) => {
        lista((i + 1) % fotos.length);
        lista((i - 1 + fotos.length) % fotos.length);
    };

    // Una capa: la foto i cortada en n láminas. Cada lámina recorta su franja;
    // dentro va la foto del ancho entero, corrida a su sitio.
    function capa(i: number) {
        const c = document.createElement("div");
        c.className = "lm-capa";
        const n = window.innerWidth < 600 ? 4 : LAMINAS;
        const W = marco.clientWidth;
        for (let k = 0; k < n; k++) {
            const l = document.createElement("div");
            const img = document.createElement("div");
            l.className = "lm-lamina";
            img.className = "lm-imagen";
            // un píxel de más a la derecha para que entre láminas no asome una raya
            l.style.left = `${(k * W) / n}px`;
            l.style.width = `${W / n + 1}px`;
            img.style.left = `${-(k * W) / n}px`;
            img.style.width = `${W}px`;
            img.style.backgroundImage = `url("${fotos[i]}")`;
            l.appendChild(img);
            c.appendChild(l);
        }
        return c;
    }

    function va(j: number) {
        if (!vivo || (j === actual && !ocupado)) return;
        if (ocupado) {
            pendiente = j;
            return;
        }
        // todavía sin primera foto: se anota cuál toca y aparecerá esa
        if (!capaActual) {
            actual = j;
            primera();
            return;
        }
        const sentido = j > actual ? 1 : -1;
        ocupado = true;
        if (!listas[j]) {
            lista(j).then(() => {
                ocupado = false;
                const p = pendiente ?? j;
                pendiente = null;
                va(p);
            });
            return;
        }
        const vieja = capaActual;
        const nueva = capa(j);
        marco.appendChild(nueva);
        const n = nueva.children.length;
        let ultima: Animation | null = null;
        for (let k = 0; k < n; k++) {
            // la ola empieza por el lado hacia el que se avanza
            const t: KeyframeAnimationOptions = { duration: D, delay: (sentido > 0 ? k : n - 1 - k) * E, easing: EMPUJE, fill: "both" };
            const ln = nueva.children[k] as HTMLElement;
            const lv = vieja.children[k] as HTMLElement | undefined;
            const a = ln.animate([{ transform: `translateY(${100 * sentido}%)` }, { transform: "none" }], t);
            // dentro, la foto llega también un poco acercada y se asienta
            (ln.firstChild as HTMLElement).animate([{ transform: `translateY(${-55 * sentido}%) scale(1.16)` }, { transform: "none" }], t);
            if (lv) {
                lv.animate([{ transform: "none" }, { transform: `translateY(${-100 * sentido}%)` }], t);
                (lv.firstChild as HTMLElement).animate([{ transform: "none" }, { transform: `translateY(${55 * sentido}%) scale(1.06)` }], t);
            }
            // la que termina última es la del otro extremo de la ola
            if (k === (sentido > 0 ? n - 1 : 0)) ultima = a;
        }
        // la vieja se apaga mientras se va (las fotos son recortes sin fondo: no lleva velo)
        vieja.animate([{ opacity: 1 }, { opacity: 0.35 }], { duration: D + n * E, easing: "ease-in", fill: "forwards" });
        actual = j;
        vecinas(j);
        if (!ultima) return;
        (ultima as Animation).onfinish = () => {
            vieja.remove();
            capaActual = nueva;
            // fuera las animaciones terminadas: la capa queda quieta y limpia
            nueva.querySelectorAll(".lm-lamina, .lm-imagen").forEach((el) => el.getAnimations().forEach((x) => x.cancel()));
            ocupado = false;
            if (pendiente !== null) {
                const p = pendiente;
                pendiente = null;
                if (p !== actual) va(p);
            }
        };
    }

    // la primera foto, sin transición, en cuanto está decodificada
    function primera() {
        const i = actual;
        lista(i).then(() => {
            if (!vivo || capaActual || i !== actual || !marco.clientWidth) return;
            capaActual = capa(i);
            marco.appendChild(capaActual);
            vecinas(i);
        });
    }
    primera();

    let espera = 0;
    const alRedimensionar = () => {
        window.clearTimeout(espera);
        espera = window.setTimeout(() => {
            if (ocupado || !marco.clientWidth) return;
            if (!capaActual) {
                primera();
                return;
            }
            const c = capa(actual);
            marco.replaceChild(c, capaActual);
            capaActual = c;
        }, 120);
    };
    window.addEventListener("resize", alRedimensionar);

    return {
        va,
        destruye() {
            vivo = false;
            window.clearTimeout(espera);
            window.removeEventListener("resize", alRedimensionar);
            marco.textContent = "";
        },
    };
}

// El bloque queda fijo y el propio scroll pasa de una persona a la siguiente:
// la foto cambia en láminas y el nombre entra letra a letra. Sin clics.
export default function EquipoLaminas() {
    const ref = useRef<HTMLDivElement>(null);
    const marcoRef = useRef<HTMLDivElement>(null);
    const rielRef = useRef<HTMLOListElement>(null);
    const pase = useRef<ReturnType<typeof creaLaminas> | null>(null);
    const [activo, setActivo] = useState(0);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

    useEffect(() => {
        if (!marcoRef.current) return;
        const p = creaLaminas(marcoRef.current, team.map((m) => m.image));
        pase.current = p;
        return () => {
            p.destruye();
            pase.current = null;
        };
    }, []);

    useMotionValueEvent(scrollYProgress, "change", (p) => {
        rielRef.current?.style.setProperty("--p", String(p * TOTAL));
        const i = Math.min(TOTAL - 1, Math.floor(p * TOTAL));
        if (i !== activo) {
            setActivo(i);
            pase.current?.va(i);
        }
    });

    return (
        <div ref={ref} className="equipo-pase relative" style={{ height: `${TOTAL * 60 + 100}svh` }}>
            <div className="sticky top-0 flex h-[100svh] flex-col justify-center gap-5 pb-5 pt-[calc(var(--header-height)+1rem)] lg:gap-10 lg:pb-8">
                <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-16">
                    {/* La foto, con el efecto de láminas */}
                    <div className="lg:col-span-5">
                        <div className="relative mx-auto h-[30svh] w-[24svh] lg:mr-0 lg:h-[min(62svh,580px)] lg:w-[min(49.6svh,464px)]">
                            <span aria-hidden="true" className="absolute -left-3 -top-3 h-16 w-16 border-l-2 border-t-2 border-amarillo lg:-left-4 lg:-top-4 lg:h-24 lg:w-24" />
                            <div ref={marcoRef} role="img" aria-label={`${team[activo].name}, ${team[activo].role}`} className="lm-marco" />
                        </div>
                    </div>

                    {/* Quién es quién: todas en el mismo sitio, se ve la activa */}
                    <ul className="grid lg:col-span-7">
                        {team.map((m, i) => {
                            const on = i === activo;
                            let k = 0;
                            return (
                                <li key={m.name} className={`equipo-ficha col-start-1 row-start-1 ${on ? "is-on" : "pointer-events-none"}`}>
                                    <p className="font-heading text-sm font-bold tabular-nums tracking-[0.16em] text-white/60">
                                        <span className="text-white">{dos(i + 1)}</span> / {dos(TOTAL)}
                                    </p>
                                    <h3 aria-label={m.name} className="mt-2 text-[clamp(1.75rem,4.6vw,4.25rem)] font-bold leading-[1.02] text-white lg:mt-4">
                                        {m.name.split(" ").map((palabra, w) => (
                                            <span key={w} aria-hidden="true" className="mr-[0.24em] inline-block whitespace-nowrap">
                                                {Array.from(palabra).map((ch, c) => (
                                                    <span key={c} className="equipo-ranura">
                                                        <span className="equipo-letra" style={{ "--k": k++ } as CSSProperties}>
                                                            {ch}
                                                        </span>
                                                    </span>
                                                ))}
                                            </span>
                                        ))}
                                    </h3>
                                    <div className="equipo-resto">
                                        <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-amarillo lg:mt-4 lg:text-sm">{m.role}</p>
                                        <span aria-hidden="true" className="mt-3 block h-[2px] w-14 bg-amarillo lg:mt-6" />
                                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 lg:mt-6 lg:text-lg">{m.description}</p>
                                        {m.linkedin && (
                                            <a
                                                href={m.linkedin}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                tabIndex={on ? 0 : -1}
                                                className="mt-3 inline-flex min-h-11 items-center gap-2.5 font-heading text-xs font-bold uppercase tracking-[0.14em] text-white/70 transition-colors hover:text-amarillo lg:mt-6"
                                            >
                                                <Linkedin size={16} aria-hidden="true" />
                                                LinkedIn
                                                <span className="sr-only">de {m.name} (abre en una pestaña nueva)</span>
                                            </a>
                                        )}
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* El riel: una raya por persona que se llena en amarillo con el scroll */}
                <ol ref={rielRef} aria-hidden="true" className="grid border-t border-white/20" style={{ gridTemplateColumns: `repeat(${TOTAL}, minmax(0, 1fr))` }}>
                    {team.map((m, i) => (
                        <li key={m.name} className="relative pt-3 lg:pt-4">
                            <span className="absolute inset-x-0 -top-px h-[2px] overflow-hidden">
                                <span className="block h-full origin-left bg-amarillo" style={{ scale: `clamp(0, calc(var(--p, 0) - ${i}), 1) 1` }} />
                            </span>
                            <span className={`block font-heading text-xs font-bold tabular-nums transition-colors duration-500 ${i === activo ? "text-amarillo" : "text-white/40"}`}>{dos(i + 1)}</span>
                            <span className={`mt-1 hidden truncate pr-3 text-sm font-semibold transition-colors duration-500 lg:block ${i === activo ? "text-white" : "text-white/50"}`}>{m.name}</span>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}
