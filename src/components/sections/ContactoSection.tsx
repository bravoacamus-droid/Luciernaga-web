"use client";

import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import { contact, socials } from "@/content/site";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";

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

const fieldBase = "border-b border-white/25 bg-transparent py-3 text-white placeholder:text-white/35 outline-none transition-colors focus:border-amarillo";
const field = `w-full ${fieldBase}`;
const label = "text-xs font-bold uppercase tracking-[0.16em] text-white/55";

export default function ContactoSection() {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
    const [accepted, setAccepted] = useState(false);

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
        <section id="contacto" className="bg-azul-primary section-spacing">
            <div className="wrapper grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
                <Reveal className="lg:col-span-5">
                    <p className="flex items-center gap-3 font-heading text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                        <span aria-hidden="true" className="h-px w-8 bg-amarillo" />
                        Contacto
                    </p>
                    <h2 className="mt-6 text-[clamp(2.2rem,4vw,3.5rem)] font-bold leading-[1.05] text-white">Empecemos tu proyecto.</h2>
                    <p className="mt-5 max-w-md text-lg text-white/70">Cuéntanos tu desafío. Nosotros ponemos la estrategia, el diseño y la tecnología.</p>

                    <dl className="mt-12 space-y-6 border-t border-white/15 pt-8">
                        <div>
                            <dt className={label}>Escríbenos</dt>
                            <dd className="mt-1"><a href={`mailto:${contact.email}`} className="text-lg text-white hover:text-amarillo">{contact.email}</a></dd>
                        </div>
                        <div>
                            <dt className={label}>Llámanos</dt>
                            <dd className="mt-1"><a href={contact.phoneHref} className="text-lg text-white hover:text-amarillo">{contact.phone}</a></dd>
                        </div>
                        <div>
                            <dt className={label}>Síguenos</dt>
                            <dd className="mt-2 flex gap-5 text-sm">
                                {socials.map((s) => (
                                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="text-white/80 underline-offset-4 hover:text-amarillo hover:underline">
                                        {s.name}<span className="sr-only"> (abre en una pestaña nueva)</span>
                                    </a>
                                ))}
                            </dd>
                        </div>
                    </dl>
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
                    <AnimatePresence mode="wait" initial={false}>
                        {status === "sent" ? (
                            <motion.div
                                key="sent"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5, ease: EASE_OUT }}
                                className="flex min-h-[380px] flex-col items-start justify-center"
                                role="status"
                            >
                                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-amarillo text-black">
                                    <Check size={26} aria-hidden="true" />
                                </span>
                                <p className="mt-6 font-heading text-3xl font-bold text-white">¡Mensaje Enviado!</p>
                                <button type="button" onClick={() => setStatus("idle")} className="mt-4 text-sm font-semibold text-amarillo underline-offset-4 hover:underline">
                                    Enviar otro mensaje
                                </button>
                            </motion.div>
                        ) : (
                            <motion.form key="form" onSubmit={handleSubmit} exit={{ opacity: 0 }} className="space-y-8">
                                <div>
                                    <label htmlFor="c-nombre" className={label}>Nombre *</label>
                                    <input id="c-nombre" name="nombre" required maxLength={50} autoComplete="name" placeholder="Tu nombre completo" className={field} />
                                </div>
                                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                                    <div>
                                        <label htmlFor="c-celular" className={label}>Celular *</label>
                                        <div className="flex gap-3">
                                            <select aria-label="Código de país" name="prefijo" defaultValue="+51" className={`${fieldBase} w-[5.5rem] shrink-0 [&>option]:text-black`}>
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
                                </div>
                                <div>
                                    <label htmlFor="c-mensaje" className={label}>Mensaje</label>
                                    <textarea id="c-mensaje" name="mensaje" rows={4} maxLength={500} placeholder="Cuéntanos sobre tu proyecto..." className={`${field} resize-none`} />
                                </div>
                                <div className="flex items-start gap-3">
                                    <input id="c-privacidad" type="checkbox" required checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#FFED00]" />
                                    <label htmlFor="c-privacidad" className="text-sm text-white/70">
                                        He leído y acepto la{" "}
                                        <button type="button" onClick={() => dialogRef.current?.showModal()} className="font-semibold text-white underline underline-offset-4 hover:text-amarillo">
                                            política de privacidad
                                        </button>
                                        .
                                    </label>
                                </div>
                                <button type="submit" disabled={status === "sending"} className="btn-primary group disabled:cursor-wait disabled:opacity-80">
                                    {status === "sending" ? "Enviando..." : "Enviar Solicitud"}
                                    <ArrowRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                                </button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </Reveal>
            </div>

            <dialog
                ref={dialogRef}
                aria-labelledby="privacidad-titulo"
                className="m-auto max-w-lg bg-white p-0 text-azul-primary backdrop:bg-bg-dark/70"
                onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
            >
                <div className="p-8">
                    <div className="flex items-start justify-between gap-4">
                        <h3 id="privacidad-titulo" className="text-2xl font-bold text-azul-primary">Política de Privacidad</h3>
                        <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Cerrar" className="text-azul-primary/60 hover:text-azul-primary">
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
