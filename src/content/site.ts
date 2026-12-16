export const contact = {
    email: "biluzmeryfg@gmail.com",
    phone: "+51 947 557 907",
    phoneHref: "tel:+51947557907",
};

export const socials = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/luciernagacomunica/" },
    { name: "Facebook", href: "https://www.facebook.com/luciernagacomunica" },
    { name: "Instagram", href: "https://www.instagram.com/luciernagacomunica/" },
] as const;

// Orden de la home. Los href usan "/#" para que funcionen también desde /blog.
export const navLinks = [
    { href: "/#inicio", label: "Inicio" },
    { href: "/#nosotros", label: "Nosotros" },
    { href: "/#servicios", label: "Servicios" },
    { href: "/#consultorias", label: "Consultorías" },
    { href: "/#metodologia", label: "Método" },
    { href: "/#proyectos", label: "Experiencia" },
    { href: "/#equipo", label: "Equipo" },
    { href: "/#cursos", label: "Cursos" },
    { href: "/#blog", label: "Blog" },
    { href: "/#contacto", label: "Contáctanos" },
];
