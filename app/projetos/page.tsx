/* eslint-disable @next/next/no-html-link-for-pages -- WhatsApp route handlers require full navigation and a fresh event ID, without prefetch. */
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { projetosPorNicho } from '@/data/projetos-nichos';
import { oferta, WHATSAPP_DISPLAY } from '@/data/oferta';
import { breadcrumb, metadata as createMetadata, SITE } from '@/lib/site';

export const metadata = createMetadata(
  'Projetos de site por nicho para negócio local',
  'Modelos de site para 12 nichos de negócio local em Franca: farmácia, odontologia, estética, academia, pet, restaurante, oficina, advocacia e mais. Demonstrações com negócios reais de Franca, sem promessa de resultado.',
  '/projetos',
);

export default function Projetos() {
  return (
    <div className="rv-home">
      {/* Abertura — preto */}
      <section className="rv-hero" aria-labelledby="projetos-page-title">
        <div className="rv-wrap">
          <p className="rv-selo">Projetos de site por nicho</p>
          <h1 id="projetos-page-title">
            Um modelo para o seu <em>tipo de negócio.</em>
          </h1>
          <p className="rv-hero-sub">
            Cada nicho vende de um jeito. Aqui está o que o site entrega em 12
            deles, com demonstrações de modelo por nicho — sem usar nome de
            negócio de terceiro.
          </p>
          <p className="rv-aviso rv-aviso-claro">
            Demonstrações não são clientes ainda. São o padrão de entrega que
            você recebe, sem depoimento nem resultado inventado.
          </p>
        </div>
      </section>

      {/* Nichos — branco */}
      <section className="rv-secao rv-branco" aria-labelledby="nichos-title">
        <div className="rv-wrap">
          <h2 id="nichos-title" className="rv-titulo">
            12 nichos, 12 jeitos de vender.
          </h2>
          <ol className="rv-projetos">
            {projetosPorNicho.map((projeto, index) => (
              <li
                key={projeto.id}
                className="rv-projeto"
                id={projeto.id}
                data-reveal
              >
                <div className="rv-projeto-capa rv-tilt" aria-hidden="true">
                  <span>{projeto.nicho}</span>
                </div>
                <div className="rv-projeto-info">
                  <p className="rv-selo">Modelo de site por nicho</p>
                  <h3>
                    <span className="rv-projeto-num">
                      {String(index + 1).padStart(2, '0')}
                    </span>{' '}
                    {projeto.nicho}
                  </h3>
                  <p>{projeto.dor}</p>
                  <ul className="rv-nicho-entrega">
                    {projeto.entrega.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p>
                    <strong>Buscas que a página mira:</strong> {projeto.buscas}.
                  </p>
                  {projeto.demonstracoes.length > 0 ? (
                    <p>
                      Demonstração de modelo por nicho:{' '}
                      {projeto.demonstracoes.join(' · ')}. Peça para ver na
                      conversa, sem compromisso.
                    </p>
                  ) : (
                    <p>
                      Ainda sem demonstração pública neste nicho. O modelo segue
                      o mesmo padrão dos demais.
                    </p>
                  )}
                  <p>
                    <Link
                      href={`/projetos/${projeto.id}`}
                      prefetch={false}
                      data-event="cta_click"
                      data-placement="projetos_lista"
                      data-destination="projeto_nicho"
                    >
                      Página-resposta deste nicho →
                    </Link>
                  </p>
                  <a
                    className="rv-btn rv-btn-linha"
                    href={`/go/whatsapp?src=projetos_${projeto.id}`}
                  >
                    Quero esse modelo
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Como o modelo vira o seu site — preto */}
      <section className="rv-secao rv-preto" aria-labelledby="modelo-title">
        <div className="rv-wrap">
          <h2 id="modelo-title" className="rv-titulo">
            O modelo é o ponto de <mark>partida.</mark>
          </h2>
          <p>
            Site premium não é vitrine bonita: é o contato conectado ao
            WhatsApp, à agenda e ao perfil do Google do seu negócio, rápido no
            celular e fácil de achar na busca local. O texto, as fotos e as
            condições são os do seu negócio, escritos e revisados com você.
          </p>
          <p>
            {oferta.nome}: {oferta.rotulo}. Um preço só, sem plano escondido.
            Escopo, prazo e condições vêm por escrito na proposta, antes de
            começar.
          </p>
        </div>
      </section>

      {/* CTA final — amarelo */}
      <section className="rv-cta-final" aria-labelledby="projetos-cta-title">
        <div className="rv-wrap">
          <h2 id="projetos-cta-title">Qual é o seu nicho?</h2>
          <a
            className="rv-btn rv-btn-preto rv-btn-grande"
            href="/go/whatsapp?src=projetos_cta_final"
            data-event="click_cta_whatsapp"
          >
            Chamar no WhatsApp — {WHATSAPP_DISPLAY}
          </a>
        </div>
      </section>

      <JsonLd
        data={breadcrumb([{ name: 'Projetos por nicho', path: '/projetos' }])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          '@id': SITE + '/projetos#nichos',
          name: 'Modelos de site por nicho para negócio local',
          itemListElement: projetosPorNicho.map((projeto, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: `Site para ${projeto.nicho.toLowerCase()}`,
            url: `${SITE}/projetos#${projeto.id}`,
          })),
        }}
      />
    </div>
  );
}
