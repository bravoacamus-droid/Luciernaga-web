// Contenido de la home, extraído tal cual de la versión anterior de cada sección.

export const areas = [
    {
        title: "Comunicación Estratégica",
        enfoque: "Acción orientada a la percepción.",
        queHace: "Construir imagen, gestionar reputación, conectar emocionalmente, crear comunidad.",
        incluye: "Redes sociales, PR digital, storytelling, posicionamiento de líderes, gestión de crisis.",
        color: "#1F3FEA",
    },
    {
        title: "Marketing Digital",
        enfoque: "Crecimiento basado en data.",
        queHace: "Atraer, convertir, fidelizar y escalar audiencias con precisión.",
        incluye: "Campañas, anuncios, funnels, embudos, remarketing.",
        color: "#F33869",
    },
    {
        title: "Inteligencia Artificial",
        enfoque: "Tecnología con propósito.",
        queHace: "Optimizar procesos, automatizar tareas, generar insights y crear experiencias inteligentes.",
        incluye: "Creación de contenidos inteligentes, análisis predictivo, personalización.",
        color: "#FFED00",
    },
];

export const services = [
    {
        id: "01",
        title: "Branding",
        video: "/media/servicio-branding",
        description: "Construimos la identidad visual y estratégica de tu marca. Desde la concepción hasta la implementación, cada elemento comunica quién eres.",
        items: [
            { name: "Manual de Marca", description: "Directrices estratégicas que definen la esencia y aplicación coherente de tu identidad visual." },
            { name: "Brandboard", description: "Herramienta visual que sintetiza los elementos clave de tu marca en un formato ejecutivo." },
            { name: "Logotipos", description: "Diseño de símbolos distintivos que representan la personalidad y valores de tu organización." },
            { name: "Animación", description: "Movimiento estratégico que da vida a tu identidad visual en formatos digitales." },
        ],
    },
    {
        id: "02",
        title: "Producción Audiovisual",
        video: "/media/servicio-audiovisual",
        description: "Capturamos la esencia de tu marca a través de imágenes y videos que conectan, inspiran y venden.",
        items: [
            { name: "Fotografía de producto", description: "Imágenes profesionales que destacan las características y valor de tus productos." },
            { name: "Fotografía corporativa", description: "Retratos y ambientes que proyectan la cultura y profesionalismo de tu organización." },
            { name: "Videos comerciales", description: "Contenido audiovisual persuasivo diseñado para generar conversiones y ventas." },
            { name: "Videos corporativos", description: "Piezas institucionales que comunican tu propósito, cultura y logros empresariales." },
        ],
    },
    {
        id: "03",
        title: "Prevención de Crisis",
        video: "/media/servicio-crisis",
        description: "Anticipamos, preparamos y protegemos. Tu reputación es tu activo más valioso y merece un blindaje estratégico.",
        items: [
            { name: "Mapa de Riesgos", description: "Análisis anticipado de escenarios críticos que podrían comprometer tu reputación." },
            { name: "Comité de Crisis", description: "Equipo especializado preparado para responder eficazmente ante situaciones adversas." },
            { name: "Taller de Vocería", description: "Capacitación ejecutiva para comunicar con claridad y confianza en momentos críticos." },
            { name: "Manual de Crisis", description: "Protocolo estructurado de acción inmediata ante emergencias comunicacionales." },
        ],
    },
    {
        id: "04",
        title: "Posicionamiento en Medios",
        video: "/media/servicio-medios",
        description: "Posicionamos tu marca en los medios que importan. Generamos cobertura, credibilidad y alcance real.",
        items: [
            { name: "Difusión de Nota de Prensa", description: "Distribución estratégica de información relevante a medios clave de tu industria." },
            { name: "Gestión de entrevistas", description: "Coordinación y preparación de voceros para apariciones en medios tradicionales y digitales." },
            { name: "Difusión de reportes y/o estudios", description: "Amplificación del impacto de investigaciones y hallazgos de tu organización." },
        ],
    },
    {
        id: "05",
        title: "Responsabilidad Social",
        video: "/media/servicio-rse",
        description: "Integramos el impacto social en tu estrategia organizacional. Responsabilidad que genera valor compartido.",
        items: [
            { name: "Estudios de Línea Base", description: "Diagnóstico inicial de condiciones sociales y ambientales previo a intervenciones." },
            { name: "Matriz de Riesgos", description: "Identificación y priorización de impactos potenciales en comunidades y stakeholders." },
            { name: "Mapa de Actores Sociales", description: "Análisis estratégico de grupos de interés y su influencia en tus operaciones." },
        ],
    },
    {
        id: "06",
        title: "Desarrollo & Posicionamiento Web",
        video: null,
        description: "Diseñamos experiencias digitales que posicionan tu marca y convierten visitantes en clientes. Explora nuestros casos de éxito:",
        items: [
            { name: "Sitio Web", description: "Plataformas digitales optimizadas que convierten visitantes en clientes y oportunidades." },
            { name: "Posicionamiento SEO y SEM", description: "Estrategias de visibilidad orgánica y pagada que amplifican tu presencia digital." },
            { name: "Redacción de blog", description: "Contenido estratégico que educa, posiciona y genera autoridad en tu industria." },
        ],
    },
];

