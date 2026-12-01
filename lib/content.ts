export const site = {
  name: "Alexis Uziel Pavón",
  shortName: "Alexis Pavón",
  role: "Full Stack Developer",
  location: "Montecarlo, Misiones, Argentina",
  locality: "Montecarlo",
  region: "Misiones",
  email: "alexispavon010@gmail.com",
  url: "https://alexispavon.vercel.app",
  github: "https://github.com/AlexisPavon010",
  linkedin: "https://www.linkedin.com/in/alexispavon010",
  githubSince: "2018",
  description:
    "Portfolio de Alexis Uziel Pavón, Full Stack Developer en Argentina. Interfaces, APIs, sistemas backend y productos web con React, Next.js y NestJS.",
} as const;

export const nav = [
  { href: "/#perfil", label: "Perfil" },
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#arquitectura", label: "Arquitectura" },
  { href: "/#trayectoria", label: "Trayectoria" },
  { href: "/#formacion", label: "Formación" },
  { href: "/#contacto", label: "Contacto" },
] as const;

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  kind: "Sistema" | "Producto" | "Landing" | "Maqueta";
  period: string;
  context: string;
  summary: string;
  work: string[];
  stack: string[];
  links: ProjectLink[];
  group: "caso" | "laboratorio";
};

export const projects: Project[] = [
  {
    slug: "roles-y-permisos",
    title: "Roles y permisos",
    kind: "Sistema",
    period: "Diciembre 2024 — Enero 2026",
    context: "The Room Software LLC · Argentina",
    summary:
      "Sistema de roles y permisos para microservicios, con control por entidad, ruta y método HTTP.",
    work: [
      "Diseñé e implementé la gestión de roles y permisos con NestJS, Prisma ORM y PostgreSQL.",
      "La arquitectura usa microservicios comunicados con NATS para creación de usuarios, auditoría y sincronización de permisos.",
      "Los permisos se asignan por entidad y acción: GET, POST, PUT y DELETE. También cubren rutas y métodos HTTP.",
      "Cada grupo puede tener permisos distintos sobre cada entidad. Los usuarios heredan los permisos de sus grupos.",
      "La autenticación y la autorización funcionan con tokens JWT.",
    ],
    stack: ["NestJS", "Prisma", "PostgreSQL", "NATS", "JWT"],
    links: [
      {
        label: "The Room Software",
        href: "https://www.linkedin.com/company/the-room-software",
      },
    ],
    group: "caso",
  },
  {
    slug: "puente-soap-rest",
    title: "Puente SOAP a REST",
    kind: "Sistema",
    period: "Enero 2025 — Junio 2025",
    context: "The Room Software LLC · Buenos Aires",
    summary:
      "Proxy para recibir solicitudes SOAP de sistemas legados y derivarlas a microservicios REST.",
    work: [
      "Trabajé en un proxy que lee la cabecera SOAPAction y decide si transforma la solicitud o la reenvía sin cambios.",
      "Separé la lógica en métodos reutilizables para poder sumar nuevas acciones SOAP.",
      "Transformé mensajes entre XML y JSON con utilidades propias.",
      "Reescribí URLs embebidas en archivos WSDL para adaptarlas al entorno actual.",
      "Versioné la API en api/v1 sin romper las rutas legacy.",
    ],
    stack: ["NestJS", "SOAP", "REST", "XML", "JSON"],
    links: [
      {
        label: "The Room Software",
        href: "https://www.linkedin.com/company/the-room-software",
      },
    ],
    group: "caso",
  },
  {
    slug: "cuatro-carnes",
    title: "Cuatro Carnes",
    kind: "Producto",
    period: "21/02/2023 — 23/06/2024",
    context: "Ecommerce · Siendo Studio",
    summary:
      "Ecommerce de carnes de alta calidad, con compras en línea de cortes, acompañamientos y productos complementarios.",
    work: [
      "El producto publicado permite elegir cortes de carne fresca, acompañamientos y productos complementarios.",
      "En Siendo Studio, durante agosto de 2024, trabajé el backend con NestJS y Mongoose y el frontend con Ant Design.",
      "Implementé seguimiento de pedidos en tiempo real: cambios de estado, historial de eventos y una interfaz con Steps.",
      "Configuré cron jobs cada 10 minutos entre las 6:00 y las 22:00.",
      "Expuse una API REST consultada con fetch y armé paneles de administración con React y Next.js.",
      "El perfil de GitHub también documenta integraciones con WhatsApp, SMS, correo y PDF. Parte de ese código es privado.",
    ],
    stack: [
      "Next.js",
      "React",
      "NestJS",
      "Mongoose",
      "Ant Design",
      "TypeScript",
      "JavaScript",
      "SASS",
      "Moment.js",
    ],
    links: [
      { label: "Sitio", href: "https://cuatrocarnes.com" },
      {
        label: "Repositorio",
        href: "https://github.com/AlexisPavon010/cuatro-carnes",
      },
    ],
    group: "caso",
  },
  {
    slug: "aneuswimwear",
    title: "Aneuswimwear",
    kind: "Producto",
    period: "Un año de frontend",
    context: "Ecommerce de trajes de baño",
    summary:
      "Ecommerce para comprar trajes de baño en línea. Un año de frontend con React.",
    work: [
      "El perfil de GitHub describe un año de frontend con React en el ecommerce de Aneuswimwear.",
      "El portfolio publica el producto como una tienda de trajes de baño de alta calidad, con compras en línea.",
      "El stack publicado en ese portfolio es Next.js, SASS y Ant Design.",
      "Las fechas cargadas en el portfolio anterior son 21/02/2023 y 23/06/2022.",
    ],
    stack: ["React", "Next.js", "SASS", "Ant Design", "TypeScript"],
    links: [
      { label: "Sitio", href: "https://www.aneuswimwear.com" },
      {
        label: "Repositorio",
        href: "https://github.com/AlexisPavon010/aneuswimwear",
      },
      {
        label: "Admin",
        href: "https://github.com/AlexisPavon010/Aneu-admin",
      },
    ],
    group: "caso",
  },
  {
    slug: "alma",
    title: "Alma",
    kind: "Producto",
    period: "04/05/2026",
    context: "Tienda y administración",
    summary:
      "Dos superficies para Alma Dulces: el sitio público y el panel de administración.",
    work: [
      "Alma Dulces presenta tortas, tartas y budines elaborados con ingredientes selectos.",
      "El portfolio publica el sitio y un admin separado, ambos con la misma base técnica.",
      "El stack declarado es React, Next.js, shadcn/ui y Prisma.",
    ],
    stack: ["React", "Next.js", "shadcn/ui", "Prisma"],
    links: [
      { label: "Alma Dulces", href: "https://alma-dulces.vercel.app/" },
      { label: "Alma Admin", href: "https://alma-admin-rust.vercel.app/" },
    ],
    group: "caso",
  },
  {
    slug: "burger-house",
    title: "Burger House",
    kind: "Landing",
    period: "24/11/2025 — 28/11/2025",
    context: "Landing para restaurante",
    summary:
      "Landing de hamburguesas con diseño responsivo y animaciones para la experiencia de uso.",
    work: [
      "Es una landing page para un restaurante de hamburguesas.",
      "El foco publicado es el diseño responsivo y las animaciones de la interfaz.",
      "El stack declarado es React, Next.js, shadcn/ui y SASS.",
    ],
    stack: ["React", "Next.js", "shadcn/ui", "SASS"],
    links: [
      { label: "Sitio", href: "https://burger-house-six.vercel.app/" },
      {
        label: "Repositorio",
        href: "https://github.com/AlexisPavon010/burguer-house-landing",
      },
    ],
    group: "caso",
  },
  {
    slug: "intercorp-marketing-awards",
    title: "Intercorp Marketing Awards",
    kind: "Producto",
    period: "28/04/2023",
    context: "Sitio de premiación",
    summary:
      "Sitio para un premio que destaca campañas e ideas de marketing de las marcas de Intercorp.",
    work: [
      "El proyecto presenta un premio con categorías para acciones, campañas e ideas de marketing.",
      "Busca reconocer el impacto de esas iniciativas en los objetivos de negocio de las marcas de Intercorp.",
      "El stack declarado en el portfolio es React, SASS, HTML, Express y JavaScript.",
    ],
    stack: ["React", "SASS", "HTML", "Express", "JavaScript"],
    links: [],
    group: "caso",
  },
  {
    slug: "oasis-fundation",
    title: "Oasis Fundation",
    kind: "Maqueta",
    period: "28/07/2022",
    context: "Maquetación HTML y SASS",
    summary:
      "Maquetación de una aplicación web de sorteo de casas, hecha con HTML y SASS.",
    work: [
      "Es una maquetación, no un desarrollo de la red de una cadena de bloques.",
      "El portfolio la describe como la interfaz de una aplicación de sorteo de casas.",
      "Está construida con HTML y SASS.",
    ],
    stack: ["HTML", "SASS"],
    links: [
      {
        label: "Demo",
        href: "https://alexispavon010.github.io/oasis-fundation",
      },
      {
        label: "Repositorio",
        href: "https://github.com/AlexisPavon010/oasis-fundation",
      },
    ],
    group: "laboratorio",
  },
  {
    slug: "sushi-clone",
    title: "Sushi Clone",
    kind: "Maqueta",
    period: "21/07/2022",
    context: "Maquetación HTML y SASS",
    summary:
      "Maquetación responsiva de la interfaz de Sushi, una aplicación web3, en HTML y SASS.",
    work: [
      "Es la maquetación del diseño responsivo de una aplicación web3 descentralizada.",
      "El portfolio la documenta como un ejercicio de HTML y SASS.",
    ],
    stack: ["HTML", "SASS"],
    links: [
      { label: "Demo", href: "https://alexispavon010.github.io/Sushi" },
      { label: "Repositorio", href: "https://github.com/AlexisPavon010/Sushi" },
    ],
    group: "laboratorio",
  },
  {
    slug: "tesla-clone",
    title: "Tesla Clone",
    kind: "Maqueta",
    period: "17/05/2021",
    context: "Maquetación HTML y SASS",
    summary: "Maquetación responsiva del sitio de Tesla, desarrollada con HTML y SASS.",
    work: [
      "Es un ejercicio de maquetación del diseño responsivo de Tesla.",
      "Está desarrollada con HTML y SASS. El repositorio público está en JavaScript.",
    ],
    stack: ["HTML", "SASS", "JavaScript"],
    links: [
      { label: "Demo", href: "https://alexispavon010.github.io/Tesla-Clone" },
      {
        label: "Repositorio",
        href: "https://github.com/AlexisPavon010/Tesla-Clone",
      },
    ],
    group: "laboratorio",
  },
  {
    slug: "piedra-papel-tijera",
    title: "Piedra, papel o tijera",
    kind: "Maqueta",
    period: "06/10/2022",
    context: "Maquetación HTML y SASS",
    summary: "Maquetación del juego piedra, papel o tijera, con HTML y SASS.",
    work: [
      "Es la maquetación de un juego de piedra, papel o tijera.",
      "El portfolio la documenta en HTML y SASS.",
    ],
    stack: ["HTML", "SASS", "CSS"],
    links: [
      { label: "Demo", href: "https://fascinating-kataifi-c164ab.netlify.app" },
      {
        label: "Repositorio",
        href: "https://github.com/AlexisPavon010/rock-paper-scissors",
      },
    ],
    group: "laboratorio",
  },
];

