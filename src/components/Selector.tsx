"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export type Grupo = { titulo: string; opciones: string[] };

type Props = {
  id: string;
  nombre: string;
  grupos: Grupo[];
  marcador: string;
  etiqueta: string;
  invalido?: boolean;
  descrito?: string;
  alCambiar?: (valor: string) => void;
};

/**
 * Selector propio (patrón combobox de solo selección): un botón que abre una
 * lista agrupada. Teclado: flechas, Inicio/Fin, Enter/Espacio para elegir,
 * Esc para cerrar. El valor viaja al formulario en un campo oculto.
 */
export default function Selector({ id, nombre, grupos, marcador, etiqueta, invalido, descrito, alCambiar }: Props) {
  const base = useId();
  const opciones = grupos.flatMap((g) => g.opciones);
  const [abierto, setAbierto] = useState(false);
  const [valor, setValor] = useState("");
  const [activo, setActivo] = useState(0);
  const raiz = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const idOpcion = (i: number) => `${base}-op-${i}`;

  useEffect(() => {
    if (!abierto) return;
    lista.current?.focus({ preventScroll: true });
    const fuera = (e: PointerEvent) => {
      if (!raiz.current?.contains(e.target as Node)) setAbierto(false);
    };
    document.addEventListener("pointerdown", fuera);
    return () => document.removeEventListener("pointerdown", fuera);
  }, [abierto]);

  // Mantiene visible la opción activa al moverse con el teclado.
  useEffect(() => {
    if (abierto) document.getElementById(idOpcion(activo))?.scrollIntoView({ block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activo, abierto]);

  const abrir = (indice?: number) => {
    const actual = opciones.indexOf(valor);
    setActivo(indice ?? (actual >= 0 ? actual : 0));
    setAbierto(true);
  };
  const cerrar = () => {
    setAbierto(false);
    boton.current?.focus();
  };
  const elegir = (i: number) => {
    setValor(opciones[i]);
    alCambiar?.(opciones[i]);
    cerrar();
  };

  const teclaBoton = (e: KeyboardEvent) => {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      abrir(e.key === "ArrowUp" ? opciones.length - 1 : undefined);
    }
  };
  const teclaLista = (e: KeyboardEvent) => {
    const ultimo = opciones.length - 1;
    const mover: Record<string, () => void> = {
      ArrowDown: () => setActivo((a) => Math.min(ultimo, a + 1)),
      ArrowUp: () => setActivo((a) => Math.max(0, a - 1)),
      Home: () => setActivo(0),
      End: () => setActivo(ultimo),
      Enter: () => elegir(activo),
      " ": () => elegir(activo),
      Escape: cerrar,
    };
    if (e.key === "Tab") return setAbierto(false);
    if (mover[e.key]) {
      e.preventDefault();
      mover[e.key]();
    }
  };

  let n = -1;
  return (
    <div ref={raiz} className="selector" data-abierto={abierto}>
      <input type="hidden" name={nombre} value={valor} />
      <button
        ref={boton}
        id={id}
        type="button"
        className="selector-boton"
        aria-haspopup="listbox"
        aria-expanded={abierto}
        aria-controls={`${base}-lista`}
        data-invalido={invalido || undefined}
        aria-describedby={descrito}
        data-vacio={!valor}
        onClick={() => (abierto ? setAbierto(false) : abrir())}
        onKeyDown={teclaBoton}
      >
        <span>{valor || marcador}</span>
        <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M2 5l5 5 5-5" /></svg>
      </button>

      <ul
        ref={lista}
        id={`${base}-lista`}
        className="selector-lista"
        role="listbox"
        aria-label={etiqueta}
        tabIndex={-1}
        hidden={!abierto}
        aria-activedescendant={abierto ? idOpcion(activo) : undefined}
        onKeyDown={teclaLista}
      >
        {grupos.map((g) => (
          <li key={g.titulo} role="presentation">
            <span className="selector-grupo" aria-hidden="true">{g.titulo}</span>
            <ul role="group" aria-label={g.titulo}>
              {g.opciones.map((o) => {
                n += 1;
                const i = n;
                return (
                  <li
                    key={o}
                    id={idOpcion(i)}
                    role="option"
                    aria-selected={valor === o}
                    data-activo={activo === i}
                    onPointerEnter={() => setActivo(i)}
                    onClick={() => elegir(i)}
                  >
                    {o}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
