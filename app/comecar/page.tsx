import Link from 'next/link';
import { metadata as meta } from '@/lib/site';
import { extractUtm, whatsappComUtm, withUtm } from '@/lib/content-system';
import '@/styles/conteudo.css';

export const metadata = meta(
  'Comece por aqui',
  'Três caminhos claros: diagnóstico de presença digital, conteúdo para aprender e conversa no WhatsApp.',
  '/comecar',
);

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const utm = extractUtm(await searchParams);
  return (
    <div className="ct-wrap">
      <section className="ct-hero">
        <p className="ct-kicker">Rei das Vendas · Franca/SP</p>
        <h1>Por onde você quer começar?</h1>
        <p className="ct-lead">
          Vendas para pessoas. Preparado para agentes. Escolha um caminho —
          sem labirinto de links.
        </p>
      </section>
      <nav className="ct-caminhos" aria-label="Caminhos principais">
        <Link
          className="ct-caminho ct-caminho--destaque ct-reveal"
          href={withUtm('/diagnostico', utm)}
        >
          <h2>Diagnóstico</h2>
          <p>
            Seu cliente te acha, confia e chama? Responda o checklist e veja
            na tela onde a jornada trava.
          </p>
          <span className="ct-seta">Fazer o checklist →</span>
        </Link>
        <Link className="ct-caminho ct-reveal" href={withUtm('/conteudo', utm)}>
          <h2>Conteúdo</h2>
          <p>
            Artigos curtos sobre presença digital, jornada do comprador e
            conteúdo que tem destino próprio.
          </p>
          <span className="ct-seta">Ler a central →</span>
        </Link>
        <a
          className="ct-caminho ct-caminho--amarelo ct-reveal"
          href={whatsappComUtm(
            'Olá! Vim pelo link da bio do Rei das Vendas e quero conversar sobre o meu negócio.',
            utm,
          )}
        >
          <h2>Conversa no WhatsApp</h2>
          <p>
            Fale direto no (16) 99233-3344. Você revisa a mensagem antes de
            enviar; nada é enviado automaticamente.
          </p>
          <span className="ct-seta">Abrir o WhatsApp →</span>
        </a>
      </nav>
    </div>
  );
}
