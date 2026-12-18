/* Contenido del sitio, reciclado de la web anterior.
   Se retiraron cifras sin respaldo ("+10 años", "top 1%", nº de asistentes):
   si se confirman, se pueden volver a publicar. */

export const contacto = {
  correo: "biluzmeryfg@gmail.com",
  telefono: "+51 947 557 907",
  telefonoHref: "tel:+51947557907",
  ciudad: "Lima, Perú",
};

export const redes = [
  { nombre: "LinkedIn", url: "https://www.linkedin.com/in/luciernagacomunica/" },
  { nombre: "Instagram", url: "https://www.instagram.com/luciernagacomunica/" },
  { nombre: "Facebook", url: "https://www.facebook.com/luciernagacomunica" },
] as const;

/** Navegación original de Luciérnaga: cada entrada es una página. */
export const menu = [
  { href: "/", texto: "Inicio" },
  { href: "/nosotros", texto: "Nosotros" },
  { href: "/metodo", texto: "Método" },
  { href: "/servicios", texto: "Servicios" },
  { href: "/equipo", texto: "Equipo" },
  { href: "/cursos", texto: "Cursos" },
  { href: "/blog", texto: "Blog" },
  { href: "/contacto", texto: "Contáctanos" },
];

export const frentes = [
  {
    titulo: "Comunicación estratégica",
    corto: "Imagen, reputación y comunidad.",
    texto:
      "Construir imagen, gestionar reputación, conectar emocionalmente y crear comunidad. Redes sociales, PR digital, storytelling, posicionamiento de líderes y gestión de crisis.",
  },
  {
    titulo: "Marketing digital",
    corto: "Crecimiento basado en datos.",
    texto:
      "Atraer, convertir, fidelizar y escalar audiencias con precisión. Campañas, anuncios, embudos y remarketing: crecimiento basado en datos.",
  },
  {
    titulo: "Inteligencia artificial",
    corto: "Tecnología con propósito.",
    texto:
      "Optimizar procesos, automatizar tareas, generar insights y crear experiencias inteligentes. Contenidos, análisis predictivo y personalización: tecnología con propósito.",
  },
];

export const fases = [
  { letra: "S", titulo: "Situación", sub: "Diagnóstico", img: "fase1", texto: "Evaluamos el estado actual de tu marca, su posicionamiento, percepción y canales digitales para identificar fortalezas, oportunidades y brechas." },
  { letra: "E", titulo: "Estrategia", sub: "Hoja de ruta", img: "fase2", texto: "Trazamos el camino. Definimos objetivos claros, públicos clave y la dirección que alineará todas tus acciones con tus metas de negocio." },
  { letra: "N", titulo: "Narrativa", sub: "Voz auténtica", img: "fase3", texto: "Construimos tu voz. Diseñamos el mensaje central, tono, pilares de contenido y storytelling que conecten con tu audiencia desde la autenticidad." },
  { letra: "T", titulo: "Tácticas", sub: "Visibilidad", img: "fase4", texto: "Seleccionamos los canales y acciones más efectivos (redes, web, email, UGC/EGC) para que tu marca se vea donde importa y cuando importa." },
  { letra: "I", titulo: "Impulso", sub: "Aceleración digital", img: "fase5", texto: "Activamos campañas, contenidos, automatizaciones y herramientas de IA que potencien tu presencia, generen interacción y conviertan." },
  { letra: "D", titulo: "Despliegue", sub: "Ejecución", img: "fase6", texto: "Ejecutamos con orden. Implementamos tu plan integral asegurando coherencia visual, discursiva y estratégica en todos los frentes." },
  { letra: "O", titulo: "Optimización", sub: "Mejora continua", img: "fase7", texto: "Medimos, analizamos y afinamos. A partir de los datos, ajustamos continuamente para maximizar resultados y garantizar evolución constante." },
];

export const directora = {
  nombre: "Biluz Fernández",
  cargo: "Fundadora y CEO",
  foto: "/images/ceo.webp",
  linkedin: "https://www.linkedin.com/in/luciernagacomunica/",
  bio: "Magíster en Dirección de Comunicación Corporativa (URJC, España). Bachiller en Comunicación Social (UNMSM). Diplomados en ESAN y USMP. Experiencia con marcas nacionales e internacionales en Perú, España, México y Ecuador.",
};

export const equipo = [
  { nombre: "Karl Fernández", rol: "Dirección comercial", foto: "/images/team/karl3.png", bio: "Magíster en Formación Directiva (USAT). Diplomado en Marketing y Ventas (CENTRUM)." },
  { nombre: "Saúl Salazar", rol: "Gestión de crisis", foto: "/images/team/Saul.png", bio: "Gestión de crisis y comunicación política en el sector público y privado." },
  { nombre: "Karol Luciano", rol: "Relaciones públicas", foto: "/images/team/karol1.png", bio: "Relaciones públicas y gestión de influencers." },
  { nombre: "Jean Pierre Battistini", rol: "Branding", foto: "/images/team/jean3.png", bio: "Identidad visual estratégica." },
  { nombre: "Luigi Bravo", rol: "Tecnología e innovación", foto: "/images/team/luigi5.png", bio: "Transformación digital y marketing digital.", linkedin: "https://www.linkedin.com/in/luigi-emerson-bravo-arribasplata-672a43219" },
];

