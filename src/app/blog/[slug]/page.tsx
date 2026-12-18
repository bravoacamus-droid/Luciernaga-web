import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CabezaPagina, Notas } from "@/components/Bloques";
import Flecha from "@/components/Flecha";
import { articulos } from "@/data/articulos";

const base = "https://luciernaga.pe";

export const dynamicParams = false;

export function generateStaticParams() {
  return articulos.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = articulos.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.subtitle,
    alternates: { canonical: `${base}/blog/${a.slug}` },
    openGraph: { title: a.title, description: a.subtitle, type: "article", locale: "es_PE", url: `${base}/blog/${a.slug}`, images: [{ url: a.image }] },
    twitter: { card: "summary_large_image", title: a.title, description: a.subtitle, images: [a.image] },
  };
}

export default async function Articulo({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const a = articulos.find((x) => x.slug === slug);
  if (!a) notFound();
  const url = encodeURIComponent(`${base}/blog/${a.slug}`);

  return (
    <article>
      <CabezaPagina rotulo={`Blog · ${a.category}`} titulo={a.title} lead={a.subtitle} />

      <section className="seccion tono-papel" aria-label={a.title} style={{ paddingTop: "clamp(40px, 5vw, 72px)" }}>
        <div className="contenedor">
          <figure className="articulo-foto" data-revelar="medio">
            <Image className="cubre" src={a.image} alt="" fill priority sizes="(max-width: 1320px) 100vw, 1320px" />
          </figure>
          <div className="articulo-rejilla">
            <dl className="ficha">
              <div><dt>Tema</dt><dd>{a.category}</dd></div>
              <div><dt>Fecha</dt><dd>{a.date.toLowerCase()}</dd></div>
              <div><dt>Lectura</dt><dd>{a.readTime}</dd></div>
              <div><dt>Autoría</dt><dd>Luciérnaga Editorial</dd></div>
              <div>
                <dt>Compartir</dt>
                <dd style={{ display: "flex", gap: 14 }}>
                  <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  <a href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noopener noreferrer">Facebook</a>
                  <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(a.title)}&url=${url}`} target="_blank" rel="noopener noreferrer">X</a>
                </dd>
              </div>
            </dl>
            <div className="articulo-cuerpo">
              <div className="prosa">{a.content}</div>
              <p style={{ marginTop: 48 }}>
                <Link href="/blog" className="enlace"><Flecha atras /> Volver al blog</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="seccion tono-marfil" aria-label="Más artículos">
        <div className="contenedor">
          <span className="rotulo">Sigue leyendo</span>
          <Notas limite={3} />
        </div>
      </section>
    </article>
  );
}
