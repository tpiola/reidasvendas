import Link from 'next/link';
import { articles } from '@/lib/editorial';
import { metadata as meta } from '@/lib/site';
import { ARTIGOS, tempoLeitura } from '@/data/conteudo-artigos';
import { extractUtm, withUtm } from '@/lib/content-system';
import ConteudoBusca from '@/components/content/ConteudoBusca';
import '@/styles/conteudo.css';

/**
 * Decisão editorial (SEO+GEO, sem duplicar conteúdo): /blog é o hub
 * canônico único. A antiga central /conteudo redireciona permanentemente
 * para /blog e /conteudo/[slug] para /blog/[slug] (redirects em
 * next.config.ts; o Next preserva a query string, então UTMs sobrevivem).
 * Os 6 artigos de data/conteudo-artigos.ts vivem em /blog/[slug]; os
 * guias legados de lib/editorial com route /blog/* seguem nas mesmas
 * URLs, listados abaixo — slugs verificados sem colisão com os ARTIGOS.
 */
export const metadata = meta(
  'Blog: guias de vendas e marketing para negócio local',
  'Artigos e guias práticos sobre presença digital, jornada do comprador até o WhatsApp, sites, follow-up, CRM e indicadores para negócios locais de Franca/SP.',
  '/blog',
);

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const utm = extractUtm(await searchParams);
  const legados = articles;
  return (
    <div className="ct-wrap">
      <section className="ct-hero">
        <p className="ct-kicker">Blog Rei das Vendas</p>
        <h1>Aprenda. Depois, diagnostique.</h1>
        <p className="ct-lead">
          Leitura curta e prática para negócio local ser achado, gerar confiança
          e facilitar a conversa — sem promessa de alcance, venda ou posição.
          Por Rei das Vendas (Thiago Piola), em Franca/SP.
        </p>
      </section>

      <ConteudoBusca
        utm={utm}
        totalGuias={legados.length}
        artigos={ARTIGOS.map((a) => ({
          slug: a.slug,
          titulo: a.titulo,
          descricao: a.descricao,
          pilar: a.pilar,
          categoria: a.categoria,
          minutos: tempoLeitura(a),
        }))}
      />

      <section aria-labelledby="guias-legados">
        <h2 id="guias-legados">Guias de vendas e marketing ({legados.length})</h2>
        <p className="ct-lead">
          Leituras diretas para organizar o marketing, o atendimento e a próxima
          ação. Exemplos são identificados; resultado de cliente exige fonte.
        </p>
        <div className="ct-grade">
          {legados.map((a) => (
            <article className="ct-artigo-card ct-reveal" key={a.slug}>
              <p className="ct-meta">
                {a.category} · {a.readMinutes} min de leitura
              </p>
              <h3>
                <Link href={withUtm(a.route, utm)}>{a.title}</Link>
              </h3>
              <p>{a.description}</p>
              <Link className="text-link" href={withUtm(a.route, utm)}>
                Ler o guia →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="ct-cta-box">
        <h2>Quer aplicar no seu negócio?</h2>
        <p>
          O checklist mostra em minutos onde seu cliente trava: achar, confiar
          ou chamar.
        </p>
        <Link className="button" href={withUtm('/diagnostico', utm)}>
          Fazer o diagnóstico
        </Link>
      </section>
    </div>
  );
}