export const cases = projects.filter((project) => project.group === "caso");
export const laboratory = projects.filter((project) => project.group === "laboratorio");

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNeighbors(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return {
    previous: index > 0 ? projects[index - 1] : null,
    next: index >= 0 && index < projects.length - 1 ? projects[index + 1] : null,
  };
}

export const layers = [
  {
    index: "01",
    title: "Interfaz",
    copy: "Interfaces responsivas, mantenibles y pensadas para la experiencia de uso.",
    items: [
      "HTML",
      "CSS",
      "SASS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "shadcn/ui",
      "Material UI",
      "Ant Design",
    ],
  },
  {
    index: "02",
    title: "Servicios",
    copy: "APIs, autorización y comunicación entre servicios.",
    items: ["Node.js", "NestJS", "Express", "REST", "JWT", "NATS"],
  },
  {
    index: "03",
    title: "Datos",
    copy: "Modelos relacionales y de documentos, según el sistema.",
    items: ["PostgreSQL", "Prisma", "MongoDB", "Mongoose"],
  },
  {
    index: "04",
    title: "Entorno",
    copy: "Herramientas con las que publica y versiona el trabajo.",
    items: ["Docker", "Git"],
  },
  {
    index: "05",
    title: "Integraciones",
    copy: "Conexiones que aparecen en los sistemas y productos publicados.",
    items: ["SOAP", "XML", "JSON", "WhatsApp", "SMS", "Correo", "PDF", "Cron jobs"],
  },
] as const;

