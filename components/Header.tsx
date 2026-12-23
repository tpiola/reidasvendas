/* eslint-disable @next/next/no-html-link-for-pages -- WhatsApp route handlers require full navigation and a fresh event ID, without prefetch. */
import Link from 'next/link';
import BrandLockup from '@/components/BrandLockup';
import { ECOSSISTEMA } from '@/lib/ecossistema';

const links = [
  ['/diagnostico', 'Diagnóstico'],
  ['/#mecanismo', 'Como funciona'],
  ['/#oferta', 'Preço'],
  ['/blog', 'Blog'],
  ['/contato', 'Contato'],
] as const;

export default function Header() {
  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span />
      </div>
      <header className="site-header rv-header">
        <div className="rv-wrap rv-header-inner">
          <Link href="/" className="brand" aria-label="Rei das Vendas — início" prefetch={false}>
            <BrandLockup />
          </Link>
          <nav className="rv-nav" aria-label="Navegação principal">
            {links.map(([href, label]) => (
              <Link href={href} key={href} prefetch={false}>
                {label}
              </Link>
            ))}
          </nav>
          <a
            className="rv-btn rv-btn-amarelo rv-header-cta"
            href="/go/whatsapp?src=diagnostico_header"
          >
            WhatsApp
          </a>
          <details className="rv-menu">
            <summary aria-label="Abrir menu">Menu</summary>
            <nav aria-label="Navegação móvel">
              {links.map(([href, label]) => (
                <Link href={href} key={href}>
                  {label}
                </Link>
              ))}
              <Link href="/vendas-para-agentes" prefetch={false}>Vendas para agentes (B2A)</Link>
              <Link href="/comecar" prefetch={false}>Comece por aqui</Link>
              {ECOSSISTEMA.slice(0, 3).map((canal) => (
                <a key={canal.nome} href={canal.href} target="_blank" rel="noopener noreferrer">
                  {canal.nome} {canal.rotulo}
                </a>
              ))}
              <a href="/go/whatsapp?src=menu">Chamar no WhatsApp</a>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
