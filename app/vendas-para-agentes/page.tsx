/* eslint-disable @next/next/no-html-link-for-pages -- WhatsApp route handlers require full navigation and a fresh event ID, without prefetch. */
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { oferta, WHATSAPP_DISPLAY } from '@/data/oferta';
import { breadcrumb, metadata as createMetadata, SITE } from '@/lib/site';

export const metadata = createMetadata(
  'Vendas para agentes (B2A) para negócio local',
  'Business-to-Agent em português simples: prepare seu negócio para ser encontrado, entendido e comparado por pessoas e pelos agentes de IA que montam a lista curta para o cliente. Sem promessa de recomendação.',
  '/vendas-para-agentes',
);

const checklist = [
  {
    titulo: 'Ficha comercial legível',
    texto:
      'Serviços, preços ou critérios, área atendida, horários, prazos e condições escritos de forma clara no site — não escondidos em imagem, PDF ou texto vago.',
  },
  {
    titulo: 'Dados consistentes em todo lugar',
    texto:
      'Nome, telefone, WhatsApp, endereço e horários idênticos no site, no Google, no Maps e nas redes sociais. Divergência é o que mais derruba a confiança de pessoa e de agente.',
  },
  {
    titulo: 'Oferta comparável',
    texto:
      'O que inclui, o que não inclui, quanto custa ou como o preço é definido, cancelamento e próximo passo. Agente compara em tabela; quem não declara, perde para quem declara.',
  },
  {
    titulo: 'Prova honesta e verificável',
    texto:
      'Avaliações reais respondidas, demonstrações nomeadas como demonstrações e processo por escrito. Sem cliente inventado, sem nota comprada, sem resultado prometido.',
  },
  {
    titulo: 'Ação em um toque',
    texto:
      'WhatsApp com a mensagem certa para cada serviço, ligação e rota sem login e sem fricção. É o equivalente local da compra que o agente consegue concluir.',
  },
  {
    titulo: 'Monitoramento mensal',
    texto:
      'Todo mês, as mesmas perguntas de compra são feitas às IAs: seu negócio aparece? O que elas dizem de você está certo? Quem aparece no seu lugar? O relatório mostra o placar e as correções.',
  },
] as const;

const faq = [
  {
    pergunta: 'O que é Business-to-Agent (B2A)?',
    resposta:
      'É vender também para o agente de IA que pesquisa, compara e monta a lista curta em nome do cliente. A pessoa continua decidindo, mas o filtro acontece antes: quem não está legível para o agente pode nem entrar na conversa.',
  },
  {
    pergunta: 'Isso já acontece de verdade?',
    resposta:
      'A direção é clara — assistentes de IA já respondem perguntas de compra e montam listas curtas — mas tratamos qualquer número externo sem fonte primária datada como hipótese, não como fato de venda. O que é fato hoje: seu cliente pesquisa no celular e compara em segundos. Organizar os dados para pessoa e agente é preparação, sem promessa de recomendação.',
  },
  {
    pergunta: 'A IA vai recomendar meu negócio?',
    resposta:
      'Ninguém controla isso e recomendação não se compra. O trabalho é legibilidade: dados claros, oferta comparável, prova honesta e monitoramento do que as IAs dizem, corrigindo o que estiver errado. Sem garantia de recomendação, posição no Google ou vendas.',
  },
  {
    pergunta: 'O que entra no projeto e na mensalidade?',
    resposta:
      'O projeto de R$ 10.000 entrega site premium legível por pessoas e agentes, ficha comercial estruturada, auditoria inicial de visibilidade em IA, Google e Maps consistentes e WhatsApp estruturado. A mensalidade de R$ 700 cobre monitoramento mensal de visibilidade em IA com placar, correções de dados e conteúdo, site no ar e revisado, relatório e atendimento pelo WhatsApp.',
  },
  {
    pergunta: 'Preciso trocar meu site atual?',
    resposta:
      'Não necessariamente. O diagnóstico mostra o que dá para aproveitar e o que está invisível ou confuso para pessoas e agentes. Só se refaz o que tiver motivo claro.',
  },
] as const;

