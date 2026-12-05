export interface ProjectItem {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  image: string;
  status: 'Producción' | 'Completado' | 'En desarrollo';
  repoUrl?: string;
  liveUrl?: string;
}

export const SITE = {
  name: 'Ricardo Retamozo',
  fullName: 'Ricardo M. Retamozo Garay',
  handle: 'richidev',
  domain: 'richidev.cloud',
  url: 'https://richidev.cloud',
  role: 'Backend Developer & Creador de Productos Digitales',
  tagline:
    'Construyo APIs robustas, arquitecturas escalables e infraestructura cloud para llevar ideas digitales a producción.',
  quote:
    '“Dedicarse muchas veces a una misma cosa con frecuencia vence al talento y al arte.”',
  bio: 'Empecé en la tecnología por la curiosidad de crear software desde cero. Hoy me enfoco en el desarrollo Backend, despliegue en servidores Linux/Docker y validación de productos web propios bajo richidev.cloud.',
  email: 'ricardo.retamozo.garay@gmail.com',
  location: 'Perú',
  availability: 'Disponible para proyectos y colaboraciones',
  socials: {
    github: 'https://github.com/ricardoretamozo',
    linkedin: 'https://www.linkedin.com/in/ricardoretamozo/',
  },
};

export const STACK_GROUPS = [
  {
    category: 'Backend',
    items: ['Java', 'Node.js', 'Python / Django REST', 'PHP', 'APIs REST'],
  },
  {
    category: 'Infraestructura & DevOps',
    items: ['Linux (Ubuntu)', 'Docker', 'Dokploy / Traefik', 'Tailscale', 'Git & CI/CD'],
  },
  {
    category: 'Frontend & Datos',
    items: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL / MySQL'],
  },
];

export const HIGHLIGHTS = [
  {
    badge: 'Formación',
    title: 'Tecsup (2019 – 2022)',
    description:
      'Formación técnica superior en desarrollo de software, bases de datos y arquitectura de aplicaciones.',
  },
  {
    badge: 'Logro',
    title: 'Ganador Beca PRONABEC (2020)',
    description:
      'Beneficiario de la Beca de Continuidad de Estudios otorgada por PRONABEC en mérito al rendimiento académico.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Corporación Riso E.I.R.L',
    subtitle: 'Módulo de Producción',
    description:
      'Sistema web para el control y seguimiento de procesos de producción desarrollado con API REST en Django y frontend en React.',
    tech: ['Python', 'Django REST', 'React', 'JavaScript'],
    image: '/images/tarjeta1.jpg',
    status: 'Completado',
    repoUrl: 'https://github.com/ricardoretamozo/corporacion_djangorest',
  },
  {
    title: 'Poder Judicial — ServiceDesk',
    subtitle: 'Gestión de Incidencias',
    description:
      'Plataforma para el registro, asignación y seguimiento de tickets e incidencias técnicas orientada a mejorar tiempos de respuesta.',
    tech: ['Backend', 'Web App', 'Git'],
    image: '/images/tarjeta4.jpg',
    status: 'Completado',
    repoUrl: 'https://github.com/ricardoretamozo/ServiceDesk',
  },
  {
    title: 'Brevi',
    subtitle: 'Aplicación Web',
    description:
      'Proyecto web orientado a la gestión ágil de tareas y flujos de trabajo con arquitectura modular.',
    tech: ['JavaScript', 'Web App', 'API'],
    image: '/images/tarjeta2.jpg',
    status: 'En desarrollo',
    repoUrl: 'https://github.com/ricardoretamozo/Brevi',
  },
  {
    title: 'TiendaYa / NetMarket',
    subtitle: 'Plataforma E-commerce',
    description:
      'Prototipo de comercio electrónico enfocado en catálogo de productos, gestión de pedidos y experiencia simple para compradores.',
    tech: ['Backend', 'E-commerce', 'Web'],
    image: '/images/tarjeta5.jpg',
    status: 'En desarrollo',
    repoUrl: 'https://github.com/ricardoretamozo/NetMarket',
  },
];
