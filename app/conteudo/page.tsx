import Link from 'next/link';
import { metadata as meta } from '@/lib/site';
import { ARTIGOS, tempoLeitura } from '@/data/conteudo-artigos';
import { extractUtm, withUtm } from '@/lib/content-system';
import ConteudoBusca from '@/components/content/ConteudoBusca';
import '@/styles/conteudo.css';

export const metadata = meta(
  'Central de conteúdo',
  'Artigos sobre presença digital, jornada do comprador até o WhatsApp, conteúdo com destino próprio e processo sem letra miúda.',
  '/conteudo',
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
        <p className="ct-kicker">Central de conteúdo</p>
        <h1>Aprenda. Depois, diagnostique.</h1>
        <p className="ct-lead">
          Leitura curta e prática para negócio local ser achado, gerar
          confiança e facilitar a conversa — sem promessa de alcance, venda ou
          posição.
        </p>
      </section>
      <ConteudoBusca
        utm={utm}
        artigos={ARTIGOS.map((a) => ({
          slug: a.slug,
          titulo: a.titulo,
          descricao: a.descricao,
          pilar: a.pilar,
          categoria: a.categoria,
          minutos: tempoLeitura(a),
        }))}
      />
      <section className="ct-cta-box">
        <h2>Quer aplicar no seu negócio?</h2>
        <p>
          O checklist mostra em minutos onde seu cliente trava: achar,
          confiar ou chamar.
        </p>
        <Link className="button" href={withUtm('/diagnostico', utm)}>
          Fazer o diagnóstico
        </Link>
      </section>
    </div>
  );
}
