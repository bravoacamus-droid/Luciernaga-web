"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { projectImages } from "@/content/home";

// Efecto "Túnel" (Moxen) llevado al scroll de la página: las fotos flotan a
// los lados de un pasillo y la cámara avanza hacia el fondo a medida que se
// baja. Salen de la niebla, crecen, pasan a tu lado y se apagan; las que
// quedan atrás vuelven a aparecer al fondo. La escena queda fija mientras
// dura el recorrido, hay un paseo lento propio y el cursor inclina la mirada.
const DERIVA = 26; // px/s del paseo lento
const INCLINA = 4; // grados que la mirada sigue al cursor
const SEMILLA = 9; // el reparto de las fotos a los lados

function azar(sem: number) {
    return () => {
        sem = (sem + 0x6d2b79f5) | 0;
        let t = Math.imul(sem ^ (sem >>> 15), 1 | sem);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
const suave = (a: number, b: number, t: number) => {
    t = Math.max(0, Math.min(1, (t - a) / (b - a)));
    return t * t * (3 - 2 * t);
};
const mod = (a: number, n: number) => ((a % n) + n) % n;
const dos = (n: number) => String(n).padStart(2, "0");

export default function TunelProyectos() {
    const tramoRef = useRef<HTMLDivElement>(null);
    const escenaRef = useRef<HTMLDivElement>(null);
    const mundoRef = useRef<HTMLDivElement>(null);
    const numRef = useRef<HTMLSpanElement>(null);
    const medidorRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const tramo = tramoRef.current;
        const escena = escenaRef.current;
        const mundo = mundoRef.current;
        if (!tramo || !escena || !mundo) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const css = getComputedStyle(escena);
        const fotos = Array.from(mundo.children).map((el, i) => ({
            el: el as HTMLElement,
            i,
            n: Number((el as HTMLElement).dataset.n) || 0,
            z0: 0,
            x: 0,
            y: 0,
            w: 0,
            h: 0,
            giro: 0,
            lado: i % 2 ? 1 : -1,
        }));
        const N = fotos.length;
        let P = 420;
        let LARGO = N * P;
        let FRENTE = 700;
        let H = 0;

        // El reparto: a izquierda y derecha por turnos, a distinta altura y
        // separación del centro. Siempre igual (semilla).
        function reparte() {
            if (!escena) return;
            const r = azar(SEMILLA);
            const W = escena.clientWidth;
            H = escena.clientHeight;
            P = parseFloat(css.getPropertyValue("--tunel-paso")) || 420;
            LARGO = N * P;
            FRENTE = (parseFloat(css.getPropertyValue("--tunel-perspectiva")) || 900) * 0.78;
            fotos.forEach((f) => {
                f.z0 = -f.i * P;
                f.x = f.lado * (W * 0.17 + r() * W * 0.08);
                f.y = (r() - 0.5) * H * 0.46;
                f.giro = -f.lado * (6 + r() * 8); // miran un poco hacia el centro del pasillo
                f.w = f.el.offsetWidth;
                f.h = f.el.offsetHeight;
            });
        }

        let cam = 0;
        let paseo = 0;
        let raf = 0;
        let previo = 0;
        let actual = -1;
        let visible = false;
        let mx = 0, my = 0, ix = 0, iy = 0; // el cursor (de -1 a 1) y la inclinación que lo sigue

        function pinta() {
            if (!mundo) return;
            mundo.style.transform = `rotateX(${(-iy * INCLINA).toFixed(3)}deg) rotateY(${(ix * INCLINA).toFixed(3)}deg)`;
            let cerca = -1;
            let mejor = -Infinity;
            for (const f of fotos) {
                // La profundidad de cada foto, dando la vuelta: al pasar el frente
                // (detrás de la cámara) vuelve al fondo del pasillo.
                const z = mod(f.z0 + cam + LARGO - FRENTE, LARGO) - (LARGO - FRENTE);
                // la niebla del fondo y el desvanecerse al pasar al lado
                const a = suave(-(LARGO - FRENTE), -(LARGO - FRENTE) + P * 2.2, z) * (1 - suave(FRENTE - 560, FRENTE - 140, z));
                f.el.style.opacity = a.toFixed(3);
                f.el.style.visibility = a < 0.005 ? "hidden" : "";
                f.el.style.transform = `translate3d(${(f.x - f.w / 2).toFixed(1)}px, ${(f.y - f.h / 2).toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${f.giro.toFixed(2)}deg)`;
                // la «actual»: la más cercana que todavía está delante
                if (z < FRENTE - 420 && z > mejor) {
                    mejor = z;
                    cerca = f.i;
                }
            }
            if (cerca >= 0 && cerca !== actual) {
                actual = cerca;
                fotos.forEach((f) => f.el.classList.toggle("is-actual", f.i === actual));
                if (numRef.current) numRef.current.textContent = dos(fotos[actual].n + 1);
            }
            if (medidorRef.current) medidorRef.current.style.transform = `scaleX(${(mod(cam, LARGO) / LARGO).toFixed(4)})`;
        }

        function paso(t: number) {
            const dt = previo ? Math.min(0.05, (t - previo) / 1000) : 0;
            previo = t;
            if (dt && tramo) {
                // el scroll del tramo fijo recorre una vuelta entera del pasillo
                const r = tramo.getBoundingClientRect();
                const p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - H)));                paseo += DERIVA * dt;
                const destino = p * LARGO + paseo;
                cam += (destino - cam) * (1 - Math.exp(-dt * 7));
                const k = 1 - Math.exp(-dt * 4);
                ix += (mx - ix) * k;
                iy += (my - iy) * k;
                pinta();
            }
            raf = visible ? requestAnimationFrame(paso) : 0;
        }

        const alMover = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            const r = escena.getBoundingClientRect();
            mx = ((e.clientX - r.left) / r.width) * 2 - 1;
            my = ((e.clientY - r.top) / r.height) * 2 - 1;
        };
        const alSalir = () => {
            mx = 0;
            my = 0;
        };
        escena.addEventListener("pointermove", alMover);
        escena.addEventListener("pointerleave", alSalir);

        // solo corre mientras la escena está a la vista
        const io = new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
            if (visible && !raf) {
                previo = 0;
                raf = requestAnimationFrame(paso);
            }
        });
        io.observe(escena);

        let espera = 0;
        const alRedimensionar = () => {
            window.clearTimeout(espera);
            espera = window.setTimeout(() => {
                reparte();
                pinta();
            }, 120);
        };
        window.addEventListener("resize", alRedimensionar);

        reparte();
        pinta();

        return () => {
            io.disconnect();
            window.clearTimeout(espera);
            window.removeEventListener("resize", alRedimensionar);
            escena.removeEventListener("pointermove", alMover);
            escena.removeEventListener("pointerleave", alSalir);
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    const total = projectImages.length;
    // Cada foto va dos veces para que el pasillo se vea lleno; la segunda tanda
    // entra desfasada y así la repetida cae al otro lado.
    const mitad = Math.floor(total / 2);
    const desfase = total % 2 ? 0 : mitad % 2 ? mitad : mitad + 1;
    const laminas = [...projectImages.map((_, i) => i), ...projectImages.map((_, i) => (i + desfase) % total)];

    return (
        <div ref={tramoRef} className="tunel-tramo">
            <div ref={escenaRef} className="tunel-escena">
                <span aria-hidden="true" className="tunel-luz" />
                <div ref={mundoRef} className="tunel-mundo">
                    {laminas.map((n, i) => (
                        <figure key={i} data-n={n} aria-hidden={i >= total || undefined} className="tunel-foto group">
                            <Image
                                src={projectImages[n]}
                                alt={i < total ? `Proyecto de Luciérnaga ${n + 1}` : ""}
                                fill
                                quality={90}
                                sizes="(max-width: 768px) 90vw, 900px"
                                className="foto-bn object-cover"
                            />
                            <figcaption aria-hidden="true" className="absolute bottom-3 left-3 z-[1] flex items-center gap-3 font-heading text-sm font-bold text-white">
                                <span className="h-[2px] w-8 bg-amarillo" />
                                {dos(n + 1)}
                            </figcaption>
                        </figure>
                    ))}
                </div>

                <div aria-hidden="true" className="tunel-rotulo wrapper">
                    <p className="flex items-baseline gap-2 font-heading font-bold text-white tabular-nums">
                        <span ref={numRef} className="text-3xl leading-none">01</span>
                        <span className="text-xs tracking-[0.16em] text-white/60">/ {dos(total)}</span>
                    </p>
                    <span className="tunel-medidor">
                        <i ref={medidorRef} />
                    </span>
                </div>
            </div>
        </div>
    );
}
