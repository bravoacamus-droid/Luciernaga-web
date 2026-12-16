"use client";

import { useRef, useState, type FormEvent, type InputHTMLAttributes } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Mail, Phone, Linkedin, Facebook, Instagram, ArrowRight, Check, X } from "lucide-react";
import { contact, socials } from "@/content/site";
import { EASE_OUT } from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import Fireflies from "@/components/ui/Fireflies";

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

const box =
    "peer w-full border border-white/15 bg-white/[0.04] px-4 pb-2.5 pt-7 text-white outline-none transition-[border-color,background-color,box-shadow] duration-300 placeholder:text-transparent focus:border-amarillo focus:bg-white/[0.07] focus:shadow-[0_0_0_4px_rgba(255,237,0,0.12)]";
const floating =
    "pointer-events-none absolute left-4 top-[1.15rem] font-heading text-sm font-semibold text-white/55 transition-all duration-200 peer-focus:top-2 peer-focus:text-[11px] peer-focus:tracking-[0.14em] peer-focus:text-amarillo peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:tracking-[0.14em] uppercase";

// Campo con etiqueta flotante: la etiqueta sube al escribir o al enfocar.
function Field({ id, label, ...props }: InputHTMLAttributes<HTMLInputElement> & { id: string; label: string }) {
    return (
        <div className="relative">
            <input id={id} placeholder=" " className={box} {...props} />
            <label htmlFor={id} className={floating}>{label}</label>
        </div>
    );
}

export default function ContactoSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
    const [accepted, setAccepted] = useState(false);

    // Al entrar en la sección, las dos mitades se separan desde el centro
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "start 25%"] });
    const leftX = useTransform(scrollYProgress, [0, 1], ["35%", "0%"]);
    const rightX = useTransform(scrollYProgress, [0, 1], ["-35%", "0%"]);
    const halfOpacity = useTransform(scrollYProgress, [0.2, 0.9], [0, 1]);
    const lineScale = useTransform(scrollYProgress, [0, 0.7], [0, 1]);
    const bgScale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);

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
        <section ref={sectionRef} id="contacto" className="relative overflow-hidden bg-black section-spacing">
            <motion.div className="absolute inset-0" style={{ scale: bgScale }}>
                <Image src="/images/fondocontact3.webp" alt="" fill sizes="100vw" className="object-cover opacity-40" />
            </motion.div>
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(120deg,#010b14_20%,rgba(2,53,102,0.75)_70%,rgba(31,63,234,0.5))]" />
            <Fireflies count={8} className="opacity-60" />

            <div className="wrapper relative grid grid-cols-1 gap-12 lg:grid-cols-[1fr_auto_1.3fr] lg:gap-16">
                {/* Mitad izquierda */}
                <motion.div style={{ x: leftX, opacity: halfOpacity }} className="max-lg:!transform-none">
                    <Eyebrow>Contacto</Eyebrow>
                    <h2 className="mt-5 text-[clamp(2.6rem,5.5vw,5.25rem)] font-extrabold uppercase leading-[0.92]">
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
                                    <span className="block font-heading text-xs font-bold uppercase tracking-[0.18em] text-white/55">Escríbenos</span>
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
                                    <span className="block font-heading text-xs font-bold uppercase tracking-[0.18em] text-white/55">Llámanos</span>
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
                </motion.div>

                {/* Línea de luz que divide las dos mitades */}
                <motion.span
                    aria-hidden="true"
                    style={{ scaleY: lineScale }}
                    className="hidden w-[2px] origin-top bg-gradient-to-b from-transparent via-amarillo to-transparent shadow-[0_0_18px_rgba(255,237,0,0.6)] lg:block"
                />

                {/* Mitad derecha: formulario */}
                <motion.div style={{ x: rightX, opacity: halfOpacity }} className="max-lg:!transform-none">
                    <div className="relative border border-white/10 bg-azul-primary/60 p-7 backdrop-blur-md md:p-10">
                        <span aria-hidden="true" className="absolute -top-px left-0 h-[3px] w-24 bg-amarillo" />
                        <AnimatePresence mode="wait" initial={false}>
                            {status === "sent" ? (
                                <motion.div
                                    key="sent"
                                    initial={{ opacity: 0, scale: 0.96 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.5, ease: EASE_OUT }}
                                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                                    role="status"
                                >
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                                        className="flex h-20 w-20 items-center justify-center rounded-full bg-amarillo text-black shadow-[0_0_40px_rgba(255,237,0,0.5)]"
                                    >
                                        <Check size={38} aria-hidden="true" />
                                    </motion.span>
                                    <p className="mt-6 font-heading text-3xl font-extrabold uppercase text-white">¡Mensaje Enviado!</p>
                                    <button type="button" onClick={() => setStatus("idle")} className="mt-6 font-heading text-sm font-bold uppercase tracking-widest text-amarillo underline-offset-4 hover:underline">
                                        Enviar otro mensaje
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.form key="form" onSubmit={handleSubmit} exit={{ opacity: 0, y: -10 }} className="space-y-5">
                                    <Field id="c-nombre" name="nombre" label="Nombre *" required maxLength={50} autoComplete="name" />
                                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        <div className="flex">
                                            <select
                                                aria-label="Código de país"
                                                name="prefijo"
                                                defaultValue="+51"
                                                className="w-[5.75rem] shrink-0 border border-r-0 border-white/15 bg-white/[0.04] px-3 text-white outline-none transition-colors focus:border-amarillo [&>option]:text-black"
                                            >
                                                {countries.map((c) => (
                                                    <option key={c.code} value={c.code}>{c.code} {c.name}</option>
                                                ))}
                                            </select>
                                            <div className="relative min-w-0 flex-1">
                                                <input id="c-celular" name="celular" type="tel" required inputMode="numeric" pattern="[0-9 ]{6,15}" maxLength={15} autoComplete="tel-national" placeholder=" " className={box} />
                                                <label htmlFor="c-celular" className={floating}>Celular *</label>
                                            </div>
                                        </div>
                                        <Field id="c-email" name="email" type="email" label="Email *" required maxLength={80} autoComplete="email" />
                                    </div>
                                    <div className="relative">
                                        <textarea id="c-mensaje" name="mensaje" rows={5} maxLength={500} placeholder=" " className={`${box} resize-none`} />
                                        <label htmlFor="c-mensaje" className={floating}>Cuéntanos sobre tu proyecto</label>
                                    </div>

                                    <div className="flex items-start gap-3 pt-1">
                                        <input
                                            id="c-privacidad"
                                            type="checkbox"
                                            required
                                            checked={accepted}
                                            onChange={(e) => setAccepted(e.target.checked)}
                                            className="mt-0.5 h-5 w-5 shrink-0 accent-[#FFED00]"
                                        />
                                        <label htmlFor="c-privacidad" className="text-sm text-white/70">
                                            He leído y acepto la{" "}
                                            <button type="button" onClick={() => dialogRef.current?.showModal()} className="font-semibold text-amarillo underline underline-offset-4">
                                                política de privacidad
                                            </button>
                                            .
                                        </label>
                                    </div>

                                    <button type="submit" disabled={status === "sending"} className="btn-primary group w-full disabled:cursor-wait disabled:opacity-80">
                                        {status === "sending" ? "Enviando..." : "Enviar Solicitud"}
                                        <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5" />
                                    </button>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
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
                    <div className="mt-5 space-y-4 text-sm leading-relaxed [&_h4]:font-heading [&_h4]:text-base [&_h4]:font-bold [&_h4]:text-azul-primary [&_p]:text-azul-primary/80">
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
