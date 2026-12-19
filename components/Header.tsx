/* eslint-disable @next/next/no-html-link-for-pages -- WhatsApp route handlers require full navigation and a fresh event ID, without prefetch. */
import Link from 'next/link';
import BrandLockup from '@/components/BrandLockup';

const links = [
  ['/vendas-para-agentes', 'Agentes'],
  ['/planos', 'Oferta'],
  ['/produtos', 'Produtos'],
  ['/#projetos', 'Projetos'],
  ['/faq', 'Dúvidas'],
] as const;

export default function Header() {
  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span />
      </div>
      <header className="site-header rv-header">
        <div className="rv-wrap rv-header-inner">
          <Link href="/" className="brand" aria-label="Rei das Vendas — início">
            <BrandLockup />
          </Link>
          <nav className="rv-nav" aria-label="Navegação principal">
            {links.map(([href, label]) => (
              <Link
                href={href}
                key={href}
                data-event={href === '/planos' ? 'click_cta_planos' : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <a
            className="rv-btn rv-btn-amarelo rv-header-cta"
            href="/go/whatsapp?src=diagnostico_header"
          >
            Pedir diagnóstico
          </a>
          <details className="rv-menu">
            <summary aria-label="Abrir menu">Menu</summary>
            <nav aria-label="Navegação móvel">
              {links.map(([href, label]) => (
                <Link href={href} key={href}>
                  {label}
                </Link>
              ))}
              <Link href="/area-do-cliente">Atendimento ao cliente</Link>
              <a href="/go/whatsapp?src=menu">Chamar no WhatsApp</a>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