export const webProjects = [
    {
        title: "Promptive Agency",
        url: "https://promptiveagency.com",
        media: "/media/web-promptive",
        category: "Agencia Growth & Marketing",
        longDesc: "Desarrollo de ecosistema digital de alto rendimiento. Implementación de secciones interactivas para servicios de IA, Web3 y estrategias de conversión.",
    },
    {
        title: "Mandrágora Consultores",
        url: "https://mandragoraconsultores.com",
        media: "/media/web-mandragora",
        category: "Consultoría Ambiental",
        longDesc: "Diseño y desarrollo de portal corporativo escalable. Estructuración de arquitectura de información para servicios complejos de ingeniería y sostenibilidad.",
    },
    {
        title: "Ravmar Logistics",
        url: "https://www.ravmarlogistics.com",
        media: "/media/web-ravmar",
        category: "Agencia de Carga Internacional",
        longDesc: "Desarrollo web corporativo enfocado en UX internacional. Integración visual de credenciales BASC/IATA y sistema de presentación de trazabilidad logística.",
    },
    {
        title: "Estudio Llacza & Asociados",
        url: "https://estudiollacza.com",
        media: "/media/web-llacza",
        category: "Firma Legal Corporativa",
        longDesc: "Transformación digital completa. Diseño de interfaz sobria y profesional que optimiza la presentación de áreas de práctica legal y facilita la captación de clientes.",
    },
    {
        title: "Morrison Pizza",
        url: "https://morrisonpizza.vercel.app",
        media: "/media/web-morrison",
        category: "E-commerce Gastronómico",
        longDesc: "Ingeniería de software a medida: Desarrollo de 'Pizza Builder' interactivo, carta inteligente con variantes complejas y motor de pedidos en tiempo real.",
    },
    {
        title: "Gophora AI",
        url: "https://www.gophora.com/organizations",
        media: "/media/web-gophora",
        category: "Plataforma Web3 & IA",
        longDesc: "Desarrollo End-to-End de plataforma descentralizada. Arquitectura de sistema de roles, integración de economía tokenizada y motor de IA para matchmaking.",
    },
];

export const consultorias = [
    {
        title: "Marca Personal",
        image: "/images/consultorias/marca personal.webp",
        tag: "Líder profesional",
        target: "Dirigida a líderes, CEOs, emprendedores, mujeres profesionales, etc.",
        quote: "“Tu nombre ya es una marca, te des cuenta o no. Hagamos que juegue a tu favor”.",
        desc: "Activa tu posicionamiento como líder, conecta con oportunidades y construye una huella digital que represente tu verdadero valor.",
    },
    {
        title: "Comunicación Corporativa",
        image: "/images/consultorias/comunicacion corporativa.webp",
        tag: "Empresa",
        target: "Para empresas, instituciones, consultoras.",
        quote: "“Si tu marca no comunica con intención, otros llenarán el silencio por ti.”",
        desc: "Transforma tu comunicación en una ventaja competitiva y convierte cada punto de contacto en un refuerzo de tu reputación.",
    },
    {
        title: "Comunicación Interna",
        image: "/images/consultorias/comunicacion interna.webp",
        tag: "Colaboradores",
        target: "Para gestionar cultura organizacional y clima laboral.",
        quote: "“Una cultura fuerte no se improvisa: se comunica, se escucha y se construye cada día.”",
        desc: "Activa una comunicación que inspire, alinee y conecte emocionalmente a tu equipo con la visión de tu empresa.",
    },
    {
        title: "Comunicación Política",
        image: "/images/consultorias/comunicacion politica.webp",
        tag: "Perfil político",
        target: "Para candidatos, autoridades, partidos, equipos técnicos.",
        quote: "“No basta con tener la razón, necesitas conectar y persuadir con estrategia.”",
        desc: "Consolida tu liderazgo, controla la narrativa y gana influencia real en el terreno donde hoy se decide todo: lo digital.",
    },
];

