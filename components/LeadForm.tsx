'use client';

import Link from 'next/link';
import { useId, useState } from 'react';

/**
 * Formulário curto de lead, honesto e sem backend: nada é enviado nem
 * gravado pelo site. Ao enviar, abre o WhatsApp da Rei das Vendas
 * (16) 99233-3344 com a mensagem pré-preenchida (inclui a origem via
 * prop) para a pessoa revisar antes de mandar. Consentimento LGPD
 * explícito é obrigatório para habilitar o envio.
 */

export const INTERESSES = [
  { valor: 'site', rotulo: 'Site' },
  { valor: 'redes-sociais', rotulo: 'Redes sociais' },
  { valor: 'prompts', rotulo: 'Prompts' },
  { valor: 'analise-de-concorrencia', rotulo: 'Análise de concorrência' },
  { valor: 'diagnostico', rotulo: 'Diagnóstico' },
] as const;

export type Interesse = (typeof INTERESSES)[number]['valor'];

const campoStyle: React.CSSProperties = {
  border: '2px solid #0a0a0a',
  padding: '12px 14px',
  minHeight: 48,
  width: '100%',
  background: '#fff',
  color: '#0a0a0a',
  font: 'inherit',
};

export default function LeadForm({
  origem,
  interesseInicial = 'diagnostico',
  titulo = 'Quer aplicar no seu negócio?',
}: {
  /** Origem legível na mensagem, ex.: 'artigo do blog: <título>'. */
  origem: string;
  interesseInicial?: Interesse;
  titulo?: string;
}) {
  const uid = useId();
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [interesse, setInteresse] = useState<string>(interesseInicial);
  const [consentiu, setConsentiu] = useState(false);
  const [erros, setErros] = useState<Record<string, string>>({});

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    const novosErros: Record<string, string> = {};
    const nomeLimpo = nome.trim();
    if (nomeLimpo.length < 2) novosErros.nome = 'Informe seu nome.';
    let digitos = whatsapp.replace(/\D/g, '');
    if (digitos.length === 12 || digitos.length === 13) {
      if (digitos.startsWith('55')) digitos = digitos.slice(2);
    }
    if (!/^[1-9]{2}9?\d{8}$/.test(digitos)) {
      novosErros.whatsapp =
        'Informe um WhatsApp válido com DDD, ex.: (16) 99999-9999.';
    }
    const interesseRotulo = INTERESSES.find((i) => i.valor === interesse);
    if (!interesseRotulo) novosErros.interesse = 'Escolha um interesse.';
    if (!consentiu) {
      novosErros.consentimento =
        'É preciso concordar com o uso dos dados para continuar.';
    }
    setErros(novosErros);
    if (Object.keys(novosErros).length) return;

    const texto = [
      `Olá! Sou ${nomeLimpo} e quero conversar sobre: ${interesseRotulo!.rotulo}.`,
      `Meu WhatsApp é (${digitos.slice(0, 2)}) ${digitos.slice(2)}.`,
      `Origem: ${origem}.`,
    ].join(' ');
    window.open(
      `https://wa.me/5516992333344?${new URLSearchParams({ text: texto })}`,
      '_blank',
      'noopener,noreferrer',
    );
  }

  const erro = (campo: string) =>
    erros[campo] ? (
      <p id={`${uid}-${campo}-erro`} role="alert" style={{ color: '#7a1610' }}>
        {erros[campo]}
      </p>
    ) : null;

  return (
    <form className="ct-check" onSubmit={enviar} noValidate>
      <h2>{titulo}</h2>
      <p>
        Preencha e continue no WhatsApp (16) 99233-3344: a mensagem abre pronta
        para você revisar antes de enviar. Nada é enviado ou gravado
        automaticamente por este site.
      </p>
      <div className="ct-campo">
        <label htmlFor={`${uid}-nome`}>Seu nome</label>
        <input
          id={`${uid}-nome`}
          name="nome"
          type="text"
          autoComplete="name"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          aria-invalid={Boolean(erros.nome)}
          aria-describedby={erros.nome ? `${uid}-nome-erro` : undefined}
          style={campoStyle}
        />
        {erro('nome')}
      </div>
      <div className="ct-campo">
        <label htmlFor={`${uid}-whatsapp`}>Seu WhatsApp (com DDD)</label>
        <input
          id={`${uid}-whatsapp`}
          name="whatsapp"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="(16) 99999-9999"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          aria-invalid={Boolean(erros.whatsapp)}
          aria-describedby={erros.whatsapp ? `${uid}-whatsapp-erro` : undefined}
          style={campoStyle}
        />
        {erro('whatsapp')}
      </div>
      <div className="ct-campo">
        <label htmlFor={`${uid}-interesse`}>Interesse</label>
        <select
          id={`${uid}-interesse`}
          name="interesse"
          value={interesse}
          onChange={(e) => setInteresse(e.target.value)}
          aria-invalid={Boolean(erros.interesse)}
          aria-describedby={
            erros.interesse ? `${uid}-interesse-erro` : undefined
          }
          style={campoStyle}
        >
          {INTERESSES.map((i) => (
            <option key={i.valor} value={i.valor}>
              {i.rotulo}
            </option>
          ))}
        </select>
        {erro('interesse')}
      </div>
      <div className="ct-campo">
        <label
          htmlFor={`${uid}-consentimento`}
          style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}
        >
          <input
            id={`${uid}-consentimento`}
            name="consentimento"
            type="checkbox"
            checked={consentiu}
            onChange={(e) => setConsentiu(e.target.checked)}
            aria-invalid={Boolean(erros.consentimento)}
            aria-describedby={
              erros.consentimento ? `${uid}-consentimento-erro` : undefined
            }
            style={{
              width: 22,
              height: 22,
              flex: 'none',
              accentColor: '#0a0a0a',
            }}
          />
          <span>
            Concordo que a Rei das Vendas use meu nome e WhatsApp apenas para
            responder a este contato, conforme a{' '}
            <Link className="text-link" href="/privacidade">
              política de privacidade
            </Link>{' '}
            (LGPD). Posso pedir a exclusão dos meus dados a qualquer momento.
          </span>
        </label>
        {erro('consentimento')}
      </div>
      <button
        type="submit"
        style={{
          border: '2px solid #0a0a0a',
          background: '#ffd400',
          color: '#0a0a0a',
          fontWeight: 700,
          textTransform: 'uppercase',
          padding: '14px 22px',
          minHeight: 52,
          cursor: 'pointer',
        }}
      >
        Continuar no WhatsApp
      </button>
    </form>
  );
}
