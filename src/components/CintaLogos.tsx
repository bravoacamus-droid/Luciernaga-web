import Image from "next/image";
import { logosClientes } from "@/data/sitio";

/**
 * Franja de confianza bajo el hero: un carrusel infinito y discreto con los
 * logos de clientes (solo CSS). Con «reducir movimiento» queda quieto.
 */
export default function CintaLogos() {
  return (
    <section className="cinta" aria-label="Han confiado en nosotros">
      <div className="contenedor cinta-cuerpo">
        <p className="cinta-rotulo rotulo">Han confiado en nosotros</p>
        <div className="cinta-ventana">
          <ul className="cinta-pista">
            {[...logosClientes, ...logosClientes].map((src, i) => (
              <li key={i} aria-hidden={i >= logosClientes.length || undefined}>
                <Image src={src} alt="" width={240} height={160} sizes="140px" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
