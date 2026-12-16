// Fuente única de los artículos del blog (portada, índice y SEO).
// El cuerpo de cada artículo sigue en src/app/blog/[slug]/page.tsx.
export const posts = [
    {
        slug: "soberania-digital",
        date: "18 FEBRERO 2026",
        isoDate: "2026-02-18",
        title: "¿Es tu marca realmente soberana de su comunicación?",
        image: "/images/blog/marca.webp",
        category: "Estrategia",
        excerpt: "En un ecosistema dominado por algoritmos, la independencia ya no es opcional.",
    },
    {
        slug: "color-2026",
        date: "10 FEBRERO 2026",
        isoDate: "2026-02-10",
        title: "El color del año 2026: ¿Por qué el mundo del diseño reacciona así?",
        image: "/images/blog/colores.webp",
        category: "Tendencias",
        excerpt: 'Pantone ha hablado y el "Ethereal Mist" divide opiniones. Un análisis profundo.',
    },
    {
        slug: "ux-agentica",
        date: "05 ENERO 2026",
        isoDate: "2026-01-05",
        title: "UX en la Era Agéntica: Todo lo que debes saber sobre ChatGPT Atlas",
        image: "/images/blog/Agentica.webp",
        category: "Tecnología",
        excerpt: "La interfaz gráfica está muriendo. Bienvenido a la era de la intención.",
    },
    {
        slug: "renacimiento-print",
        date: "28 DICIEMBRE 2025",
        isoDate: "2025-12-28",
        title: "El Renacimiento del Print: ¿Por qué las marcas digitales están imprimiendo revistas?",
        image: "/images/blog/print.webp",
        category: "Cultura Visual",
        excerpt: "En un mundo efímero de stories de 24 horas, el papel se ha convertido en el nuevo lujo silencioso.",
    },
];
