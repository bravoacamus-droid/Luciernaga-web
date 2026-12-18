import type { CSSProperties } from "react";

// La estela de la luciérnaga: las aspas en espiral del isotipo, trazadas en
// línea fina, con los colores de la marca saliendo del centro (amarillo →
// magenta → azul) hasta apagarse. Se usa como fondo propio en vez de una malla.
const HOJAS = 18;
const PASOS = 30;

function hoja(k: number) {
    const a0 = (k / HOJAS) * Math.PI * 2;
    let d = "";
    for (let s = 0; s <= PASOS; s++) {
        const t = s / PASOS;
        const r = 40 + 460 * Math.pow(t, 0.92);
        const th = a0 + t * 2.1;
        d += `${s ? "L" : "M"}${(500 + r * Math.cos(th)).toFixed(1)} ${(500 + r * Math.sin(th)).toFixed(1)}`;
    }
    return d;
}

const TRAZOS = Array.from({ length: HOJAS }, (_, k) => hoja(k));

type EstelaProps = {
    className?: string;
    /** Identificador único del degradado (uno por estela en la página). */
    id: string;
    /** Si se pasa, las líneas se trazan al ponerse en true; sin él, van fijas. */
    dibuja?: boolean;
    /** Gira muy despacio. */
    gira?: boolean;
};

export default function Estela({ className = "", id, dibuja, gira = false }: EstelaProps) {
    return (
        <svg aria-hidden="true" viewBox="0 0 1000 1000" fill="none" className={`estela pointer-events-none ${className}`} data-traza={dibuja === undefined ? undefined : dibuja ? "si" : "no"}>
            <defs>
                <radialGradient id={id} gradientUnits="userSpaceOnUse" cx="500" cy="500" r="500">
                    <stop offset="0" stopColor="#FFED00" stopOpacity="0.95" />
                    <stop offset="0.2" stopColor="#F33869" stopOpacity="0.6" />
                    <stop offset="0.5" stopColor="#1F3FEA" stopOpacity="0.7" />
                    <stop offset="1" stopColor="#1F3FEA" stopOpacity="0" />
                </radialGradient>
            </defs>
            <g className={gira ? "estela-giro" : undefined} stroke={`url(#${id})`} strokeLinecap="round">
                {TRAZOS.map((d, k) => (
                    <path key={k} d={d} pathLength={1} strokeWidth={k % 3 === 0 ? 7 : 1.4} strokeOpacity={k % 3 === 0 ? 0.32 : 0.85} style={{ "--k": k } as CSSProperties} />
                ))}
            </g>
        </svg>
    );
}
