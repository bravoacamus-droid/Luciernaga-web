"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import { contact, socials } from "@/content/site";
import Reveal, { EASE_OUT } from "@/components/ui/Reveal";
import PrefijoPais from "@/components/ui/PrefijoPais";

const fieldBase =
    "border border-white/15 bg-white/[0.06] px-4 py-3.5 text-white placeholder:text-white/50 outline-none transition-[border-color,background-color,box-shadow] duration-300 hover:border-white/30 focus:border-amarillo focus:bg-white/[0.09] focus:shadow-[0_0_0_4px_rgba(255,237,0,0.12)]";
const field = `w-full ${fieldBase}`;
const label = "mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-white/60";

export default function ContactoSection() {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const mensajeRef = useRef<HTMLTextAreaElement>(null);
    const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
    const [accepted, setAccepted] = useState(false);

    // Los botones "Quiero inscribirme" de Cursos dejan el mensaje ya escrito
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-curso]");
            if (!a) return;
            setStatus("idle");
            requestAnimationFrame(() => {
                if (mensajeRef.current) mensajeRef.current.value = `Hola, quiero inscribirme en «${a.dataset.curso}». ¿Me pueden dar más información?`;
            });
        };
        document.addEventListener("click", onClick);
        return () => document.removeEventListener("click", onClick);
    }, []);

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
        <section id="contacto" className="fondo-fijo fondo-noche section-spacing">
            <div className="wrapper grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
                <Reveal className="lg:col-span-5 xl:col-span-4">
                    <p className="flex items-center gap-3 font-heading text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                        <span aria-hidden="true" className="h-px w-8 bg-amarillo" />
                        Contacto
                    </p>
                    <h2 className="mt-6 text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.08] text-white">Empecemos tu proyecto.</h2>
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

                <Reveal delay={0.1} className="relative border border-white/12 bg-white/[0.04] p-6 shadow-[0_40px_80px_-50px_rgba(0,0,0,0.6)] backdrop-blur-sm md:p-10 lg:col-span-7 lg:col-start-6 xl:col-span-7 xl:col-start-6">
                    <span aria-hidden="true" className="absolute inset-x-0 -top-px h-[2px] bg-amarillo" />
                    {/* Aviso persistente para lectores de pantalla */}
                    <p role="status" aria-live="polite" className="sr-only">
                        {status === "sending" ? "Enviando mensaje" : status === "sent" ? "Mensaje enviado" : ""}
                    </p>
                    <AnimatePresence mode="wait" initial={false}>
                        {status === "sent" ? (
                            <motion.div
                                key="sent"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5, ease: EASE_OUT }}
                                className="flex min-h-[540px] flex-col items-start justify-center"
                            >
                                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-amarillo text-black">
                                    <Check size={26} aria-hidden="true" />
                                </span>
                                <p tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })} className="mt-6 font-heading text-3xl font-bold text-white outline-none">
                                    ¡Mensaje Enviado!
                                </p>
                                <button type="button" onClick={() => setStatus("idle")} className="mt-4 text-sm font-semibold text-amarillo underline-offset-4 hover:underline">
                                    Enviar otro mensaje
                                </button>
                            </motion.div>
                        ) : (
                            <motion.form key="form" onSubmit={handleSubmit} exit={{ opacity: 0 }} className="space-y-6">
                                <div>
                                    <label htmlFor="c-nombre" className={label}>Nombre *</label>
                                    <input id="c-nombre" name="nombre" required maxLength={50} autoComplete="name" placeholder="Tu nombre completo" className={field} />
                                </div>
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                                    <div>
                                        <label htmlFor="c-celular" className={label}>Celular *</label>
                                        <div className="flex gap-2">
                                            <PrefijoPais name="prefijo" className="w-[7.25rem] shrink-0" />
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
                                    <textarea ref={mensajeRef} id="c-mensaje" name="mensaje" rows={4} maxLength={500} placeholder="Cuéntanos sobre tu proyecto..." className={`${field} resize-none`} />
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="relative mt-0.5 flex h-5 w-5 shrink-0">
                                        <input
                                            id="c-privacidad"
                                            type="checkbox"
                                            required
                                            checked={accepted}
                                            onChange={(e) => setAccepted(e.target.checked)}
                                            className="peer h-5 w-5 cursor-pointer appearance-none border border-white/40 bg-white/[0.06] transition-colors checked:border-amarillo checked:bg-amarillo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amarillo"
                                        />
                                        <Check size={14} strokeWidth={3} aria-hidden="true" className="pointer-events-none absolute left-[3px] top-[3px] scale-50 text-azul-primary opacity-0 transition-[opacity,scale] duration-200 peer-checked:scale-100 peer-checked:opacity-100" />
                                    </span>
                                    <label htmlFor="c-privacidad" className="text-sm text-white/70">
                                        He leído y acepto la{" "}
                                        <button type="button" onClick={() => dialogRef.current?.showModal()} className="font-semibold text-white underline underline-offset-4 hover:text-amarillo">
                                            política de privacidad
                                        </button>
                                        .
                                    </label>
                                </div>
                                <button type="submit" disabled={status === "sending"} className="btn-primary group w-full justify-between py-5 disabled:cursor-wait disabled:opacity-80">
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
                        <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Cerrar" className="-m-2.5 flex h-11 w-11 shrink-0 items-center justify-center text-azul-primary/70 hover:text-azul-primary">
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
