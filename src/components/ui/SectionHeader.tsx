import Reveal from "./Reveal";

type SectionHeaderProps = {
    label: string;
    title: React.ReactNode;
    intro?: React.ReactNode;
    dark?: boolean;
};

// Encabezado de sección: etiqueta con línea fina, título y bajada opcional.
export default function SectionHeader({ label, title, intro, dark = false }: SectionHeaderProps) {
    return (
        <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
                <p className={`flex items-center gap-3 font-heading text-xs font-bold uppercase tracking-[0.2em] ${dark ? "text-white/60" : "text-azul-primary/60"}`}>
                    <span aria-hidden="true" className="h-px w-8 bg-amarillo" />
                    {label}
                </p>
            </div>
            <div className="lg:col-span-8">
                <h2 className={`text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.08] ${dark ? "text-white" : "text-azul-primary"}`}>{title}</h2>
                {intro && <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${dark ? "text-white/70" : "text-azul-primary/70"}`}>{intro}</p>}
            </div>
        </Reveal>
    );
}
