export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlight?: string;
  summary: string;
  bullets: string[];
  tech: string[];
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  image: string;
  status: 'Producción' | 'Completado' | 'En desarrollo';
  repoUrl?: string;
  liveUrl?: string;
  isPrivate?: boolean;
}

export const SITE = {
  name: 'Ricardo Retamozo',
  fullName: 'Ricardo Manuel Retamozo Garay',
  handle: 'richidev',
  domain: 'richidev.cloud',
  url: 'https://richidev.cloud',
  role: 'Backend Developer · Sector Financiero & Cloud',
  tagline:
    'Backend Developer con más de 3 años de experiencia en el sector financiero. Especializado en Java, SQL Server, Node.js, migraciones tecnológicas y despliegues en AWS y Docker.',
  quote:
    '“Dedicarse muchas veces a una misma cosa con frecuencia vence al talento y al arte.”',
  bio: 'Soy desarrollador Backend de Arequipa, Perú, egresado de Diseño y Desarrollo de Software en Tecsup. Tengo experiencia construyendo y migrando sistemas críticos para banca, seguros y sector público, colaborando con equipos internacionales y desplegando soluciones propias en infraestructura Linux/Docker.',
  email: 'ricardo.retamozo.garay@gmail.com',
  location: 'Arequipa, Perú',
  availability: 'Disponible para proyectos y colaboraciones · Arequipa, Perú',
  socials: {
    github: 'https://github.com/ricardoretamozo',
    linkedin: 'https://www.linkedin.com/in/ricardo-retamozo/',
  },
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Analista Programador Backend',
    company: 'Bantotal',
    location: 'Arequipa, Perú · 2 viajes a Uruguay y 1 a Lima',
    period: '2023 – Actualidad',
    highlight: 'Actual · Sector Financiero & Equipos Internacionales',
    summary:
      'Desarrollo backend y evolución tecnológica en soluciones de core bancario para clientes del sector financiero, colaborando con equipos internacionales (incluyendo 2 viajes de trabajo a Uruguay y 1 a Lima).',
    bullets: [
      'Desarrollo y mantenimiento backend con Java 8, GeneXus 8, GeneXus X Evolution 13 y SQL Server.',
      'Despliegue, mantenimiento y procesos de migración tecnológica en entornos Java, Apache Tomcat y Node.js (Express).',
      'Exposición a entornos AS/400 y prácticas de ethical hacking y seguridad aplicadas a la banca.',
    ],
    tech: ['Java 8', 'GeneXus 8 / X Evo 13', 'SQL Server', 'Tomcat', 'Node.js', 'AS/400', 'Ethical Hacking'],
  },
  {
    role: 'Practicante de Soluciones de Tecnología',
    company: 'Consejeros y Corredores de Seguros S.A.',
    location: 'Arequipa, Perú',
    period: '2022 – 2023',
    highlight: 'Migración Tecnológica · Seguros',
    summary:
      'Participación clave en la migración de un sistema legacy de escritorio en C# hacia una plataforma web moderna en capas.',
    bullets: [
      'Migración a .NET Core 6, Angular 13 y SQL Server 2016 con arquitectura en capas escalable y mantenible.',
      'Implementación de tareas en segundo plano con Hangfire, adaptación de procedimientos almacenados y generación de reportes en Excel y Word.',
      'Incorporación de controles de seguridad, trazabilidad y entregas ágiles con buenas prácticas en Git.',
    ],
    tech: ['.NET Core 6', 'C#', 'Angular 13', 'SQL Server', 'Hangfire', 'Git'],
  },
  {
    role: 'Practicante de Desarrollo de Sistema Web',
    company: 'Poder Judicial de Arequipa',
    location: 'Arequipa, Perú',
    period: '2022',
    highlight: 'Sector Público · Mesa de Ayuda',
    summary:
      'Desarrollo de un sistema web de gestión de soporte técnico (ServiceDesk) para distintas sedes del Poder Judicial.',
    bullets: [
      'Diseño de base de datos relacional en PostgreSQL y lógica de negocio en Spring Boot bajo patrón MVC.',
      'Construcción de la interfaz de usuario en React trabajando con metodologías ágiles.',
    ],
    tech: ['Spring Boot', 'Java', 'React', 'PostgreSQL', 'MVC'],
  },
];

