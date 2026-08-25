export type Language = 'es' | 'en';

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  period: string;
  category: string;
  description: string[];
  tags: string[];
  link?: string;
}

export interface ProjectItem {
  id: string;
  filename: string;
  title: string;
  category: 'Web' | 'Fullstack' | 'Design';
  categoryLabel: string;
  subtitle: string;
  tags: string[];
  size: string;
  color: string;
  icon: string;
  link: string;
}

export interface Translations {
  // Top-level Landing Page properties
  softwareDeveloper: string;
  heyImDennis: string;
  bio: string;
  viewWork: string;
  downloadResume: string;
  connectWithMe: string;
  skills: string;
  skillsSubtitle: string;
  featuredProjects: string;
  viewDetails: string;
  experience: string;
  viewFullResume: string;
  letsBuild: string;
  availableFor: string;
  getInTouch: string;
  copiedEmail: string;
  switchToOS: string;
  switchToLanding: string;
  activeProject: string;
  availableBadge: string;
  statusReady: string;
  codeSnippet: {
    code: string;
    builds: string;
    deploy: string;
    passion: string;
  };
  experienceList: Array<{ title: string; company: string; period: string; desc: string }>;
  projectsList: ProjectItem[];

  explorer: {
    title: string;
    menu: {
      file: string;
      edit: string;
      view: string;
      tools: string;
      help: string;
    };
    address: string;
    foldersTitle: string;
    treeView: string;
    desktop: string;
    projectsRoot: string;
    allFolders: string;
    webFolder: string;
    fullstackFolder: string;
    designFolder: string;
    dirLabel: string;
    capacityLabel: string;
    colFilename: string;
    colType: string;
    colStack: string;
    colAction: string;
    viewRepo: string;
    openProject: string;
    sizeLabel: string;
    activeLabel: string;
    techUsed: string;
    statusCount: (visible: number, total: number) => string;
    statusReady: string;
  };

  // Common UI
  common: {
    viewLandingMode: string;
    viewOSMode: string;
    mute: string;
    unmute: string;
    close: string;
    minimize: string;
    maximize: string;
    restore: string;
    address: string;
    themeDark: string;
    themeClassic: string;
    toggleTheme: string;
  };

  // Landing structure object for apps
  landing: {
    experience: {
      experiences: ExperienceItem[];
    };
  };