export const servicios = [
  {
    id: "branding",
    titulo: "Branding",
    video: "/images/servicios/video branding.mp4",
    texto: "Construimos la identidad visual y estratégica de tu marca. Desde la concepción hasta la implementación, cada elemento comunica quién eres.",
    puntos: ["Manual de marca", "Brandboard", "Logotipos", "Animación"],
  },
  {
    id: "audiovisual",
    titulo: "Producción audiovisual",
    video: "/images/servicios/audiovisuales.mp4",
    texto: "Capturamos la esencia de tu marca a través de imágenes y videos que conectan, inspiran y venden.",
    puntos: ["Fotografía de producto", "Fotografía corporativa", "Videos comerciales", "Videos corporativos"],
  },
  {
    id: "crisis",
    titulo: "Prevención de crisis",
    video: "/images/servicios/crisis.mp4",
    texto: "Anticipamos, preparamos y protegemos. Tu reputación es tu activo más valioso y merece un blindaje estratégico.",
    puntos: ["Mapa de riesgos", "Comité de crisis", "Taller de vocería", "Manual de crisis"],
  },
  {
    id: "medios",
    titulo: "Posicionamiento en medios",
    video: "/images/servicios/medios.mp4",
    texto: "Posicionamos tu marca en los medios que importan. Generamos cobertura, credibilidad y alcance.",
    puntos: ["Difusión de notas de prensa", "Gestión de entrevistas", "Difusión de reportes y estudios"],
  },
  {
    id: "responsabilidad-social",
    titulo: "Responsabilidad social",
    video: "/images/servicios/responsabilidad social.mp4",
    texto: "Integramos el impacto social en tu estrategia organizacional. Responsabilidad que genera valor compartido.",
    puntos: ["Estudios de línea base", "Matriz de riesgos", "Mapa de actores sociales"],
  },
];

export const consultorias = [
  {
    titulo: "Marca personal",
    para: "Líderes, CEOs, emprendedores y mujeres profesionales.",
    frase: "Tu nombre ya es una marca, te des cuenta o no. Hagamos que juegue a tu favor.",
    texto: "Activa tu posicionamiento como líder, conecta con oportunidades y construye una huella digital que represente tu verdadero valor.",
    img: "/images/team/biluz.png",
  },
  {
    titulo: "Comunicación corporativa",
    para: "Empresas, instituciones y consultoras.",
    frase: "Si tu marca no comunica con intención, otros llenarán el silencio por ti.",
    texto: "Transforma tu comunicación en una ventaja competitiva y convierte cada punto de contacto en un refuerzo de tu reputación.",
    img: "/images/consultorias/comunicacion corporativa.webp",
  },
  {
    titulo: "Comunicación interna",
    para: "Cultura organizacional y clima laboral.",
    frase: "Una cultura fuerte no se improvisa: se comunica, se escucha y se construye cada día.",
    texto: "Activa una comunicación que inspire, alinee y conecte emocionalmente a tu equipo con la visión de tu empresa.",
    img: "/images/consultorias/comunicacion interna.webp",
  },
  {
    titulo: "Comunicación política",
    para: "Candidatos, autoridades, partidos y equipos técnicos.",
    frase: "No basta con tener la razón, necesitas conectar y persuadir con estrategia.",
    texto: "Consolida tu liderazgo, controla la narrativa y gana influencia en el terreno donde hoy se decide todo: lo digital.",
    img: "/images/consultorias/comunicacion politica.webp",
  },
];

export const webs = [
  { titulo: "Promptive Agency", rubro: "Agencia de growth y marketing", url: "https://promptiveagency.com", video: "/images/webs/promptive.mp4", texto: "Ecosistema digital con secciones para servicios de IA, Web3 y estrategias de conversión." },
  { titulo: "Mandrágora Consultores", rubro: "Consultoría ambiental", url: "https://mandragoraconsultores.com", video: "/images/webs/mandragora.mp4", texto: "Portal corporativo con una arquitectura de información para servicios de ingeniería y sostenibilidad." },
  { titulo: "Ravmar Logistics", rubro: "Carga internacional", url: "https://www.ravmarlogistics.com", video: "/images/webs/ragma.mp4", texto: "Web corporativa para un público internacional, con credenciales BASC/IATA y presentación de la trazabilidad logística." },
  { titulo: "Estudio Llacza & Asociados", rubro: "Firma legal", url: "https://estudiollacza.com", video: "/images/webs/llazca.mp4", texto: "Interfaz sobria que ordena las áreas de práctica y facilita la captación de clientes." },
  { titulo: "Morrison Pizza", rubro: "E-commerce gastronómico", url: "https://morrisonpizza.vercel.app", video: "/images/webs/morrizon-pizza.mp4", texto: "Armador de pizzas, carta con variantes y motor de pedidos en tiempo real." },
  { titulo: "Gophora AI", rubro: "Plataforma Web3 e IA", url: "https://www.gophora.com/organizations", video: "/images/webs/gophora AI.mp4", texto: "Plataforma con sistema de roles, economía tokenizada y emparejamiento con IA." },
];

