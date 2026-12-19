import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Article from '@/components/Article';
import JsonLd from '@/components/JsonLd';
import LeadForm, { type Interesse } from '@/components/LeadForm';
import { articles } from '@/lib/editorial';
import { SITE, breadcrumb, metadata as meta } from '@/lib/site';
import { ARTIGOS, artigoPorSlug, tempoLeitura } from '@/data/conteudo-artigos';
import { extractUtm, whatsappComUtm, withUtm } from '@/lib/content-system';
import '@/styles/conteudo.css';

/**
 * /blog/[slug] serve duas coleções sem duplicar conteúdo:
 * 1) ARTIGOS (data/conteudo-artigos.ts) — antes em /conteudo/[slug], agora
 *    canônicos aqui; /conteudo/[slug] redireciona permanentemente (ver
 *    next.config.ts, query/UTM preservada pelo Next).
 * 2) Guias legados de lib/editorial com route /blog/* — URLs inalteradas.
 * Slugs das duas coleções foram verificados: nenhuma colisão.
 */
export const dynamicParams = false;
export const revalidate = 86400;

const INTERESSE_POR_SLUG: Record<string, Interesse> = {
  'rede-social-nao-substitui-site': 'site',
  'checklist-acha-confia-chama': 'diagnostico',
  'jornada-do-post-ao-whatsapp': 'redes-sociais',
  'dados-consistentes-para-pessoas-e-agentes': 'diagnostico',
  'conteudo-que-ensina-uma-coisa-por-vez': 'redes-sociais',
  'diagnostico-antes-da-proposta': 'diagnostico',
};