  // Apps inside Windows 98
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
    itemsCount: (n: number) => string;
    mode: string;
  };

  contactApp: {
    emailSubject: string;
    languagesSpoken: string;
    copiedAlert: string;
    copyButton: string;
    sendButton: string;
  };

  clippy: {
    landingMessages: string[];
    osMessages: string[];
    messages: string[];
    clickMe: string;
    nextTip: string;
    contactBtn: string;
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
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  es: {
    softwareDeveloper: 'FULLSTACK DEVELOPER',
    heyImDennis: '★ HEY, SOY DENNIS',
    bio: 'Desarrollo aplicaciones web escalables y convierto ideas en productos de alto impacto con código limpio, modular y eficiente.',
    viewWork: 'VER PROYECTOS',
    downloadResume: 'VER CV',
    connectWithMe: 'CONECTA CONMIGO :',
    skills: 'HABILIDADES',
    skillsSubtitle: 'Tecnologías y herramientas',
    featuredProjects: 'PROYECTOS DESTACADOS',
    viewDetails: 'VER DETALLES',
    experience: 'EXPERIENCIA',
    viewFullResume: 'VER CV COMPLETO',
    letsBuild: 'CONSTRUYAMOS ALGO INCREÍBLE JUNTOS.',
    availableFor: 'Disponible para proyectos freelance y puestos a tiempo completo o híbridos.',
    getInTouch: 'CONTACTAR →',
    copiedEmail: '✓ ¡Email copiado al portapapeles!',
    switchToOS: '[ MODO ESCRITORIO OS ↗ ]',
    switchToLanding: 'VOLVER A LANDING',
    activeProject: 'PROYECTO ACTIVO',
    availableBadge: '● Disponible para contratar',
    statusReady: 'Listo • 100% Windows 98',
    codeSnippet: {
      code: 'TypeScript',
      builds: 'React/CSS',
      deploy: 'Vercel',
      passion: 'Resolver problemas',
    },
    experienceList: [
      {
        title: 'Desarrollador Frontend Junior',
        company: 'TECHNOVA SOLUTIONS',
        period: '2024 - PRESENTE',
        desc: 'Desarrollo de interfaces de usuario interactivas y componentes reutilizables con React, TypeScript y Tailwind CSS.',
      },
      {
        title: 'Desarrollador Web Junior & UI/UX',
        company: 'CREATIVE STUDIO',
        period: '2023 - 2024',
        desc: 'Construcción y maquetación de sitios web adaptativos, optimización de diseño UI en Figma y control de versiones con Git.',
      },
      {
        title: 'Desarrollador FullStack Junior',
        company: 'PROYECTOS INDEPENDIENTES',
        period: '2023 - 2024',
        desc: 'Desarrollo de aplicaciones web completas (Frontend y Backend) con Node.js, Express, PostgreSQL y consumo de APIs REST.',
      },
    ],
    projectsList: [
      {
        id: 'proj-1',
        filename: 'Weatherly.exe',
        title: 'WEATHERLY',
        category: 'Web',
        categoryLabel: 'Aplicación Web',
        subtitle: 'Dashboard meteorológico en tiempo real con geolocalización, pronósticos por hora y gráficos interactivos.',
        tags: ['React', 'TypeScript', 'WeatherAPI', 'Tailwind'],
        size: '2.4 MB',
        color: '#008080',
        icon: '🌤️ 24°C',
        link: 'https://github.com/xDennisf',
      },
      {
        id: 'proj-2',
        filename: 'Retro_OS98.exe',
        title: 'RETRO OS 98',
        category: 'Fullstack',
        categoryLabel: 'Sistema Operativo Web',
        subtitle: 'Entorno de escritorio interactivo simulando Windows 98 con audio sintetizado, ventanas arrastrables y apps.',
        tags: ['React', 'TypeScript', 'Web Audio', '98.css'],
        size: '4.8 MB',
        color: '#000080',
        icon: '💻 Win98',
        link: 'https://github.com/xDennisf',
      },
      {
        id: 'proj-3',
        filename: 'Design_System.dll',
        title: 'DESIGN SYSTEM PRO',
        category: 'Design',
        categoryLabel: 'Librería UI/UX',
        subtitle: 'Biblioteca de componentes accesibles y tokens de diseño optimizados para plataformas SaaS de alto tráfico.',
        tags: ['Storybook', 'Figma', 'TypeScript', 'CSS'],
        size: '1.8 MB',
        color: '#800080',
        icon: '🎨 UI/UX',
        link: 'https://github.com/xDennisf',
      },
      {
        id: 'proj-4',
        filename: 'Crypto_Dashboard.exe',
        title: 'CRYPTO MATRIX',
        category: 'Web',
        categoryLabel: 'Aplicación Web',
        subtitle: 'Monitor financiero en tiempo real para criptomonedas y mercados globales con WebSockets y gráficos TradingView.',
        tags: ['Next.js', 'WebSockets', 'ChartJS', 'Tailwind'],
        size: '3.1 MB',
        color: '#1e3a8a',
        icon: '📈 BTC/USD',
        link: 'https://github.com/xDennisf',
      },
      {
        id: 'proj-5',
        filename: 'DevKanban_Pro.exe',
        title: 'DEV KANBAN PRO',
        category: 'Fullstack',
        categoryLabel: 'Gestión Ágil & Scrum',
        subtitle: 'Plataforma colaborativa de gestión de tareas y sprints en tiempo real con autenticación y drag-and-drop.',
        tags: ['React', 'Node.js', 'PostgreSQL', 'Prisma'],
        size: '5.2 MB',
        color: '#0f766e',
        icon: '📋 Kanban',
        link: 'https://github.com/xDennisf',
      },
      {
        id: 'proj-6',
        filename: 'Pixel_Editor_98.exe',
        title: 'PIXEL STUDIO 98',
        category: 'Design',
        categoryLabel: 'Herramienta de Diseño',
        subtitle: 'Editor web de sprites y arte pixelado con exportación a PNG, paletas retro de 16 colores y capas.',
        tags: ['HTML5 Canvas', 'TypeScript', 'PixelArt'],
        size: '1.5 MB',
        color: '#854d0e',
        icon: '🖌️ 8-Bit',
        link: 'https://github.com/xDennisf',
      },
      {
        id: 'proj-7',
        filename: 'Cloud_Store_API.sys',
        title: 'ECOMMERCE ENGINE',
        category: 'Fullstack',
        categoryLabel: 'API Microservicios',
        subtitle: 'Backend de comercio electrónico de alta concurrencia con Stripe Connect, caching Redis y GraphQL.',
        tags: ['Node.js', 'GraphQL', 'Redis', 'Docker'],
        size: '6.4 MB',
        color: '#374151',
        icon: '🛒 API v2',
        link: 'https://github.com/xDennisf',
      },
      {
        id: 'proj-8',
        filename: 'Fitness_Tracker.app',
        title: 'FIT TRACKER PWA',
        category: 'Web',
        categoryLabel: 'Aplicación Web Progresiva',
        subtitle: 'PWA para registro de entrenamientos y nutrición con soporte offline completo y sincronización en segundo plano.',
        tags: ['PWA', 'IndexedDB', 'React', 'Workbox'],
        size: '2.8 MB',
        color: '#047857',
        icon: '🏃 FitSync',
        link: 'https://github.com/xDennisf',
      },
    ],
    explorer: {
      title: 'Exploring - C:\\Projects',
      menu: {
        file: 'Archivo',
        edit: 'Edición',
        view: 'Ver',
        tools: 'Herramientas',
        help: 'Ayuda',
      },
      address: 'Dirección:',
      foldersTitle: 'Carpetas',
      treeView: 'Tree View',
      desktop: 'Escritorio',
      projectsRoot: 'Proyectos (C:)',
      allFolders: 'Todos (*.*)',
      webFolder: 'Aplicaciones Web',
      fullstackFolder: 'Sistemas FullStack',
      designFolder: 'Diseño & UI/UX',
      dirLabel: '📁 Directorio: C:\\Projects',
      capacityLabel: '💾 Capacidad: Ilimitada',
      colFilename: 'Nombre del Archivo',
      colType: 'Tipo / Categoría',
      colStack: 'Stack Tecnológico',
      colAction: 'Acción',
      viewRepo: 'Ver Repo ↗',
      openProject: 'ABRIR PROYECTO ↗',
      sizeLabel: 'Tamaño:',
      activeLabel: '✓ Activo',
      techUsed: 'Tecnologías Utilizadas:',
      statusCount: (visible: number, total: number) => `${visible} objeto(s) (${total} en total)`,
      statusReady: '100% Windows 98 Explorer',
    },
    common: {
      viewLandingMode: 'Vista Landing (One-Page)',
      viewOSMode: 'Modo Windows 98 (OS)',
      mute: 'Silenciar',
      unmute: 'Activar sonido',
      close: 'Cerrar',
      minimize: 'Minimizar',
      maximize: 'Maximizar',
      restore: 'Restaurar',
      address: 'Dirección:',
      themeDark: 'Modo Oscuro',
      themeClassic: 'Modo Clásico',
      toggleTheme: 'Cambiar Tema Visual',
    },
    landing: {
      experience: {
        experiences: [
          {
            id: 'exp-1',
            title: 'Desarrollador Frontend Junior',
            company: 'TechNova Solutions',
            period: '2024 - Presente',
            category: 'Web',
            description: [
              'Desarrollo de aplicaciones SPA modernas y componentes modulares con React y TypeScript.',
              'Integración fluida de APIs RESTful y optimización de experiencia de usuario en dispositivos móviles.',
            ],
            tags: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],
            link: 'https://github.com/xDennisf',
          },
          {
            id: 'exp-2',
            title: 'Desarrollador Web Junior & UI/UX',
            company: 'Creative Studio',
            period: '2023 - 2024',
            category: 'Design',
            description: [
              'Maquetación de sitios web interactivos y diseño de interfaces accesibles en Figma.',
              'Implementación de animaciones e interacciones frontend limpias y eficientes.',
            ],
            tags: ['UI/UX', 'Figma', 'CSS3', 'JavaScript'],
            link: 'https://github.com/xDennisf',
          },
          {
            id: 'exp-3',
            title: 'Desarrollador FullStack Junior',
            company: 'Proyectos Independientes',
            period: '2023 - 2024',
            category: 'Fullstack',
            description: [
              'Construcción de aplicaciones fullstack con Node.js, Express y bases de datos relacionales PostgreSQL.',
              'Despliegue y mantenimiento continuo de proyectos web en plataformas cloud.',
            ],
            tags: ['Node.js', 'PostgreSQL', 'Docker', 'React'],
            link: 'https://github.com/xDennisf',
          },
        ],
      },
    },
    aboutApp: {
      traits: ['Creativo', 'Riguroso', 'Autónomo', 'Dinámico', 'Trabajo en equipo'],
      toolbar: {
        folder: 'Carpeta',
        home: 'Inicio',
        back: 'Atrás',
        forward: 'Adelante',
        refresh: 'Recargar',
      },
      formationTitle: 'Formación Académica',
      formationItems: [
        '• Ingeniería de Software / Sistemas Computacionales',
        '• Desarrollo Web FullStack & Arquitectura Frontend',
      ],
      quote: '"Combinando la rigurosidad técnica con el diseño interactivo."',
      skillsTitle: 'Competencias Técnicas',
      status: 'Listo',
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
        folder: 'Carpetas',
        home: 'Inicio',
        back: 'Atrás',
        forward: 'Adelante',
        copy: 'Copiar',
      },
      viewProject: 'Ver Proyecto ↗',
      itemsCount: (n: number) => `${n} elementos`,
      mode: 'Modo Explorador',
    },
    contactApp: {
      emailSubject: 'Contacto desde Portafolio Windows 98',
      languagesSpoken: 'Español / Inglés',
      copiedAlert: '✓ ¡Email copiado al portapapeles!',
      copyButton: 'Copiar Email',
      sendButton: 'Enviar Correo',
    },
    clippy: {
      landingMessages: [
        '¡Hola! Estás explorando el portafolio de Dennis. ¡Es un FullStack Developer listo para crear proyectos de alto impacto!',
        '¿Sabías que arriba puedes pulsar [ MODO ESCRITORIO OS ↗ ] para dibujar en Paint y explorar ventanas interactivas?',
        'Puedes ver el código y repositorios de cada proyecto haciendo clic en las tarjetas o en su botón de GitHub.',
        '¿Buscas un desarrollador para tu equipo o proyecto freelance? Haz clic en "CONTACTAR" para enviarle un correo directo.',
        'Puedes cambiar entre Español e Inglés en cualquier momento desde el selector superior.',
      ],
      osMessages: [
        '¡Bienvenido al escritorio de Windows 98! Haz clic o toca los iconos del escritorio para abrir aplicaciones.',
        '¿Sabías que puedes dibujar libremente y cambiar de colores en la ventana de MS Paint?',
        'Puedes arrastrar, minimizar, maximizar y redimensionar las ventanas como en el Windows 98 original.',
        'Usa el botón "Start" de la barra inferior para reiniciar el sistema o volver rápidamente a la Vista Landing.',
        '¿Buscas contratar a Dennis? ¡Abre la ventana de Contacto o envíale un correo directo!',
      ],
      messages: [
        '¡Hola! Haz clic en el botón superior para explorar el modo OS a pantalla completa.',
        '¿Sabías que puedes dibujar sobre mi foto en la ventana de MS Paint?',
        '¡Haz doble clic en los iconos del escritorio para abrir más ventanas!',
        '¿Buscas un desarrollador FullStack? ¡Estás en el lugar indicado!',
      ],
      clickMe: '¡Haz clic para ver otro tip!',
      nextTip: 'Siguiente consejo',
      contactBtn: 'Contactar',
    },
    os: {
      startMenu: {
        banner: 'Windows',
        landingView: 'Vista Landing (One-Page)',
        about: 'Dennis Fuentes / Bio',
        projects: 'Proyectos & Exp.',
        paint: 'Paint (Dibujo)',
        contact: 'Contacto',
        clippy: 'Asistente Clippy',
        restart: 'Reiniciar SO...',
      },
      desktopIcons: {
        landing: 'Vista Landing\n(Web)',
        about: 'Sobre mí\n(Bio)',
        portfolio: 'Proyectos &\nExperiencia',
        paint: 'MS Paint\n(Dibujo)',
        contact: 'Contacto\n(Email)',
      },
      windowTitles: {
        about: 'Sobre mí',
        paint: 'Dennis Fuentes - Paint',
        projects: 'Proyectos & Experiencias',
        contact: 'Contacto',
        clippy: '¡Contáctame!',
      },
    },
  },
  en: {
    softwareDeveloper: 'FULLSTACK DEVELOPER',
    heyImDennis: "★ HEY, I'M DENNIS",
    bio: 'I build scalable web applications and turn ideas into impactful products with clean, efficient code.',
    viewWork: 'VIEW MY WORK',
    downloadResume: 'VIEW CV',
    connectWithMe: 'CONNECT WITH ME :',
    skills: 'SKILLS',
    skillsSubtitle: 'Technologies & Tools',
    featuredProjects: 'FEATURED PROJECTS',
    viewDetails: 'VIEW DETAILS',
    experience: 'EXPERIENCE',
    viewFullResume: 'VIEW FULL RESUME',
    letsBuild: "LET'S BUILD SOMETHING AMAZING TOGETHER.",
    availableFor: 'Available for freelance projects and full-time or hybrid roles.',
    getInTouch: 'GET IN TOUCH →',
    copiedEmail: '✓ Email copied to clipboard!',
    switchToOS: '[ DESKTOP OS MODE ↗ ]',
    switchToLanding: 'BACK TO LANDING',
    activeProject: 'ACTIVE PROJECT',
    availableBadge: '● Available for hire',
    statusReady: 'Ready • 100% Windows 98',
    codeSnippet: {
      code: 'TypeScript',
      builds: 'React/CSS',
      deploy: 'Vercel',
      passion: 'Solving problems',
    },
    experienceList: [
      {
        title: 'Junior Frontend Developer',
        company: 'TECHNOVA SOLUTIONS',
        period: '2024 - PRESENT',
        desc: 'Developing interactive user interfaces and reusable modular components with React, TypeScript, and Tailwind CSS.',
      },
      {
        title: 'Junior Web Developer & UI/UX',
        company: 'CREATIVE STUDIO',
        period: '2023 - 2024',
        desc: 'Building responsive web pages, crafting UI designs in Figma, and maintaining clean version control with Git.',
      },
      {
        title: 'Junior FullStack Developer',
        company: 'INDEPENDENT PROJECTS',
        period: '2023 - 2024',
        desc: 'Building full-stack web applications with Node.js, Express, PostgreSQL, and consuming REST APIs.',
      },
    ],
    projectsList: [
      {
        id: 'proj-1',
        filename: 'Weatherly.exe',
        title: 'WEATHERLY',
        category: 'Web',
        categoryLabel: 'Web Application',
        subtitle: 'Real-time weather dashboard featuring geolocation, hourly forecasts, and interactive charts.',
        tags: ['React', 'TypeScript', 'WeatherAPI', 'Tailwind'],
        size: '2.4 MB',
        color: '#008080',
        icon: '🌤️ 24°C',
        link: 'https://github.com/xDennisf',
      },
      {
        id: 'proj-2',
        filename: 'Retro_OS98.exe',
        title: 'RETRO OS 98',
        category: 'Fullstack',
        categoryLabel: 'Web Operating System',
        subtitle: 'Interactive Windows 98 simulation environment with synthesized sound effects, draggable windows, and retro apps.',
        tags: ['React', 'TypeScript', 'Web Audio', '98.css'],
        size: '4.8 MB',
        color: '#000080',
        icon: '💻 Win98',
        link: 'https://github.com/xDennisf',
      },
      {
        id: 'proj-3',
        filename: 'Design_System.dll',
        title: 'DESIGN SYSTEM PRO',
        category: 'Design',
        categoryLabel: 'UI/UX Component Library',
        subtitle: 'Accessible UI component library and design tokens optimized for high-traffic SaaS products.',
        tags: ['Storybook', 'Figma', 'TypeScript', 'CSS'],
        size: '1.8 MB',
        color: '#800080',
        icon: '🎨 UI/UX',
        link: 'https://github.com/xDennisf',
      },
      {
        id: 'proj-4',
        filename: 'Crypto_Dashboard.exe',
        title: 'CRYPTO MATRIX',
        category: 'Web',
        categoryLabel: 'Web Application',
        subtitle: 'Real-time cryptocurrency and global market dashboard powered by WebSockets and TradingView charts.',
        tags: ['Next.js', 'WebSockets', 'ChartJS', 'Tailwind'],
        size: '3.1 MB',
        color: '#1e3a8a',
        icon: '📈 BTC/USD',
        link: 'https://github.com/xDennisf',
      },
      {
        id: 'proj-5',
        filename: 'DevKanban_Pro.exe',
        title: 'DEV KANBAN PRO',
        category: 'Fullstack',
        categoryLabel: 'Agile & Scrum Workspace',
        subtitle: 'Real-time collaborative sprint and task board featuring secure authentication and drag-and-drop workflow.',
        tags: ['React', 'Node.js', 'PostgreSQL', 'Prisma'],
        size: '5.2 MB',
        color: '#0f766e',
        icon: '📋 Kanban',
        link: 'https://github.com/xDennisf',
      },
      {
        id: 'proj-6',
        filename: 'Pixel_Editor_98.exe',
        title: 'PIXEL STUDIO 98',
        category: 'Design',
        categoryLabel: 'Design & Sprite Tool',
        subtitle: 'Browser-based 8-bit sprite and tilemap editor with PNG export, retro 16-color palettes, and layers.',
        tags: ['HTML5 Canvas', 'TypeScript', 'PixelArt'],
        size: '1.5 MB',
        color: '#854d0e',
        icon: '🖌️ 8-Bit',
        link: 'https://github.com/xDennisf',
      },
      {
        id: 'proj-7',
        filename: 'Cloud_Store_API.sys',
        title: 'ECOMMERCE ENGINE',
        category: 'Fullstack',
        categoryLabel: 'Microservices API',
        subtitle: 'High-concurrency e-commerce backend built with Stripe Connect, Redis caching, and GraphQL endpoints.',
        tags: ['Node.js', 'GraphQL', 'Redis', 'Docker'],
        size: '6.4 MB',
        color: '#374151',
        icon: '🛒 API v2',
        link: 'https://github.com/xDennisf',
      },
      {
        id: 'proj-8',
        filename: 'Fitness_Tracker.app',
        title: 'FIT TRACKER PWA',
        category: 'Web',
        categoryLabel: 'Progressive Web App',
        subtitle: 'Workout and nutrition tracking PWA with full offline capabilities and automatic background sync.',
        tags: ['PWA', 'IndexedDB', 'React', 'Workbox'],
        size: '2.8 MB',
        color: '#047857',
        icon: '🏃 FitSync',
        link: 'https://github.com/xDennisf',
      },
    ],
    explorer: {
      title: 'Exploring - C:\\Projects',
      menu: {
        file: 'File',
        edit: 'Edit',
        view: 'View',
        tools: 'Tools',
        help: 'Help',
      },
      address: 'Address:',
      foldersTitle: 'Folders',
      treeView: 'Tree View',
      desktop: 'Desktop',
      projectsRoot: 'Projects (C:)',
      allFolders: 'All (*.*)',
      webFolder: 'Web Applications',
      fullstackFolder: 'FullStack Systems',
      designFolder: 'Design & UI/UX',
      dirLabel: '📁 Directory: C:\\Projects',
      capacityLabel: '💾 Capacity: Unlimited',
      colFilename: 'File Name',
      colType: 'Type / Category',
      colStack: 'Tech Stack',
      colAction: 'Action',
      viewRepo: 'View Repo ↗',
      openProject: 'OPEN PROJECT ↗',
      sizeLabel: 'Size:',
      activeLabel: '✓ Active',
      techUsed: 'Technologies Used:',
      statusCount: (visible: number, total: number) => `${visible} object(s) (${total} total)`,
      statusReady: '100% Windows 98 Explorer',
    },
    common: {
      viewLandingMode: 'Landing View (One-Page)',
      viewOSMode: 'Windows 98 Mode (OS)',
      mute: 'Mute',
      unmute: 'Unmute',
      close: 'Close',
      minimize: 'Minimize',
      maximize: 'Maximize',
      restore: 'Restore',
      address: 'Address:',
      themeDark: 'Dark Mode',
      themeClassic: 'Classic Mode',
      toggleTheme: 'Toggle Visual Theme',
    },
    landing: {
      experience: {
        experiences: [
          {
            id: 'exp-1',
            title: 'Junior Frontend Developer',
            company: 'TechNova Solutions',
            period: '2024 - Present',
            category: 'Web',
            description: [
              'Building modern SPA web applications and reusable components using React and TypeScript.',
              'Integrating RESTful APIs and optimizing mobile responsive performance and user experience.',
            ],
            tags: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],
            link: 'https://github.com/xDennisf',
          },
          {
            id: 'exp-2',
            title: 'Junior Web Developer & UI/UX',
            company: 'Creative Studio',
            period: '2023 - 2024',
            category: 'Design',
            description: [
              'Developing clean, responsive websites and collaborating on UI/UX mockups in Figma.',
              'Implementing accessible styling and smooth frontend interactive experiences.',
            ],
            tags: ['UI/UX', 'Figma', 'CSS3', 'JavaScript'],
            link: 'https://github.com/xDennisf',
          },
          {
            id: 'exp-3',
            title: 'Junior FullStack Developer',
            company: 'Independent Projects',
            period: '2023 - 2024',
            category: 'Fullstack',
            description: [
              'Creating end-to-end web applications with Node.js, Express, and PostgreSQL databases.',
              'Managing project deployments and continuous delivery on cloud platforms.',
            ],
            tags: ['Node.js', 'PostgreSQL', 'Docker', 'React'],
            link: 'https://github.com/xDennisf',
          },
        ],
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
      formationTitle: 'Education & Degrees',
      formationItems: [
        '• Software Engineering / Computer Science',
        '• FullStack Web Development & Frontend Architecture',
      ],
      quote: '"Blending robust engineering with delightful interactive design."',
      skillsTitle: 'Technical Skills',
      status: 'Ready',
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
        folder: 'Folders',
        home: 'Home',
        back: 'Back',
        forward: 'Forward',
        copy: 'Copy',
      },
      viewProject: 'View Project ↗',
      itemsCount: (n: number) => `${n} items`,
      mode: 'Explorer Mode',
    },
    contactApp: {
      emailSubject: 'Contact from Windows 98 Portfolio',
      languagesSpoken: 'English / Spanish',
      copiedAlert: '✓ Email copied to clipboard!',
      copyButton: 'Copy Email',
      sendButton: 'Send Mail',
    },
    clippy: {
      landingMessages: [
        "Hi! You're browsing Dennis's portfolio. He's a FullStack Developer ready to build high-impact web products!",
        "Did you know? Click the top button [ DESKTOP OS MODE ↗ ] to explore interactive windows and draw in MS Paint!",
        "You can inspect live code and repositories by clicking project cards or the GitHub badge.",
        "Looking to hire a developer for your team or freelance project? Click 'GET IN TOUCH' to send him an email.",
        "You can toggle between English and Spanish anytime from the top language selector.",
      ],
      osMessages: [
        "Welcome to the Windows 98 desktop! Click or tap desktop icons to launch retro applications.",
        "Did you know? You can freely draw and change tool sizes in the MS Paint window!",
        "You can drag, minimize, maximize, and resize windows just like in genuine Windows 98.",
        "Click the 'Start' button in the bottom taskbar to restart or jump back to the Landing view.",
        "Looking to hire Dennis? Open the Contact window or send him an email directly!",
      ],
      messages: [
        'Hi! Click the top button to explore full-screen Windows 98 mode.',
        'Did you know you can draw on my photo in the MS Paint window?',
        'Double-click desktop icons to open more applications!',
        'Looking for a FullStack Developer? You are in the right place!',
      ],
      clickMe: 'Click to see next tip!',
      nextTip: 'Next Tip',
      contactBtn: 'Contact Me',
    },
    os: {
      startMenu: {
        banner: 'Windows',
        landingView: 'Landing View (One-Page)',
        about: 'About Dennis / Bio',
        projects: 'Projects & Exp.',
        paint: 'Paint (Drawing)',
        contact: 'Contact',
        clippy: 'Clippy Assistant',
        restart: 'Restart OS...',
      },
      desktopIcons: {
        landing: 'Landing View\n(Web)',
        about: 'About Me\n(Bio)',
        portfolio: 'Projects &\nExperience',
        paint: 'MS Paint\n(Draw)',
        contact: 'Contact\n(Email)',
      },
      windowTitles: {
        about: 'About Me',
        paint: 'Dennis Fuentes - Paint',
        projects: 'Projects & Experiences',
        contact: 'Contact',
        clippy: 'Contact Me!',
      },
    },
  },
};
