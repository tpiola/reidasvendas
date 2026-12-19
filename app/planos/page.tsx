/* eslint-disable @next/next/no-html-link-for-pages -- WhatsApp redirects require full navigation and a per-click event ID; never prefetch this endpoint. */
import Link from 'next/link';
import Oferta from '@/components/Oferta';
import JsonLd from '@/components/JsonLd';
import { duvidas, passos, WHATSAPP_DISPLAY } from '@/data/oferta';
import {
  metadata as createMetadata,
  breadcrumb,
  homeSchema,
  SITE,
} from '@/lib/site';

export const metadata = createMetadata(
  'Oferta: R$ 10.000 + R$ 700/mês',
  'Um projeto, uma mensalidade, sem surpresa. Site profissional para negócio local de Franca: R$ 10.000 pelo projeto e R$ 700/mês de monitoramento de visibilidade em IA.',
  '/planos',
);

export default function PlansPage() {
  return (
    <>
      <div className="rv-preto">
        <nav
          className="rv-wrap breadcrumbs rv-migalhas"
          aria-label="Caminho da página"
        >
          <Link href="/">Início</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">Oferta</span>
        </nav>
      </div>
      <Oferta headingLevel={1} src="planos" />

      <section className="rv-secao rv-branco" aria-labelledby="passos-title">
        <div className="rv-wrap">
          <h2 id="passos-title" className="rv-titulo">
            Do primeiro papo ao site <mark>no ar.</mark>
          </h2>
          <ol className="rv-passos rv-passos-claro">
            {passos.map((passo) => (
              <li key={passo.numero}>
                <span className="rv-passo-num" aria-hidden="true">
                  {passo.numero}
                </span>
                <div>
                  <h3>{passo.titulo}</h3>
                  <p>{passo.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="rv-secao rv-branco rv-borda-topo"
        aria-labelledby="faq-title"
      >
        <div className="rv-wrap rv-duvidas">
          <h2 id="faq-title" className="rv-titulo">
            Antes de fechar.
          </h2>
          <div className="rv-faq">
            {duvidas.map((item, index) => (
              <details key={item.pergunta} open={index === 0}>
                <summary>{item.pergunta}</summary>
                <p>{item.resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="rv-cta-final" aria-labelledby="cta-title">
        <div className="rv-wrap">
          <h2 id="cta-title">Vamos falar do seu negócio?</h2>
          <a
            className="rv-btn rv-btn-preto rv-btn-grande"
            href="/go/whatsapp?src=planos_final"
            data-event="click_cta_whatsapp"
          >
            Chamar no WhatsApp — {WHATSAPP_DISPLAY}
          </a>
        </div>
      </section>

      <JsonLd data={homeSchema()} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': SITE + '/planos#faq',
          mainEntity: duvidas.map((item) => ({
            '@type': 'Question',
            name: item.pergunta,
            acceptedAnswer: { '@type': 'Answer', text: item.resposta },
          })),
        }}
      />
      <JsonLd data={breadcrumb([{ name: 'Oferta', path: '/planos' }])} />
    </>
  );
}