export const STACK_GROUPS = [
  {
    category: 'Backend & Lenguajes',
    items: ['Java', 'Spring Boot', 'Node.js (Express)', 'C# / .NET Core', 'Python / Django', 'Go', 'TypeScript'],
  },
  {
    category: 'Bases de Datos & Plataformas',
    items: ['SQL Server', 'PostgreSQL', 'MySQL / MariaDB', 'MongoDB', 'SQLite', 'GeneXus 8 / X Evo 13', 'AS/400'],
  },
  {
    category: 'Cloud, DevOps & Frontend',
    items: ['AWS (Lambda, Kinesis, S3, EC2)', 'Docker', 'Linux', 'Tomcat', 'Dokploy / Traefik', 'Angular', 'React', 'Astro'],
  },
];

export const HIGHLIGHTS = [
  {
    badge: 'Formación',
    title: 'Tecsup Arequipa (2019 – 2022)',
    description:
      'Carrera de Diseño y Desarrollo de Software. Enfoque en arquitectura de software, bases de datos, servidores Linux/Windows y metodologías ágiles.',
  },
  {
    badge: 'Logro Académico',
    title: 'Ganador Beca PRONABEC (2020)',
    description:
      'Beneficiario de la Beca de Continuidad de Estudios otorgada por PRONABEC en reconocimiento al rendimiento académico.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Revente — Backend API',
    subtitle: 'Marketplace de Entradas · 2026',
    description:
      'API backend contenerizada para un marketplace secundario de entradas, con login OTP + JWT, PostgreSQL y Flyway. Demo pública con Swagger, 27 tests (Testcontainers) y CI en GitHub Actions.',
    tech: ['Java 17', 'Spring Boot', 'PostgreSQL', 'Docker', 'GitHub Actions'],
    image: '/images/proyectos/revente.webp',
    status: 'Completado',
    repoUrl: 'https://github.com/ricardoretamozo/Revente',
    liveUrl: 'https://revente.richidev.cloud',
  },
  {
    title: 'Sistema de Asistencia Bethel',
    subtitle: 'Aplicación Full-Stack · 2026',
    description:
      'Sistema web ligero y rápido para el registro y control de asistencia en tiempo real, diseñado para despliegues simples y bajo consumo de recursos.',
    tech: ['Node.js', 'Express', 'SQLite', 'JavaScript'],
    image: '/images/proyectos/bethel.webp',
    status: 'Producción',
    repoUrl: 'https://github.com/ricardoretamozo/SistemaAsistenciaBethel',
    liveUrl: 'https://asistencia.richidev.cloud',
  },
  {
    title: 'Tienda — Punto de Venta',
    subtitle: 'POS e Inventario · 2025',
    description:
      'Sistema de punto de venta e inventario en uso en una bodega familiar: ventas por unidad o por kg, pagos con Yape y Plin, anulaciones con historial, reportes y alertas de stock bajo. Desplegado con Docker.',
    tech: ['React', 'Express', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
    image: '/images/proyectos/tienda.webp',
    status: 'Producción',
    isPrivate: true,
    liveUrl: 'https://tienda.richidev.cloud',
  },
  {
    title: 'ATrueque',
    subtitle: 'Marketplace Sostenible · 2024',
    description:
      'Backend de plataforma marketplace enfocada en el intercambio de artículos usados y economía circular, construido en Go y contenerizado con Docker.',
    tech: ['Go', 'Docker', 'REST API'],
    image: '/images/proyectos/atrueque.webp',
    status: 'Completado',
    isPrivate: true,
  },
  {
    title: 'ServiceDesk — Poder Judicial',
    subtitle: 'Gestión de Soporte Técnico · 2022',
    description:
      'Sistema web para registro, asignación y seguimiento de tickets e incidencias técnicas en distintas sedes del Poder Judicial de Arequipa.',
    tech: ['Spring Boot', 'React', 'PostgreSQL', 'Java'],
    image: '/images/proyectos/servicedesk.webp',
    status: 'Completado',
    isPrivate: true,
  },
];