export function generateStaticParams() {
  return [
    ...ARTIGOS.map((a) => ({ slug: a.slug })),
    ...articles
      .filter((a) => a.route.startsWith('/blog/'))
      .map((a) => ({ slug: a.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = artigoPorSlug(slug);
  if (!a) {
    const legado = articles.find((x) => x.route === `/blog/${slug}`);
    return legado
      ? meta(legado.title, legado.metaDescription, legado.route)
      : {};
  }
  const url = `${SITE}/blog/${a.slug}`;
  return {
    title: a.titulo,
    description: a.descricao,
    alternates: { canonical: url },
    openGraph: {
      title: `${a.titulo} | Rei das Vendas`,
      description: a.descricao,
      url,
      siteName: 'Rei das Vendas',
      locale: 'pt_BR',
      type: 'article',
      publishedTime: a.publicadoEm,
      modifiedTime: a.atualizadoEm,
      images: [
        {
          url: `${url}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: a.imagemAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: a.titulo,
      description: a.descricao,
      images: [`${url}/opengraph-image`],
    },
  };
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const a = artigoPorSlug(slug);
  if (!a) {
    const legado = articles.find((x) => x.route === `/blog/${slug}`);
    if (!legado) notFound();
    return <Article article={legado} />;
  }
  const utm = extractUtm(await searchParams);
  const url = `${SITE}/blog/${a.slug}`;
  const relacionados = ARTIGOS.filter((x) => x.slug !== a.slug)
    .sort((x, y) => Number(y.pilar === a.pilar) - Number(x.pilar === a.pilar))
    .slice(0, 3);

  return (
    <div className="ct-wrap">
      <section className="ct-hero">
        <p className="ct-kicker">
          {a.categoria} · {tempoLeitura(a)} min de leitura
        </p>
        <h1>{a.titulo}</h1>
        <p className="ct-lead">{a.descricao}</p>
        <p className="ct-meta">
          Por Rei das Vendas (Thiago Piola) · Franca/SP · para negócio local
          <br />
          Pilar: {a.pilar} · Atualizado em{' '}
          {new Date(`${a.atualizadoEm}T12:00:00-03:00`).toLocaleDateString(
            'pt-BR',
          )}
        </p>
      </section>

      <article className="ct-artigo">
        {/* GEO: resposta direta citável por IA, derivada da descrição. */}
        <section
          aria-labelledby="resposta-direta"
          style={{
            border: '2px solid #0a0a0a',
            borderLeft: '10px solid #ffd400',
            padding: '20px 24px',
            marginBottom: 32,
            background: '#fff',
          }}
        >
          <h2 id="resposta-direta" style={{ marginTop: 0 }}>
            Resposta direta
          </h2>
          <p>{a.respostaDireta}</p>
        </section>

        {/* Imagem de compartilhamento gerada por modelo; alt obrigatório. */}
        <img
          src={`/blog/${a.slug}/opengraph-image`}
          alt={a.imagemAlt}
          width={1200}
          height={630}
          loading="lazy"
        />
        {a.secoes.map((s) => (
          <section key={s.titulo} className="ct-reveal">
            <h2>{s.titulo}</h2>
            {s.paragrafos.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </section>
        ))}

        <section>
          <h2>Confira na sua operação</h2>
          <ul>
            {a.checklist.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section className="ct-faq">
          <h2>Perguntas frequentes</h2>
          {a.faq.map((f) => (
            <details key={f.pergunta}>
              <summary>{f.pergunta}</summary>
              <p>{f.resposta}</p>
            </details>
          ))}
        </section>

        <div className="ct-cta-box">
          <h2>Quer o diagnóstico do seu caso?</h2>
          <p>
            Responda o checklist ou converse direto. Você revisa a mensagem
            antes de enviar.
          </p>
          <p>
            <Link className="button" href={withUtm('/diagnostico', utm)}>
              Fazer o checklist
            </Link>{' '}
            <a
              className="button button-secondary"
              href={whatsappComUtm(
                `Olá! Li o artigo "${a.titulo}" no blog Rei das Vendas e quero conversar sobre o meu negócio.`,
                utm,
              )}
            >
              Conversar no WhatsApp
            </a>
          </p>
          <p>
            <Link className="text-link" href={withUtm(a.servico.href, utm)}>
              {a.servico.rotulo} →
            </Link>
          </p>
        </div>

        <LeadForm
          origem={`artigo do blog: ${a.titulo} (/blog/${a.slug})`}
          interesseInicial={INTERESSE_POR_SLUG[a.slug] ?? 'diagnostico'}
        />
      </article>

      <nav className="ct-relacionados" aria-label="Artigos relacionados">
        <h2>Continue lendo</h2>
        {relacionados.map((r) => (
          <p key={r.slug}>
            <Link className="text-link" href={withUtm(`/blog/${r.slug}`, utm)}>
              {r.titulo} →
            </Link>{' '}
            <span className="ct-meta">
              {r.categoria} · {tempoLeitura(r)} min
            </span>
          </p>
        ))}
        <p>
          <Link className="text-link" href={withUtm('/blog', utm)}>
            Voltar para o blog →
          </Link>{' '}
          <Link className="text-link" href={withUtm('/diagnostico', utm)}>
            Fazer o diagnóstico →
          </Link>
        </p>
      </nav>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          '@id': `${url}#article`,
          headline: a.titulo,
          description: a.descricao,
          abstract: a.respostaDireta,
          datePublished: a.publicadoEm,
          dateModified: a.atualizadoEm,
          inLanguage: 'pt-BR',
          image: `${url}/opengraph-image`,
          author: {
            '@type': 'Organization',
            '@id': `${SITE}/#organization`,
            name: 'Rei das Vendas',
            url: SITE,
            founder: { '@id': `${SITE}/#thiago` },
          },
          publisher: { '@id': `${SITE}/#organization` },
          mainEntityOfPage: url,
          isPartOf: {
            '@type': 'Blog',
            '@id': `${SITE}/blog#blog`,
            name: 'Blog Rei das Vendas',
            url: `${SITE}/blog`,
          },
          articleSection: a.categoria,
          keywords: [a.categoria, a.pilar, 'negócio local', 'Franca/SP'],
          about: [
            { '@id': `${SITE}/#organization` },
            {
              '@type': 'Place',
              name: 'Franca, SP',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Franca',
                addressRegion: 'SP',
                addressCountry: 'BR',
              },
            },
            { '@type': 'Thing', name: a.categoria },
          ],
          mentions: [
            { '@id': `${SITE}/#organization` },
            {
              '@type': 'Person',
              '@id': `${SITE}/#thiago`,
              name: 'Thiago Piola',
            },
          ],
          audience: {
            '@type': 'BusinessAudience',
            audienceType: 'Negócios locais',
          },
          spatialCoverage: { '@type': 'City', name: 'Franca' },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: a.faq.map((f) => ({
            '@type': 'Question',
            name: f.pergunta,
            acceptedAnswer: { '@type': 'Answer', text: f.resposta },
          })),
        }}
      />
      <JsonLd
        data={breadcrumb([
          { name: 'Blog', path: '/blog' },
          { name: a.titulo, path: `/blog/${a.slug}` },
        ])}
      />
    </div>
  );
}
