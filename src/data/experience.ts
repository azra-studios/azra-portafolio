import type { Experience } from './types'

/**
 * EXPERIENCIA PROFESIONAL
 * ───────────────────────
 * Periodos tomados del CV integrado; actividades tomadas del CV SPV.
 */
export const experience: Experience[] = [
  {
    id: 'logione',
    company: 'Logione Logistics',
    role: { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' },
    period: { es: 'Mar 2025 — 2026', en: 'Mar 2025 — 2026' },
    location: null,
    highlights: {
      es: [
        'Diseñé y desarrollé de punta a punta una plataforma SaaS multi-tenant para operaciones logísticas —arquitectura, base de datos, interfaz, despliegue y soporte—, centralizando en un solo sistema la operación que antes se llevaba en hojas de cálculo.',
        'Implementé más de 30 endpoints REST con Node.js, Express y PostgreSQL (Supabase), con permisos por rol e integraciones con proveedores y servicios GPS, consolidando la información de la flota en tiempo real.',
        'Desarrollé formularios y dashboards en tiempo real y automaticé la generación de reportes, reduciendo el trabajo manual y los tiempos de entrega para logística, RRHH, contabilidad y dirección.',
        'Gestioné despliegues y migraciones con CI/CD (GitHub Actions), logrando actualizaciones sin interrupciones del servicio y mayor estabilidad en producción.',
      ],
      en: [
        'Designed and built end to end a multi-tenant SaaS platform for logistics operations —architecture, database, interface, deployment and support—, centralizing in one system an operation previously run on spreadsheets.',
        'Implemented 30+ REST endpoints with Node.js, Express and PostgreSQL (Supabase), with role-based permissions and integrations with providers and GPS services, consolidating fleet data in real time.',
        'Built real-time forms and dashboards and automated report generation, reducing manual work and delivery times for logistics, HR, accounting and management.',
        'Managed deployments and migrations with CI/CD (GitHub Actions), shipping updates without service interruptions and improving production stability.',
      ],
    },
  },
  {
    id: 'phye',
    company: 'PHYE — Proyectos Hidráulicos y Estructurales',
    role: { es: 'Desarrollador de software y especialista técnico', en: 'Software developer & technical specialist' },
    period: { es: 'Jun 2025 — Nov 2026', en: 'Jun 2025 — Nov 2026' },
    location: null,
    highlights: {
      es: [
        'Desarrollé sistemas internos y automatizaciones con JavaScript, PHP y SQL para organizar la información y agilizar los procesos operativos del área administrativa.',
        'Desarrollé e implementé un checador digital que automatizó el control de asistencia antes llevado de forma manual, beneficiando a administración y recursos humanos.',
        'Implementé un sistema de videovigilancia (CCTV), mejorando la seguridad y el monitoreo de las instalaciones.',
        'Brindé soporte a aplicaciones en producción, servidores y redes, y atendí equipo de cómputo e instalaciones, asegurando la continuidad operativa.',
      ],
      en: [
        'Built internal systems and automations with JavaScript, PHP and SQL to organize information and speed up administrative operations.',
        'Built and deployed a digital time clock that automated attendance tracking previously done by hand, benefiting administration and HR.',
        'Implemented a CCTV video surveillance system, improving security and facility monitoring.',
        'Supported production applications, servers and networks, and maintained computer equipment and facilities to ensure operational continuity.',
      ],
    },
  },
  {
    id: 'carola',
    company: 'Auto Transportes Carola',
    role: { es: 'Supervisor del Departamento de Logística', en: 'Logistics Department Supervisor' },
    period: { es: 'Ene 2026 — Nov 2026', en: 'Jan 2026 — Nov 2026' },
    location: null,
    highlights: {
      es: [
        'Levanté requerimientos con el área de logística y desarrollé un ERP interno para el control de viajes y el monitoreo de la flota.',
        'Integré el seguimiento de consumos de combustible, GPS y rendimientos de unidades, dando a dirección y logística una visibilidad de costos que antes estaba dispersa y apoyando la toma de decisiones.',
        'Incorporé asignación y seguimiento de tareas y digitalicé los formatos operativos, eliminando registros en papel y mejorando la trazabilidad de la operación.',
      ],
      en: [
        'Gathered requirements with the logistics team and built an internal ERP for trip control and fleet monitoring.',
        'Integrated fuel consumption, GPS and vehicle performance tracking, giving management and logistics cost visibility that was previously scattered and supporting decision-making.',
        'Added task assignment and tracking and digitized operational forms, eliminating paper records and improving traceability.',
      ],
    },
  },
  {
    id: 'cie',
    company: 'CIE — Centro de Innovación y Educación',
    role: { es: 'Encargado de Centro Digital y Facilitador Tecnológico', en: 'Digital Center Lead & Technology Facilitator' },
    period: { es: '2021 — 2025', en: '2021 — 2025' },
    location: null,
    highlights: {
      es: [
        'Coordiné grupos de trabajo e impartí capacitaciones en programación y herramientas digitales, comunicando conceptos técnicos de forma clara a usuarios no técnicos.',
        'Gestioné la infraestructura tecnológica y el soporte para más de 200 usuarios, asegurando la disponibilidad de equipos y servicios.',
        'Participé en proyectos de tecnología e impresión 3D dentro del centro.',
      ],
      en: [
        'Coordinated work groups and taught programming and digital tools, explaining technical concepts clearly to non-technical users.',
        'Managed technology infrastructure and support for 200+ users, ensuring equipment and service availability.',
        'Took part in technology and 3D printing projects at the center.',
      ],
    },
  },
]
