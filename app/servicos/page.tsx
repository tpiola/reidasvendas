import { metadata as meta } from '@/lib/site';
import PageShell from '@/components/PageShell';
import ServiceCards from '@/components/ServiceCards';
import { oferta } from '@/data/oferta';
import Link from 'next/link';
export const metadata = meta(
  'Sites, SEO local e automação em Franca',
  'Criação de sites, gestão de tráfego, social media, SEO local e CRM. Conheça escopos e formas de contratação.',
  '/servicos',
);
export default function Page() {
  return (
    <PageShell
      title="Marketing e operação na mesma direção."
      description="Você pode contratar uma entrega específica ou conectar aquisição, atendimento e acompanhamento. O problema define o escopo."
      path="/servicos"
    >
      <div className="callout">
        <h2>Uma oferta só: {oferta.rotulo}.</h2>
        <p>
          Projeto do site e mensalidade de manutenção. Sem plano escondido.
          Escopo e condições por escrito antes de começar.
        </p>
        <Link className="button" href="/planos" data-event="click_cta_planos">
          Ver o que está incluído
        </Link>
      </div>
      <ServiceCards />
    </PageShell>
  );
}
