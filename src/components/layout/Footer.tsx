import Image from "next/image";
import Link from "next/link";
import { Linkedin, Instagram, Facebook } from "lucide-react";
import { contact, socials } from "@/content/site";

const socialIcons = { LinkedIn: Linkedin, Facebook, Instagram };

const columns = [
    {
        title: "Servicios",
        links: [
            "Branding",
            "Producción Audiovisual",
            "Prevención de Crisis",
            "Posicionamiento en Medios",
            "Responsabilidad Social",
            "Desarrollo & Posicionamiento Web",
        ].map((label) => ({ label, href: "/#servicios" })),
    },
    {
        title: "Consultorías",
        links: ["Marca Personal", "Comunicación Corporativa", "Comunicación Interna", "Comunicación Política"].map((label) => ({
            label,
            href: "/#consultorias",
        })),
    },
    {
        title: "Empresa",
        links: [
            { label: "Nosotros", href: "/#nosotros" },
            { label: "Metodología", href: "/#metodologia" },
            { label: "Equipo", href: "/#equipo" },
            { label: "Cursos", href: "/#cursos" },
            { label: "Blog", href: "/blog" },
            { label: "Contacto", href: "/#contacto" },
        ],
    },
];

export default function Footer() {
    return (
        <footer className="relative bg-[#0A0A0A] pt-20 pb-8">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amarillo/60 to-transparent" />
            <div className="wrapper">
                <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <Link href="/" aria-label="Luciérnaga, ir al inicio">
                            <Image src="/logo1.png" alt="Luciérnaga" width={200} height={45} className="h-auto w-44" />
                        </Link>
                        <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">
                            Iluminamos el camino de líderes, empresas y organizaciones en la era digital. Comunicación Estratégica, Marketing Digital e Inteligencia Artificial.
                        </p>
                        <ul className="mt-6 space-y-1 text-sm">
                            <li><a href={`mailto:${contact.email}`} className="text-white/75 hover:text-amarillo">{contact.email}</a></li>
                            <li><a href={contact.phoneHref} className="text-white/75 hover:text-amarillo">{contact.phone}</a></li>
                        </ul>
                        <div className="mt-6 flex gap-3">
                            {socials.map((s) => {
                                const Icon = socialIcons[s.name];
                                return (
                                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}
                                        className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/70 transition-colors hover:border-amarillo hover:text-amarillo">
                                        <Icon size={17} aria-hidden="true" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    <nav aria-label="Pie de página" className="grid grid-cols-2 gap-10 md:grid-cols-3 lg:col-span-8">
                        {columns.map((col) => (
                            <div key={col.title}>
                                <h2 className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-white">{col.title}</h2>
                                <ul className="mt-5 space-y-3">
                                    {col.links.map((l) => (
                                        <li key={l.label}>
                                            <a href={l.href} className="text-sm text-white/55 transition-colors hover:text-amarillo">{l.label}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </nav>
                </div>

                <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 md:flex-row md:justify-between">
                    <p className="text-white/40">© {new Date().getFullYear()} Luciérnaga. Todos los derechos reservados.</p>
                    <p className="text-white/40">@luciernagacomunica</p>
                </div>
            </div>
        </footer>
    );
}