/** Fotos de proyectos para la galería de Servicios (la 15 y la 16 acompañan «Quiénes somos»). */
export const fotosProyectos = [
  "1.webp", "2.webp", "3.png", "4.png", "5.png", "6.webp", "7.webp", "8.png", "9.webp",
  "10.jpeg", "11.png", "12.png", "13.png", "14.jpeg", "17.png", "18.webp",
].map((f) => `/images/proyects/${f}`);

export const logosClientes = [
  "Logo ESAN.jpg",
  "Uni-logo_transparente_granate.png",
  ...Array.from({ length: 24 }, (_, i) => `Untitled design (${i + 19}).png`),
  "images (3)-Photoroom.png",
  "unnamed (5).jpg",
].map((f) => `/images/logos/${f}`);

export const cursos = [
  { titulo: "Prompting para ChatGPT y herramientas de IA", tipo: "Diplomado internacional", img: "/images/cursos/prompting.png", logo: "/images/cursos/logoprompting.png", texto: "Ingeniería de prompts: estructurar instrucciones precisas para aprovechar ChatGPT y otras IA generativas.", para: "Profesionales, marketers y desarrolladores." },
  { titulo: "LinkedIn desde cero con IA", tipo: "Taller presencial", img: "/images/cursos/linkedin.png", logo: "/images/cursos/logolinkedin.png", texto: "Marca personal y estrategia B2B: perfil optimizado, contenido y conexión con oportunidades.", para: "Emprendedores y personas en búsqueda de empleo." },
  { titulo: "Liderazgo femenino en la era de la IA", tipo: "Programa", img: "/images/cursos/liderazgo.png", logo: "/images/cursos/logoliderazgo.png", texto: "Habilidades directivas combinadas con el uso práctico de la inteligencia artificial.", para: "Mujeres ejecutivas y líderes." },
  { titulo: "IA para marcas con garra", tipo: "Bootcamp intensivo", img: "/images/cursos/iaparamarcas.png", logo: "/images/cursos/logoiaparamarcas.png", texto: "Identidades de marca y campañas creadas con herramientas de IA.", para: "Agencias y brand managers." },
  { titulo: "Cursos Netzun", tipo: "Plataforma online", img: "/images/cursos/netzun.png", logo: "/images/cursos/netzunlogo.png", texto: "Biblioteca de cursos para formarse en las habilidades más demandadas.", para: "Estudiantes y profesionales." },
];

export const extractos: Record<string, string> = {
  "soberania-digital": "En un ecosistema dominado por algoritmos, la independencia ya no es opcional.",
  "color-2026": "Por qué buscamos calma visual en medio del caos de la IA.",
  "ux-agentica": "La interfaz gráfica está muriendo. Bienvenido a la era de la intención.",
  "renacimiento-print": "En un mundo de stories de 24 horas, el papel se ha convertido en el nuevo lujo silencioso.",
};

/** Portada en carrusel: una diapositiva de presentación y una por frente de trabajo. */
export const portada = {
  hero: {
    lineas: ["Es momento de liderar", "con estrategia."],
    descripcion:
      "Acompañamos a líderes, empresas y organizaciones a posicionarse, crecer y evolucionar en el ecosistema digital.",
    cta: "Cuéntanos tu desafío",
    enlace: "Ver servicios",
    foto: "/images/metodo/fase7horizontal.webp",
    fotoAlt: "Reunión de trabajo frente a una pantalla con indicadores, en una oficina con vista a la ciudad.",
  },
  frentes: [
    {
      titulo: "Comunicación estratégica",
      texto: "Construimos imagen, gestionamos reputación y creamos comunidad alrededor de tu marca.",
      foto: "/images/consultorias/comunicacion corporativa.webp",
      fotoAlt: "Tres ejecutivos conversan de pie junto a un ventanal.",
    },
    {
      titulo: "Marketing digital",
      texto: "Atraemos, convertimos y fidelizamos audiencias con campañas basadas en datos.",
      foto: "/images/metodo/fase4horizontal.webp",
      fotoAlt: "Escritorio con pantallas que muestran redes, web y correo.",
    },
    {
      titulo: "Inteligencia artificial",
      texto: "Automatizamos procesos y creamos experiencias inteligentes: tecnología con propósito.",
      foto: "/images/metodo/fase1horizontal.webp",
      fotoAlt: "Representación de una red neuronal sobre un panel de datos.",
    },
  ],
};
