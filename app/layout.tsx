import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Experience from '@/components/Experience';
import JsonLd from '@/components/JsonLd';
import Observability from '@/components/Observability';
import ConsentBanner from '@/lib/consent';
import TrackingNavigation from '@/components/TrackingNavigation';
import { organization, SITE, metadata as meta } from '@/lib/site';
import '@/styles/globals.css';
import '@/styles/pages.css';
import '@/styles/subscriptions.css';
import '@/styles/commercial-flow.css';
import '@/styles/subscription-journey.css';
import '@/styles/studio.css';
import '@/styles/rei.css';
import '@/styles/evolucao.css';
const archivoBlack = localFont({
  src: '../public/fonts/archivo-black-latin.woff2',
  display: 'swap',
  weight: '900',
  variable: '--font-archivo-black',
  fallback: ['Arial Black', 'Impact'],
});
const archivo = localFont({
  src: '../public/fonts/archivo-700-latin.woff2',
  display: 'swap',
  weight: '700',
  variable: '--font-archivo',
  fallback: ['Arial'],
});
const inter = localFont({
  src: [
    { path: '../public/fonts/inter-400-latin.woff2', weight: '400' },
    { path: '../public/fonts/inter-700-latin.woff2', weight: '700' },
  ],
  display: 'swap',
  preload: false,
  variable: '--font-inter',
  fallback: ['system-ui', 'Arial'],
});
export const metadata: Metadata = {
  ...meta(
    'Site profissional para negócio local em Franca',
    'Vendas para pessoas. Preparado para agentes. Sites e presença comercial para negócio local ser encontrado, entendido e escolhido — por clientes e pelos agentes de IA deles. R$ 10.000 + R$ 700/mês.',
  ),
  metadataBase: new URL(SITE),
  title: {
    default: 'Rei das Vendas | Site profissional para negócio local em Franca',
    template: '%s | Rei das Vendas',
  },
  applicationName: 'Rei das Vendas',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [{ url: '/logo/rei-mark-amarelo.svg', type: 'image/svg+xml' }],
    apple: '/icons/rei-apple-touch-icon.png',
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: {
      // Token público de verificação do domínio no Meta Business
      // (portfólio Rei das Vendas); a env permite trocar sem novo código.
      'facebook-domain-verification':
        process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION ||
        'do8m9jrg0jcwyyx56g2ie2be4n05vy',
    },
  },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FAF8F2',
  colorScheme: 'light',
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${archivoBlack.variable} ${archivo.variable} ${inter.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Ir para o conteúdo
        </a>
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <ConsentBanner />
        <Suspense>
          <TrackingNavigation />
        </Suspense>
        <Experience />
        <Observability />
        <JsonLd data={organization} />
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            '@id': SITE + '/#website',
            url: SITE,
            name: 'Rei das Vendas',
            inLanguage: 'pt-BR',
            publisher: { '@id': SITE + '/#organization' },
          }}
        />
      </body>
    </html>
  );
}
