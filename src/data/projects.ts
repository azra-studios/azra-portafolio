import type { L, Project, ProjectImage } from './types'

/** Atajo para declarar capturas de /public/images/projects. */
const shot = (file: string, caption: L, alt: L): ProjectImage => ({
  src: `/images/projects/${file}.webp`,
  thumb: `/images/projects/${file}-sm.webp`,
  caption,
  alt,
})

/**
 * PROYECTOS
 * ─────────
 * Regla: solo información confirmada. Los campos en `null` o las listas vacías
 * se muestran como "Pendiente" en desarrollo y se ocultan en producción.
 * `stack` usa ids de src/data/technologies.ts para mostrar cada tecnología con su icono.
 * Las funcionalidades listadas son las visibles en las capturas de cada sitio.
 */
export const projects: Project[] = [
  {
    id: 'ynky',
    name: 'YNKY RECORDS',
    logo: '/images/logos/ynky.webp',
    url: 'https://ynkyrecords.com/',
    domain: 'ynkyrecords.com',
    status: 'live',
    category: { es: 'Plataforma musical y cultural', en: 'Music & culture platform' },
    summary: {
      es: 'Un sello con identidad punk y retro convertido en un escritorio navegable, con música, diario y eventos.',
      en: 'A label with a punk, retro identity turned into a browsable desktop with music, journal and events.',
    },
    description: {
      es: 'Plataforma web musical y cultural con identidad punk y retro, gestión de contenido e integración de servicios digitales.',
      en: 'A music and culture web platform with a punk and retro identity, content management and integration of digital services.',
    },
    goal: {
      es: 'Trasladar la identidad punk y retro del proyecto a una plataforma web capaz de gestionar su propio contenido y conectarse con servicios digitales.',
      en: "Bring the project's punk and retro identity to a web platform that manages its own content and connects with digital services.",
    },
    role: { es: 'Desarrollador principal Full Stack: frontend, backend, base de datos, recolección y análisis de datos, e infraestructura.', en: 'Lead Full Stack developer: frontend, backend, database, data collection and analysis, and infrastructure.' },
    stack: ['react', 'node', 'express', 'supabase', 'render', 'cloudflare', 'aws'],
    features: {
      es: [
        'Interfaz inspirada en un escritorio retro con ventanas',
        'Reproductor de música integrado con playlist de Spotify',
        'Diario con entradas y fotografías de eventos',
        'Secciones de eventos, sobre mí y contacto',
        'Contenido editable desde un panel de control',
      ],
      en: [
        'Retro desktop-inspired interface with windows',
        'Built-in music player with a Spotify playlist',
        'Journal with entries and event photography',
        'Events, about and contact sections',
        'Content editable from a control panel',
      ],
    },
    images: [
      shot('ynky-inicio', { es: 'Inicio', en: 'Home' }, { es: 'Inicio de YNKY RECORDS: ventana de navegador retro con el logotipo en graffiti y una fotografía del colectivo.', en: 'YNKY RECORDS home: retro browser window with the graffiti logo and a photo of the collective.' }),
      shot('ynky-escritorio', { es: 'Escritorio', en: 'Desktop' }, { es: 'Escritorio de YNKY con ventanas de bienvenida, últimas entradas y reproductor.', en: 'YNKY desktop with welcome, latest entries and player windows.' }),
      shot('ynky-musica', { es: 'Música', en: 'Music' }, { es: 'Sección Música de YNKY con reproductor y biblioteca de playlists.', en: 'YNKY Music section with player and playlist library.' }),
      shot('ynky-diario', { es: 'Diario', en: 'Journal' }, { es: 'Entrada del diario de YNKY con fotografía de un concierto y reproductor flotante.', en: 'YNKY journal entry with a concert photo and floating player.' }),
    ],
    areas: ['fullstack', 'frontend', 'backend'],
  },
  {
    id: 'agora',
    name: 'AGORÁ REVISTA',
    logo: '/images/logos/agora.webp',
    url: 'https://agorarevista.mx/',
    domain: 'agorarevista.mx',
    status: 'live',
    category: { es: 'Plataforma editorial', en: 'Editorial platform' },
    summary: {
      es: 'Revista cultural digital con ediciones, columnas, colaboradores y una galería fotográfica 3D navegable.',
      en: 'A digital culture magazine with issues, columns, contributors and a walkable 3D photo gallery.',
    },
    description: {
      es: 'Plataforma editorial digital orientada a la publicación y difusión de contenido cultural.',
      en: 'A digital editorial platform focused on publishing and sharing cultural content.',
    },
    goal: {
      es: 'Ofrecer un espacio digital para publicar y difundir contenido cultural.',
      en: 'Provide a digital space to publish and share cultural content.',
    },
    role: { es: 'Desarrollador principal Full Stack: frontend, backend, base de datos, recolección y análisis de datos, e infraestructura.', en: 'Lead Full Stack developer: frontend, backend, database, data collection and analysis, and infrastructure.' },
    stack: ['react', 'node', 'express', 'supabase', 'render', 'cloudflare', 'aws'],
    features: {
      es: [
        'Ediciones numeradas de la revista',
        'Secciones y columnas permanentes',
        'Directorio de columnistas y colaboradores',
        'Galería fotográfica 3D navegable con teclado y mouse',
        'Modo claro / oscuro y búsqueda',
      ],
      en: [
        'Numbered magazine issues',
        'Sections and permanent columns',
        'Columnists and contributors directory',
        'Walkable 3D photo gallery (keyboard + mouse)',
        'Light / dark mode and search',
      ],
    },
    images: [
      shot('agora-inicio', { es: 'Portada', en: 'Front page' }, { es: 'Portada de Agorá Revista con artículos destacados y la edición número 14.', en: 'Agorá Revista front page with featured articles and issue 14.' }),
      shot('agora-columnistas', { es: 'Columnistas', en: 'Columnists' }, { es: 'Página de columnistas de Agorá con retratos y nombres de columna.', en: 'Agorá columnists page with portraits and column names.' }),
      shot('agora-colaboradores', { es: 'Colaboradores', en: 'Contributors' }, { es: 'Sección de Poesía de Agorá con la cuadrícula de colaboradores.', en: 'Agorá Poetry section with the contributors grid.' }),
      shot('agora-galeria-3d', { es: 'Galería 3D', en: '3D gallery' }, { es: 'Galería fotográfica 3D de Agorá: una sala virtual con fotografías en los muros.', en: 'Agorá 3D photo gallery: a virtual room with photos on the walls.' }),
    ],
    areas: ['frontend', 'ux'],
  },
  {
    id: 'nadie',
    name: 'NADIE NOS LEE',
    logo: '/images/logos/nadie.webp',
    url: 'https://nadienoslee.com.mx/',
    domain: 'nadienoslee.com.mx',
    status: 'live',
    category: { es: 'Colectivo de escritura', en: 'Writing collective' },
    summary: {
      es: 'Sitio de un colectivo de escritura independiente: manifiesto, autores, agenda y recomendaciones.',
      en: 'Website for an independent writing collective: manifesto, authors, agenda and recommendations.',
    },
    description: {
      es: 'Proyecto web editorial y cultural con identidad visual propia para un colectivo de escritura independiente.',
      en: 'An editorial and cultural web project with its own visual identity for an independent writing collective.',
    },
    goal: {
      es: 'Dar presencia digital al colectivo: su manifiesto, sus autores y su agenda de actividades.',
      en: "Give the collective a digital presence: its manifesto, its authors and its activity agenda.",
    },
    role: { es: 'Desarrollador principal Full Stack: frontend, backend, base de datos, recolección y análisis de datos, e infraestructura.', en: 'Lead Full Stack developer: frontend, backend, database, data collection and analysis, and infrastructure.' },
    stack: ['react', 'node', 'express', 'supabase', 'render', 'cloudflare', 'aws'],
    features: {
      es: [
        'Manifiesto, quiénes somos, editorial y comunidad',
        'Perfiles de autores en carrusel',
        'Agenda y calendario de eventos, talleres y convocatorias',
        'Recomendaciones de lectura con valoración',
      ],
      en: [
        'Manifesto, about, editorial and community',
        'Author profiles in a carousel',
        'Agenda and calendar of events, workshops and open calls',
        'Reading recommendations with ratings',
      ],
    },
    images: [
      shot('nadie-inicio', { es: 'Portada', en: 'Front page' }, { es: 'Portada de Nadie Nos Lee con el nombre en tipografía condensada y dos íconos de ojo.', en: 'Nadie Nos Lee front page with the name in condensed type and two eye icons.' }),
      shot('nadie-comunidad', { es: 'Autores', en: 'Authors' }, { es: 'Carrusel de perfiles de autores de Nadie Nos Lee.', en: 'Nadie Nos Lee author profile carousel.' }),
      shot('nadie-agenda', { es: 'Agenda', en: 'Agenda' }, { es: 'Calendario y agenda de actividades de Nadie Nos Lee.', en: 'Nadie Nos Lee calendar and activity agenda.' }),
      shot('nadie-recomendacion', { es: 'Recomendación', en: 'Recommendation' }, { es: 'Ventana de recomendación de lectura con valoración en estrellas.', en: 'Reading recommendation window with a star rating.' }),
    ],
    areas: ['frontend', 'ux'],
  },
  {
    id: 'ikaris',
    name: 'IKARIS',
    logo: '/images/logos/ikaris.webp',
    url: 'https://ikaris.com.mx/',
    domain: 'ikaris.com.mx',
    status: 'in-development',
    category: { es: 'SaaS · Producto propio', en: 'SaaS · Own product' },
    summary: {
      es: 'Gestión empresarial centralizada en módulos. Producto en fase temprana de desarrollo.',
      en: 'Centralized business management through modules. Early-stage product.',
    },
    description: {
      es: 'Producto SaaS propio, actualmente en una fase temprana de desarrollo, orientado a centralizar la gestión empresarial mediante herramientas digitales modulares.',
      en: 'My own SaaS product, currently in an early stage of development, aimed at centralizing business management through modular digital tools.',
    },
    goal: {
      es: 'Centralizar la gestión de una empresa —clientes, operación, equipo y reportes— en una sola plataforma modular.',
      en: 'Centralize how a business is run —clients, operations, team and reporting— in a single modular platform.',
    },
    role: { es: 'Producto propio. Desarrollador principal Full Stack: frontend, backend, base de datos, recolección y análisis de datos, e infraestructura.', en: 'Own product. Lead Full Stack developer: frontend, backend, database, data collection and analysis, and infrastructure.' },
    stack: ['react', 'node', 'express', 'postgresql', 'supabase', 'render', 'cloudflare', 'aws'],
    features: {
      es: [
        'Gestión de clientes',
        'Facturación',
        'Compras',
        'Inventario',
        'Gestión de tareas',
        'Calendario',
        'Reuniones',
        'Formularios dinámicos',
        'Recursos humanos',
        'Gestión de usuarios',
        'Reportes',
        'Dashboard personalizable mediante widgets',
      ],
      en: [
        'Client management',
        'Invoicing',
        'Purchasing',
        'Inventory',
        'Task management',
        'Calendar',
        'Meetings',
        'Dynamic forms',
        'Human resources',
        'User management',
        'Reports',
        'Customizable widget dashboard',
      ],
    },
    images: [
      shot('ikaris-dashboard', { es: 'Dashboard principal', en: 'Main dashboard' }, { es: 'Dashboard principal de IKARIS con indicadores de tareas, clientes, reuniones y usuarios, gráfica de actividad anual y calendario.', en: 'IKARIS main dashboard with task, client, meeting and user indicators, a yearly activity chart and a calendar.' }),
      shot('ikaris-widgets', { es: 'Widgets', en: 'Widgets' }, { es: 'Ventana "Personalizar dashboard" de IKARIS para elegir widgets por categoría.', en: 'IKARIS "Customize dashboard" dialog for choosing widgets by category.' }),
    ],
    areas: ['fullstack', 'backend', 'ux'],
  },
]

export const getProject = (id: string) => projects.find((p) => p.id === id)