export const timeline = [
  {
    org: "The Room Software LLC",
    role: "Full Stack Developer",
    period: "Diciembre 2024 — Enero 2026",
    place: "Argentina",
    href: "https://www.linkedin.com/company/the-room-software",
    summary:
      "Dos sistemas dentro del mismo equipo: permisos para microservicios y un puente entre SOAP y REST.",
    points: [
      "Roles y permisos con NestJS, Prisma, PostgreSQL, JWT y NATS. Control por entidad, ruta y método HTTP, con herencia desde grupos.",
      "De enero a junio de 2025, en Buenos Aires, un proxy SOAP que transforma o reenvía solicitudes hacia microservicios REST, reescribe WSDL y versiona la API.",
    ],
  },
  {
    org: "Siendo Studio",
    role: "Full Stack Developer",
    period: "Febrero 2023 — Enero 2024 · Agosto 2024",
    place: "Argentina · Buenos Aires",
    href: null,
    summary:
      "El detalle técnico publicado corresponde a agosto de 2024 y al trabajo sobre Cuatro Carnes.",
    points: [
      "Backend con NestJS y Mongoose, interfaz con Ant Design y automatización con cron jobs.",
      "Seguimiento de pedidos en tiempo real, historial de estados, API REST y paneles con React y Next.js.",
      "El cargo de febrero de 2023 a enero de 2024 está publicado sin un detalle adicional de tareas. Cuatro Carnes, en el portfolio, cubre del 21/02/2023 al 23/06/2024.",
    ],
  },
  {
    org: "Práctica pública",
    role: "GitHub · AlexisPavon010",
    period: "Desde noviembre de 2018",
    place: "Montecarlo, Misiones",
    href: "https://github.com/AlexisPavon010",
    summary:
      "Perfil público con maquetas, ejercicios y productos. El sitio anterior lo define como un camino autodidacta.",
    points: [
      "Las maquetas públicas empiezan, como mínimo, con Tesla Clone en mayo de 2021.",
      "En mis proyectos personales uso asistentes de IA, entre ellos Claude Code y Cursor.",
    ],
  },
] as const;

