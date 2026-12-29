// Casos de estudio. Fuente única de verdad: la tarjeta de la home,
// el modal y la ruta /proyectos/[slug] leen de aquí.
//
// tier: 'primary'   → casos principales (tarjeta editorial grande)
//       'secondary' → casos de respaldo (tarjeta lotería compacta)
// motif: patrón abstracto usado cuando no hay imagen aprobada.

export const CASES = [
  {
    slug: 'ketoro',
    num: '01',
    tier: 'primary',
    image: null,
    motif: 'ledger',
    confidential: true,
    stack: ['Vue 3', 'TypeScript', 'Vuetify', 'Pinia', 'REST APIs'],
    url: null,
    es: {
      kicker: 'Producto en producción · CRM financiero',
      name: 'Ketoro Digital',
      subtitle: 'Frontend del flujo financiero de un CRM de venta de vuelos.',
      year: '2025 – presente',
      blurb:
        'Trabajo en cotización, facturación CFDI, cobranza y pago a proveedores con Vue 3, TypeScript, Vuetify y Pinia. Mi trabajo cruza interfaz, reglas fiscales, estados complejos, auditoría de módulos y documentación para el equipo.',
      problem:
        'El flujo financiero tenía reglas fiscales y estados que debían coincidir entre cotización, emisión, cobro y pago. Un error de cálculo o de estado no era solo visual. Podía afectar documentos, saldos y decisiones operativas.',
      role:
        'Frontend Developer. Dueño de pantallas y flujos del área financiera, en colaboración con backend, producto y operación.',
      did: [
        'Construí flujos de facturación para pagos completos y anticipos con prorrateo a nivel centavo.',
        'Trabajé timbrado CFDI-G y CFDI-P con protección contra doble timbrado y manejo seguro de errores del PAC.',
        'Corregí cálculos de IVA y validé el comportamiento con 12 vectores de prueba y registros reales.',
        'Audité el módulo de facturación y documenté 72 riesgos, 23 preguntas abiertas y una ruta de mejora priorizada.',
        'Llevé a producción Cobranza fases 1 y 2 para registro, validación y rechazo de pagos individuales y múltiples.',
        'Moví Pago a Proveedores desde un prototipo con datos simulados hacia la API real con mapeadores tipados y estados derivados.',
        'Encontré la causa raíz de un error de selector de fecha que afectaba más de 39 pantallas.',
      ],
      result:
        'Un flujo financiero más trazable, con reglas explícitas, estados consistentes y documentación que permite discutir riesgos antes de que se vuelvan errores en producción.',
      note:
        'Caso descrito a nivel de proceso y responsabilidad. No se muestran datos internos ni pantallas sensibles.',
    },
    en: {
      kicker: 'Shipped product · Financial CRM',
      name: 'Ketoro Digital',
      subtitle: 'Frontend for the financial flow of a flight-sales CRM.',
      year: '2025 – present',
      blurb:
        'I work on quoting, CFDI invoicing, collections and supplier payments with Vue 3, TypeScript, Vuetify and Pinia. The work spans interface, tax rules, complex state, module audits and documentation for the team.',
      problem:
        'The financial flow carried tax rules and states that had to stay consistent across quoting, issuing, collecting and paying. A calculation or state error was not just visual. It could affect documents, balances and operational decisions.',
      role:
        'Frontend Developer. Owner of the finance area screens and flows, working alongside backend, product and operations.',
      did: [
        'Built invoicing flows for full payments and deposits, with prorating down to the cent.',
        'Worked on CFDI-G and CFDI-P stamping with protection against double stamping and safe handling of PAC errors.',
        'Fixed VAT calculations and validated the behaviour against 12 test vectors and real records.',
        'Audited the invoicing module and documented 72 risks, 23 open questions and a prioritized improvement path.',
        'Shipped Collections phases 1 and 2 to production: recording, validating and rejecting single and bulk payments.',
        'Moved Supplier Payments from a mocked prototype onto the real API with typed mappers and derived state.',
        'Found the root cause of a date-picker bug that affected more than 39 screens.',
      ],
      result:
        'A more traceable financial flow, with explicit rules, consistent state and documentation that lets the team discuss risks before they become production errors.',
      note:
        'Described at the level of process and responsibility. No internal data or sensitive screens are shown.',
    },
  },

  {
    slug: 'zone-club',
    num: '02',
    tier: 'primary',
    image: null,
    motif: 'court',
    confidential: false,
    stack: ['Figma', 'Design System', 'WCAG', 'Dirección visual'],
    stackEn: ['Figma', 'Design System', 'WCAG', 'Visual direction'],
    url: null,
    es: {
      kicker: 'Diseño de producto · Sistema de diseño',
      name: 'Zone Club',
      subtitle: 'Identidad y experiencia para un club de pádel, construida desde mi sistema Cantera.',
      year: '2025',
      blurb:
        'Diseñé Cantera como sistema visual y lo apliqué a Zone Club con tipografía Fraunces y Hanken Grotesk, una paleta derivada de cantera rosa y un acento verde azulado inspirado en la cancha.',
      problem:
        'Un club deportivo necesita verse memorable sin caer en la estética genérica de gimnasio. La marca debía sentirse local, premium y clara en pantallas de reserva y comunicación.',
      role: 'UI/UX Designer. Dirección visual, sistema de diseño, componentes y narrativa del caso.',
      did: [
        'Definí color, tipografía, espaciado, componentes y tono visual.',
        'Construí un caso de estudio de nueve páginas como narrativa de proceso, no como presentación de ventas.',
        'Respaldé decisiones con capturas verificables de competidores y criterios de accesibilidad WCAG.',
        'Eliminé datos inventados y dejé solo argumentos que podía defender.',
      ],
      result: 'Un sistema con identidad propia y un caso que muestra criterio, no solo gusto visual.',
      note: null,
    },
    en: {
      kicker: 'Product design · Design system',
      name: 'Zone Club',
      subtitle: 'Identity and experience for a padel club, built on top of my Cantera system.',
      year: '2025',
      blurb:
        'I designed Cantera as a visual system and applied it to Zone Club with Fraunces and Hanken Grotesk, a palette derived from pink cantera stone and a teal accent taken from the court.',
      problem:
        'A sports club needs to look memorable without falling into generic gym aesthetics. The brand had to feel local, premium and legible across booking screens and communications.',
      role: 'UI/UX Designer. Visual direction, design system, components and the case narrative.',
      did: [
        'Defined colour, typography, spacing, components and visual tone.',
        'Built a nine-page case study as a process narrative, not a sales deck.',
        'Backed decisions with verifiable competitor captures and WCAG accessibility criteria.',
        'Removed invented data and kept only arguments I could defend.',
      ],
      result: 'A system with its own identity, and a case that shows judgement rather than just taste.',
      note: null,
    },
  },

  {
    slug: 'co-labora',
    num: '03',
    tier: 'primary',
    image: '/images/Colabora.webp',
    motif: null,
    confidential: false,
    stack: ['Angular 18', 'NestJS', 'Prisma', 'PostgreSQL', 'Stripe', 'Figma'],
    url: null,
    es: {
      kicker: 'Producto personal · Marketplace',
      name: 'Co-Labora',
      subtitle: 'Marketplace de coworking para anfitriones que rentan espacios y profesionales que los reservan.',
      year: '2024 – 2025',
      blurb:
        'Diseñé y construí Co-Labora de punta a punta. Angular 18 con SSR en frontend, NestJS con Prisma y PostgreSQL en backend, pagos y comisiones con Stripe, y un sistema de diseño completo en Figma.',
      problem:
        'Reservar un espacio de trabajo suele depender de mensajes sueltos, precios poco claros y confianza informal. Co-Labora ordena descubrimiento, reserva y pago en un solo flujo.',
      role:
        'Product Designer y Full Stack Developer. Investigación de flujo, sistema visual, frontend, backend y modelo de datos.',
      did: [
        'Definí roles Owner y Worker con permisos y flujos separados.',
        'Diseñé un sistema visual cálido con terracota, salvia, tipografía Quicksand, escala de 4 px e iconos Lucide.',
        'Construí frontend Angular 18 con componentes standalone, SSR y estado con señales.',
        'Construí backend NestJS con Prisma, PostgreSQL, autenticación JWT y guardias por rol.',
        'Integré Stripe para pagos y comisión de plataforma.',
      ],
      result: 'Un producto completo para demostrar diseño, arquitectura y criterio de negocio en un mismo caso.',
      note: null,
    },
    en: {
      kicker: 'Personal product · Marketplace',
      name: 'Co-Labora',
      subtitle: 'A coworking marketplace for hosts who rent out spaces and professionals who book them.',
      year: '2024 – 2025',
      blurb:
        'I designed and built Co-Labora end to end. Angular 18 with SSR on the frontend, NestJS with Prisma and PostgreSQL on the backend, payments and platform fees through Stripe, and a complete design system in Figma.',
      problem:
        'Booking a workspace usually depends on loose messages, unclear pricing and informal trust. Co-Labora puts discovery, booking and payment into a single flow.',
      role:
        'Product Designer and Full Stack Developer. Flow research, visual system, frontend, backend and data model.',
      did: [
        'Defined Owner and Worker roles with separate permissions and flows.',
        'Designed a warm visual system with terracotta, sage, Quicksand type, a 4 px scale and Lucide icons.',
        'Built an Angular 18 frontend with standalone components, SSR and signal-based state.',
        'Built a NestJS backend with Prisma, PostgreSQL, JWT authentication and role guards.',
        'Integrated Stripe for payments and the platform fee.',
      ],
      result: 'A complete product that shows design, architecture and business judgement in a single case.',
      note: null,
    },
  },

  {
    slug: 'proline',
    num: '04',
    tier: 'secondary',
    image: '/images/Proline.webp',
    motif: null,
    artNumberPatch: true, // el arte lleva un "01" impreso; se cubre con el N° real
    confidential: false,
    stack: ['React', 'TypeScript', 'PostHog', 'Redis', 'Storybook', 'Vitest'],
    url: 'https://m.proline.mx',
    playStore: true,
    es: {
      kicker: 'Startup · Comunidad deportiva gamificada',
      name: 'Proline',
      subtitle: 'Único responsable frontend y UI en una plataforma de comunidades deportivas.',
      year: '2025',
      blurb:
        'Rediseñé el onboarding móvil, construí pruebas A/B con PostHog y un sistema de monetización con anuncios controlado por feature flags propios.',
      problem:
        'La plataforma necesitaba activar usuarios, probar cambios sin desplegar a ciegas y monetizar sin romper la experiencia de la comunidad.',
      role: 'Frontend Developer y UI Owner.',
      did: [
        'Rediseñé el onboarding móvil.',
        'Implementé experimentación A/B con PostHog.',
        'Construí feature flags con caché en Redis, asignación por hash MD5 y apagado de emergencia.',
        'Escribí historias de Storybook y pruebas con Vitest para la librería de componentes.',
      ],
      result:
        'Más control para experimentar, medir y apagar funciones riesgosas sin depender de un despliegue urgente.',
      note: null,
    },
    en: {
      kicker: 'Startup · Gamified sports community',
      name: 'Proline',
      subtitle: 'Sole frontend and UI owner on a sports communities platform.',
      year: '2025',
      blurb:
        'I redesigned mobile onboarding, built A/B testing with PostHog and an ad monetization system driven by in-house feature flags.',
      problem:
        'The platform needed to activate users, test changes without deploying blind, and monetize without breaking the community experience.',
      role: 'Frontend Developer and UI Owner.',
      did: [
        'Redesigned mobile onboarding.',
        'Implemented A/B experimentation with PostHog.',
        'Built feature flags with Redis caching, MD5-hash bucketing and an emergency kill switch.',
        'Wrote Storybook stories and Vitest tests for the component library.',
      ],
      result:
        'More control to experiment, measure and switch off risky features without depending on an urgent deploy.',
      note: null,
    },
  },

  {
    slug: 'xcamp',
    num: '05',
    tier: 'secondary',
    image: '/images/xcamp.webp',
    motif: null,
    artNumberPatch: true, // el arte lleva un "01" impreso; se cubre con el N° real
    confidential: false,
    stack: ['Angular 17', 'TypeScript', 'SCSS', 'BEM', 'Figma'],
    url: 'https://xchange.eco',
    es: {
      kicker: 'Equipo internacional · Angular',
      name: 'Xcamp',
      subtitle: 'Refactor responsive y librería de componentes en Angular 17.',
      year: '2025',
      blurb:
        'Trabajé con un equipo internacional en una plataforma para el ecosistema startup. Lideré el paso a una interfaz responsive y mantuve la librería de componentes.',
      problem:
        'La interfaz necesitaba funcionar en pantallas distintas sin duplicar patrones ni perder consistencia.',
      role: 'Frontend Developer.',
      did: [
        'Lideré el refactor responsive.',
        'Mantuve componentes reutilizables.',
        'Trabajé con Angular 17, TypeScript, SCSS y BEM.',
      ],
      result: 'Una base visual más consistente y fácil de extender.',
      note: null,
    },
    en: {
      kicker: 'International team · Angular',
      name: 'Xcamp',
      subtitle: 'Responsive refactor and component library in Angular 17.',
      year: '2025',
      blurb:
        'I worked with an international team on a platform for the startup ecosystem. I led the move to a responsive interface and maintained the component library.',
      problem:
        'The interface needed to work across screen sizes without duplicating patterns or losing consistency.',
      role: 'Frontend Developer.',
      did: [
        'Led the responsive refactor.',
        'Maintained reusable components.',
        'Worked with Angular 17, TypeScript, SCSS and BEM.',
      ],
      result: 'A more consistent visual foundation that is easier to extend.',
      note: null,
    },
  },
];

export const getCase = (slug) => CASES.find((c) => c.slug === slug);
// El stack son nombres propios salvo algún término descriptivo; stackEn lo traduce.
export const stackOf = (c, lang) => (lang === 'en' && c.stackEn ? c.stackEn : c.stack);
export const primaryCases = () => CASES.filter((c) => c.tier === 'primary');
export const secondaryCases = () => CASES.filter((c) => c.tier === 'secondary');
