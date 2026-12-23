/* eslint-disable @next/next/no-html-link-for-pages -- WhatsApp route handlers require full navigation and a fresh event ID, without prefetch. */
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { projetosPorNicho } from '@/data/projetos-nichos';
import { oferta, WHATSAPP_DISPLAY } from '@/data/oferta';
import { breadcrumb, metadata as createMetadata, SITE } from '@/lib/site';

/**
 * Página-resposta por nicho (Batch 4/6): título em pergunta, resposta
 * direta nas primeiras linhas, schema Service e CTA de diagnóstico com
 * UTM do nicho. Demonstração rotulada; nenhum cliente ou resultado
 * inventado. Conteúdo vem de data/projetos-nichos.ts (fonte única).
 */
const PERGUNTAS: Record<string, { pergunta: string; resposta: string }> = {
  odontologia: {
    pergunta: 'Como uma clínica odontológica em Franca é achada e chamada pelo paciente?',
    resposta:
      'Respondendo antes da ligação: uma página por tratamento, urgência visível, convênios sem letra miúda e WhatsApp a um toque — com os mesmos dados no site, no Google e nos perfis, para pessoa e agente de IA compararem sem atrito.',
  },
  'salao-de-beleza-e-barbearia': {
    pergunta: 'Como um salão ou barbearia em Franca enche a agenda pelo celular?',
    resposta:
      'Com serviços, preços e horários claros, agendamento pelo WhatsApp em um toque e ficha consistente em site, Google e Instagram — quem pesquisa "perto de mim" decide em segundos, e chama quem respondeu primeiro.',
  },
  'oficina-mecanica-e-auto': {
    pergunta: 'Como uma oficina mecânica em Franca recebe orçamento pelo WhatsApp?',
    resposta:
      'Mostrando serviços, área atendida e forma de orçamento sem rodeio, com botão de WhatsApp que já abre com contexto do problema — e dados iguais em site, Maps e perfis para o cliente confiar antes de pedir preço.',
  },
  advocacia: {
    pergunta: 'Como um escritório de advocacia em Franca é encontrado sem promessa indevida?',
    resposta:
      'Com áreas de atuação explicadas em linguagem simples, credenciais visíveis e contato direto — presença informativa e comparável para pessoa e agente, sem promessa de resultado e dentro das regras da profissão.',
  },
};

export function generateStaticParams() {
  return projetosPorNicho.map((projeto) => ({ nicho: projeto.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ nicho: string }>;
}) {
  const { nicho } = await params;
  const projeto = projetosPorNicho.find((p) => p.id === nicho);
  if (!projeto) return {};
  const q = PERGUNTAS[projeto.id];
  return createMetadata(
    q ? q.pergunta : `Site para ${projeto.nicho.toLowerCase()} em Franca: como ser achado e chamado?`,
    `${projeto.dor} Modelo de site Rei das Vendas para ${projeto.nicho.toLowerCase()}: ${oferta.rotulo}. Demonstração rotulada, sem promessa de resultado.`,
    `/projetos/${projeto.id}`,
  );
}

export default async function PaginaRespostaNicho({
  params,
}: {
  params: Promise<{ nicho: string }>;
}) {
  const { nicho } = await params;
  const projeto = projetosPorNicho.find((p) => p.id === nicho);
  if (!projeto) notFound();
  const q = PERGUNTAS[projeto.id] ?? {
    pergunta: `Como um negócio de ${projeto.nicho.toLowerCase()} em Franca é achado, entendido e chamado?`,
    resposta: projeto.dor,
  };
  const diag = `/diagnostico?utm_source=site&utm_medium=projeto-${projeto.id}&utm_campaign=revamp-2026-12`;
  return (
    <div className="rv-home">
      <section className="rv-hero" aria-labelledby="nicho-title" data-hero>
        <div className="rv-wrap">
          <p className="rv-selo">
            Página-resposta · {projeto.nicho} · Franca/SP
          </p>
          <h1 id="nicho-title">{q.pergunta}</h1>
          <p className="rv-hero-sub">{q.resposta}</p>
          <div className="rv-hero-acao">
            <Link
              className="rv-btn rv-btn-extrato"
              href={diag}
              data-event="cta_click"
              data-placement={`projeto_${projeto.id}`}
              data-destination="diagnostico"
            >
              Fazer o diagnóstico de 2 minutos
            </Link>
            <a
              className="rv-hero-zap"
              href={`/go/whatsapp?src=projeto_${projeto.id}`}
            >
              Falar no WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
          <p className="rv-cta-espera">
            <strong>2 minutos · grátis · sem cadastro.</strong> Você sai com o
            placar Acha → Confia → Chama e a prioridade nº 1. Depois decide se
            leva o resultado para o WhatsApp — sem compromisso.
          </p>
        </div>
      </section>
      <section className="rv-secao rv-branco" aria-labelledby="entrega-title">
        <div className="rv-wrap">
          <h2 id="entrega-title" className="rv-titulo">
            O que o site de {projeto.nicho.toLowerCase()} <mark>entrega.</mark>
          </h2>
          <ul className="rv-nicho-entrega">
            {projeto.entrega.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            <strong>Buscas que a página mira:</strong> {projeto.buscas}.
          </p>
          <p className="rv-aviso">
            {projeto.demonstracoes.length > 0
              ? `Demonstração de modelo por nicho: ${projeto.demonstracoes.join(' · ')}. É demonstração rotulada — não é cliente, não é caso e não promete resultado. Peça para ver na conversa.`
              : 'Ainda sem demonstração pública neste nicho. O modelo segue o mesmo padrão dos demais — demonstração rotulada quando existir, sem cliente inventado.'}
          </p>
          <p>
            {oferta.nome}: <strong>R$ 10.000 uma vez</strong> (o projeto) +{' '}
            <strong>R$ 700/mês</strong> (monitoramento e cuidado). Escopo,
            prazo e condições por escrito antes de começar.
          </p>
          <p>
            <Link href="/projetos" prefetch={false}>
              Ver os 12 nichos
            </Link>
          </p>
        </div>
      </section>
      <JsonLd
        data={breadcrumb([
          { name: 'Projetos por nicho', path: '/projetos' },
          { name: projeto.nicho, path: `/projetos/${projeto.id}` },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${SITE}/projetos/${projeto.id}#service`,
          name: `Site e presença comercial para ${projeto.nicho.toLowerCase()} em Franca`,
          description: q.resposta,
          provider: { '@id': SITE + '/#organization' },
          areaServed: 'Franca/SP e região',
          offers: {
            '@type': 'Offer',
            priceCurrency: 'BRL',
            price: oferta.projeto,
            description: `${oferta.rotulo} — projeto único mais mensalidade de monitoramento`,
          },
        }}
      />
    </div>
  );
}
