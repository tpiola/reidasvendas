/* eslint-disable @next/next/no-html-link-for-pages -- WhatsApp route handlers require full navigation and a fresh event ID, without prefetch. */
import Link from 'next/link';
import CookieSettingsButton from '@/components/CookieSettingsButton';
import BrandLockup from '@/components/BrandLockup';
import { WHATSAPP_DISPLAY, WHATSAPP_TEL } from '@/data/oferta';
import { ECOSSISTEMA } from '@/lib/ecossistema';

export default function Footer() {
  return (
    <>
      <footer className="rv-footer">
        <div className="rv-wrap rv-footer-grid rv-footer-grid--eco">
          <div>
            <Link href="/" prefetch={false} aria-label="Rei das Vendas — início">
              <BrandLockup />
            </Link>
            <p>Thiago Piola · Franca/SP</p>
            <p>Vendas para pessoas. Preparado para agentes.</p>
            <p>
              Diagnóstico antes da receita: nem sempre o que funciona para
              muitos funciona para o seu negócio.
            </p>
          </div>
          <nav aria-label="Serviços">
            <h2>Serviços</h2>
            <Link href="/produtos/sites" prefetch={false}>Criar site que vende</Link>
            <Link href="/produtos/social-media" prefetch={false}>Redes sociais com destino</Link>
            <Link href="/produtos/consultoria" prefetch={false}>
              Prompts corretos para o negócio
            </Link>
            <Link href="/produtos/consultoria" prefetch={false}>
              Análise de concorrência e estratégia
            </Link>
            <Link href="/produtos/trafego-pago" prefetch={false}>Tráfego pago</Link>
            <Link href="/vendas-para-agentes" prefetch={false}>Vendas para agentes (B2A)</Link>
          </nav>
          <nav aria-label="Blog e diagnóstico">
            <h2>Blog</h2>
            <Link href="/blog" prefetch={false}>Artigos SEO e GEO</Link>
            <Link href="/diagnostico" prefetch={false}>Diagnóstico: acha, confia, chama?</Link>
            <Link href="/comecar" prefetch={false}>Comece por aqui</Link>
            <Link href="/projetos" prefetch={false}>Projetos por nicho</Link>
            <Link href="/faq" prefetch={false}>Dúvidas frequentes</Link>
            <Link href="/sobre" prefetch={false}>Sobre</Link>
          </nav>
          <div>
            <h2>Ecossistema</h2>
            {ECOSSISTEMA.map((canal) => (
              <a
                key={canal.nome}
                href={canal.href}
                target={canal.nome === 'Site' ? undefined : '_blank'}
                rel="noopener noreferrer"
              >
                {canal.nome} · {canal.rotulo}
              </a>
            ))}
            <h2 className="rv-footer-sub">Contato</h2>
            <a href="/go/whatsapp?src=footer">WhatsApp {WHATSAPP_DISPLAY}</a>
            <a href={`tel:${WHATSAPP_TEL}`}>Ligar</a>
            <Link href="/contato" prefetch={false}>Formulário de contato</Link>
            <Link href="/area-do-cliente" prefetch={false}>Atendimento ao cliente</Link>
          </div>
        </div>
        <div className="rv-wrap rv-footer-bottom">
          <p>© {new Date().getFullYear()} Rei das Vendas · Franca/SP</p>
          <div>
            <Link href="/privacidade" prefetch={false}>Privacidade</Link>
            <Link href="/termos" prefetch={false}>Termos</Link>
            <CookieSettingsButton />
          </div>
        </div>
      </footer>
      <a
        className="rv-float"
        data-floating-contact
        href="/go/whatsapp?src=float"
        aria-label="Chamar a Rei das Vendas no WhatsApp"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20 11.7a8 8 0 0 1-11.7 7.1L4 20l1.2-4.2A8 8 0 1 1 20 11.7Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M9 8c.4 3.2 2 4.9 5.5 6l1-1.6-2-1-1 1a6 6 0 0 1-2.3-2.4l.9-.9L10 7.5 9 8Z"
            fill="currentColor"
          />
        </svg>
        <span>WhatsApp</span>
      </a>
    </>
  );
}