export const formation = [
  {
    title: "OpenAI: ejercicios prácticos y asistentes con React + NestJS",
    org: "Udemy",
    period: "2024",
    kind: "Curso",
  },
  {
    title: "Taller de creación de router para single page app con JavaScript",
    org: "Platzi",
    period: "Diciembre 2020",
    kind: "Certificación",
  },
  {
    title: "Curso práctico de React JS",
    org: "Platzi",
    period: "Octubre 2020",
    kind: "Certificación",
  },
  {
    title: "Curso básico de JavaScript",
    org: "Platzi",
    period: "Agosto 2020",
    kind: "Certificación",
  },
  {
    title: "Curso de Frontend Developer",
    org: "Platzi",
    period: "Julio 2020",
    kind: "Certificación",
  },
  {
    title: "Desarrollo Web Junior",
    org: "Platzi",
    period: "2020",
    kind: "Programa",
  },
] as const;

export const principles = [
  {
    title: "Interfaces con criterio",
    copy: "CSS, diseño responsive y librerías como Tailwind CSS y Material UI, con foco en usabilidad y rendimiento.",
  },
  {
    title: "Producto de punta a punta",
    copy: "Frontend, backend, APIs y bases de datos. Me interesa el detalle y proponer mejoras que sirvan al negocio y a quien usa el producto.",
  },
  {
    title: "Trabajo en equipo",
    copy: "Autodidacta, creativo y proactivo, con buena comunicación y facilidad para construir con otras personas.",
  },
] as const;
