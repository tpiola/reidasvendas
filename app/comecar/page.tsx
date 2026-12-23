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
          Seu cliente te acha, confia e chama? Vendas para pessoas, preparado
          para agentes. Escolha um caminho — sem labirinto de links.
        </p>
      </section>
      <nav aria-label="Caminhos principais">
        <ul className="ct-caminhos">
          <li>
            <Link
              className="ct-caminho ct-caminho--destaque ct-reveal"
              href={withUtm('/diagnostico', utm)}
              aria-label="Diagnóstico gratuito de 2 minutos: checklist Acha, Confia, Chama"
            >
              <h2>Diagnóstico de 2 minutos</h2>
              <p>
                Grátis e sem cadastro. Responda 9 itens e veja na tela onde a
                jornada trava: achar, confiar ou chamar — com a prioridade
                para corrigir primeiro.
              </p>
              <span className="ct-seta">Fazer o diagnóstico →</span>
            </Link>
          </li>
          <li>
            <Link
              className="ct-caminho ct-reveal"
              href={withUtm('/blog', utm)}
              aria-label="Blog Rei das Vendas: artigos e guias para negócio local"
            >
              <h2>Conteúdo</h2>
              <p>
                Artigos e guias curtos sobre presença digital, jornada do
                comprador e conteúdo que tem destino próprio.
              </p>
              <span className="ct-seta">Ler o blog →</span>
            </Link>
          </li>
          <li>
            <a
              className="ct-caminho ct-caminho--amarelo ct-reveal"
              href={whatsappComUtm(
                'Olá! Vim pelo link da bio do Rei das Vendas [origem: comecar] e quero conversar sobre o meu negócio.',
                utm,
              )}
              aria-label="Conversa no WhatsApp (16) 99233-3344 com a Rei das Vendas"
            >
              <h2>Conversa no WhatsApp</h2>
              <p>
                Fale direto no (16) 99233-3344. Você revisa a mensagem antes
                de enviar; nada é enviado automaticamente. Projeto:
                R$ 10.000 + R$ 700/mês, por escrito na proposta.
              </p>
              <span className="ct-seta">Abrir o WhatsApp →</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
