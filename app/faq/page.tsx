/* eslint-disable @next/next/no-html-link-for-pages -- WhatsApp route handlers require full navigation and a fresh event ID, without prefetch. */
import content from '@/data/content.json';
import { duvidas } from '@/data/oferta';
// A oferta única responde preço, garantia, site atual e domínio; o restante vem do conteúdo editorial.
const repetidas = [
  'Vocês garantem vendas ou primeira posição no Google?',
  'Quanto custa um site ou uma gestão de marketing?',
  'Meu site atual pode ser aproveitado?',
  'Quem fica com domínio, contas e materiais?',
];
const questions = [
  ...duvidas.map((d) => ({ question: d.pergunta, answer: d.resposta })),
  ...content.faq.filter((f) => !repetidas.includes(f.question)),
];
import PageShell from '@/components/PageShell';
import JsonLd from '@/components/JsonLd';
import { metadata as meta } from '@/lib/site';
export const metadata = meta(
  'Dúvidas sobre o site, o preço e a mensalidade',
  'Quanto custa, o que a mensalidade cobre, domínio, prazo e atendimento. Respostas diretas antes de contratar.',
  '/faq',
);
export default function Page() {
  return (
    <PageShell
      title="O que precisa estar claro antes de contratar."
      description="Investimento, prazo e responsabilidade merecem respostas diretas."
      path="/faq"
    >
      <div className="faq-list">
        {questions.map((f) => (
          <details key={f.question}>
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
      <a
        className="button button-primary"
        href="/go/whatsapp?src=faq&page=/faq"
      >
        Tirar uma dúvida no WhatsApp
      </a>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: questions.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        }}
      />
    </PageShell>
  );
}
