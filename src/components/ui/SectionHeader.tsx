import Reveal from "./Reveal";
import LineaTitulo from "./LineaTitulo";

type SectionHeaderProps = {
    label: string;
    title: string;
    intro?: React.ReactNode;
    dark?: boolean;
    /** Contenido bajo la etiqueta, en la columna izquierda (p. ej. una imagen). */
    aside?: React.ReactNode;
    /** Contenido extra en la columna derecha, bajo la bajada. */
    children?: React.ReactNode;
};

// Encabezado de sección: etiqueta con línea fina, título que sube por líneas y bajada opcional.
export default function SectionHeader({ label, title, intro, dark = false, aside, children }: SectionHeaderProps) {
    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
                <Reveal>
                    <p className={`flex items-center gap-3 font-heading text-xs font-bold uppercase tracking-[0.2em] ${dark ? "text-white/60" : "text-azul-primary/70"}`}>
                        <span aria-hidden="true" className="h-px w-8 bg-amarillo" />
                        {label}
                    </p>
                </Reveal>
                {aside}
            </div>
            <div className="lg:col-span-8">
                <LineaTitulo
                    text={title}
                    className={`text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.08] ${dark ? "text-white" : "text-azul-primary"}`}
                />
                {intro && (
                    <Reveal delay={0.35}>
                        <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? "text-white/70" : "text-azul-primary/70"}`}>{intro}</p>
                    </Reveal>
                )}
                {children}
            </div>
        </div>
    );
}
