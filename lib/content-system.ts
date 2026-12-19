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

/* ---------------- Stories diários (sempre diferentes do feed) ---------------- */

/**
 * Stories não repetem a peça do feed: cada dia referencia uma pauta, mas com
 * ângulo próprio de bastidor/interação. Publicação é manual, na plataforma;
 * aqui só entram plano, indicadores digitados pelo dono e sugestão por taxas.
 */

export const FORMATOS_STORY = [
  'bastidor',
  'enquete',
  'diagnostico-rapido',
  'prova-processo',
  'pergunta-resposta',
  'cta-whatsapp',
] as const;
export type FormatoStory = (typeof FORMATOS_STORY)[number];

export const STATUS_STORY = [
  'ideia',
  'roteiro',
  'pronto',
  'publicado',
  'medido',
] as const;
export type StatusStory = (typeof STATUS_STORY)[number];

export const DESTINOS_STORY = ['blog', 'diagnostico', 'whatsapp'] as const;
export type DestinoStory = (typeof DESTINOS_STORY)[number];

export type IndicadoresStory = {
  visualizacoes: number;
  respostas: number;
  cliques: number;
  saidas: number;
  conversas: number;
};

export type StoryDia = {
  id: string;
  data: string; // YYYY-MM-DD
  pautaId?: string;
  formato: FormatoStory;
  gancho: string;
  roteiro: string; // curto, tela a tela
  interacao: string; // enquete ou pergunta
  destino: DestinoStory;
  utmCampaign: string;
  status: StatusStory;
  indicadores: IndicadoresStory;
};

export type TaxasStory = {
  respostasPorVisualizacoes: number;
  cliquesPorVisualizacoes: number;
  conversasPorRespostas: number;
  saidasPorVisualizacoes: number;
};

/** Taxas do story; denominador zero (ou negativo) resulta em 0, nunca NaN. */
export function taxasStory(
  story: Pick<StoryDia, 'indicadores'> | IndicadoresStory,
): TaxasStory {
  const i = 'indicadores' in story ? story.indicadores : story;
  const div = (n: number, d: number) => (d > 0 ? Math.max(0, n) / d : 0);
  return {
    respostasPorVisualizacoes: div(i.respostas, i.visualizacoes),
    cliquesPorVisualizacoes: div(i.cliques, i.visualizacoes),
    conversasPorRespostas: div(i.conversas, i.respostas),
    saidasPorVisualizacoes: div(i.saidas, i.visualizacoes),
  };
}

export function mediana(valores: number[]): number {
  const ordenados = valores.filter(Number.isFinite).slice().sort((a, b) => a - b);
  if (!ordenados.length) return 0;
  const meio = Math.floor(ordenados.length / 2);
  return ordenados.length % 2
    ? ordenados[meio]
    : (ordenados[meio - 1] + ordenados[meio]) / 2;
}

export type DecisaoStory =
  | 'repetir-formato'
  | 'ajustar-gancho'
  | 'trocar-interacao'
  | 'aposentar'
  | 'aguardar-dados';

export type SugestaoStory = {
  decisao: DecisaoStory;
  rotulo: string;
  /** Critério declarado da sugestão — nunca uma conclusão automática. */
  criterio: string;
  taxas: TaxasStory;
  medianas: TaxasStory;
  historicoUsado: number;
};

const ROTULOS_DECISAO: Record<DecisaoStory, string> = {
  'repetir-formato': 'Repetir o formato',
  'ajustar-gancho': 'Ajustar o gancho',
  'trocar-interacao': 'Trocar a interação',
  aposentar: 'Aposentar este ângulo',
  'aguardar-dados': 'Aguardar dados',
};

/**
 * Sugestão comparando as taxas do story com a mediana do próprio histórico
 * medido (outros stories com visualizações). É sugestão com critério
 * declarado, sem promessa de viralização: a decisão final é do dono.
 */
