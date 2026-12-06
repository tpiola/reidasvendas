/* eslint-disable @next/next/no-html-link-for-pages -- WhatsApp route handlers require full navigation and a fresh event ID, without prefetch. */
import PageShell from '@/components/PageShell';
import { metadata as meta } from '@/lib/site';
export const metadata = meta(
  'Sobre Thiago Piola e a Rei das Vendas',
  'Thiago Piola, farmacêutico em Franca/SP há 12 anos, CRF/SP 58.519, criou a Rei das Vendas para negócios locais venderem mais pelo site e pelo WhatsApp.',
  '/sobre',
);
export default function Page() {
  return (
    <PageShell
      title="Antes de ser dono, eu sou vendedor."
      description="Thiago Piola, farmacêutico de Franca, 12 anos de balcão. Criou a Rei das Vendas para o comércio local vender mais pelo site e pelo WhatsApp."
      path="/sobre"
    >
      <div className="prose">
        <h2>Quem é o Thiago.</h2>
        <p>
          Farmacêutico há 12 anos em Franca/SP, CRF/SP 58.519. Finalista do
          Farmacêutico Notável RD Saúde 2025.
        </p>
        <p>
          No balcão, aprendeu que venda boa começa ouvindo. A Rei das Vendas
          leva esse atendimento para o site do comércio local: negócio bem
          apresentado e contato a um toque no WhatsApp.
        </p>
        <h2>Franca é o ponto de partida.</h2>
        <p>
          O foco é o comércio de Franca e região. Negócios de outras cidades
          também são atendidos à distância.
        </p>
        <p>
          Formação farmacêutica não equivale a certificação de marketing. Nossa
          autoridade deve ser avaliada pelo trabalho entregue, pelo escopo e por
          evidências verificáveis.
        </p>
        <h2>O que orienta o trabalho</h2>
        <ul>
          <li>Contas, domínio e acessos com propriedade definida.</li>
          <li>Informação real, sem resultados ou depoimentos fabricados.</li>
          <li>
            Experiência móvel, acessibilidade e privacidade desde a construção.
          </li>
          <li>Decisões com métrica, contexto e limite reconhecido.</li>
        </ul>
        <a
          className="button button-primary"
          href="/go/whatsapp?src=sobre&page=/sobre"
        >
          Chamar no WhatsApp
        </a>
      </div>
    </PageShell>
  );
}
