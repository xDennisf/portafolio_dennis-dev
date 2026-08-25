export interface ProjectExperience {
  id: string;
  title: string;
  category: 'Web' | 'Design' | 'Fullstack' | 'Mobile';
  period: string;
  company: string;
  description: string[];
  tags: string[];
  link?: string;
  github?: string;
}

export const EXPERIENCES_DATA: ProjectExperience[] = [
  {
    id: 'exp-1',
    title: 'Desarrollador Frontend & UI/UX',
    category: 'Web',
    period: '2024 - Presente',
    company: 'Tech Studio / Freelance',
    description: [
      'Desarrollo de aplicaciones web SPA interactivas con React, TypeScript y Tailwind.',
      'Diseño de sistemas de diseño atómicos y arquitecturas frontend escalables.',
      'Optimización de rendimiento Lighthouse 95+ y experiencia de usuario inmersiva.',
    ],
    tags: ['React', 'TypeScript', 'Tailwind', 'Next.js', 'Figma'],
    link: 'https://github.com/xDennisf',
    github: 'https://github.com/xDennisf',
  },
  {
    id: 'exp-2',
    title: 'Infographiste & Diseñador Web',
    category: 'Design',
    period: '2022 - 2024',
    company: 'Desamais (Groupe Findis)',
    description: [
      'Creación de sitios web interactivos, prototipos y maquetación UI/UX.',
      'Diseño de identidad de marca, material gráfico publicitario y newsletters.',
      'Gestión de contenidos y posicionamiento web.',
    ],
    tags: ['UI/UX', 'Photoshop', 'Illustrator', 'CSS3', 'WordPress'],
    link: 'https://github.com/xDennisf',
    github: 'https://github.com/xDennisf',
  },
  {
    id: 'exp-3',
    title: 'Desarrollador Full Stack & Proyectos Personales',
    category: 'Fullstack',
    period: '2021 - 2022',
    company: 'Proyectos Open Source',
    description: [
      'Portafolio interactivo con emulación de Windows 95/98.',
      'APIs RESTful con Node.js, Express y bases de datos relacionales.',
      'Integración de Web Audio API y animaciones CSS retro.',
    ],
    tags: ['React', 'Node.js', 'Web Audio', 'PostgreSQL'],
    link: 'https://github.com/xDennisf',
    github: 'https://github.com/xDennisf',
  },
];