export const methodSteps = [
    { char: "S", title: "Situación", subtitle: "Diagnóstico", color: "#1F3FEA", image: "/images/metodo/fase1horizontal.webp",
        text: "Evaluamos el estado actual de tu marca, su posicionamiento, percepción y canales digitales para identificar fortalezas, oportunidades y brechas." },
    { char: "E", title: "Estrategia", subtitle: "Hoja de Ruta", color: "#F33869", image: "/images/metodo/fase2horizontal.webp",
        text: "Trazamos el camino. Definimos objetivos claros, públicos clave y la dirección que alineará todas tus acciones con tus metas de negocio." },
    { char: "N", title: "Narrativa", subtitle: "Voz Auténtica", color: "#FFED00", image: "/images/metodo/fase3horizontal.webp",
        text: "Construimos tu voz. Diseñamos el mensaje central, tono, pilares de contenido y storytelling que conecten con tu audiencia desde la autenticidad." },
    { char: "T", title: "Tácticas", subtitle: "Visibilidad", color: "#1F3FEA", image: "/images/metodo/fase4horizontal.webp",
        text: "Seleccionamos los canales y acciones más efectivos (redes, web, email, UGC/EGC) para que tu marca se vea donde importa y cuando importa." },
    { char: "I", title: "Impulso", subtitle: "Aceleración Digital", color: "#F33869", image: "/images/metodo/fase5horizontal.webp",
        text: "Activamos campañas, contenidos, automatizaciones y herramientas de IA que potencien tu presencia, generen interacción y conviertan." },
    { char: "D", title: "Despliegue", subtitle: "Ejecución", color: "#FFED00", image: "/images/metodo/fase6horizontal.webp",
        text: "Ejecutamos con orden. Implementamos tu plan integral asegurando coherencia visual, discursiva y estratégica en todos los frentes." },
    { char: "O", title: "Optimización", subtitle: "Mejora Continua", color: "#1F3FEA", image: "/images/metodo/fase7horizontal.webp",
        text: "Medimos, analizamos y afinamos. A partir de los datos, ajustamos continuamente para maximizar resultados y garantizar evolución constante." },
];

export const projectImages = [
    "1.webp", "10.jpeg", "2.webp", "11.png", "3.png", "12.png", "4.png", "13.png", "5.png",
    "14.jpeg", "6.webp", "15.png", "7.webp", "16.png", "8.png", "17.png", "9.webp", "18.webp",
].map((f) => `/images/proyects/${f}`);

export const clientLogos = [
    "Logo ESAN.jpg", "Uni-logo_transparente_granate.png", "Untitled design (19).png",
    "Untitled design (20).png", "Untitled design (21).png", "Untitled design (22).png",
    "Untitled design (23).png", "Untitled design (24).png", "Untitled design (25).png",
    "Untitled design (26).png", "Untitled design (27).png", "Untitled design (28).png",
    "Untitled design (29).png", "Untitled design (30).png", "Untitled design (31).png",
    "Untitled design (32).png", "Untitled design (33).png", "Untitled design (34).png",
    "Untitled design (35).png", "Untitled design (36).png", "Untitled design (37).png",
    "Untitled design (38).png", "Untitled design (39).png", "Untitled design (40).png",
    "Untitled design (41).png", "Untitled design (42).png", "images (3)-Photoroom.png",
    "unnamed (5).jpg",
].map((f) => `/images/logos/${f}`);

