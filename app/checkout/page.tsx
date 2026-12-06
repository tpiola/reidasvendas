/* eslint-disable @next/next/no-html-link-for-pages -- WhatsApp route handlers require full navigation and a fresh event ID, without prefetch. */
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import { oferta } from '@/data/oferta';
import { metadata as meta } from '@/lib/site';
export const metadata = meta(
  'Revisar a oferta',
  'Confira o projeto, a mensalidade e as condições antes de qualquer contratação.',
  '/checkout',
  true,
);
export default function CheckoutPage() {
  return (
    <PageShell
      title="Revise sua proposta de site."
      description="Uma oferta só. Escopo e condições por escrito antes de qualquer pagamento."
      path="/checkout"
    >
      <div className="callout rv-resumo">
        <h2>{oferta.rotulo}</h2>
        <p>
          R$ 10.000 pelo projeto e R$ 700 por mês de manutenção. Este site não
          faz cobrança: a contratação começa pela proposta no WhatsApp.
        </p>
        <a
          className="button"
          href="/go/whatsapp?src=checkout&page=/checkout"
          data-event="click_cta_proposta"
        >
          Pedir proposta no WhatsApp
        </a>
        <Link className="text-link" href="/planos">
          Ver o que está incluído
        </Link>
      </div>
    </PageShell>
  );
}
