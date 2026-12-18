import { Fragment, type CSSProperties, type ElementType, type ReactNode } from "react";

/**
 * Titular partido en palabras para que cada una suba desde detrás de su línea.
 * El texto marcado entre *asteriscos* brilla con la luz de la marca.
 * `|` fuerza un salto de línea. Quien lee con lector de pantalla oye la frase entera.
 */
export default function Titular({
  as: Etiqueta = "h2",
  texto,
  className,
  retraso = 0,
  revelar = true,
  id,
}: {
  as?: ElementType;
  texto: string;
  className?: string;
  retraso?: number;
  revelar?: boolean;
  id?: string;
}) {
  let i = 0;
  const palabras = (t: string) =>
    t.split(" ").filter(Boolean).map((p, k) => (
      <Fragment key={k}>
        {k > 0 && " "}
        <span className="palabra">
          <span style={{ "--i": i++ } as CSSProperties}>{p}</span>
        </span>
      </Fragment>
    ));

  const lineas = texto.split("|").map((linea, li) => {
    const partes: ReactNode[] = linea.split("*").map((tramo, k) =>
      k % 2 === 1 ? (
        <span key={k} className="brilla">{palabras(tramo.trim())}</span>
      ) : (
        <Fragment key={k}>{palabras(tramo)}{tramo.endsWith(" ") ? " " : ""}</Fragment>
      ),
    );
    return (
      <span key={li} className="linea" style={{ display: texto.includes("|") ? "block" : undefined }}>
        {partes}
      </span>
    );
  });

  const limpio = texto.replace(/[*|]/g, (m) => (m === "|" ? " " : "")).replace(/\s+/g, " ").trim();
  return (
    <Etiqueta
      id={id}
      className={className}
      aria-label={limpio}
      data-revelar={revelar ? "titulo" : undefined}
      style={retraso ? ({ "--retraso": `${retraso}s` } as CSSProperties) : undefined}
    >
      <span aria-hidden="true">{lineas}</span>
    </Etiqueta>
  );
}
