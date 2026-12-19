/**
 * Infraestrutura de conteúdo e distribuição — lógica pura e testável.
 * Local-first: nenhum dado sai do navegador sem ação explícita do dono.
 * Sem integração falsa: Meta/analytics só com env + consentimento reais.
 */

export const PILARES = [
  'Venda local sem depender só de rede social',
  'Diagnóstico de presença digital',
  'Bastidor e antes e depois',
  'Jornada do comprador até o WhatsApp',
  'Processo e oferta',
] as const;
export type Pilar = (typeof PILARES)[number];

export const STATUS_PIPELINE = [
  'ideia',
  'roteiro',
  'criativo',
  'legenda',
  'agendado',
  'publicado',
  'medido',
] as const;
export type StatusPipeline = (typeof STATUS_PIPELINE)[number];

export const OBJETIVOS = [
  'descoberta',
  'salvamento',
  'envio',
  'conversa',
] as const;
export type Objetivo = (typeof OBJETIVOS)[number];

export type Reaproveitamento = {
  carrossel: StatusPipeline;
  reel: StatusPipeline;
  stories: StatusPipeline;
  facebook: StatusPipeline;
  artigo: StatusPipeline;
};

export type Pauta = {
  id: string;
  semana: number;
  dataPrevista: string; // YYYY-MM-DD ou ''
  titulo: string;
  pilar: Pilar;
  objetivo: Objetivo;
  publico: string;
  dor: string;
  ganchos: [string, string, string];
  formato: string;
  roteiro: string;
  cenas: string;
  primeiroQuadro: string;
  textoCapa: string;
  legendaPrimeiraLinha: string;
  legendaCorpo: string;
  palavraChave: string;
  cta: string;
  palavraComentario: string;
  altText: string;
  hashtags: string;
  destino: string; // rota no site, ex.: /diagnostico
  metricaPrincipal: string;
  status: StatusPipeline;
  reaproveitamento: Reaproveitamento;
};

export type MetricaPostagem = {
  id: string;
  pautaId: string;
  titulo: string;
  publicadoEm: string; // ISO
  idadeHoras: 24 | 72 | 168;
  alcance: number;
  pctNaoSeguidores: number;
  tempoMedioSeg: number;
  curtidas: number;
  envios: number;
  salvamentos: number;
  comentariosQualificados: number;
  visitasPerfil: number;
  novosSeguidores: number;
  cliquesUtm: number;
  conversas: number;
  leads: number;
};

export type Experimento = {
  id: string;
  hipotese: string;
  varianteGancho: string;
  resultado: string;
  decisao: string;
  criadoEm: string;
};

/* ---------------- UTM ---------------- */

const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const;
export type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>;

/** Só rótulos de máquina: nunca telefone, e-mail ou texto livre. */
export function sanitizeUtmValue(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const v = value.trim().toLowerCase();
  return /^[a-z][a-z0-9_-]{0,79}$/.test(v) && !/\d{7,}/.test(v)
    ? v
    : undefined;
}

export function extractUtm(
  params: Record<string, string | string[] | undefined>,
): Utm {
  const utm: Utm = {};
  for (const key of UTM_KEYS) {
    const raw = params[key];
    const safe = sanitizeUtmValue(Array.isArray(raw) ? raw[0] : raw);
    if (safe) utm[key] = safe;
  }
  return utm;
}

export function withUtm(path: string, utm: Utm): string {
  const safePath = /^\/(?!\/)[A-Za-z0-9/_-]*$/.test(path) ? path : '/';
  const qs = new URLSearchParams();
  for (const key of UTM_KEYS) if (utm[key]) qs.set(key, utm[key]!);
  const s = qs.toString();
  return s ? `${safePath}?${s}` : safePath;
}

export function buildUtmLink(input: {
  base: string;
  destino: string;
  source: string;
  medium: string;
  campaign: string;
  content?: string;
}): string {
  const utm: Utm = {};
  const put = (k: (typeof UTM_KEYS)[number], v?: string) => {
    const safe = sanitizeUtmValue(v?.replace(/\s+/g, '_'));
    if (safe) utm[k] = safe;
  };
  put('utm_source', input.source);
  put('utm_medium', input.medium);
  put('utm_campaign', input.campaign);
  put('utm_content', input.content);
  return input.base.replace(/\/$/, '') + withUtm(input.destino, utm);
}

