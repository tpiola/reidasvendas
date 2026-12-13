import type { Metadata } from 'next';
export const SITE = 'https://www.reidasvendas.com.br';
export const NAME = 'Rei das Vendas';
export function metadata(
  title: string,
  description: string,
  path = '/',
  noindex = false,
): Metadata {
  return {
    title: path === '/' ? { absolute: `${NAME} | ${title}` } : title,
    description,
    alternates: { canonical: SITE + path },
    robots: { index: !noindex, follow: true },
    openGraph: {
      title: `${title} | ${NAME}`,
      description,
      url: SITE + path,
      siteName: NAME,
      locale: 'pt_BR',
      type: 'website',
      images: [
        {
          url: SITE + '/og/og-1200x630.png',
          width: 1200,
          height: 630,
          alt: 'Rei das Vendas — site profissional para negócio local',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [SITE + '/og/og-1200x630.png'],
    },
  };
}
export const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': SITE + '/#organization',
  name: NAME,
  url: SITE,
  logo: SITE + '/logo/rei-mark-amarelo.svg',
  telephone: '+5516992333344',
  founder: { '@id': SITE + '/#thiago' },
  description:
    'Sites profissionais para negócios locais de Franca/SP venderem mais, com WhatsApp a um toque. Fundada por Thiago Piola, farmacêutico há 12 anos.',
  areaServed: [
    { '@type': 'City', name: 'Franca' },
    { '@type': 'Country', name: 'Brasil' },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+5516992333344',
    contactType: 'sales',
    availableLanguage: 'Portuguese',
  },
};
export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Início', path: '/' }, ...items].map((x, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: x.name,
      item: SITE + x.path,
    })),
  };
}

/** Schema da home: serviço local, fundador e oferta única (Design System v1.0). */
export function homeSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': SITE + '/#servico',
        name: NAME,
        url: SITE,
        image: SITE + '/og/og-1200x630.png',
        logo: SITE + '/logo/rei-mark-amarelo.svg',
        telephone: '+5516992333344',
        description:
          'Site profissional para negócio local vender mais, do balcão ao WhatsApp em um toque.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Franca',
          addressRegion: 'SP',
          addressCountry: 'BR',
        },
        areaServed: [
          { '@type': 'City', name: 'Franca' },
          { '@type': 'State', name: 'São Paulo' },
        ],
        founder: { '@id': SITE + '/#thiago' },
        parentOrganization: { '@id': SITE + '/#organization' },
        makesOffer: {
          '@type': 'Offer',
          '@id': SITE + '/#oferta',
          name: 'Projeto Rei das Vendas',
          description:
            'Site profissional para negócio local, com mensalidade de manutenção. Escopo e condições por escrito na proposta.',
          url: SITE + '/planos',
          priceCurrency: 'BRL',
          price: '10000',
          priceSpecification: [
            {
              '@type': 'UnitPriceSpecification',
              name: 'Projeto',
              price: '10000',
              priceCurrency: 'BRL',
            },
            {
              '@type': 'UnitPriceSpecification',
              name: 'Mensalidade',
              price: '700',
              priceCurrency: 'BRL',
              referenceQuantity: {
                '@type': 'QuantitativeValue',
                value: 1,
                unitCode: 'MON',
              },
            },
          ],
          seller: { '@id': SITE + '/#organization' },
        },
      },
      {
        '@type': 'Person',
        '@id': SITE + '/#thiago',
        name: 'Thiago Piola',
        jobTitle: 'Farmacêutico e fundador da Rei das Vendas',
        homeLocation: { '@type': 'City', name: 'Franca' },
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          name: 'CRF/SP 58.519',
          credentialCategory: 'Registro profissional de farmacêutico',
        },
        award: 'Finalista do Farmacêutico Notável RD Saúde 2025',
        sameAs: ['https://thiagopiola.com.br/'],
      },
    ],
  };
}