export function decisaoStory(
  story: StoryDia,
  historico: StoryDia[],
): SugestaoStory {
  const taxas = taxasStory(story);
  const outros = historico.filter(
    (s) => s.id !== story.id && s.indicadores.visualizacoes > 0,
  );
  const taxasHistorico = outros.map(taxasStory);
  const medianas: TaxasStory = {
    respostasPorVisualizacoes: mediana(
      taxasHistorico.map((t) => t.respostasPorVisualizacoes),
    ),
    cliquesPorVisualizacoes: mediana(
      taxasHistorico.map((t) => t.cliquesPorVisualizacoes),
    ),
    conversasPorRespostas: mediana(
      taxasHistorico.map((t) => t.conversasPorRespostas),
    ),
    saidasPorVisualizacoes: mediana(
      taxasHistorico.map((t) => t.saidasPorVisualizacoes),
    ),
  };
  const base = { taxas, medianas, historicoUsado: outros.length };
  const sugestao = (decisao: DecisaoStory, criterio: string): SugestaoStory => ({
    decisao,
    rotulo: ROTULOS_DECISAO[decisao],
    criterio: `${criterio} Sugestão, não conclusão automática: confirme com o contexto do dia antes de decidir.`,
    ...base,
  });

  if (story.indicadores.visualizacoes <= 0 || outros.length < 3) {
    return sugestao(
      'aguardar-dados',
      `Sem base para comparar: este story tem ${Math.max(0, story.indicadores.visualizacoes)} visualizações e o histórico medido tem ${outros.length} story(ies); o critério pede visualizações neste story e pelo menos 3 stories medidos no próprio histórico.`,
    );
  }

  const respOk = taxas.respostasPorVisualizacoes >= medianas.respostasPorVisualizacoes;
  const cliquesOk = taxas.cliquesPorVisualizacoes >= medianas.cliquesPorVisualizacoes;
  const conversasOk = taxas.conversasPorRespostas >= medianas.conversasPorRespostas;
  const saidasOk = taxas.saidasPorVisualizacoes <= medianas.saidasPorVisualizacoes;

  if (respOk && cliquesOk && conversasOk && saidasOk) {
    return sugestao(
      'repetir-formato',
      'Respostas/visualizações, cliques/visualizações e conversas/respostas ficaram na mediana do próprio histórico ou acima, e saídas/visualizações não passaram da mediana.',
    );
  }
  if (
    !respOk &&
    !cliquesOk &&
    medianas.saidasPorVisualizacoes > 0 &&
    taxas.saidasPorVisualizacoes > medianas.saidasPorVisualizacoes * 1.5
  ) {
    return sugestao(
      'aposentar',
      'Respostas e cliques ficaram abaixo da mediana do próprio histórico e as saídas passaram de 1,5× a mediana: o ângulo perde gente sem gerar interação nem clique.',
    );
  }
  if (
    (!respOk && cliquesOk) ||
    (respOk && taxas.conversasPorRespostas < medianas.conversasPorRespostas)
  ) {
    return sugestao(
      'trocar-interacao',
      !respOk
        ? 'Cliques ficaram na mediana ou acima, mas respostas ficaram abaixo: há interesse no destino e a enquete/pergunta é o elo fraco.'
        : 'Respostas ficaram na mediana ou acima, mas conversas/respostas ficou abaixo: a interação gera resposta que não vira conversa.',
    );
  }
  return sugestao(
    'ajustar-gancho',
    'Respostas e/ou cliques ficaram abaixo da mediana do próprio histórico sem saída extrema: a entrada (primeira tela) é o primeiro ajuste a testar, mantendo formato e interação.',
  );
}

const ROTEIROS_STORY: Record<
  FormatoStory,
  { gancho: (tema: string) => string; roteiro: (tema: string) => string; interacao: string; destino: DestinoStory }
