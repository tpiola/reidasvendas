/** Shared, deterministic WhatsApp context. Never accepts an arbitrary redirect URL. */
export const WHATSAPP_NUMBER = '5516992333344';
export const PLAN_IDS = ['essencial', 'profissional', 'escala'] as const;
export type PlanId = (typeof PLAN_IDS)[number];
export type BillingCycle = 'mensal' | 'anual';
export type Attribution = Partial<
  Record<'source' | 'medium' | 'campaign', string>
>;
export function sanitizePlanId(value: unknown): PlanId | undefined {
  return typeof value === 'string' && PLAN_IDS.includes(value as PlanId)
    ? (value as PlanId)
    : undefined;
}
export function sanitizeBillingCycle(value: unknown): BillingCycle | undefined {
  return value === 'mensal' || value === 'monthly'
    ? 'mensal'
    : value === 'anual' || value === 'annual'
      ? 'anual'
      : undefined;
}
export function sanitizePath(value: unknown): string {
  return typeof value === 'string' &&
    /^\/(?!\/)[A-Za-z0-9/_-]{0,199}$/.test(value) &&
    !/\d{7,}/.test(value)
    ? value
    : '/';
}
export function sanitizeMachineValue(
  value: unknown,
  max = 80,
): string | undefined {
  // Attribution is a campaign label, never a phone, email, search phrase or form field.
  return typeof value === 'string' &&
    value.length <= max &&
    /^[A-Za-z][A-Za-z0-9_-]*$/.test(value) &&
    !/\d{7,}/.test(value)
    ? value
    : undefined;
}
export function sanitizeAttribution(
  value: Record<string, unknown>,
): Attribution {
  const result: Attribution = {};
  for (const key of ['source', 'medium', 'campaign'] as const) {
    const safe = sanitizeMachineValue(value[key]);
    if (safe) result[key] = safe;
  }
  return result;
}
export function validEventId(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      value,
    )
  );
}
export type WhatsAppContext = {
  src?: string;
  page?: string;
  plan?: unknown;
  cycle?: unknown;
  score?: string | null;
} & Attribution;
const OFERTA_MENSAGEM = 'projeto Rei das Vendas (R$ 10.000 + R$ 700/mês)';
export function whatsappMessage(context: WhatsAppContext = {}): string {
  const plan = sanitizePlanId(context.plan),
    cycle = sanitizeBillingCycle(context.cycle);
  const src = sanitizeMachineValue(context.src) || '';
  const page = sanitizePath(context.page);
  let intent = 'Quero uma proposta de site profissional para o meu negócio.';
  // Links antigos com plano/ciclo continuam funcionando, mas levam à oferta única.
  if (plan || cycle || src.includes('proposta') || src.includes('oferta'))
    intent = `Quero receber a proposta do ${OFERTA_MENSAGEM}. Gostaria de confirmar escopo, prazo e condições antes de contratar.`;
  else if (src === 'quiz' && /^[0-3]$/.test(context.score || ''))
    intent = `Fiz a autoavaliação: ${context.score}/3 fundamentos presentes. Quero entender o que priorizar para ter um site que gere leads e vendas.`;
  else if (src.includes('diagnostico_b2a') || page === '/vendas-para-agentes')
    intent =
      'Quero o diagnóstico de vendas e agentes: como pessoas e agentes de IA enxergam meu negócio hoje e o que corrigir primeiro.';
  else if (src.includes('produto_sites') || page === '/produtos/sites')
    intent = `Quero o diagnóstico para o produto Sites, do ${OFERTA_MENSAGEM}, preparado para pessoas e agentes.`;
  else if (src.includes('produto_trafego') || page === '/produtos/trafego-pago')
    intent =
      'Quero o diagnóstico para o produto Tráfego pago, com proposta por escrito.';
  else if (src.includes('produto_social') || page === '/produtos/social-media')
    intent =
      'Quero o diagnóstico para o produto Social media, com proposta por escrito.';
  else if (
    src.includes('produto_consultoria') ||
    page === '/produtos/consultoria'
  )
    intent =
      'Quero o diagnóstico para o produto Consultoria de vendas, com proposta por escrito.';
  else if (src.includes('diagnostico') || page === '/diagnostico')
    intent =
      'Quero avaliar o diagnóstico da minha presença digital e do caminho até a venda.';
  else if (src.includes('trafego') || page.includes('trafego'))
    intent =
      'Quero avaliar gestão de tráfego e um site preparado para converter os anúncios.';
  else if (src.includes('social') || page.includes('social-media'))
    intent =
      'Quero conversar sobre social media integrado ao site e ao atendimento.';
  else if (page === '/planos' || src.includes('planos'))
    intent = `Quero receber a proposta do ${OFERTA_MENSAGEM}. Gostaria de confirmar escopo, prazo e condições antes de contratar.`;
  else if (page === '/obrigado' || src.includes('obrigado'))
    intent =
      'Quero confirmar o próximo passo para o site da minha empresa. Ainda preciso validar minha contratação com a equipe.';
  else if (page.includes('seo') || src.includes('seo'))
    intent =
      'Quero ser encontrado nas buscas locais e ter um site preparado para transformar visitas em contatos.';
  // Only fixed, human-readable channel labels may enter the message. No raw campaign/URL/PII.
  const channel =
    context.source === 'meta' ||
    context.source === 'facebook' ||
    context.source === 'instagram'
      ? ' Conheci o trabalho por um anúncio na Meta.'
      : context.source === 'google'
        ? ' Conheci o trabalho pelo Google.'
        : '';
  // Qualifying prefill the visitor edits before sending: segment, city and
  // main sales channel arrive with the first message. Origin stays explicit
  // (sanitized machine label only, same pattern as the diagnostic result).
  const qualify =
    ' Meu negócio é [ramo] em [cidade] e hoje vendo principalmente por [WhatsApp/loja/Instagram].' +
    ' Meu site/Instagram hoje é [link ou "não tenho"].' +
    ' Se puder, me manda uma leitura rápida de 60 segundos de como meu negócio aparece hoje;' +
    ' topo uma conversa de 15 minutos para entender o próximo passo.';
  const origin = src ? ` [origem: ${src}]` : '';
  return `Olá! Vim pelo site Rei das Vendas. ${intent}${channel}${qualify}${origin}`;
}
export function whatsappDestination(context: WhatsAppContext = {}): URL {
  const target = new URL(`https://wa.me/${WHATSAPP_NUMBER}`);
  target.searchParams.set('text', whatsappMessage(context));
  return target;
}
