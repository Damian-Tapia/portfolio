import { CASES } from '../hifi/projects/projects.jsx';
import { SITE } from '../hifi/config.js';

export default function sitemap() {
  const now = new Date();
  return [
    { url: SITE.url, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    ...CASES.map((c) => ({
      url: `${SITE.url}/proyectos/${c.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: c.tier === 'primary' ? 0.8 : 0.6,
    })),
  ];
}
