'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { projetosPorNicho } from '@/data/projetos-nichos';
import { produtos } from '@/data/produtos';
import { track, trackWhatsapp } from '@/lib/tracking';

/**
 * Formulário completo de diagnóstico/orçamento.
 * Envio honesto: monta a mensagem e abre o WhatsApp do Thiago preenchido.
 * Nada é enviado para servidor; a pessoa revisa e envia no WhatsApp.
 */
function mascaraTelefone(valor: string): string {
  const digitos = valor.replace(/\D/g, '').slice(0, 11);
  if (digitos.length <= 2) return digitos;
  if (digitos.length <= 6)
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
  if (digitos.length <= 10)
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`;
  return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
}

const faturamentos = [
  'Prefiro não informar',
  'Até R$ 20 mil por mês',
  'De R$ 20 mil a R$ 50 mil por mês',
  'De R$ 50 mil a R$ 100 mil por mês',
  'Acima de R$ 100 mil por mês',
] as const;

export default function OrcamentoForm({
  servicoInicial = '',
  pagina = '/contato',
}: {
  servicoInicial?: string;
  pagina?: string;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [telefone, setTelefone] = useState('');
  const [pronto, setPronto] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const started = useRef(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const values = {
      nome: String(f.get('nome') || '').trim(),
      empresa: String(f.get('empresa') || '').trim(),
      nicho: String(f.get('nicho') || '').trim(),
      cidade: String(f.get('cidade') || '').trim(),
      whatsapp: telefone.trim(),
      email: String(f.get('email') || '').trim(),
      siteAtual: String(f.get('siteAtual') || '').trim(),
      servico: String(f.get('servico') || '').trim(),
      faturamento: String(f.get('faturamento') || '').trim(),
      mensagem: String(f.get('mensagem') || '').trim(),
      consentimento: f.get('consentimento') === 'on',
      website: String(f.get('website') || ''),
    };
    if (values.website) return; // honeypot
    const err: Record<string, string> = {};
    if (values.nome.length < 2) err.nome = 'Informe seu nome.';
    if (values.empresa.length < 2) err.empresa = 'Informe a empresa.';
    if (!values.nicho) err.nicho = 'Escolha o nicho do negócio.';
    if (values.cidade.length < 2) err.cidade = 'Informe a cidade.';
    if (!/^[1-9]{2}9\d{8}$/.test(values.whatsapp.replace(/\D/g, '')))
      err.whatsapp = 'Use DDD e celular válido, ex.: (16) 99999-9999.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email))
      err.email = 'Informe um e-mail válido.';
    if (
      values.siteAtual &&
      !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+([/?#].*)?$/.test(values.siteAtual)
    )
      err.siteAtual = 'Confira o endereço do site atual.';
    if (!values.servico) err.servico = 'Escolha o serviço de interesse.';
    if (values.mensagem.length < 5)
      err.mensagem = 'Conte em uma frase o que você precisa.';
    if (!values.consentimento)
      err.consentimento = 'Autorize o contato solicitado.';
    setErrors(err);
    setPronto(false);
    if (Object.keys(err).length) {
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      );
      return;
    }
    const eventId = crypto.randomUUID();
    track('form_submit', { page: pagina, event_id: eventId });
    trackWhatsapp(eventId, 'orcamento_form', pagina);
    const linhas = [
      'Olá! Vim pelo site Rei das Vendas e quero um diagnóstico.',
      `Nome: ${values.nome}`,
      `Empresa: ${values.empresa}`,
      `Nicho: ${values.nicho}`,
      `Cidade: ${values.cidade}`,
      `WhatsApp: ${values.whatsapp}`,
      `E-mail: ${values.email}`,
      values.siteAtual ? `Site atual: ${values.siteAtual}` : 'Site atual: não tenho',
      `Serviço de interesse: ${values.servico}`,
      values.faturamento &&
      values.faturamento !== 'Prefiro não informar'
        ? `Faturamento aproximado: ${values.faturamento}`
        : '',
      `Mensagem: ${values.mensagem}`,
    ].filter(Boolean);
    setPronto(true);
    window.open(
      'https://wa.me/5516992333344?' +
        new URLSearchParams({ text: linhas.join('\n') }),
      '_blank',
      'noopener,noreferrer',
    );
  }

  const campo = (
    name: string,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
    obrigatorio = true,
  ) => (
    <div className="form-field">
      <label htmlFor={`orc-${name}`}>
        {label}
        {obrigatorio ? ' *' : ' (opcional)'}
      </label>
      <input
        id={`orc-${name}`}
        name={name}
        required={obrigatorio}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `orc-${name}-error` : undefined}
        {...props}
      />
      {errors[name] && (
        <p className="field-error" id={`orc-${name}-error`}>
          {errors[name]}
        </p>
      )}
    </div>
  );

  const selecao = (
    name: string,
    label: string,
    opcoes: readonly string[],
    obrigatorio = true,
    valorInicial = '',
  ) => (
    <div className="form-field">
      <label htmlFor={`orc-${name}`}>
        {label}
        {obrigatorio ? ' *' : ' (opcional)'}
      </label>
      <select
        id={`orc-${name}`}
        name={name}
        required={obrigatorio}
        defaultValue={valorInicial}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `orc-${name}-error` : undefined}
      >
        <option value="" disabled>
          Selecione
        </option>
        {opcoes.map((opcao) => (
          <option key={opcao} value={opcao}>
            {opcao}
          </option>
        ))}
      </select>
      {errors[name] && (
        <p className="field-error" id={`orc-${name}-error`}>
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
          track('form_start', { page: pagina });
        }
      }}
      className="diagnostic-form rv-orcamento"
      aria-label="Formulário de diagnóstico e orçamento"
    >
      <div className="form-grid">
        {campo('nome', 'Seu nome', { autoComplete: 'name', maxLength: 90 })}
        {campo('empresa', 'Empresa', {
          autoComplete: 'organization',
          maxLength: 120,
        })}
        {selecao(
          'nicho',
          'Nicho do negócio',
          [...projetosPorNicho.map((p) => p.nicho), 'Outro nicho'],
        )}
        {campo('cidade', 'Cidade', {
          autoComplete: 'address-level2',
          maxLength: 80,
          placeholder: 'Franca/SP',
        })}
        <div className="form-field">
          <label htmlFor="orc-whatsapp">WhatsApp com DDD *</label>
          <input
            id="orc-whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={16}
            required
            value={telefone}
            onChange={(e) => setTelefone(mascaraTelefone(e.target.value))}
            placeholder="(16) 99999-9999"
            aria-invalid={!!errors.whatsapp}
            aria-describedby={
              errors.whatsapp ? 'orc-whatsapp-error' : undefined
            }
          />
          {errors.whatsapp && (
            <p className="field-error" id="orc-whatsapp-error">
              {errors.whatsapp}
            </p>
          )}
        </div>
        {campo('email', 'E-mail', {
          type: 'email',
          autoComplete: 'email',
          maxLength: 120,
        })}
        {campo(
          'siteAtual',
          'Site atual',
          { type: 'text', inputMode: 'url', maxLength: 200, placeholder: 'www.suaempresa.com.br' },
          false,
        )}
        {selecao(
          'servico',
          'Serviço de interesse',
          [...produtos.map((p) => p.nome), 'Ainda não sei, quero diagnóstico'],
          true,
          servicoInicial,
        )}
        {selecao('faturamento', 'Faturamento aproximado', faturamentos, false)}
      </div>
      <div className="form-field">
        <label htmlFor="orc-mensagem">O que você precisa resolver? *</label>
        <textarea
          id="orc-mensagem"
          name="mensagem"
          rows={4}
          maxLength={800}
          required
          aria-invalid={!!errors.mensagem}
          aria-describedby="orc-mensagem-hint orc-mensagem-error"
        />
        <p id="orc-mensagem-hint">
          Uma ou duas frases bastam. Não inclua senhas nem dados sensíveis.
        </p>
        <p id="orc-mensagem-error" className="field-error">
          {errors.mensagem}
        </p>
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="orc-website">Deixe este campo vazio</label>
        <input id="orc-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent-check">
        <input
          type="checkbox"
          name="consentimento"
          required
          aria-invalid={!!errors.consentimento}
          aria-describedby="orc-consentimento-error"
        />
        Autorizo o contato solicitado sobre minha empresa. Li a{' '}
        <Link href="/privacidade">política de privacidade</Link>. Isto não
        autoriza campanhas futuras.
      </label>
      <p className="field-error" id="orc-consentimento-error">
        {errors.consentimento}
      </p>
      <p role="status" className="rv-form-ok">
        {pronto
          ? 'Mensagem preparada: o WhatsApp abriu com tudo preenchido. É só revisar e enviar por lá.'
          : ''}
      </p>
      <button className="button button-primary" type="submit">
        Preparar conversa no WhatsApp
      </button>
      <p className="form-note">
        Campos com * são obrigatórios. Ao enviar, abrimos o WhatsApp
        (16) 99233-3344 com a mensagem pronta para você revisar. Nada é
        enviado automaticamente e nenhum dado fica guardado neste site.
      </p>
    </form>
  );
}
