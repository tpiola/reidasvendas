/* eslint-disable @next/next/no-html-link-for-pages -- WhatsApp route handlers require full navigation and a fresh event ID, without prefetch. */
import JsonLd from '@/components/JsonLd';
import Oferta from '@/components/Oferta';
import portfolio from '@/data/portfolio.json';
import { produtos } from '@/data/produtos';
import Link from 'next/link';
import {
  demonstracoes,
  duvidas,
  passos,
  thiago,
  WHATSAPP_DISPLAY,
} from '@/data/oferta';
import { metadata as createMetadata, SITE, homeSchema } from '@/lib/site';

export const metadata = createMetadata(
  'Site profissional para negócio local em Franca',
  'Seu negócio bem apresentado e o contato a um toque no WhatsApp. Thiago Piola, farmacêutico de Franca/SP há 12 anos. Projeto R$ 10.000 + R$ 700/mês.',
  '/',
);

const projetosNoAr = portfolio.filter((project) => project.online);

export default function Home() {
  return (
    <div className="rv-home">
      {/* 1. Hero — preto */}
      <section className="rv-hero" aria-labelledby="home-title" data-hero>
        <div className="rv-wrap rv-hero-grid">
          <div className="rv-hero-copy">
            <p className="rv-selo">
              Farmacêutico • Franca/SP • {thiago.anosDeBalcao} anos de balcão
            </p>
            <h1 id="home-title">
              Seu negócio bem apresentado.{' '}
              <span className="rv-linha">
                O <em>contato</em> mais fácil.
              </span>
            </h1>
            <p className="rv-hero-sub">
              Site profissional para o seu negócio local vender mais — do balcão
              ao WhatsApp em um toque.
            </p>
            <div className="rv-hero-acao">
              <a
                className="rv-btn rv-btn-amarelo rv-btn-grande"
                href="/go/whatsapp?src=hero"
                data-event="click_cta_proposta"
              >
                Pedir proposta
              </a>
              <a className="rv-hero-zap" href="/go/whatsapp?src=hero_numero">
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </div>
          </div>
          <aside
            className="rv-ficha sombra-dura"
            aria-label="Resumo em 10 segundos"
          >
            <p className="rv-ficha-topo">Em 10 segundos</p>
            <dl>
              <div>
                <dt>Quem</dt>
                <dd>Thiago Piola, farmacêutico de Franca</dd>
              </div>
              <div>
                <dt>O quê</dt>
                <dd>Site profissional para negócio local</dd>
              </div>
              <div>
                <dt>Quanto</dt>
                <dd className="rv-ficha-preco">
                  R$ 10.000 <span>+ R$ 700/mês</span>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* 2. Quem é o Thiago — branco */}
      <section
        id="thiago"
        className="rv-secao rv-branco"
        aria-labelledby="thiago-title"
      >
        <div className="rv-wrap rv-thiago">
          <figure className="rv-thiago-foto">
            {thiago.foto ? (
              <img
                src={thiago.foto}
                alt="Thiago Piola, farmacêutico e fundador da Rei das Vendas"
                width="560"
                height="700"
              />
            ) : (
              <div
                className="rv-thiago-monograma sombra-dura"
                aria-hidden="true"
              >
                <span>TP</span>
              </div>
            )}
            <figcaption>
              {thiago.nome} · {thiago.crf}
            </figcaption>
          </figure>
          <div className="rv-thiago-texto">
            <h2 id="thiago-title">
              Antes de ser dono, eu sou <mark>vendedor.</mark>
            </h2>
            <p>Sou farmacêutico há {thiago.anosDeBalcao} anos, em Franca.</p>
            <p>No balcão, aprendi que venda boa começa ouvindo.</p>
            <p>
              Criei a Rei das Vendas para levar esse atendimento ao site do
              comércio local.
            </p>
            <ul className="rv-selos" aria-label="Credenciais">
              <li>{thiago.crf}</li>
              <li>{thiago.anosDeBalcao} anos de balcão</li>
              <li>{thiago.reconhecimento}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Oferta única — preto */}
      <Oferta />

      {/* 3.1 Produtos — branco */}
      <section
        id="produtos"
        className="rv-secao rv-branco"
        aria-labelledby="produtos-title"
      >
        <div className="rv-wrap">
          <h2 id="produtos-title" className="rv-titulo">
            Quatro produtos. Um objetivo: <mark>vender mais.</mark>
          </h2>
          <p className="rv-aviso">
            Site, tráfego pago, social media e consultoria, com mensalidade e
            cuidado contínuo. Comece pelo que o seu momento pede.
          </p>
          <ol className="rv-produtos-lista">
            {produtos.map((produto, index) => (
              <li key={produto.slug} data-reveal>
                <Link
                  href={`/produtos/${produto.slug}`}
                  className="rv-produto-linha"
                >
                  <span className="rv-projeto-num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="rv-produto-nome">{produto.nome}</span>
                  <span className="rv-produto-chamada">
                    {produto.chamada}
                  </span>
                  <span className="rv-produto-seta" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <p className="rv-projetos-mais">
            <Link href="/produtos">Ver os 4 produtos</Link> ou peça o
            diagnóstico direto no WhatsApp.
          </p>
        </div>
      </section>

      {/* 4. Projetos — branco */}
      <section
        id="projetos"
        className="rv-secao rv-branco"
        aria-labelledby="projetos-title"
      >
        <div className="rv-wrap">
          <h2 id="projetos-title" className="rv-titulo">
            O padrão de entrega que você recebe.
          </h2>
          {demonstracoes.length > 0 ? (
            <>
              <p className="rv-aviso">
                Demonstrações com negócios reais de Franca — não são clientes
                ainda.
              </p>
              <ol className="rv-projetos">
                {demonstracoes.map((demo, index) => (
                  <li key={demo.id} className="rv-projeto">
                    <div className="rv-projeto-capa" aria-hidden="true">
                      <span>{demo.nome}</span>
                    </div>
                    <div className="rv-projeto-info">
                      <p className="rv-selo">
                        Demonstração — negócio real de Franca
                      </p>
                      <h3>
                        <span className="rv-projeto-num">
                          {String(index + 1).padStart(2, '0')}
                        </span>{' '}
                        {demo.nome}
                      </h3>
                      <p>{demo.segmento}</p>
                      <p>{demo.endereco}</p>
                      <p>
                        Google: nota {demo.notaGoogle.toLocaleString('pt-BR')} ·{' '}
                        {demo.avaliacoesGoogle} avaliações
                      </p>
                      <a
                        className="rv-btn rv-btn-linha"
                        href={demo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Ver projeto
                      </a>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <>
              <p className="rv-aviso">
                Projetos próprios do Thiago, no ar. Não são casos de cliente.
              </p>
              <ol className="rv-projetos">
                {projetosNoAr.map((project, index) => (
                  <li key={project.id} className="rv-projeto" data-reveal>
                    <figure className="rv-projeto-tela sombra-dura rv-tilt">
                      <div className="rv-projeto-barra" aria-hidden="true">
                        <span className="rv-projeto-marca" />
                        <span>{new URL(project.url).hostname}</span>
                      </div>
                      {project.screenshot ? (
                        // Static WebP below the fold: plain img keeps the home within its JS budget.
                        <img
                          src={project.screenshot.src}
                          width={project.screenshot.width}
                          height={project.screenshot.height}
                          loading="lazy"
                          decoding="async"
                          alt={`Página inicial de ${project.title}, capturada em ${new Date(`${project.screenshot.capturedAt}T12:00:00`).toLocaleDateString('pt-BR')}`}
                        />
                      ) : (
                        <div className="rv-projeto-capa" aria-hidden="true">
                          <span>{project.title}</span>
                        </div>
                      )}
                    </figure>
                    <div className="rv-projeto-info">
                      <p className="rv-selo">Projeto próprio no ar</p>
                      <h3>
                        <span className="rv-projeto-num">
                          {String(index + 1).padStart(2, '0')}
                        </span>{' '}
                        {project.title}
                      </h3>
                      <p>{project.category}.</p>
                      <a
                        className="rv-btn rv-btn-linha"
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ver projeto ${project.title}, em nova aba`}
                      >
                        Ver projeto
                      </a>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          )}
          <p className="rv-projetos-mais">
            Quer ver o modelo do seu tipo de negócio?{' '}
            <a href="/projetos">Projetos de site por nicho</a> — farmácia,
            odontologia, estética, academia, restaurante e mais 7 nichos, com
            o que cada site entrega.
          </p>
        </div>
      </section>

      {/* 5. Como funciona — preto */}
      <section className="rv-secao rv-preto" aria-labelledby="como-title">
        <div className="rv-wrap">
          <h2 id="como-title" className="rv-titulo">
            Como <mark>funciona.</mark>
          </h2>
          <ol className="rv-passos">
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

      {/* 6. Dúvidas — branco */}
      <section
        id="duvidas"
        className="rv-secao rv-branco"
        aria-labelledby="duvidas-title"
      >
        <div className="rv-wrap rv-duvidas">
          <h2 id="duvidas-title" className="rv-titulo">
            Dúvidas frequentes.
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

      {/* 7. CTA final — amarelo */}
      <section className="rv-cta-final" aria-labelledby="cta-title">
        <div className="rv-wrap">
          <h2 id="cta-title">Vamos falar do seu negócio?</h2>
          <a
            className="rv-btn rv-btn-preto rv-btn-grande"
            href="/go/whatsapp?src=cta_final"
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
          '@id': SITE + '/#faq',
          mainEntity: duvidas.map((item) => ({
            '@type': 'Question',
            name: item.pergunta,
            acceptedAnswer: { '@type': 'Answer', text: item.resposta },
          })),
        }}
      />
    </div>
  );
}
