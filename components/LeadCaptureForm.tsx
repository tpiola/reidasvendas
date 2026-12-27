'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { track, trackWhatsapp, getAttribution } from '@/lib/tracking';
import { formatPhoneBR, isValidEmail, isValidPhoneBR } from '@/lib/phone-br';

/**
 * LeadCaptureForm — captura rápida da home (Frente B, 2026-12-27).
 * Campos pedidos: nome + e-mail + WhatsApp (máscara BR) + consentimento
 * LGPD explícito. Destino: o endpoint de leads JÁ EXISTENTE do projeto,
 * POST /api/lead (lib/api-lead.ts), com formType 'lead-capture'.
 *
 * Lacuna conhecida (declarada no PR): /api/lead só confirma o lead se
 * CRM_API_URL/CRM_API_KEY estiverem configurados no ambiente; sem CRM,
 * a API responde 503 e este formulário oferece o WhatsApp como saída —
 * mesmo comportamento/fallback do DiagnosticForm atual.
 */
export default function LeadCaptureForm({
  crmEnabled,
}: {
  crmEnabled: boolean;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState('');
  const started = useRef(false);
  const form = useRef<HTMLFormElement>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNotice('');
    const f = new FormData(e.currentTarget);
    const values = {
      name: String(f.get('name') || '').trim(),
      email: String(f.get('email') || '').trim(),
      phone,
      contactConsent: f.get('contactConsent') === 'on',
      website: String(f.get('website') || ''),
    };
    const err: Record<string, string> = {};
    if (values.name.length < 2) err.name = 'Informe seu nome.';
    if (!isValidEmail(values.email)) err.email = 'Informe um e-mail válido.';
    if (!isValidPhoneBR(values.phone))
      err.phone = 'Informe um WhatsApp com DDD: (16) 99999-9999.';
    if (!values.contactConsent)
      err.contactConsent = 'Autorize o contato para continuar.';
    setErrors(err);
    if (Object.keys(err).length) {
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      );
      return;
    }
    const eventId = crypto.randomUUID();
    track('form_submit', { page: '/', event_id: eventId });
    if (!crmEnabled) {
      trackWhatsapp(eventId, 'home_lead_form', '/');
      const text = `Olá! Vim pelo site Rei das Vendas. Sou ${values.name}. Podem me chamar neste WhatsApp ou no e-mail ${values.email}.`;
      window.location.assign(
        'https://wa.me/5516992333344?' + new URLSearchParams({ text }),
      );
      return;
    }
    setPending(true);
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          formType: 'lead-capture',
          eventId,
          page: '/',
          attribution: getAttribution(),
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setErrors(result.errors || {});
        throw new Error(result.error || 'Confira os campos indicados.');
      }
      track('lead_created', { page: '/', event_id: eventId }, 'Lead');
      sessionStorage.setItem('rdv-confirmed-lead', '1');
      router.push('/obrigado');
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : 'Não foi possível confirmar o envio. Use o WhatsApp.',
      );
    } finally {
      setPending(false);
    }
  }

  const field = (
    name: 'name' | 'email',
    label: string,
    type: string,
    autoComplete: string,
  ) => (
    <div className="form-field" key={name}>
      <label htmlFor={`lead-${name}`}>{label}</label>
      <input
        id={`lead-${name}`}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `lead-${name}-error` : undefined}
      />
      {errors[name] && (
        <p className="field-error" id={`lead-${name}-error`}>
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form
      ref={form}
      noValidate
      onSubmit={submit}
      onFocus={() => {
        if (!started.current) {
          started.current = true;
          track('form_start', { page: '/' });
        }
      }}
      className="lead-capture-form"
    >
      <div className="form-grid">
        {field('name', 'Seu nome', 'text', 'name')}
        {field('email', 'Seu e-mail', 'email', 'email')}
        <div className="form-field">
          <label htmlFor="lead-phone">WhatsApp com DDD</label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(16) 99999-9999"
            value={phone}
            onChange={(e) => setPhone(formatPhoneBR(e.target.value))}
            required
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'lead-phone-error' : undefined}
          />
          {errors.phone && (
            <p className="field-error" id="lead-phone-error">
              {errors.phone}
            </p>
          )}
        </div>
      </div>
      {/* Honeypot anti-spam — mesmo padrão do /api/lead */}
      <div className="honeypot" aria-hidden="true">
        <label>
          Não preencha
          <input
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            style={{ width: 1, height: 1 }}
          />
        </label>
      </div>
      <div className="form-field form-consent">
        <label htmlFor="lead-consent">
          <input
            id="lead-consent"
            name="contactConsent"
            type="checkbox"
            aria-invalid={!!errors.contactConsent}
          />{' '}
          Autorizo a Rei das Vendas a me contatar por WhatsApp e e-mail sobre
          este pedido, conforme a{' '}
          <Link href="/privacidade">política de privacidade</Link> (LGPD —
          Lei nº 13.709/2018). Posso revogar quando quiser.
        </label>
        {errors.contactConsent && (
          <p className="field-error">{errors.contactConsent}</p>
        )}
      </div>
      {notice && (
        <p className="form-notice" role="alert">
          {notice}
        </p>
      )}
      <button
        className="rv-btn rv-btn-extrato"
        type="submit"
        disabled={pending}
      >
        {pending ? 'Enviando…' : 'Quero ser contatado'}
      </button>
    </form>
  );
}