export default function VendasParaAgentesPage() {
  return (
    <div className="rv-home">
      <section className="rv-hero" aria-labelledby="b2a-title" data-hero>
        <div className="rv-wrap">
          <p className="rv-selo">
            Business-to-Agent • Vendas para agentes • Franca/SP
          </p>
          <h1 id="b2a-title">
            Venda para pessoas.{' '}
            <span className="rv-linha">
              Esteja pronto para o <em>agente</em> delas.
            </span>
          </h1>
          <p className="rv-hero-sub">
            Seu cliente já pode estar perguntando para uma IA quem contratar.
            Preparamos seu negócio para ser encontrado, entendido e comparado
            nessa conversa — e para convencer a pessoa que aprova no final.
          </p>
          <div className="rv-hero-acao">
            <a
              className="rv-btn rv-btn-amarelo rv-btn-grande"
              href="/go/whatsapp?src=diagnostico_b2a_pagina"
              data-event="cta_click" data-placement="b2a" data-destination="diagnostico"
            >
              Pedir diagnóstico de vendas e agentes
            </a>
            <a
              className="rv-hero-zap"
              href="/go/whatsapp?src=diagnostico_b2a_numero"
            >
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <section className="rv-secao rv-branco" aria-labelledby="checklist-title">
        <div className="rv-wrap">
          <h2 id="checklist-title" className="rv-titulo">
            Checklist de prontidão <mark>para agentes.</mark>
          </h2>
          <p className="rv-aviso">
            É isto que auditamos e construímos. Nada de truque secreto:
            legibilidade, comparação justa, prova honesta e resposta rápida.
          </p>
          <ol className="rv-passos rv-passos-claro">
            {checklist.map((item, index) => (
              <li key={item.titulo} data-reveal>
                <span className="rv-passo-num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{item.titulo}</h3>
                  <p>{item.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rv-secao rv-preto" aria-labelledby="oferta-b2a-title">
        <div className="rv-wrap">
          <h2 id="oferta-b2a-title" className="rv-titulo">
            Dentro da oferta <mark>Rei das Vendas.</mark>
          </h2>
          <div className="rv-compara">
            <div className="rv-compara-col" data-reveal>
              <h3>No projeto — {oferta.rotulo.split(' + ')[0]}</h3>
              <ul>
                {oferta.projetoInclui.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rv-compara-col rv-compara-agente" data-reveal>
              <h3>Na mensalidade — R$ 700/mês</h3>
              <ul>
                {oferta.mensalidadeInclui.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="rv-aviso rv-aviso-claro">
            {oferta.condicoes} Tráfego pago, social media e consultoria entram
            por diagnóstico e proposta por escrito, sem preço inventado. Veja{' '}
            <Link href="/produtos">os 4 produtos</Link> e os{' '}
            <Link href="/projetos">modelos por nicho</Link>.
          </p>
          <a
            className="rv-btn rv-btn-amarelo rv-btn-grande"
            href="/go/whatsapp?src=diagnostico_b2a_oferta"
            data-event="cta_click" data-placement="b2a" data-destination="diagnostico"
          >
            Pedir diagnóstico
          </a>
        </div>
      </section>

      <section className="rv-secao rv-branco" aria-labelledby="faq-b2a-title">
        <div className="rv-wrap rv-duvidas">
          <h2 id="faq-b2a-title" className="rv-titulo">
            Dúvidas frequentes.
          </h2>
          <div className="rv-faq">
            {faq.map((item, index) => (
              <details key={item.pergunta} open={index === 0}>
                <summary>{item.pergunta}</summary>
                <p>{item.resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="rv-cta-final" aria-labelledby="cta-b2a-title">
        <div className="rv-wrap">
          <h2 id="cta-b2a-title">Quer entrar na lista curta?</h2>
          <a
            className="rv-btn rv-btn-preto rv-btn-grande"
            href="/go/whatsapp?src=diagnostico_b2a_final"
            data-event="cta_click" data-placement="b2a" data-destination="diagnostico"
          >
            Pedir diagnóstico — WhatsApp {WHATSAPP_DISPLAY}
          </a>
        </div>
      </section>

      <JsonLd
        data={breadcrumb([
          { name: 'Vendas para agentes', path: '/vendas-para-agentes' },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': SITE + '/vendas-para-agentes#servico',
          name: 'Vendas para agentes (Business-to-Agent) para negócio local',
          description:
            'Prontidão para agentes de IA: ficha comercial estruturada, dados consistentes, oferta comparável, prova honesta e monitoramento mensal de visibilidade em IA. Sem garantia de recomendação, posição no Google ou vendas.',
          url: SITE + '/vendas-para-agentes',
          provider: { '@id': SITE + '/#organization' },
          areaServed: [
            { '@type': 'City', name: 'Franca' },
            { '@type': 'Country', name: 'Brasil' },
          ],
          offers: {
            '@type': 'Offer',
            priceCurrency: 'BRL',
            price: '10000',
            description:
              'Projeto Rei das Vendas R$ 10.000 + R$ 700/mês de monitoramento, correções e cuidado. Escopo e condições por escrito na proposta.',
            url: SITE + '/planos',
          },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': SITE + '/vendas-para-agentes#faq',
          mainEntity: faq.map((item) => ({
            '@type': 'Question',
            name: item.pergunta,
            acceptedAnswer: { '@type': 'Answer', text: item.resposta },
          })),
        }}
      />
    </div>
  );
}
