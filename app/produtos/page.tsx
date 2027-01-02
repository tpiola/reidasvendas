/* eslint-disable @next/next/no-html-link-for-pages -- WhatsApp route handlers require full navigation and a fresh event ID, without prefetch. */
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { produtos } from '@/data/produtos';
import { WHATSAPP_DISPLAY } from '@/data/oferta';
import { breadcrumb, metadata as createMetadata, SITE } from '@/lib/site';

export const metadata = createMetadata(
  'Produtos: sites, tráfego pago, social media e consultoria',
  'Quatro produtos para negócio local vender mais: site profissional, tráfego pago medido, social media com linha editorial e consultoria de balcão. Diagnóstico antes de qualquer proposta.',
  '/produtos',
);

export default function Produtos() {
  return (
    <div className="rv-home">
      <section className="rv-hero" aria-labelledby="produtos-title" data-hero>
        <div className="rv-wrap">
          <p className="rv-selo">Produtos Rei das Vendas</p>
          <h1 id="produtos-title">
            Quatro jeitos de vender <em>mais.</em>
          </h1>
          <p className="rv-hero-sub">
            Site que responde a busca, anúncio que traz conversa, presença que
            constrói autoridade e consultoria que aponta o gargalo. Você
            contrata o que o seu momento pede: o site tem preço público;
            tráfego, social media e consultoria vão por diagnóstico e
            proposta por escrito.
          </p>
        </div>
      </section>

      <section className="rv-secao rv-branco" aria-labelledby="lista-produtos">
        <div className="rv-wrap">
          <h2 id="lista-produtos" className="rv-titulo">
            Escolha por onde começar.
          </h2>
          <ol className="rv-projetos">
            {produtos.map((produto, index) => (
              <li key={produto.slug} className="rv-projeto" data-reveal>
                <div className="rv-projeto-capa rv-tilt" aria-hidden="true">
                  <span>{produto.nome}</span>
                </div>
                <div className="rv-projeto-info">
                  <p className="rv-selo">{produto.slug === 'sites' ? 'Preço público: R$ 10.000 + R$ 700/mês' : 'Por diagnóstico e proposta por escrito'}</p>
                  <h3>
                    <span className="rv-projeto-num">
                      {String(index + 1).padStart(2, '0')}
                    </span>{' '}
                    {produto.nome}
                  </h3>
                  <p>
                    <strong>{produto.chamada}</strong>
                  </p>
                  <p>{produto.problema}</p>
                  <Link
                    className="rv-btn rv-btn-linha"
                    href={`/produtos/${produto.slug}`}
                  >
                    Ver {produto.nome.toLowerCase()}
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rv-cta-final" aria-labelledby="produtos-cta">
        <div className="rv-wrap">
          <h2 id="produtos-cta">Não sabe por onde começar?</h2>
          <p>
            Comece pelo diagnóstico. Eu escuto antes de indicar, como no
            balcão.
          </p>
          <a
            className="rv-btn rv-btn-preto rv-btn-grande"
            href="/go/whatsapp?src=produtos_cta_final"
            data-event="click_cta_whatsapp"
          >
            Chamar no WhatsApp — {WHATSAPP_DISPLAY}
          </a>
        </div>
      </section>

      <JsonLd data={breadcrumb([{ name: 'Produtos', path: '/produtos' }])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          '@id': SITE + '/produtos#lista',
          name: 'Produtos Rei das Vendas',
          itemListElement: produtos.map((produto, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: produto.nome,
            url: `${SITE}/produtos/${produto.slug}`,
          })),
        }}
      />
    </div>
  );
}
