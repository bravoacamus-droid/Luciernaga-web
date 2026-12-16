"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Phone, Linkedin, Facebook, Instagram, Send, Check, X } from "lucide-react";
import { contact, socials } from "@/content/site";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";

const socialIcons = { LinkedIn: Linkedin, Facebook, Instagram };

const countries = [
    { code: "+51", name: "Perú" },
    { code: "+54", name: "Argentina" },
    { code: "+591", name: "Bolivia" },
    { code: "+55", name: "Brasil" },
    { code: "+56", name: "Chile" },
    { code: "+57", name: "Colombia" },
    { code: "+593", name: "Ecuador" },
    { code: "+52", name: "México" },
    { code: "+595", name: "Paraguay" },
    { code: "+598", name: "Uruguay" },
    { code: "+58", name: "Venezuela" },
    { code: "+34", name: "España" },
];

const fieldBase =
    "border-b border-white/25 bg-transparent py-3 text-white placeholder:text-white/35 transition-colors focus:border-amarillo focus:outline-none";
const field = `w-full ${fieldBase}`;
const label = "font-heading text-xs font-bold uppercase tracking-[0.18em] text-white/60";

export default function ContactoSection() {
    const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
    const [accepted, setAccepted] = useState(false);
    const dialogRef = useRef<HTMLDialogElement>(null);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        setStatus("sending");
        // TODO: conectar a un servicio de envío real (pendiente de definir el correo de destino).
        await new Promise((r) => setTimeout(r, 1500));
        setStatus("sent");
        form.reset();
        setAccepted(false);
    };

    return (
        <section id="contacto" className="relative overflow-hidden bg-black section-spacing">
            <Image src="/images/fondocontact3.webp" alt="" fill sizes="100vw" className="object-cover opacity-40" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(120deg,#010b14_20%,rgba(2,53,102,0.7)_70%,rgba(31,63,234,0.5))]" />

            <div className="wrapper relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                <Reveal className="lg:col-span-5">
                    <Eyebrow>Contacto</Eyebrow>
                    <h2 className="mt-5 text-[clamp(2.6rem,6vw,5.5rem)] font-extrabold uppercase leading-[0.92]">
                        Empecemos <span className="block text-glow">tu proyecto.</span>
                    </h2>
                    <p className="mt-6 max-w-md text-lg text-white/75">Cuéntanos tu desafío. Nosotros ponemos la estrategia, el diseño y la tecnología.</p>

                    <ul className="mt-10 space-y-5">
                        <li>
                            <a href={`mailto:${contact.email}`} className="group flex items-center gap-4">
                                <span className="flex h-12 w-12 items-center justify-center bg-azul-electric text-white transition-colors group-hover:bg-amarillo group-hover:text-black">
                                    <Mail size={20} aria-hidden="true" />
                                </span>
                                <span>
                                    <span className={`block ${label}`}>Escríbenos</span>
                                    <span className="text-white transition-colors group-hover:text-amarillo">{contact.email}</span>
                                </span>
                            </a>
                        </li>
                        <li>
                            <a href={contact.phoneHref} className="group flex items-center gap-4">
                                <span className="flex h-12 w-12 items-center justify-center bg-azul-electric text-white transition-colors group-hover:bg-amarillo group-hover:text-black">
                                    <Phone size={20} aria-hidden="true" />
                                </span>
                                <span>
                                    <span className={`block ${label}`}>Llámanos</span>
                                    <span className="text-white transition-colors group-hover:text-amarillo">{contact.phone}</span>
                                </span>
                            </a>
                        </li>
                    </ul>

                    <div className="mt-10 flex gap-3">
                        {socials.map((s) => {
                            const Icon = socialIcons[s.name];
                            return (
                                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} (abre en una pestaña nueva)`}
                                    className="flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-amarillo hover:bg-amarillo hover:text-black">
                                    <Icon size={18} aria-hidden="true" />
                                </a>
                            );
                        })}
                    </div>
                </Reveal>

                <Reveal delay={0.15} className="lg:col-span-7">
                    <form onSubmit={handleSubmit} className="border border-white/10 bg-azul-primary/70 p-7 backdrop-blur-sm md:p-10">
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                            <div className="md:col-span-2">
                                <label htmlFor="c-nombre" className={label}>Nombre *</label>
                                <input id="c-nombre" name="nombre" required maxLength={50} autoComplete="name" placeholder="Tu nombre completo" className={field} />
                            </div>
                            <div>
                                <label htmlFor="c-celular" className={label}>Celular *</label>
                                <div className="flex gap-3">
                                    <select aria-label="Código de país" name="prefijo" defaultValue="+51" className={`${fieldBase} w-[5.5rem] shrink-0 pr-1 [&>option]:text-black`}>
                                        {countries.map((c) => (
                                            <option key={c.code} value={c.code}>{c.code} {c.name}</option>
                                        ))}
                                    </select>
                                    <input id="c-celular" name="celular" type="tel" required inputMode="numeric" pattern="[0-9 ]{6,15}" maxLength={15} autoComplete="tel-national" placeholder="999 999 999" className={`${fieldBase} min-w-0 flex-1`} />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="c-email" className={label}>Email *</label>
                                <input id="c-email" name="email" type="email" required maxLength={80} autoComplete="email" placeholder="ejemplo@empresa.com" className={field} />
                            </div>
                            <div className="md:col-span-2">
                                <label htmlFor="c-mensaje" className={label}>Mensaje</label>
                                <textarea id="c-mensaje" name="mensaje" rows={4} maxLength={500} placeholder="Cuéntanos sobre tu proyecto..." className={`${field} resize-none`} />
                            </div>
                        </div>

                        <div className="mt-8 flex items-start gap-3">
                            <input
                                id="c-privacidad"
                                type="checkbox"
                                required
                                checked={accepted}
                                onChange={(e) => setAccepted(e.target.checked)}
                                className="mt-1 h-5 w-5 shrink-0 accent-[#FFED00]"
                            />
                            <label htmlFor="c-privacidad" className="text-sm text-white/70">
                                He leído y acepto la{" "}
                                <button type="button" onClick={() => dialogRef.current?.showModal()} className="font-semibold text-amarillo underline underline-offset-4">
                                    política de privacidad
                                </button>
                                .
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={status !== "idle"}
                            className="btn-primary mt-8 w-full disabled:cursor-default disabled:opacity-80"
                        >
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.span
                                    key={status}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    className="inline-flex items-center gap-3"
                                >
                                    {status === "idle" && <>Enviar Solicitud <Send size={16} aria-hidden="true" /></>}
                                    {status === "sending" && "Enviando..."}
                                    {status === "sent" && <>¡Mensaje Enviado! <Check size={18} aria-hidden="true" /></>}
                                </motion.span>
                            </AnimatePresence>
                        </button>
                        <p role="status" aria-live="polite" className="sr-only">
                            {status === "sent" ? "Mensaje enviado" : ""}
                        </p>
                    </form>
                </Reveal>
            </div>

            <dialog
                ref={dialogRef}
                aria-labelledby="privacidad-titulo"
                className="m-auto max-w-lg bg-white p-0 text-azul-primary backdrop:bg-bg-dark/80 backdrop:backdrop-blur-sm"
                onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
            >
                <div className="p-8">
                    <div className="flex items-start justify-between gap-4">
                        <h3 id="privacidad-titulo" className="text-2xl font-bold text-azul-primary">Política de Privacidad</h3>
                        <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Cerrar" className="text-azul-primary/60 hover:text-magenta">
                            <X aria-hidden="true" />
                        </button>
                    </div>
                    <div className="mt-5 space-y-4 text-sm leading-relaxed text-azul-primary/80 [&_h4]:font-heading [&_h4]:text-base [&_h4]:font-bold [&_h4]:text-azul-primary [&_p]:text-azul-primary/80">
                        <p>En <strong>Luciernaga Comunicaciones</strong>, la integridad y privacidad de tus datos son pilares fundamentales.</p>
                        <div><h4>1. Responsable del Tratamiento</h4><p>Los datos personales recogidos serán tratados por Luciernaga Comunicaciones, con domicilio en Lima, Perú.</p></div>
                        <div><h4>2. Finalidad</h4><p>Gestionar las solicitudes de contacto, presupuestos y comunicaciones comerciales relacionadas con nuestros servicios.</p></div>
                        <div><h4>3. Derechos</h4><p>Tienes derecho a acceder, rectificar y suprimir tus datos, así como otros derechos, enviando un correo a {contact.email}.</p></div>
                        <div><h4>4. Seguridad</h4><p>Implementamos medidas de seguridad técnicas y organizativas para proteger tus datos contra el acceso no autorizado o la pérdida.</p></div>
                    </div>
                    <button
                        type="button"
                        onClick={() => {
                            setAccepted(true);
                            dialogRef.current?.close();
                        }}
                        className="mt-8 w-full bg-azul-primary py-4 font-heading text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-azul-electric"
                    >
                        Entendido, Aceptar
                    </button>
                </div>
            </dialog>
        </section>
    );
}
