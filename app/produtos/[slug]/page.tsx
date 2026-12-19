/* eslint-disable @next/next/no-html-link-for-pages -- WhatsApp route handlers require full navigation and a fresh event ID, without prefetch. */
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import OrcamentoForm from '@/components/OrcamentoForm';
import { produtoPorSlug, produtos } from '@/data/produtos';
import { oferta, thiago, WHATSAPP_DISPLAY } from '@/data/oferta';
import { breadcrumb, metadata as createMetadata, SITE } from '@/lib/site';

export function generateStaticParams() {
  return produtos.map((produto) => ({ slug: produto.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const produto = produtoPorSlug(slug);
  if (!produto) return {};
  return createMetadata(
    `${produto.nome} para negócio local em Franca`,
    `${produto.chamada} ${produto.problema}`,
    `/produtos/${produto.slug}`,
  );
}

export default async function ProdutoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const produto = produtoPorSlug(slug);
  if (!produto) notFound();
  const outros = produtos.filter((p) => p.slug !== produto.slug);

  return (
    <div className="rv-home">
      <section className="rv-hero" aria-labelledby="produto-title" data-hero>
        <div className="rv-wrap">
          <p className="rv-selo">
            <Link href="/produtos">Produtos</Link> · {produto.nome}
          </p>
          <h1 id="produto-title">{produto.chamada}</h1>
          <p className="rv-hero-sub">{produto.problema}</p>
          <div className="rv-hero-acao">
            <a
              className="rv-btn rv-btn-amarelo rv-btn-grande"
              href={`/go/whatsapp?src=produto_${produto.slug}`}
              data-event="click_cta_whatsapp"
            >
              Pedir diagnóstico
            </a>
            <a
              className="rv-hero-zap"
              href={`/go/whatsapp?src=produto_${produto.slug}_numero`}
            >
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
          {produto.mostrarOferta && (
            <p className="rv-aviso rv-aviso-claro">
              {oferta.nome}: {oferta.rotulo}. Um preço só, sem plano escondido.
            </p>
          )}
        </div>
      </section>

      <section className="rv-secao rv-branco" aria-labelledby="entrega-title">
        <div className="rv-wrap">
          <h2 id="entrega-title" className="rv-titulo">
            O que você recebe.
          </h2>
          <p className="rv-aviso">{produto.custoDeEsperar}</p>
          <ul className="rv-entrega-lista" data-reveal>
            {produto.entrega.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            <strong>Sem promessa milagrosa:</strong> {produto.naoPromete}
          </p>
        </div>
      </section>

      <section className="rv-secao rv-preto" aria-labelledby="como-title">
        <div className="rv-wrap">
          <h2 id="como-title" className="rv-titulo">
            Como <mark>funciona.</mark>
          </h2>
          <ol className="rv-passos">
            {produto.comoFunciona.map((passo, index) => (
              <li key={passo.titulo} data-reveal>
                <span className="rv-passo-num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{passo.titulo}</h3>
                  <p>{passo.texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <h3>Para quem é</h3>
          <ul className="rv-entrega-lista">
            {produto.paraQuem.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Quem conduz: {thiago.nome}, {thiago.anosDeBalcao} anos vendendo
            todos os dias em Franca. Vendas para pessoas, preparado para
            agentes.
          </p>
        </div>
      </section>

      <section className="rv-secao rv-branco" aria-labelledby="faq-title">
        <div className="rv-wrap rv-duvidas">
          <h2 id="faq-title" className="rv-titulo">
            Dúvidas frequentes.
          </h2>
          <div className="rv-faq">
            {produto.faq.map((item, index) => (
              <details key={item.pergunta} open={index === 0}>
                <summary>{item.pergunta}</summary>
                <p>{item.resposta}</p>
              </details>
            ))}
          </div>
          <p className="rv-projetos-mais">
            Veja também:{' '}
            {outros.map((outro, index) => (
              <span key={outro.slug}>
                {index > 0 ? ' · ' : ''}
                <Link href={`/produtos/${outro.slug}`}>{outro.nome}</Link>
              </span>
            ))}{' '}
            · <Link href="/projetos">Projetos por nicho</Link>
          </p>
        </div>
      </section>

      <section
        className="rv-secao rv-branco rv-borda-topo"
        aria-labelledby="form-title"
      >
        <div className="rv-wrap">
          <h2 id="form-title" className="rv-titulo">
            Peça o diagnóstico.
          </h2>
          <p className="rv-aviso">
            Preencha e a gente monta a mensagem do WhatsApp para você revisar e
            enviar. Sem compromisso e sem preço escondido depois.
          </p>
          <OrcamentoForm
            servicoInicial={produto.nome}
            pagina={`/produtos/${produto.slug}`}
          />
        </div>
      </section>

      <JsonLd
        data={breadcrumb([
          { name: 'Produtos', path: '/produtos' },
          { name: produto.nome, path: `/produtos/${produto.slug}` },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${SITE}/produtos/${produto.slug}#servico`,
          name: `${produto.nome} para negócio local`,
          description: produto.chamada,
          url: `${SITE}/produtos/${produto.slug}`,
          provider: { '@id': SITE + '/#organization' },
          areaServed: [
            { '@type': 'City', name: 'Franca' },
            { '@type': 'Country', name: 'Brasil' },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': `${SITE}/produtos/${produto.slug}#faq`,
          mainEntity: produto.faq.map((item) => ({
            '@type': 'Question',
            name: item.pergunta,
            acceptedAnswer: { '@type': 'Answer', text: item.resposta },
          })),
        }}
      />
    </div>
  );
}