/** Link final do WhatsApp com a origem legível na mensagem (sem PII). */
export function whatsappComUtm(mensagem: string, utm: Utm): string {
  const origem = [utm.utm_source, utm.utm_medium, utm.utm_campaign]
    .filter(Boolean)
    .join(' / ');
  const texto = origem ? `${mensagem} (origem: ${origem})` : mensagem;
  return `https://wa.me/5516992333344?${new URLSearchParams({ text: texto })}`;
}

/* ---------------- Legenda validada ---------------- */

export type LegendaInput = Pick<
  Pauta,
  | 'legendaPrimeiraLinha'
  | 'palavraChave'
  | 'cta'
  | 'palavraComentario'
  | 'altText'
  | 'hashtags'
>;

export function validateLegenda(l: LegendaInput): string[] {
  const erros: string[] = [];
  const primeira = l.legendaPrimeiraLinha.trim();
  if (!primeira) erros.push('Primeira linha da legenda é obrigatória.');
  if (primeira.length > 125)
    erros.push(`Primeira linha tem ${primeira.length}/125 caracteres.`);
  const chave = l.palavraChave.trim().toLowerCase();
  if (!chave) erros.push('Palavra-chave é obrigatória.');
  else if (!primeira.toLowerCase().includes(chave))
    erros.push('A palavra-chave precisa estar na primeira linha (buscável).');
  if (!l.cta.trim()) erros.push('Chamada única (CTA) é obrigatória.');
  if (!l.palavraComentario.trim())
    erros.push('Palavra de comentário é obrigatória.');
  if (l.altText.trim().length < 10)
    erros.push('Texto alternativo é obrigatório (mín. 10 caracteres).');
  const tags = l.hashtags.trim() ? l.hashtags.trim().split(/\s+/) : [];
  if (tags.length > 5) erros.push(`Máximo de 5 hashtags (há ${tags.length}).`);
  if (tags.some((t) => !/^#[\p{L}\p{N}_]+$/u.test(t)))
    erros.push('Hashtags devem começar com # e não ter espaços internos.');
  return erros;
}

/** Bloqueia avanço para agendado/publicado sem legenda completa. */
export function canAdvanceTo(p: Pauta, status: StatusPipeline): string[] {
  if (status !== 'agendado' && status !== 'publicado') return [];
  return validateLegenda(p);
}

/* ---------------- Métricas por taxas ---------------- */

export type Taxas = {
  enviosPorAlcance: number;
  salvamentosPorAlcance: number;
  curtidasPorAlcance: number;
};

export function taxas(m: MetricaPostagem): Taxas {
  const base = m.alcance > 0 ? m.alcance : 0;
  const div = (n: number) => (base ? n / base : 0);
  return {
    enviosPorAlcance: div(m.envios),
    salvamentosPorAlcance: div(m.salvamentos),
    curtidasPorAlcance: div(m.curtidas),
  };
}

export function ordenarPorTaxa(
  metricas: MetricaPostagem[],
  chave: keyof Taxas,
  idadeHoras?: number,
): MetricaPostagem[] {
  return metricas
    .filter((m) => idadeHoras === undefined || m.idadeHoras === idadeHoras)
    .slice()
    .sort((a, b) => taxas(b)[chave] - taxas(a)[chave]);
}

/* ---------------- CSV (exportação/importação local) ---------------- */

function csvCell(value: unknown): string {
  const s = String(value ?? '');
  return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function toCsv<T extends Record<string, unknown>>(
  rows: T[],
  columns: (keyof T & string)[],
): string {
  const head = columns.join(';');
  const body = rows.map((r) => columns.map((c) => csvCell(r[c])).join(';'));
  return [head, ...body].join('\n');
}

export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ';' || ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell);
      cell = '';
      if (row.some((c) => c.trim() !== '')) rows.push(row);
      row = [];
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((c) => c.trim() !== '')) rows.push(row);
  if (!rows.length) return [];
  const [header, ...data] = rows;
  return data.map((r) =>
    Object.fromEntries(header.map((h, i) => [h.trim(), r[i] ?? ''])),
  );
}