export const team = [
    {
        name: "Biluz Fernández",
        role: "Founder & CEO",
        image: "/images/team-hd/biluz.webp",
        description: "Magíster en Dirección de Comunicación Corporativa (URJC, España). Bachiller en Comunicación Social (UNMSM). Diplomados en ESAN y USMP. Experiencia con marcas nacionales e internacionales en Perú, España, México y Ecuador.",
        linkedin: "https://www.linkedin.com/in/luciernagacomunica/",
    },
    {
        name: "Karl Fernández",
        role: "Director C.",
        image: "/images/team-hd/karl3.webp",
        description: "Magíster en Formación Directiva (USAT). Diplomado en Marketing y Ventas (CENTRUM). Experto en estrategias comerciales, optimización de procesos y análisis de KPIs.",
        linkedin: null,
    },
    {
        name: "Saúl Salazar",
        role: "Gestión de Crisis",
        image: "/images/team-hd/Saul.webp",
        description: "Especialista en gestión de crisis y comunicación política con amplia experiencia en el sector público y privado.",
        linkedin: null,
    },
    {
        name: "Karol Luciano",
        role: "Relaciones P.",
        image: "/images/team-hd/karol1.webp",
        description: "Experta en relaciones públicas y gestión de influencers, conectando marcas con audiencias clave.",
        linkedin: null,
    },
    {
        name: "Jean Pierre Battistini",
        role: "Branding",
        image: "/images/team-hd/jean3.webp",
        description: "Creativo apasionado por la construcción de marcas sólidas y memorables a través de identidad visual estratégica.",
        linkedin: null,
    },
    {
        name: "Luigi Bravo",
        role: "Tech & Innovation",
        image: "/images/team-hd/luigi5.webp",
        description: "Impulsando la transformación digital, la innovación tecnológica y el marketing digital para el crecimiento de marcas.",
        linkedin: "https://www.linkedin.com/in/luigi-emerson-bravo-arribasplata-672a43219",
    },
];

export const courses = [
    {
        id: "prompting",
        title: "Prompting para ChatGPT y herramientas IA",
        type: "Diplomado Internacional",
        detail: "Diplomado Internacional",
        image: "/images/cursos/prompting.png",
        logo: "/images/cursos/logoprompting.png",
        description: "Domina la ingeniería de prompts. Aprende a estructurar comandos precisos para maximizar el potencial de ChatGPT y otras IAs generativas.",
        target: "Profesionales, Marketers y Devs.",
    },
    {
        id: "linkedin",
        title: "LinkedIN desde cero con IA",
        type: "Taller Presencial",
        detail: "+ 150 asistentes",
        image: "/images/cursos/linkedin.png",
        logo: "/images/cursos/logolinkedin.png",
        description: "Potencia tu marca personal y estrategia B2B. Optimiza tu perfil, genera contenido viral y conecta con oportunidades de alto valor.",
        target: "Emprendedores y Buscadores de Empleo.",
    },
    {
        id: "netzun",
        title: "Cursos Netzun",
        type: "Plataforma Online",
        detail: "+ 8MIL Capacitados",
        image: "/images/cursos/netzun.png",
        logo: "/images/cursos/netzunlogo.png",
        description: "Acceso ilimitado a una biblioteca de conocimiento. Fórmate en las habilidades más demandadas con una plataforma líder.",
        target: "Estudiantes y Profesionales.",
    },
    {
        id: "liderazgo",
        title: "Liderazgo Femenino en la era de la IA",
        type: "Programa Exclusivo",
        detail: "+ 60 asistentes",
        image: "/images/cursos/liderazgo.png",
        logo: "/images/cursos/logoliderazgo.png",
        description: "Un programa exclusivo que fusiona habilidades directivas con el poder de la Inteligencia Artificial para mujeres visionarias.",
        target: "Mujeres Ejecutivas y Líderes.",
    },
    {
        id: "iaparamarcas",
        title: "IA para marcas con garra",
        type: "Bootcamp Intensivo",
        detail: "+ 150 asistentes",
        image: "/images/cursos/iaparamarcas.png",
        logo: "/images/cursos/logoiaparamarcas.png",
        description: "Marketing disruptivo. Crea identidades de marca sólidas y campañas impactantes utilizando herramientas de vanguardia.",
        target: "Agencias y Brand Managers.",
    },
];
