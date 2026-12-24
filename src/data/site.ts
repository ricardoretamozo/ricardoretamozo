export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  bullets: string[];
  tech: string[];
}

export interface StackGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  badge: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  image: string;
  imageAlt: string;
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
  jobTitle: 'Backend Developer',
  role: 'Backend Developer · Node.js y GeneXus · Banca digital',
  profile:
    'Backend Developer con más de 3 años de experiencia en el sector financiero. Desarrollo APIs y procesos batch con Node.js y MongoDB, y mantengo sistemas bancarios en GeneXus. También construyo backends con Java y Spring Boot.',
  description:
    'Backend Developer con más de 3 años de experiencia en el sector financiero: APIs y procesos batch con Node.js y MongoDB, y sistemas bancarios en GeneXus.',
  bio: 'Soy desarrollador backend de Arequipa, Perú, egresado de Diseño y Desarrollo de Software en Tecsup y estudiante de Ingeniería de Sistemas en UPC. He trabajado en banca, seguros y sector público.',
  email: 'ricardo.retamozo.garay@gmail.com',
  location: 'Arequipa, Perú / Remoto',
  cv: '/CV-Ricardo-Retamozo.pdf',
  socials: {
    github: 'https://github.com/ricardoretamozo',
    linkedin: 'https://www.linkedin.com/in/ricardo-retamozo/',
  },
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Backend Developer',
    company: 'Bantotal',
    period: '2023 – Actualidad',
    bullets: [
      'Implementé APIs bancarias y procesos batch con Node.js y MongoDB, integrados al core mediante BTServices.',
      'Mantuve servicios de banca digital en GeneXus para personas, usuarios y productos financieros.',
      'Participé en la convivencia y migración entre dos versiones de una plataforma bancaria.',
      'Analicé incidencias de persistencia, sesiones y tokens en servicios sobre Tomcat.',
      'Brindé soporte presencial a equipos y clientes en Uruguay.',
    ],
    tech: ['Node.js', 'MongoDB', 'GeneXus', 'Tomcat'],
  },
  {
    role: 'Practicante de Soluciones de Tecnología',
    company: 'Consejeros y Corredores de Seguros',
    period: '2022 – 2023',
    bullets: [
      'Participé en la migración de un sistema de escritorio en C# a una plataforma web con .NET Core 6, Angular 13 y SQL Server.',
    ],
    tech: ['C#', '.NET Core 6', 'Angular 13', 'SQL Server'],
  },
  {
    role: 'Practicante de Desarrollo Web',
    company: 'Poder Judicial de Arequipa',
    period: '2022',
    bullets: [
      'Desarrollé un sistema de tickets de soporte con Java, Spring Boot, React y PostgreSQL.',
    ],
    tech: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'GeneXus', 'Java', 'Spring Boot', 'APIs REST'],
  },
  {
    category: 'Bases de datos',
    items: ['MongoDB', 'SQL Server', 'PostgreSQL'],
  },
  {
    category: 'Herramientas',
    items: ['Docker', 'Linux', 'Tomcat', 'Git', 'GitHub Actions'],
  },
  {
    category: 'Complementarias',
    items: ['React', 'Angular', '.NET Core'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    badge: 'En curso',
    title: 'Ingeniería de Sistemas',
    description: 'UPC.',
  },
  {
    badge: '2019 – 2022',
    title: 'Diseño y Desarrollo de Software',
    description: 'Tecsup Arequipa. Egresado.',
  },
  {
    badge: '2020',
    title: 'Beca PRONABEC',
    description: 'Beca de Continuidad de Estudios, durante la carrera en Tecsup.',
  },
  {
    badge: 'Idioma',
    title: 'Inglés',
    description: 'Básico, en curso hacia B1.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Revente API',
    subtitle: 'Marketplace de Entradas · 2026',
    description:
      'Backend de un marketplace de entradas con Java 17, Spring Boot, PostgreSQL y Flyway. Login con códigos por correo y con Google, JWT y verificación en dos pasos (2FA). Tests con Testcontainers y CI en GitHub Actions.',
    tech: ['Java 17', 'Spring Boot', 'PostgreSQL', 'Flyway', 'Testcontainers', 'GitHub Actions'],
    image: '/images/proyectos/revente.webp',
    imageAlt: 'Documentación Swagger de Revente API con sus endpoints',
    status: 'Completado',
    repoUrl: 'https://github.com/ricardoretamozo/Revente',
    liveUrl: 'https://revente.richidev.cloud',
  },
  {
    title: 'Tienda, punto de venta',
    subtitle: 'Ventas e Inventario · 2025',
    description:
      'Sistema de ventas e inventario en uso en una bodega familiar, con Node.js (Express), React, PostgreSQL y Docker.',
    tech: ['Node.js', 'Express', 'React', 'PostgreSQL', 'Docker'],
    image: '/images/proyectos/tienda.webp',
    imageAlt: 'Panel de Tienda con ventas totales, órdenes, stock bajo y productos más vendidos',
    status: 'Producción',
    isPrivate: true,
    liveUrl: 'https://tienda.richidev.cloud',
  },
  {
    title: 'Sistema de Asistencia Bethel',
    subtitle: 'Aplicación Full-Stack · 2026',
    description:
      'Sistema web ligero y rápido para el registro y control de asistencia en tiempo real, diseñado para despliegues simples y bajo consumo de recursos.',
    tech: ['Node.js', 'Express', 'SQLite', 'JavaScript'],
    image: '/images/proyectos/bethel.webp',
    imageAlt: 'Panel de asistencia con los servicios del día y la lista de miembros',
    status: 'Producción',
    repoUrl: 'https://github.com/ricardoretamozo/SistemaAsistenciaBethel',
    liveUrl: 'https://asistencia.richidev.cloud',
  },
  {
    title: 'ServiceDesk',
    subtitle: 'Gestión de Soporte Técnico · 2022',
    description:
      'Sistema web para registro, asignación y seguimiento de tickets e incidencias técnicas en distintas sedes del Poder Judicial de Arequipa.',
    tech: ['Spring Boot', 'React', 'PostgreSQL', 'Java'],
    image: '/images/proyectos/servicedesk.webp',
    imageAlt: 'Diagrama de ServiceDesk: frontend React, API Spring Boot, PostgreSQL y correo SMTP',
    status: 'Completado',
    isPrivate: true,
  },
  {
    title: 'ATrueque',
    subtitle: 'Marketplace Sostenible · 2024',
    description:
      'Backend de plataforma marketplace enfocada en el intercambio de artículos usados y economía circular, construido en Go y contenerizado con Docker.',
    tech: ['Go', 'Docker', 'REST API'],
    image: '/images/proyectos/atrueque.webp',
    imageAlt: 'Diagrama de ATrueque: clientes web y móvil, API en Go, PostgreSQL y Redis',
    status: 'Completado',
    isPrivate: true,
  },
];
