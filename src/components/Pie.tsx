import Image from "next/image";
import Link from "next/link";
import { contacto, menu, redes } from "@/data/sitio";
import IconoRed from "./IconoRed";
import Luciernagas from "./Luciernagas";

export default function Pie() {
  return (
    <footer className="pie">
      <Luciernagas cantidad={22} />
      <div className="contenedor">
        <div className="pie-rejilla">
          <div className="pie-marca">
            <Image src="/logo1.png" alt="Luciérnaga" width={1100} height={255} />
            <p>
              Iluminamos el camino de líderes, empresas y organizaciones en la era digital: comunicación estratégica,
              marketing digital e inteligencia artificial.
            </p>
          </div>

          <nav aria-label="Pie de página">
            <p className="pie-titulo">Navegación</p>
            <ul className="pie-nav">
              {menu.map((m) => (
                <li key={m.href}>
                  <Link href={m.href}>{m.texto}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="pie-contacto">
            <p className="pie-titulo">Hablemos</p>
            <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a>
            <a href={contacto.telefonoHref}>{contacto.telefono}</a>
          </div>

          <div className="pie-redes">
            <p className="pie-titulo">Síguenos</p>
            <ul className="redes">
              {redes.map((r) => (
                <li key={r.nombre}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" aria-label={r.nombre}>
                    <IconoRed nombre={r.nombre} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>


        <div className="pie-legal">
          <span>© {new Date().getFullYear()} Luciérnaga Comunicaciones · {contacto.ciudad}</span>
          <Link href="/privacidad">Política de privacidad</Link>
        </div>
      </div>
    </footer>
  );
}
