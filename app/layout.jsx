import { Fraunces, Inter, JetBrains_Mono } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import '../hifi/tokens.css';
import '../hifi/styles.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['300', '600', '700', '800', '900'],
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

export const metadata = {
  title: 'Damian Tapia · Portafolio',
  description: 'Full-stack developer con 2 años de experiencia. React, TypeScript, Node. CDMX, México.',
  metadataBase: new URL('https://damian-dev.online'),
  openGraph: {
    title: 'Damian Tapia · Portafolio',
    description: 'Full-stack developer con 2 años de experiencia. React, TypeScript, Node. CDMX, México.',
    url: 'https://damian-dev.online',
    siteName: 'Damian Tapia',
    locale: 'es_MX',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Damian Tapia · Portafolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Damian Tapia · Portafolio',
    description: 'Full-stack developer con 2 años de experiencia. React, TypeScript, Node. CDMX, México.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://damian-dev.online',
  },
};

export const viewport = {
  themeColor: '#c96442',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
