import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/site';
import { ARTIGOS, artigoPorSlug, tempoLeitura } from '@/data/conteudo-artigos';
import { extractUtm, whatsappComUtm, withUtm } from '@/lib/content-system';
import '@/styles/conteudo.css';

export function generateStaticParams() {
  return ARTIGOS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = artigoPorSlug(slug);
  if (!a) return {};
  const url = `${SITE}/conteudo/${a.slug}`;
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
  if (!a) notFound();
  const utm = extractUtm(await searchParams);
  const url = `${SITE}/conteudo/${a.slug}`;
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
          Pilar: {a.pilar} · Atualizado em{' '}
          {new Date(`${a.atualizadoEm}T12:00:00-03:00`).toLocaleDateString(
            'pt-BR',
          )}
        </p>
      </section>

      <article className="ct-artigo">
        {/* Imagem de compartilhamento gerada por modelo; alt obrigatório. */}
        <img
          src={`/conteudo/${a.slug}/opengraph-image`}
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
                `Olá! Li o artigo "${a.titulo}" no site Rei das Vendas e quero conversar sobre o meu negócio.`,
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
      </article>

      <nav className="ct-relacionados" aria-label="Artigos relacionados">
        <h2>Continue lendo</h2>
        {relacionados.map((r) => (
          <p key={r.slug}>
            <Link
              className="text-link"
              href={withUtm(`/conteudo/${r.slug}`, utm)}
            >
              {r.titulo} →
            </Link>{' '}
            <span className="ct-meta">
              {r.categoria} · {tempoLeitura(r)} min
            </span>
          </p>
        ))}
        <p>
          <Link className="text-link" href={withUtm('/conteudo', utm)}>
            Voltar para a central de conteúdo →
          </Link>
        </p>
      </nav>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: a.titulo,
          description: a.descricao,
          datePublished: a.publicadoEm,
          dateModified: a.atualizadoEm,
          inLanguage: 'pt-BR',
          image: `${url}/opengraph-image`,
          author: { '@type': 'Organization', name: 'Rei das Vendas', url: SITE },
          publisher: { '@id': `${SITE}/#organization` },
          mainEntityOfPage: url,
          articleSection: a.categoria,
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
    </div>
  );
}
