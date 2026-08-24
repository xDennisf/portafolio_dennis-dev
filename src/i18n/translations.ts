export type Language = 'es' | 'en';

export interface ProjectItem {
  title: string;
  subtitle: string;
  tags: string[];
  color: string;
  icon: string;
  link: string;
}

export interface ExperienceItem {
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

export interface CertificationItem {
  title: string;
  desc: string;
}

export interface Translations {
  common: {
    ready: string;
    loading: string;
    copied: string;
    copyEmail: string;
    contact: string;
    getInTouch: string;
    soundActive: string;
    soundMuted: string;
    close: string;
    minimize: string;
    maximize: string;
    openOsMode: string;
    viewLandingMode: string;
    address: string;
    allRightsReserved: string;
    statusReady: string;
    internetZone: string;
    explorerMode: string;
    itemsLoaded: (count: number) => string;
  };
  landing: {
    pageTitle: string;
    brandBadge: string;
    nav: {
      skills: string;
      projects: string;
      experience: string;
      certifications: string;
    };
    hero: {
      tag: string;
      role1: string;
      role2: string;
      bio: string;
      viewWork: string;
      downloadResume: string;
      connectWithMe: string;
      paintTitle: string;
      codeSnippet: {
        code: string;
        builds: string;
        deploy: string;
        passion: string;
      };
    };
    skills: {
      sectionTitle: string;
    };
    featuredProjects: {
      sectionTitle: string;
      activeBadge: string;
      viewDetails: string;
      projects: ProjectItem[];
    };
    certifications: {
      sectionTitle: string;
      items: CertificationItem[];
      viewAll: string;
    };
    experience: {
      sectionTitle: string;
      viewFullResume: string;
      experiences: ExperienceItem[];
    };
    contactSection: {
      sectionTitle: string;
      headline: string;
      subtitle: string;
      ctaButton: string;
    };
  };
  os: {
    startMenu: {
      banner: string;
      landingView: string;
      about: string;
      projects: string;
      paint: string;
      contact: string;
      clippy: string;
      restart: string;
    };
    desktopIcons: {
      landing: string;
      about: string;
      portfolio: string;
      paint: string;
      contact: string;
    };
    windowTitles: {
      about: string;
      paint: string;
      projects: string;
      contact: string;
      clippy: string;
    };
    systemTray: {
      langTooltip: string;
      clockFallback: string;
    };
  };
  aboutApp: {
    traits: string[];
    toolbar: {
      folder: string;
      home: string;
      back: string;
      forward: string;
      refresh: string;
    };
    formationTitle: string;
    formationItems: string[];
    quote: string;
    skillsTitle: string;
    status: string;
    internetZone: string;
  };
  projectsApp: {
    categories: {
      all: string;
      web: string;
      design: string;
      fullstack: string;
    };
    toolbar: {
      folder: string;
      home: string;
      back: string;
      forward: string;
      copy: string;
    };
    viewProject: string;
    itemsCount: (count: number) => string;
    mode: string;
  };
  contactApp: {
    languagesSpoken: string;
    copiedAlert: string;
    copyButton: string;
    sendButton: string;
    emailSubject: string;
  };
  clippy: {
    messages: string[];
    nextTip: string;
    contactBtn: string;
    clickMe: string;
  };
}

export const translations: Record<Language, Translations> = {
  es: {
    common: {
      ready: 'Listo • 100% Windows 98',
      loading: 'Cargando...',
      copied: '✓ ¡Email copiado al portapapeles!',
      copyEmail: 'Copiar Email',
      contact: 'Contactar',
      getInTouch: 'CONTACTAR →',
      soundActive: 'Sonido activo (clic para silenciar)',
      soundMuted: 'Sonido silenciado (clic para activar)',
      close: 'Cerrar',
      minimize: 'Minimizar',
      maximize: 'Maximizar',
      openOsMode: '[ MODO ESCRITORIO OS ↗ ]',
      viewLandingMode: 'Vista Landing (One-Page)',
      address: 'Dirección:',
      allRightsReserved: 'Todos los derechos reservados.',
      statusReady: 'Estado: Listo',
      internetZone: 'Zona de Internet',
      explorerMode: 'Modo Explorador',
      itemsLoaded: (count: number) => `${count} elemento(s) cargados`,
    },
    landing: {
      pageTitle: 'Dennis Fuentes - Portfolio',
      brandBadge: 'DENNIS_DEV.EXE',
      nav: {
        skills: 'Habilidades',
        projects: 'Proyectos',
        experience: 'Experiencia',
        certifications: 'Certificaciones',
      },
      hero: {
        tag: "★ HOLA, SOY DENNIS",
        role1: 'FULLSTACK',
        role2: 'DEVELOPER',
        bio: 'Desarrollo aplicaciones web modernas, escalables e interactivas, convirtiendo ideas en productos de alto impacto con código limpio y eficiente.',
        viewWork: 'VER MI TRABAJO',
        downloadResume: 'DESCARGAR CV',
        connectWithMe: 'CONÉCTATE CONMIGO :',
        paintTitle: 'MS Paint - Retrato.bmp',
        codeSnippet: {
          code: "'TypeScript'",
          builds: "'React & 98.css'",
          deploy: "'Vercel'",
          passion: "'Resolver problemas'",
        },
      },
      skills: {
        sectionTitle: 'HABILIDADES →',
      },
      featuredProjects: {
        sectionTitle: 'PROYECTOS_DESTACADOS.EXE',
        activeBadge: 'PROYECTO ACTIVO',
        viewDetails: 'VER DETALLES',
        projects: [
          {
            title: 'WEATHERLY',
            subtitle: 'Aplicación del clima en tiempo real con gráficos dinámicos, pronósticos extendidos y diseño limpio.',
            tags: ['React', 'TypeScript', 'API', 'Tailwind'],
            color: '#008080',
            icon: '🌤️ 24°C',
            link: 'https://github.com',
          },
          {
            title: 'RETRO OS 98',
            subtitle: 'Escritorio interactivo de Windows 98 en la web con ventanas arrastrables, apps funcionales y audio retro.',
            tags: ['React', 'TypeScript', 'Web Audio', '98.css'],
            color: '#000080',
            icon: '💻 Win98',
            link: 'https://github.com',
          },
          {
            title: 'DESIGN SYSTEM PRO',
            subtitle: 'Biblioteca de componentes UI accesibles y tokens de diseño para productos SaaS escalables.',
            tags: ['Storybook', 'Figma', 'TypeScript', 'CSS'],
            color: '#800080',
            icon: '🎨 UI/UX',
            link: 'https://github.com',
          },
        ],
      },
      certifications: {
        sectionTitle: 'CERTIFICACIONES.DLL',
        items: [
          { title: 'Bachelor New Media Design', desc: 'Jönköping Univ. (Suecia)' },
          { title: 'BTS SIO Software Eng.', desc: 'Desarrollo & Nuevas Tecnologías' },
          { title: 'React & TypeScript Pro', desc: 'Arquitectura Frontend Escalable' },
        ],
        viewAll: 'VER TODAS LAS CERTIFICACIONES',
      },
      experience: {
        sectionTitle: 'HISTORIAL_CARRERA.LOG',
        viewFullResume: 'VER CV COMPLETO →',
        experiences: [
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
            link: 'https://github.com',
            github: 'https://github.com',
          },
          {
            id: 'exp-2',
            title: 'Diseñador Web & Desarrollador UI',
            category: 'Design',
            period: '2022 - 2024',
            company: 'Agencia Digital Creativa',
            description: [
              'Creación de sitios web interactivos, prototipos y maquetación UI/UX.',
              'Diseño de identidad de marca, material gráfico publicitario y newsletters.',
              'Gestión de contenidos y posicionamiento web SEO.',
            ],
            tags: ['UI/UX', 'Photoshop', 'Illustrator', 'CSS3', 'WordPress'],
            link: 'https://github.com',
            github: 'https://github.com',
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
            link: 'https://github.com',
            github: 'https://github.com',
          },
        ],
      },
      contactSection: {
        sectionTitle: 'CONTACTO_DAEMON.EXE',
        headline: 'CONSTRUYAMOS\nALGO INCREÍBLE\nJUNTOS.',
        subtitle: 'Disponible para proyectos freelance y oportunidades a tiempo completo.',
        ctaButton: 'PONTE EN CONTACTO →',
      },
    },
    os: {
      startMenu: {
        banner: 'Windows',
        landingView: 'Vista Landing (One-Page)',
        about: 'Sobre mí / Bio',
        projects: 'Proyectos & Experiencias',
        paint: 'Paint (Retrato & Dibujo)',
        contact: 'Contacto',
        clippy: 'Asistente Clippy',
        restart: 'Reiniciar SO...',
      },
      desktopIcons: {
        landing: 'Vista Landing\n(One-Page)',
        about: 'Dennis Fuentes\nBio & Perfil',
        portfolio: 'Portafolio\nProyectos',
        paint: 'Paint\nDibujo',
        contact: 'Contacto\nEmail',
      },
      windowTitles: {
        about: 'Sobre mí - Perfil & Habilidades',
        paint: 'Dennis Fuentes - Paint',
        projects: 'Experiencias & Proyectos',
        contact: 'Contacto',
        clippy: '¡Asistente Virtual Clippy!',
      },
      systemTray: {
        langTooltip: 'Idioma: Español (clic para cambiar a English)',
        clockFallback: '12:00 PM',
      },
    },
    aboutApp: {
      traits: ['Creativo', 'Riguroso', 'Autónomo', 'Dinámico', 'Colaborativo'],
      toolbar: {
        folder: 'Carpeta',
        home: 'Inicio',
        back: 'Atrás',
        forward: 'Adelante',
        refresh: 'Actualizar',
      },
      formationTitle: 'Formación & Perfil :',
      formationItems: [
        '• Bachelor New Media Design - Suecia (Jönköping Univ.)',
        '• BTS SIO - Desarrollo de Software & Nuevas Tecnologías',
      ],
      quote: '"Enfocado en crear experiencias web inmersivas, código limpio y arquitectura frontend moderna."',
      skillsTitle: 'Habilidades & Competencias :',
      status: 'Estado: Listo',
      internetZone: 'Zona de Internet',
    },
    projectsApp: {
      categories: {
        all: 'Todos',
        web: 'Web',
        design: 'Diseño',
        fullstack: 'Fullstack',
      },
      toolbar: {
        folder: 'Carpeta',
        home: 'Inicio',
        back: 'Atrás',
        forward: 'Adelante',
        copy: 'Copiar',
      },
      viewProject: 'Ver Proyecto ↗',
      itemsCount: (count: number) => `${count} elemento(s) cargados`,
      mode: 'Modo Explorador',
    },
    contactApp: {
      languagesSpoken: 'Español, Inglés',
      copiedAlert: '✓ ¡Email copiado al portapapeles!',
      copyButton: 'Copiar Email',
      sendButton: 'Contactar',
      emailSubject: 'Contacto desde Portafolio Retro',
    },
    clippy: {
      messages: [
        '¡Hola! Parece que estás explorando mi portafolio. ¿Te gustaría ver mis proyectos?',
        'Consejo: Puedes arrastrar y redimensionar todas las ventanas como en Windows 98.',
        '¿Sabías que puedes dibujar libremente en la aplicación de Paint?',
        '¡No olvides revisar mis habilidades con barras de progreso estilo retro!',
        'Haz doble clic en cualquier icono del escritorio para abrir una aplicación.',
      ],
      nextTip: 'Siguiente Consejo',
      contactBtn: 'Contactar',
      clickMe: '¡Haz clic en mí!',
    },
  },
  en: {
    common: {
      ready: 'Ready • 100% Windows 98',
      loading: 'Loading...',
      copied: '✓ Email copied to clipboard!',
      copyEmail: 'Copy Email',
      contact: 'Contact',
      getInTouch: 'GET IN TOUCH →',
      soundActive: 'Sound enabled (click to mute)',
      soundMuted: 'Sound muted (click to unmute)',
      close: 'Close',
      minimize: 'Minimize',
      maximize: 'Maximize',
      openOsMode: '[ DESKTOP OS MODE ↗ ]',
      viewLandingMode: 'Landing View (One-Page)',
      address: 'Address:',
      allRightsReserved: 'All rights reserved.',
      statusReady: 'Status: Ready',
      internetZone: 'Internet Zone',
      explorerMode: 'Explorer Mode',
      itemsLoaded: (count: number) => `${count} item(s) loaded`,
    },
    landing: {
      pageTitle: 'Dennis Fuentes - Portfolio',
      brandBadge: 'DENNIS_DEV.EXE',
      nav: {
        skills: 'Skills',
        projects: 'Projects',
        experience: 'Experience',
        certifications: 'Certifications',
      },
      hero: {
        tag: "★ HEY, I'M DENNIS",
        role1: 'FULLSTACK',
        role2: 'DEVELOPER',
        bio: 'I build modern, scalable and interactive web applications, turning creative ideas into high-impact digital products with clean, efficient code.',
        viewWork: 'VIEW MY WORK',
        downloadResume: 'DOWNLOAD RESUME',
        connectWithMe: 'CONNECT WITH ME :',
        paintTitle: 'MS Paint - Portrait.bmp',
        codeSnippet: {
          code: "'TypeScript'",
          builds: "'React & 98.css'",
          deploy: "'Vercel'",
          passion: "'Solving problems'",
        },
      },
      skills: {
        sectionTitle: 'SKILLS →',
      },
      featuredProjects: {
        sectionTitle: 'FEATURED_PROJECTS.EXE',
        activeBadge: 'ACTIVE PROJECT',
        viewDetails: 'VIEW DETAILS',
        projects: [
          {
            title: 'WEATHERLY',
            subtitle: 'Real-time weather application with interactive charts, extended forecasts, and modern UI.',
            tags: ['React', 'TypeScript', 'API', 'Tailwind'],
            color: '#008080',
            icon: '🌤️ 24°C',
            link: 'https://github.com',
          },
          {
            title: 'RETRO OS 98',
            subtitle: 'Fully interactive web-based Windows 98 desktop with draggable windows, functional apps, and retro audio.',
            tags: ['React', 'TypeScript', 'Web Audio', '98.css'],
            color: '#000080',
            icon: '💻 Win98',
            link: 'https://github.com',
          },
          {
            title: 'DESIGN SYSTEM PRO',
            subtitle: 'Accessible UI component library and design tokens built for high-traffic SaaS products.',
            tags: ['Storybook', 'Figma', 'TypeScript', 'CSS'],
            color: '#800080',
            icon: '🎨 UI/UX',
            link: 'https://github.com',
          },
        ],
      },
      certifications: {
        sectionTitle: 'CERTIFICATIONS.DLL',
        items: [
          { title: 'Bachelor New Media Design', desc: 'Jönköping Univ. (Sweden)' },
          { title: 'BTS SIO Software Eng.', desc: 'Software Engineering & Technologies' },
          { title: 'React & TypeScript Pro', desc: 'Scalable Frontend Architecture' },
        ],
        viewAll: 'VIEW ALL CERTIFICATIONS',
      },
      experience: {
        sectionTitle: 'CAREER_HISTORY.LOG',
        viewFullResume: 'VIEW FULL RESUME →',
        experiences: [
          {
            id: 'exp-1',
            title: 'Frontend & UI/UX Developer',
            category: 'Web',
            period: '2024 - Present',
            company: 'Tech Studio / Freelance',
            description: [
              'Development of interactive SPA web applications with React, TypeScript and Tailwind.',
              'Design of atomic design systems and scalable frontend architectures.',
              'Lighthouse 95+ performance optimization and immersive user experience.',
            ],
            tags: ['React', 'TypeScript', 'Tailwind', 'Next.js', 'Figma'],
            link: 'https://github.com',
            github: 'https://github.com',
          },
          {
            id: 'exp-2',
            title: 'Web Designer & UI Developer',
            category: 'Design',
            period: '2022 - 2024',
            company: 'Creative Digital Agency',
            description: [
              'Creation of interactive websites, UI/UX prototyping and layout design.',
              'Brand identity design, advertising graphics and marketing newsletters.',
              'Content management and web SEO optimization.',
            ],
            tags: ['UI/UX', 'Photoshop', 'Illustrator', 'CSS3', 'WordPress'],
            link: 'https://github.com',
            github: 'https://github.com',
          },
          {
            id: 'exp-3',
            title: 'Full Stack Developer & Open Source',
            category: 'Fullstack',
            period: '2021 - 2022',
            company: 'Open Source Projects',
            description: [
              'Interactive portfolio with Windows 95/98 desktop emulation.',
              'RESTful APIs with Node.js, Express and relational databases.',
              'Web Audio API integration and retro CSS animations.',
            ],
            tags: ['React', 'Node.js', 'Web Audio', 'PostgreSQL'],
            link: 'https://github.com',
            github: 'https://github.com',
          },
        ],
      },
      contactSection: {
        sectionTitle: 'CONTACT_DAEMON.EXE',
        headline: "LET'S BUILD\nSOMETHING\nAMAZING\nTOGETHER.",
        subtitle: 'Available for freelance projects & full-time developer roles.',
        ctaButton: 'GET IN TOUCH →',
      },
    },
    os: {
      startMenu: {
        banner: 'Windows',
        landingView: 'Landing View (One-Page)',
        about: 'About Me / Bio',
        projects: 'Projects & Experience',
        paint: 'Paint (Portrait & Drawing)',
        contact: 'Contact',
        clippy: 'Clippy Assistant',
        restart: 'Restart OS...',
      },
      desktopIcons: {
        landing: 'Landing View\n(One-Page)',
        about: 'Dennis Fuentes\nBio & Profile',
        portfolio: 'Portfolio\nProjects',
        paint: 'Paint\nDrawing',
        contact: 'Contact\nEmail',
      },
      windowTitles: {
        about: 'About Me - Profile & Skills',
        paint: 'Dennis Fuentes - Paint',
        projects: 'Experience & Projects',
        contact: 'Contact',
        clippy: 'Virtual Assistant Clippy!',
      },
      systemTray: {
        langTooltip: 'Language: English (click to switch to Español)',
        clockFallback: '12:00 PM',
      },
    },
    aboutApp: {
      traits: ['Creative', 'Rigorous', 'Autonomous', 'Dynamic', 'Team Player'],
      toolbar: {
        folder: 'Folder',
        home: 'Home',
        back: 'Back',
        forward: 'Forward',
        refresh: 'Refresh',
      },
      formationTitle: 'Education & Profile :',
      formationItems: [
        '• Bachelor New Media Design - Sweden (Jönköping Univ.)',
        '• BTS SIO - Software Development & New Technologies',
      ],
      quote: '"Focused on creating immersive web experiences, clean code, and modern frontend architecture."',
      skillsTitle: 'Skills & Competencies :',
      status: 'Status: Ready',
      internetZone: 'Internet Zone',
    },
    projectsApp: {
      categories: {
        all: 'All',
        web: 'Web',
        design: 'Design',
        fullstack: 'Fullstack',
      },
      toolbar: {
        folder: 'Folder',
        home: 'Home',
        back: 'Back',
        forward: 'Forward',
        copy: 'Copy',
      },
      viewProject: 'View Project ↗',
      itemsCount: (count: number) => `${count} item(s) loaded`,
      mode: 'Explorer Mode',
    },
    contactApp: {
      languagesSpoken: 'Spanish, English',
      copiedAlert: '✓ Email copied to clipboard!',
      copyButton: 'Copy Email',
      sendButton: 'Contact Me',
      emailSubject: 'Contact from Retro Portfolio',
    },
    clippy: {
      messages: [
        "Hi! Looks like you're exploring my portfolio. Would you like to check out my projects?",
        'Tip: You can drag and resize all windows just like in Windows 98.',
        'Did you know you can draw freely on the Paint application?',
        "Don't forget to check out my skills with retro-style progress bars!",
        'Double-click any desktop icon to open an application.',
      ],
      nextTip: 'Next Tip',
      contactBtn: 'Contact',
      clickMe: 'Click me!',
    },
  },
};