> = {
  bastidor: {
    gancho: (tema) => `Bastidor, não o post: o processo por trás de “${tema}”, sem repetir a peça do feed.`,
    roteiro: (tema) =>
      `Tela 1: mostre a mesa/tela onde você trabalha em “${tema}”. Tela 2: um passo do processo que não aparece no feed. Tela 3: o que você ainda está ajustando e o link para ler o artigo.`,
    interacao: 'Pergunta: “Quer ver esse bastidor toda semana? Responde SIM ou NÃO.”',
    destino: 'blog',
  },
  enquete: {
    gancho: (tema) => `Antes do post sobre “${tema}”: qual lado dessa escolha é o seu hoje?`,
    roteiro: () =>
      'Tela 1: a escolha em uma frase, com os dois lados nomeados. Tela 2: enquete com duas opções reais do dia a dia. Tela 3: diga que o resultado entra no próximo conteúdo e aponte o diagnóstico.',
    interacao: 'Enquete com duas opções (ex.: “Já faço” × “Ainda não”).',
    destino: 'diagnostico',
  },
  'diagnostico-rapido': {
    gancho: (tema) => `Teste de 10 segundos ligado a “${tema}”: confira um sinal no seu próprio negócio.`,
    roteiro: () =>
      'Tela 1: peça para a pessoa abrir o próprio perfil/site. Tela 2: um único sinal para conferir, sem lista longa. Tela 3: quem não achou o sinal faz o diagnóstico completo pelo link.',
    interacao: 'Enquete: “Achou o sinal?” — “Sim” × “Não achei”.',
    destino: 'diagnostico',
  },
  'prova-processo': {
    gancho: (tema) => `Prova de processo, não promessa: como “${tema}” sai do papel, passo a passo.`,
    roteiro: () =>
      'Tela 1: o ponto de partida, como está hoje. Tela 2: o passo executado, mostrado na tela. Tela 3: o estado depois do passo e o link do artigo que detalha o método. Sem número que não possa ser mostrado.',
    interacao: 'Pergunta: “Qual passo você quer detalhado? Responde com o número.”',
    destino: 'blog',
  },
  'pergunta-resposta': {
    gancho: (tema) => `Caixa aberta sobre “${tema}”: a dúvida real vale mais que o post pronto.`,
    roteiro: () =>
      'Tela 1: caixa de perguntas com o tema do dia. Tela 2: responda uma dúvida recebida (ou declare que ainda não chegou nenhuma). Tela 3: convide quem quer olhar o próprio caso a chamar no WhatsApp.',
    interacao: 'Caixa de perguntas aberta no tema da pauta.',
    destino: 'whatsapp',
  },
  'cta-whatsapp': {
    gancho: (tema) => `Se “${tema}” é o seu gargalo hoje, o próximo passo é uma conversa, não outro post.`,
    roteiro: () =>
      'Tela 1: nomeie o gargalo em uma frase. Tela 2: diga exatamente o que acontece ao chamar (diagnóstico, sem promessa de resultado). Tela 3: botão/link para o WhatsApp com a origem stories.',
    interacao: 'Pergunta de resposta rápida: “Quer que eu olhe o seu caso? Responde EU QUERO.”',
    destino: 'whatsapp',
  },
};

function somarDias(dataIso: string, dias: number): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dataIso);
  if (!m) throw new RangeError(`Data inválida (esperado YYYY-MM-DD): ${dataIso}`);
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  if (
    d.getUTCFullYear() !== Number(m[1]) ||
    d.getUTCMonth() !== Number(m[2]) - 1 ||
    d.getUTCDate() !== Number(m[3])
  )
    throw new RangeError(`Data inexistente: ${dataIso}`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}

/**
 * Plano de 7 dias a partir das pautas: formatos rotacionando, cada story
 * referenciando uma pauta com ângulo de bastidor/interação — nunca a peça do
 * feed repetida. Sem pautas, usa tema genérico declarado, sem inventar caso.
 */
