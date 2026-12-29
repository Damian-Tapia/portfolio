// Constantes del sitio. Un solo lugar para datos de contacto y enlaces.

export const SITE = {
  url: 'https://damian-dev.online',
  name: 'Damian Tapia',
  email: 'manlio.tapia@outlook.com',
  linkedin: 'https://www.linkedin.com/in/mantapia/',
  linkedinLabel: 'linkedin.com/in/mantapia',
  github: 'https://github.com/Damian-Tapia',
  githubLabel: 'github.com/Damian-Tapia',
  location: { es: 'Ciudad de México', en: 'Mexico City' },
  experienceYears: '2.5',
};

// CV: el PDF vive en /public. Si lo reemplazas, conserva el nombre o actualiza esta ruta.
// Si se pone en null, los enlaces al CV dejan de renderizarse en vez de quedar rotos.
export const CV_URL = '/damian-tapia-cv.pdf';
