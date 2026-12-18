"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { consultorias, contacto, servicios } from "@/data/sitio";
import Selector, { type Grupo } from "./Selector";

const OBLIGATORIOS = ["nombre", "correo", "asunto", "mensaje"] as const;
const CORREO_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ETIQUETAS: Record<string, string> = {
  nombre: "Nombre",
  empresa: "Empresa u organización",
  correo: "Correo",
  telefono: "Celular",
  asunto: "¿En qué podemos ayudarte?",
  mensaje: "Cuéntanos tu desafío",
};
const GRUPOS: Grupo[] = [
  { titulo: "Servicios", opciones: [...servicios.map((x) => x.titulo), "Desarrollo y posicionamiento web"] },
  { titulo: "Consultorías", opciones: consultorias.map((x) => `Consultoría: ${x.titulo.toLowerCase()}`) },
  { titulo: "Otros", opciones: ["Cursos y talleres", "Otro tema"] },
];

/** Valida en el navegador y abre el correo del visitante con la consulta redactada. */
export default function Formulario() {
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [enviado, setEnviado] = useState(false);
  const [largo, setLargo] = useState(0);

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const nuevos: Record<string, string> = {};
    for (const k of OBLIGATORIOS) if (!v(k)) nuevos[k] = "Completa este campo.";
    if (v("correo") && !CORREO_VALIDO.test(v("correo"))) nuevos.correo = "Escribe un correo válido, por ejemplo nombre@empresa.com.";
    if (!d.get("acepto")) nuevos.acepto = "Necesitamos tu conformidad para responderte.";
    setErrores(nuevos);
    const primero = Object.keys(nuevos)[0];
    if (primero) {
      document.getElementById(`f-${primero}`)?.focus();
      return;
    }
    const cuerpo = [
      `Nombre: ${v("nombre")}`,
      ...(v("empresa") ? [`Empresa: ${v("empresa")}`] : []),
      `Correo: ${v("correo")}`,
      ...(v("telefono") ? [`Celular: ${v("telefono")}`] : []),
      "",
      v("mensaje"),
    ].join("\n");
    window.location.href = `mailto:${contacto.correo}?subject=${encodeURIComponent(`Consulta web: ${v("asunto")}`)}&body=${encodeURIComponent(cuerpo)}`;
    setEnviado(true);
  }

  function alEscribir(e: FormEvent<HTMLFormElement>) {
    const el = e.target as HTMLInputElement;
    const k = el.name;
    if (!errores[k]) return;
    const valor = el.value.trim();
    const ok = el.type === "checkbox" ? el.checked : k === "correo" ? CORREO_VALIDO.test(valor) : valor !== "";
    if (ok)
      setErrores((previos) => {
        const resto = { ...previos };
        delete resto[k];
        return resto;
      });
  }

  const a11y = (k: string) => ({
    id: `f-${k}`,
    name: k,
    "aria-invalid": errores[k] ? true : undefined,
    "aria-describedby": errores[k] ? `f-${k}-error` : undefined,
  });
  const campo = (k: string, control: ReactNode, opcional = false, ancho = false) => (
    <div className={`campo ${ancho ? "ancho" : ""}`}>
      <label htmlFor={`f-${k}`}>
        {ETIQUETAS[k]}
        {opcional && <span> (opcional)</span>}
      </label>
      <div className="control">{control}</div>
      {errores[k] && <p id={`f-${k}-error`} className="error">{errores[k]}</p>}
    </div>
  );

  if (enviado) {
    return (
      <div className="confirmacion" role="status" tabIndex={-1} ref={(el) => el?.focus()}>
        <span className="rotulo">Casi listo</span>
        <h3>Tu consulta está redactada</h3>
        <p>
          Abrimos tu aplicación de correo con el mensaje; solo falta enviarlo. Si no se abrió, escríbenos a{" "}
          <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a>.
        </p>
        <button type="button" className="enlace" style={{ justifySelf: "start" }} onClick={() => setEnviado(false)}>
          Volver al formulario
        </button>
      </div>
    );
  }

  return (
    <form className="formulario" onSubmit={enviar} onInput={alEscribir} noValidate>
      {campo("nombre", <input {...a11y("nombre")} type="text" autoComplete="name" maxLength={60} />)}
      {campo("empresa", <input {...a11y("empresa")} type="text" autoComplete="organization" maxLength={80} />, true)}
      {campo("correo", <input {...a11y("correo")} type="email" autoComplete="email" inputMode="email" maxLength={80} />)}
      {campo("telefono", <input {...a11y("telefono")} type="tel" autoComplete="tel" maxLength={20} />, true)}
      {campo(
        "asunto",
        <Selector
          id="f-asunto"
          nombre="asunto"
          grupos={GRUPOS}
          marcador="Elige un tema"
          etiqueta={ETIQUETAS.asunto}
          invalido={!!errores.asunto}
          descrito={errores.asunto ? "f-asunto-error" : undefined}
          alCambiar={() =>
            setErrores((previos) => {
              const resto = { ...previos };
              delete resto.asunto;
              return resto;
            })
          }
        />,
        false,
        true,
      )}
      {campo(
        "mensaje",
        <>
          <textarea {...a11y("mensaje")} rows={5} maxLength={800} placeholder="Escribe aquí tu mensaje…" onInput={(e) => setLargo(e.currentTarget.value.length)} />
          <span className="contador" aria-hidden="true">{largo} / 800</span>
        </>,
        false,
        true,
      )}
      <div className="casilla ancho">
        <input {...a11y("acepto")} type="checkbox" />
        <label htmlFor="f-acepto">
          He leído y acepto la <Link href="/privacidad">política de privacidad</Link>.
        </label>
        {errores.acepto && <p id="f-acepto-error" className="error">{errores.acepto}</p>}
      </div>
      <div className="ancho">
        <button type="submit" className="boton">
          Enviar consulta
          <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5" /></svg>
        </button>
      </div>
    </form>
  );
}
