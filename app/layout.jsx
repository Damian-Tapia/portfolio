import { Fraunces, Inter, JetBrains_Mono } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { SITE } from '../hifi/config.js';
import '../hifi/tokens.css';
import '../hifi/styles.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const TITLE = 'Damian Tapia · Frontend Developer y UI/UX Designer';
const DESCRIPTION =
  'Portfolio de Damian Tapia, Frontend Developer y UI/UX Designer en Ciudad de México. Casos en CRM financiero, sistemas de diseño, marketplaces y productos web con React, Vue, Angular y TypeScript.';
// La imagen OG es una calavera de azúcar ilustrada, no un retrato:
// el alt describe lo que realmente se ve.
const OG_ALT =
  'Calavera de azúcar con flores de cempasúchil sobre fondo hueso, identidad visual del portfolio de Damian Tapia.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL(SITE.url),
  keywords: [
    'Frontend Developer', 'UI/UX Designer', 'Ciudad de México', 'CDMX',
    'React', 'Vue 3', 'Angular', 'TypeScript', 'Next.js', 'Design Systems',
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE.url,
    siteName: SITE.name,
    locale: 'es_MX',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og-image.jpg', alt: OG_ALT }],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE.url },
};

export const viewport = {
  themeColor: '#1f1a15',
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Damian Tapia',
  alternateName: 'Manlio Damián Tapia',
  jobTitle: 'Frontend Developer y UI/UX Designer',
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ciudad de México',
    addressCountry: 'MX',
  },
  sameAs: [SITE.linkedin, SITE.github],
  knowsAbout: [
    'React', 'Vue 3', 'Angular', 'TypeScript', 'Next.js', 'NestJS',
    'Prisma', 'PostgreSQL', 'Design Systems', 'UI/UX Design', 'Accesibilidad WCAG',
  ],
  knowsLanguage: [
    { '@type': 'Language', name: 'Español' },
    { '@type': 'Language', name: 'Inglés' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <SpeedInsights />
      </body>
    </html>
  );
}
