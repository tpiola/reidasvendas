'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { whatsappComUtm, type Utm } from '@/lib/content-system';
import { track } from '@/lib/tracking';

const ETAPAS = [
  {
    id: 'acha',
    titulo: '1 · Acha',
    itens: [
      'Horário, endereço e telefone batem em site, mapa e perfil',
      'Quem pesquisa meu serviço e cidade encontra minha empresa',
      'O nome da empresa é o mesmo em todos os lugares',
    ],
  },
  {
    id: 'confia',
    titulo: '2 · Confia',
    itens: [
      'Serviços e processo estão explicados em linguagem simples',
      'Preço ou forma de formação do preço está claro',
      'Perguntas frequentes respondidas antes da conversa',
    ],
  },
  {
    id: 'chama',
    titulo: '3 · Chama',
    itens: [
      'WhatsApp visível em todas as páginas e perfis',
      'A mensagem já abre com contexto do que o cliente quer',
      'Horário de resposta declarado e cumprido',
    ],
  },
] as const;

export default function DiagnosticoChecklist({ utm }: { utm: Utm }) {
  const [marcados, setMarcados] = useState<Record<string, boolean>>({});
  const [nome, setNome] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [consentimento, setConsentimento] = useState(false);
  const [erro, setErro] = useState('');
  const [comecou, setComecou] = useState(false);

  const porEtapa = useMemo(
    () =>
      ETAPAS.map((e) => ({
        ...e,
        pontos: e.itens.filter((i) => marcados[i]).length,
      })),
    [marcados],
  );
  const total = porEtapa.reduce((s, e) => s + e.pontos, 0);
  const maximo = ETAPAS.reduce((s, e) => s + e.itens.length, 0);
  const gargalo = porEtapa.slice().sort((a, b) => a.pontos - b.pontos)[0];

  function alternar(item: string, valor: boolean) {
    if (!comecou) {
      setComecou(true);
      track('quiz_start', { page: '/diagnostico' });
    }
    setMarcados((m) => ({ ...m, [item]: valor }));
  }

  function enviarWhatsApp() {
    const querContato = nome.trim() || empresa.trim();
    if (querContato && !consentimento) {
      setErro(
        'Para incluir seu nome/empresa, autorize o contato solicitado (LGPD). Ou apague os campos e envie só o resultado.',
      );
      return;
    }
    setErro('');
    track('quiz_complete', { page: '/diagnostico', score: total });
    const resumo = porEtapa
      .map((e) => `${e.titulo.split('· ')[1]} ${e.pontos}/3`)
      .join(', ');
    const quem = querContato
      ? ` Sou ${nome.trim() || '—'}${empresa.trim() ? `, da ${empresa.trim()}` : ''}.`
      : '';
    const mensagem = `Olá! Fiz o checklist "Seu cliente te acha, confia e chama?" no site Rei das Vendas: ${total}/${maximo} (${resumo}). Meu gargalo parece ser "${gargalo.titulo.split('· ')[1]}". Quero entender o que corrigir primeiro.${quem}`;
    window.location.assign(whatsappComUtm(mensagem, utm));
  }

  return (
    <section className="ct-check" aria-labelledby="checklist-titulo">
      <h2 id="checklist-titulo">Seu cliente te acha, confia e chama?</h2>
      <p>
        Marque o que já está verdade na sua empresa. O resultado aparece na
        tela; nada é enviado a servidor. Se quiser, leve o resultado para o
        WhatsApp revisando a mensagem antes.
      </p>
      {ETAPAS.map((etapa) => (
        <fieldset key={etapa.id}>
          <legend>{etapa.titulo}</legend>
          {etapa.itens.map((item) => (
            <label className="ct-item" key={item}>
              <input
                type="checkbox"
                checked={!!marcados[item]}
                onChange={(e) => alternar(item, e.target.checked)}
              />
              <span>{item}</span>
            </label>
          ))}
        </fieldset>
      ))}

      <div className="ct-resultado" role="status" aria-live="polite">
        <p>
          Resultado: <strong>{total}/{maximo}</strong> —{' '}
          {porEtapa
            .map((e) => `${e.titulo.split('· ')[1]} ${e.pontos}/3`)
            .join(' · ')}
        </p>
        <p>
          {total === maximo
            ? 'Base completa no autoexame. O próximo passo é medir por taxas e manter a consistência.'
            : `Prioridade sugerida: etapa "${gargalo.titulo.split('· ')[1]}", a mais fraca no seu autoexame. Corrigir na ordem acha → confia → chama evita retrabalho.`}
        </p>
      </div>

      <div className="ct-campo">
        <label htmlFor="check-nome">Seu nome (opcional)</label>
        <input
          id="check-nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          autoComplete="name"
          maxLength={90}
        />
      </div>
      <div className="ct-campo">
        <label htmlFor="check-empresa">Empresa (opcional)</label>
        <input
          id="check-empresa"
          value={empresa}
          onChange={(e) => setEmpresa(e.target.value)}
          autoComplete="organization"
          maxLength={120}
        />
      </div>
      <label className="ct-item">
        <input
          type="checkbox"
          checked={consentimento}
          onChange={(e) => setConsentimento(e.target.checked)}
        />
        <span>
          Autorizo o contato solicitado sobre minha empresa e li a{' '}
          <Link href="/privacidade">política de privacidade</Link>. Isto não
          autoriza campanhas futuras. Sem preencher nome/empresa, nenhum dado
          pessoal é incluído.
        </span>
      </label>
      {erro && (
        <p className="field-error" role="alert">
          {erro}
        </p>
      )}
      <p>
        <button type="button" className="button" onClick={enviarWhatsApp}>
          Enviar meu resultado pelo WhatsApp
        </button>
      </p>
      <p>
        Você revisa a mensagem no WhatsApp antes de enviar. Nenhum pedido é
        enviado automaticamente e a conversa inicial não contrata auditoria
        paga.
      </p>
    </section>
  );
}
