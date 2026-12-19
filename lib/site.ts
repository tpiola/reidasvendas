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
  sameAs: [
    'https://www.instagram.com/reidasvendasdigital/',
    'https://www.facebook.com/oficialtendenciamasculina',
    'https://x.com/reidasvendas1',
    'https://www.tiktok.com/@thiago.piola7',
  ],
  description:
    'Vendas para pessoas, preparado para agentes: sites, tráfego pago, social media e consultoria para negócios locais de Franca/SP serem encontrados, entendidos e escolhidos por clientes e agentes de IA.',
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
          'Presença comercial para negócio local vender para pessoas e ser lida por agentes de IA: site premium, dados estruturados, Google e Maps consistentes e WhatsApp a um toque.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Franca',
          addressRegion: 'SP',
          addressCountry: 'BR',
        },
        areaServed: [
          { '@type': 'City', name: 'Franca' },
          { '@type': 'Country', name: 'Brasil' },
        ],
        sameAs: [
          'https://www.instagram.com/reidasvendasdigital/',
          'https://www.facebook.com/oficialtendenciamasculina',
          'https://x.com/reidasvendas1',
          'https://www.tiktok.com/@thiago.piola7',
        ],
        founder: { '@id': SITE + '/#thiago' },
        parentOrganization: { '@id': SITE + '/#organization' },
        makesOffer: {
          '@type': 'Offer',
          '@id': SITE + '/#oferta',
          name: 'Projeto Rei das Vendas',
          description:
            'Site premium legível por pessoas e agentes de IA, com mensalidade de monitoramento de visibilidade em IA, correções e relatório. Escopo e condições por escrito na proposta. Sem garantia de vendas, posição no Google ou recomendação por IA.',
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
        jobTitle: 'Fundador da Rei das Vendas — vendas e Business-to-Agent',
        homeLocation: { '@type': 'City', name: 'Franca' },
        sameAs: ['https://thiagopiola.com.br/'],
      },
    ],
  };
}
