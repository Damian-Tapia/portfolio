export default function sitemap() {
  const base = 'https://damian-dev.online';
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/proyectos/proline`,    lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/proyectos/xcamp`,      lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/proyectos/clinica-pos`,lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/proyectos/co-labora`,  lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ];
}
