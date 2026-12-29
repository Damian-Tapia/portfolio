// Copy del chrome del sitio (nav, hero, proceso, sobre mí, skills, contacto).
// El contenido de los casos vive en ./projects/projects.jsx

export const COPY = {
  es: {
    nav: {
      links: [
        { id: 'inicio', label: 'Inicio', href: '#inicio' },
        { id: 'casos', label: 'Casos', href: '#casos' },
        { id: 'proceso', label: 'Proceso', href: '#proceso' },
        { id: 'sobre', label: 'Sobre mí', href: '#sobre' },
        { id: 'contacto', label: 'Contacto', href: '#contacto' },
      ],
      cta: 'Ver casos',
      cv: 'Ver CV',
      cvAria: 'Ver CV en PDF (abre en una pestaña nueva)',
      menuOpen: 'Abrir menú',
      menuClose: 'Cerrar menú',
      skip: 'Saltar al contenido',
      socialLabel: 'Perfiles',
    },
    loader: { ready: 'Preparando la ofrenda…' },
    meta: { title: 'Damian Tapia · Frontend Developer y UI/UX Designer' },
    hero: {
      eyebrow: 'Frontend Developer y UI/UX Designer · CDMX',
      title: 'Construyo interfaces que sobreviven al que las escribe.',
      subtitle:
        'Soy Damian Tapia. Diseño y desarrollo productos web con React, Vue, Angular y TypeScript. Convierto reglas de negocio complejas en flujos claros, sistemas consistentes y código que otro desarrollador puede mantener.',
      subtitleShort:
        'Frontend Developer y UI/UX Designer en CDMX. Diseño y construyo productos web claros, consistentes y mantenibles con React, Vue, Angular y TypeScript.',
      facts: [
        '2.5 años de experiencia',
        'Frontend y UI/UX',
        'CDMX · Remoto',
        'Español nativo · Inglés profesional B2/C1',
      ],
      cta1: 'Ver casos de estudio',
      cta2: 'Hablemos',
      note: 'Actualmente en Ketoro Digital, trabajando en el flujo financiero de un CRM de venta de vuelos.',
    },
    cases: {
      label: 'casos',
      title: 'Casos que prueban cómo trabajo',
      subtitle:
        'No colecciono pantallas bonitas. Me importa el problema, la decisión y lo que quedó funcionando después.',
      secondaryLabel: 'casos de respaldo',
      secondaryTitle: 'Antes de esto',
      open: 'Ver caso',
      close: 'Cerrar',
      problem: 'Problema',
      role: 'Mi rol',
      did: 'Lo que hice',
      result: 'Resultado',
      stack: 'Stack',
      confidential: 'Nota de confidencialidad',
      visit: 'Visitar sitio',
      playStore: 'Disponible en Google Play',
      fullCase: 'Abrir caso completo',
    },
    process: {
      label: 'proceso',
      title: 'Uso IA todos los días. No le entrego el criterio.',
      subtitle:
        'Trabajo con Claude Code y otros agentes para explorar, implementar y revisar. Mi parte es definir el problema, partirlo en tareas verificables y rechazar lo que no se sostiene.',
      steps: [
        {
          n: '01',
          t: 'Descompongo antes de delegar.',
          d: 'Divido el trabajo en micro tareas con contexto, límites y criterio de aceptación.',
        },
        {
          n: '02',
          t: 'Reviso como código humano.',
          d: 'Leo reportes y diferencias, corrijo supuestos y pido evidencia cuando una afirmación no está probada.',
        },
        {
          n: '03',
          t: 'Documento mientras construyo.',
          d: 'Dejo decisiones, riesgos y preguntas abiertas donde el equipo puede encontrarlas después.',
        },
      ],
      closing: 'La IA acelera la ejecución. La responsabilidad sigue siendo mía.',
    },
    about: {
      label: 'sobre mí',
      title: 'Entre la vida y el bug',
      body: [
        'Me llamo Damian Tapia y llevo 2.5 años construyendo aplicaciones web. Empecé en un bootcamp full stack en Kodemia y hoy trabajo como Frontend Developer y UI/UX Designer en Ketoro Digital.',
        'Me muevo cómodo entre Figma y el código. Diseño sistemas, cuestiono reglas de negocio, sigo un error hasta su causa raíz y documento lo que aprendo para que el siguiente desarrollador no empiece desde cero.',
        'Creo que el buen software, como una buena ofrenda, se construye con intención. Cada decisión, cada pixel y cada función debe tener un propósito.',
      ],
      meta: [
        { k: 'Ubicación', v: 'Ciudad de México' },
        { k: 'Experiencia', v: '2.5 años' },
        { k: 'Enfoque', v: 'Frontend, UI/UX y sistemas de diseño' },
        { k: 'Idiomas', v: 'Español nativo e inglés profesional B2/C1' },
      ],
      interests: 'Café, fotografía, música, NFL, F1 y productos que se sienten vivos.',
      interestsLabel: 'Intereses',
      portraitAlt:
        'Retrato de Damian Tapia en su portfolio con identidad visual de Día de Muertos.',
      portraitCaption: 'CDMX',
    },
    skills: {
      label: 'herramientas',
      title: 'Herramientas con las que trabajo',
      moreLabel: 'También',
      cats: [
        { t: 'Frontend', items: ['React', 'Next.js', 'Vue 3', 'Angular', 'TypeScript', 'JavaScript'] },
        { t: 'Diseño', items: ['Figma', 'Sistemas de diseño', 'Diseño responsive', 'Accesibilidad WCAG', 'Storybook'] },
        { t: 'Estilos', items: ['Tailwind CSS', 'SCSS', 'BEM', 'Vuetify'] },
        { t: 'IA aplicada', items: ['Claude Code', 'Cursor', 'GitHub Copilot', 'Revisión de agentes', 'Documentación técnica'] },
        { t: 'Producto y calidad', items: ['PostHog', 'Vitest', 'Git', 'REST APIs', 'Stripe'] },
        // Al final y con menos peso: respalda el perfil sin diluir frontend y UI/UX.
        { t: 'Backend y datos', items: ['Node.js', 'NestJS', 'Prisma', 'PostgreSQL'], more: ['Express', 'MongoDB', 'Redis'], muted: true },
      ],
    },
    contact: {
      label: 'contacto',
      title: '¿Construimos algo que valga la pena recordar?',
      body:
        'Estoy abierto a roles frontend y UI/UX, colaboraciones por proyecto y productos donde diseño y código necesiten hablar el mismo idioma.',
      cta1: 'Escríbeme',
      cta2: 'Ver LinkedIn',
      emailLabel: 'Correo',
      copy: 'Copiar correo',
      copied: 'Copiado',
      cv: 'Ver CV',
      footer: 'Hecho en CDMX con café de olla',
    },
  },

  en: {
    nav: {
      links: [
        { id: 'inicio', label: 'Home', href: '#inicio' },
        { id: 'casos', label: 'Cases', href: '#casos' },
        { id: 'proceso', label: 'Process', href: '#proceso' },
        { id: 'sobre', label: 'About', href: '#sobre' },
        { id: 'contacto', label: 'Contact', href: '#contacto' },
      ],
      cta: 'View cases',
      cv: 'View resume',
      cvAria: 'View resume as PDF (opens in a new tab)',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      skip: 'Skip to content',
      socialLabel: 'Profiles',
    },
    loader: { ready: 'Preparing the offering…' },
    meta: { title: 'Damian Tapia · Frontend Developer and UI/UX Designer' },
    hero: {
      eyebrow: 'Frontend Developer and UI/UX Designer · Mexico City',
      title: 'I build interfaces that outlive their author.',
      subtitle:
        'I am Damian Tapia. I design and develop web products with React, Vue, Angular and TypeScript. I turn complex business rules into clear flows, consistent systems and code another developer can maintain.',
      subtitleShort:
        'Frontend Developer and UI/UX Designer in Mexico City. I design and build clear, consistent, maintainable web products with React, Vue, Angular and TypeScript.',
      facts: [
        '2.5 years of experience',
        'Frontend and UI/UX',
        'Mexico City · Remote',
        'Native Spanish · Professional English B2/C1',
      ],
      cta1: 'View case studies',
      cta2: 'Get in touch',
      note: 'Currently at Ketoro Digital, working on the financial flow of a flight-sales CRM.',
    },
    cases: {
      label: 'cases',
      title: 'Cases that show how I work',
      subtitle:
        'I do not collect pretty screens. What matters to me is the problem, the decision, and what was still working afterwards.',
      secondaryLabel: 'supporting cases',
      secondaryTitle: 'Before this',
      open: 'View case',
      close: 'Close',
      problem: 'Problem',
      role: 'My role',
      did: 'What I did',
      result: 'Outcome',
      stack: 'Stack',
      confidential: 'Confidentiality note',
      visit: 'Visit site',
      playStore: 'Available on Google Play',
      fullCase: 'Open full case',
    },
    process: {
      label: 'process',
      title: 'I use AI every day. I do not hand over my judgement.',
      subtitle:
        'I work with Claude Code and other agents to explore, implement and review. My part is defining the problem, splitting it into verifiable tasks and rejecting what does not hold up.',
      steps: [
        {
          n: '01',
          t: 'I break things down before delegating.',
          d: 'I split work into micro tasks with context, boundaries and acceptance criteria.',
        },
        {
          n: '02',
          t: 'I review it like human code.',
          d: 'I read reports and diffs, correct assumptions and ask for evidence when a claim is not proven.',
        },
        {
          n: '03',
          t: 'I document while I build.',
          d: 'I leave decisions, risks and open questions where the team can find them later.',
        },
      ],
      closing: 'AI speeds up execution. The responsibility is still mine.',
    },
    about: {
      label: 'about',
      title: 'Between life and bug',
      body: [
        'My name is Damian Tapia and I have been building web applications for 2.5 years. I started at a full stack bootcamp at Kodemia and today I work as a Frontend Developer and UI/UX Designer at Ketoro Digital.',
        'I move comfortably between Figma and code. I design systems, question business rules, chase a bug down to its root cause and document what I learn so the next developer does not start from zero.',
        'I believe good software, like a good offering, is built with intention. Every decision, every pixel and every function should have a purpose.',
      ],
      meta: [
        { k: 'Location', v: 'Mexico City' },
        { k: 'Experience', v: '2.5 years' },
        { k: 'Focus', v: 'Frontend, UI/UX and design systems' },
        { k: 'Languages', v: 'Native Spanish and professional English B2/C1' },
      ],
      interests: 'Coffee, photography, music, NFL, F1 and products that feel alive.',
      interestsLabel: 'Interests',
      portraitAlt: 'Portrait of Damian Tapia on his portfolio with Día de Muertos visual identity.',
      portraitCaption: 'Mexico City',
    },
    skills: {
      label: 'toolbox',
      title: 'Tools I work with',
      moreLabel: 'Also',
      cats: [
        { t: 'Frontend', items: ['React', 'Next.js', 'Vue 3', 'Angular', 'TypeScript', 'JavaScript'] },
        { t: 'Design', items: ['Figma', 'Design systems', 'Responsive design', 'WCAG accessibility', 'Storybook'] },
        { t: 'Styling', items: ['Tailwind CSS', 'SCSS', 'BEM', 'Vuetify'] },
        { t: 'Applied AI', items: ['Claude Code', 'Cursor', 'GitHub Copilot', 'Agent review', 'Technical documentation'] },
        { t: 'Product and quality', items: ['PostHog', 'Vitest', 'Git', 'REST APIs', 'Stripe'] },
        { t: 'Backend and data', items: ['Node.js', 'NestJS', 'Prisma', 'PostgreSQL'], more: ['Express', 'MongoDB', 'Redis'], muted: true },
      ],
    },
    contact: {
      label: 'contact',
      title: 'Shall we build something worth remembering?',
      body:
        'I am open to frontend and UI/UX roles, project-based collaborations and products where design and code need to speak the same language.',
      cta1: 'Email me',
      cta2: 'View LinkedIn',
      emailLabel: 'Email',
      copy: 'Copy email',
      copied: 'Copied',
      cv: 'View resume',
      footer: 'Made in Mexico City with café de olla',
    },
  },
};
