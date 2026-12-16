// Etiqueta de sección con el "//" de la marca.
export default function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return (
        <p className={`font-heading text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-white/60 ${className}`}>
            <span className="text-amarillo" aria-hidden="true">{"// "}</span>
            {children}
        </p>
    );
}