export function gerarPlanoStories(pautas: Pauta[], dataInicio: string): StoryDia[] {
  somarDias(dataInicio, 0); // valida a data antes de gerar
  return Array.from({ length: 7 }, (_, i) => {
    const data = somarDias(dataInicio, i);
    const formato = FORMATOS_STORY[i % FORMATOS_STORY.length];
    const pauta = pautas.length ? pautas[i % pautas.length] : undefined;
    const tema = pauta?.titulo ?? 'presença digital do negócio local';
    const modelo = ROTEIROS_STORY[formato];
    return {
      id: `story-${data}-${formato}`,
      data,
      ...(pauta ? { pautaId: pauta.id } : {}),
      formato,
      gancho: modelo.gancho(tema),
      roteiro: `${modelo.roteiro(tema)} Não repita a peça do feed: o story é bastidor/interação do mesmo tema.`,
      interacao: modelo.interacao,
      destino: modelo.destino,
      utmCampaign: `stories_${data.replaceAll('-', '_')}_${formato.replaceAll('-', '_')}`,
      status: 'ideia',
      indicadores: {
        visualizacoes: 0,
        respostas: 0,
        cliques: 0,
        saidas: 0,
        conversas: 0,
      },
    };
  });
}

/** Link do destino do story com UTM de stories (blog, diagnóstico ou WhatsApp). */
export function linkDestinoStory(story: StoryDia): string {
  const utm: Utm = {
    utm_source: 'instagram',
    utm_medium: 'stories',
    utm_campaign: sanitizeUtmValue(story.utmCampaign),
    utm_content: sanitizeUtmValue(story.formato),
  };
  if (story.destino === 'whatsapp')
    return whatsappComUtm('Olá! Vim pelo story e quero um diagnóstico.', utm);
  return buildUtmLink({
    base: 'https://www.reidasvendas.com.br',
    destino: story.destino === 'blog' ? '/blog' : '/diagnostico',
    source: 'instagram',
    medium: 'stories',
    campaign: story.utmCampaign,
    content: story.formato,
  });
}

/* ---------------- CSV de stories ---------------- */

export const COLUNAS_CSV_STORIES = [
  'id', 'data', 'pautaId', 'formato', 'gancho', 'roteiro', 'interacao',
  'destino', 'utmCampaign', 'status', 'visualizacoes', 'respostas',
  'cliques', 'saidas', 'conversas',
] as const;

export function storiesParaCsv(stories: StoryDia[]): string {
  return toCsv(
    stories.map((s) => ({
      id: s.id,
      data: s.data,
      pautaId: s.pautaId ?? '',
      formato: s.formato,
      gancho: s.gancho,
      roteiro: s.roteiro,
      interacao: s.interacao,
      destino: s.destino,
      utmCampaign: s.utmCampaign,
      status: s.status,
      ...s.indicadores,
    })),
    [...COLUNAS_CSV_STORIES],
  );
}

export function parseStoriesCsv(texto: string): StoryDia[] {
  const num = (v: string | undefined) => Math.max(0, Number(v) || 0);
  return parseCsv(texto)
    .filter((r) => /^\d{4}-\d{2}-\d{2}$/.test(r.data ?? ''))
    .map((r, i) => ({
      id: r.id || `story-importado-${i + 1}`,
      data: r.data,
      ...(r.pautaId ? { pautaId: r.pautaId } : {}),
      formato: (FORMATOS_STORY.includes(r.formato as FormatoStory)
        ? r.formato
        : 'bastidor') as FormatoStory,
      gancho: r.gancho ?? '',
      roteiro: r.roteiro ?? '',
      interacao: r.interacao ?? '',
      destino: (DESTINOS_STORY.includes(r.destino as DestinoStory)
        ? r.destino
        : 'diagnostico') as DestinoStory,
      utmCampaign: r.utmCampaign || `stories_${r.data.replaceAll('-', '_')}`,
      status: (STATUS_STORY.includes(r.status as StatusStory)
        ? r.status
        : 'ideia') as StatusStory,
      indicadores: {
        visualizacoes: num(r.visualizacoes),
        respostas: num(r.respostas),
        cliques: num(r.cliques),
        saidas: num(r.saidas),
        conversas: num(r.conversas),
      },
    }));
}
