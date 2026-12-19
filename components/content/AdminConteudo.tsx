'use client';

import { useEffect, useMemo, useState } from 'react';
import { PAUTAS_SEMENTE } from '@/data/conteudo-pautas';
import {
  DESTINOS_STORY,
  FORMATOS_STORY,
  OBJETIVOS,
  PILARES,
  STATUS_PIPELINE,
  STATUS_STORY,
  buildUtmLink,
  canAdvanceTo,
  decisaoStory,
  gerarPlanoStories,
  linkDestinoStory,
  ordenarPorTaxa,
  parseCsv,
  parseStoriesCsv,
  storiesParaCsv,
  taxas,
  taxasStory,
  toCsv,
  validateLegenda,
  type DestinoStory,
  type Experimento,
  type FormatoStory,
  type IndicadoresStory,
  type MetricaPostagem,
  type Objetivo,
  type Pauta,
  type Pilar,
  type StatusPipeline,
  type StatusStory,
  type StoryDia,
  type Taxas,
} from '@/lib/content-system';

const LS = {
  pautas: 'rdv-admin-pautas-v1',
  metricas: 'rdv-admin-metricas-v1',
  experimentos: 'rdv-admin-experimentos-v1',
  stories: 'rdv-admin-stories-v1',
};

const ROTULOS_FORMATO_STORY: Record<FormatoStory, string> = {
  bastidor: 'Bastidor',
  enquete: 'Enquete',
  'diagnostico-rapido': 'Diagnóstico rápido',
  'prova-processo': 'Prova de processo',
  'pergunta-resposta': 'Pergunta e resposta',
  'cta-whatsapp': 'CTA WhatsApp',
};

const ROTULOS_DESTINO_STORY: Record<DestinoStory, string> = {
  blog: 'Blog (/blog)',
  diagnostico: 'Diagnóstico (/diagnostico)',
  whatsapp: 'WhatsApp',
};

const INDICADORES_STORY: [keyof IndicadoresStory, string][] = [
  ['visualizacoes', 'Visualizações'],
  ['respostas', 'Respostas'],
  ['cliques', 'Cliques'],
  ['saidas', 'Saídas'],
  ['conversas', 'Conversas'],
];

function hojeLocal(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function baixar(nome: string, texto: string) {
  const url = URL.createObjectURL(
    new Blob(['\ufeff' + texto], { type: 'text/csv;charset=utf-8' }),
  );
  const a = document.createElement('a');
  a.href = url;
  a.download = nome;
  a.click();
  URL.revokeObjectURL(url);
}

const pct = (n: number) => `${(n * 100).toFixed(2).replace('.', ',')}%`;

export default function AdminConteudo({ devSemAuth }: { devSemAuth: boolean }) {
  const [pautas, setPautas] = useState<Pauta[]>(PAUTAS_SEMENTE);
  const [metricas, setMetricas] = useState<MetricaPostagem[]>([]);
  const [experimentos, setExperimentos] = useState<Experimento[]>([]);
  const [stories, setStories] = useState<StoryDia[]>([]);
  const [inicioStories, setInicioStories] = useState(hojeLocal());
  const [selId, setSelId] = useState(PAUTAS_SEMENTE[0].id);
  const [visao, setVisao] = useState<'lista' | 'calendario'>('lista');
  const [aviso, setAviso] = useState('');
  const [errosStatus, setErrosStatus] = useState<string[]>([]);
  const [ordenar, setOrdenar] = useState<keyof Taxas>('enviosPorAlcance');
  const [idade, setIdade] = useState<string>('todas');
  const [utmForm, setUtmForm] = useState({
    destino: '/comecar',
    source: 'instagram',
    medium: 'bio',
    campaign: 'conteudo_semana1',
    content: '',
  });
  const [metForm, setMetForm] = useState<Record<string, string>>({
    idadeHoras: '24',
  });
  const [expForm, setExpForm] = useState({
    hipotese: '',
    varianteGancho: '',
    resultado: '',
    decisao: '',
  });

  useEffect(() => {
    setPautas(load(LS.pautas, PAUTAS_SEMENTE));
    setMetricas(load(LS.metricas, []));
    setExperimentos(load(LS.experimentos, []));
    setStories(load(LS.stories, []));
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(LS.pautas, JSON.stringify(pautas));
    } catch {}
  }, [pautas]);
  useEffect(() => {
    try {
      localStorage.setItem(LS.metricas, JSON.stringify(metricas));
    } catch {}
  }, [metricas]);
  useEffect(() => {
    try {
      localStorage.setItem(LS.experimentos, JSON.stringify(experimentos));
    } catch {}
  }, [experimentos]);
  useEffect(() => {
    try {
      localStorage.setItem(LS.stories, JSON.stringify(stories));
    } catch {}
  }, [stories]);

  const sel = pautas.find((p) => p.id === selId) ?? pautas[0];
  const errosLegenda = useMemo(
    () => (sel ? validateLegenda(sel) : []),
    [sel],
  );
  const linkUtm = buildUtmLink({
    base: 'https://www.reidasvendas.com.br',
    ...utmForm,
    content: utmForm.content || sel?.id,
  });
  const metricasOrdenadas = ordenarPorTaxa(
    metricas,
    ordenar,
    idade === 'todas' ? undefined : Number(idade),
  );

  function atualizar<K extends keyof Pauta>(campo: K, valor: Pauta[K]) {
    setPautas((ps) =>
      ps.map((p) => (p.id === sel.id ? { ...p, [campo]: valor } : p)),
    );
  }

  function mudarStatus(p: Pauta, status: StatusPipeline) {
    const erros = canAdvanceTo(p, status);
    if (erros.length) {
      setErrosStatus([
        `Bloqueado: "${p.titulo}" não pode ir para ${status} sem legenda completa.`,
        ...erros,
      ]);
      setSelId(p.id);
      return;
    }
    setErrosStatus([]);
    setPautas((ps) => ps.map((x) => (x.id === p.id ? { ...x, status } : x)));
  }

  function novaPauta() {
    const base = PAUTAS_SEMENTE[0];
    const nova: Pauta = {
      ...base,
      id: `pauta-${Date.now()}`,
      titulo: 'Nova pauta',
      semana: 1,
      status: 'ideia',
      ganchos: ['', '', ''],
      reaproveitamento: { ...base.reaproveitamento },
    };
    setPautas((ps) => [...ps, nova]);
    setSelId(nova.id);
    setAviso('Pauta criada. Preencha o gerador abaixo.');
  }

  function exportarPautas() {
    baixar(
      'pautas.csv',
      toCsv(
        pautas.map((p) => ({
          ...p,
          ganchos: p.ganchos.join(' | '),
          reaproveitamento: JSON.stringify(p.reaproveitamento),
        })),
        [
          'id', 'semana', 'dataPrevista', 'titulo', 'pilar', 'objetivo',
          'publico', 'dor', 'ganchos', 'formato', 'roteiro', 'cenas',
          'primeiroQuadro', 'textoCapa', 'legendaPrimeiraLinha',
          'legendaCorpo', 'palavraChave', 'cta', 'palavraComentario',
          'altText', 'hashtags', 'destino', 'metricaPrincipal', 'status',
          'reaproveitamento',
        ],
      ),
    );
  }

  async function importarPautas(file: File) {
    const rows = parseCsv(await file.text());
    if (!rows.length) return setAviso('CSV sem linhas válidas.');
    const importadas: Pauta[] = rows.map((r, i) => {
      const g = (r.ganchos || '').split('|').map((s) => s.trim());
      let reap = PAUTAS_SEMENTE[0].reaproveitamento;
      try {
        reap = { ...reap, ...JSON.parse(r.reaproveitamento || '{}') };
      } catch {}
      return {
        ...PAUTAS_SEMENTE[0],
        ...r,
        id: r.id || `importada-${i + 1}`,
        semana: Number(r.semana) || 1,
        pilar: (PILARES.includes(r.pilar as Pilar)
          ? r.pilar
          : PILARES[0]) as Pilar,
        objetivo: (OBJETIVOS.includes(r.objetivo as Objetivo)
          ? r.objetivo
          : 'descoberta') as Objetivo,
        status: (STATUS_PIPELINE.includes(r.status as StatusPipeline)
          ? r.status
          : 'ideia') as StatusPipeline,
        ganchos: [g[0] || '', g[1] || '', g[2] || ''],
        reaproveitamento: reap,
      } as Pauta;
    });
    setPautas(importadas);
    setSelId(importadas[0].id);
    setAviso(`${importadas.length} pautas importadas do CSV.`);
  }

  function adicionarMetrica() {
    const num = (k: string) => Number(metForm[k]) || 0;
    const m: MetricaPostagem = {
      id: `met-${Date.now()}`,
      pautaId: sel.id,
      titulo: sel.titulo,
      publicadoEm: metForm.publicadoEm || new Date().toISOString(),
      idadeHoras: ([24, 72, 168].includes(num('idadeHoras'))
        ? num('idadeHoras')
        : 24) as MetricaPostagem['idadeHoras'],
      alcance: num('alcance'),
      pctNaoSeguidores: num('pctNaoSeguidores'),
      tempoMedioSeg: num('tempoMedioSeg'),
      curtidas: num('curtidas'),
      envios: num('envios'),
      salvamentos: num('salvamentos'),
      comentariosQualificados: num('comentariosQualificados'),
      visitasPerfil: num('visitasPerfil'),
      novosSeguidores: num('novosSeguidores'),
      cliquesUtm: num('cliquesUtm'),
      conversas: num('conversas'),
      leads: num('leads'),
    };
    setMetricas((ms) => [...ms, m]);
    setAviso('Métrica registrada para a pauta selecionada.');
  }

  function gerarStoriesDaSemana() {
    let plano: StoryDia[];
    try {
      plano = gerarPlanoStories(pautas, inicioStories);
    } catch {
      setAviso('Data de início dos stories inválida. Escolha uma data.');
      return;
    }
    // Substitui só os dias gerados; histórico medido de outras datas fica.
    const datas = new Set(plano.map((s) => s.data));
    setStories((ss) =>
      [...ss.filter((s) => !datas.has(s.data)), ...plano].sort((a, b) =>
        a.data.localeCompare(b.data),
      ),
    );
    setAviso(
      'Plano de stories de 7 dias gerado a partir das pautas — ângulo de bastidor/interação, diferente do feed. Publicação manual.',
    );
  }

  function atualizarStory<K extends keyof StoryDia>(
    id: string,
    campo: K,
    valor: StoryDia[K],
  ) {
    setStories((ss) =>
      ss.map((s) => (s.id === id ? { ...s, [campo]: valor } : s)),
    );
  }

  function atualizarIndicador(
    id: string,
    campo: keyof IndicadoresStory,
    valor: string,
  ) {
    setStories((ss) =>
      ss.map((s) =>
        s.id === id
          ? {
              ...s,
              indicadores: {
                ...s.indicadores,
                [campo]: Math.max(0, Number(valor) || 0),
              },
            }
          : s,
      ),
    );
  }

  async function importarStories(file: File) {
    const importados = parseStoriesCsv(await file.text());
    if (!importados.length)
      return setAviso('CSV de stories sem linhas válidas (data YYYY-MM-DD).');
    setStories(importados.sort((a, b) => a.data.localeCompare(b.data)));
    setAviso(`${importados.length} stories importados do CSV.`);
  }

  if (!sel) return <p>Nenhuma pauta. Importe um CSV ou recarregue.</p>;

  const campoTexto = (
    rotulo: string,
    campo: keyof Pauta,
    area = false,
  ) => (
    <div className="ad-campo">
      <label htmlFor={`f-${campo}`}>{rotulo}</label>
      {area ? (
        <textarea
          id={`f-${campo}`}
          value={String(sel[campo] ?? '')}
          onChange={(e) => atualizar(campo, e.target.value as never)}
        />
      ) : (
        <input
          id={`f-${campo}`}
          value={String(sel[campo] ?? '')}
          onChange={(e) => atualizar(campo, e.target.value as never)}
        />
      )}
    </div>
  );

  return (
    <div className="ad-wrap">
      <p className="ct-kicker">Área interna</p>
      <h1>Conteúdo e distribuição</h1>
      <p>
        Local-first: os dados ficam neste navegador (localStorage), com
        exportação/importação em CSV. Nada é publicado automaticamente e
        nenhuma integração com a Meta é fingida — métricas entram manualmente
        ou por CSV.
      </p>
      {devSemAuth && (
        <p className="ad-aviso" role="alert">
          Desenvolvimento local sem ADMIN_USER/ADMIN_PASSWORD: painel aberto
          só aqui. Em produção, sem as variáveis na Vercel, /admin responde
          503 e não expõe nada.
        </p>
      )}
      {aviso && (
        <p className="ad-ok" role="status">
          {aviso}
        </p>
      )}
      <nav className="ad-nav" aria-label="Seções do painel">
        {[
          ['#pipeline', 'Pipeline'],
          ['#gerador', 'Gerador de pauta'],
          ['#legenda', 'Legenda'],
          ['#utm', 'UTM'],
          ['#modelos', 'Modelos visuais'],
          ['#metricas', 'Métricas'],
          ['#experimentos', 'Experimentos'],
          ['#reaproveitamento', 'Reaproveitamento'],
          ['#stories', 'Stories'],
          ['#dados', 'CSV'],
        ].map(([href, rotulo]) => (
          <a key={href} href={href}>
            {rotulo}
          </a>
        ))}
      </nav>

      <section className="ad-secao" id="pipeline">
        <h2>Pipeline editorial</h2>
        <p>
          <button
            type="button"
            className="ad-botao ad-botao--branco"
            aria-pressed={visao === 'lista'}
            onClick={() => setVisao('lista')}
          >
            Lista
          </button>{' '}
          <button
            type="button"
            className="ad-botao ad-botao--branco"
            aria-pressed={visao === 'calendario'}
            onClick={() => setVisao('calendario')}
          >
            Calendário (semanas)
          </button>{' '}
          <button type="button" className="ad-botao" onClick={novaPauta}>
            Nova pauta
          </button>
        </p>
        {errosStatus.length > 0 && (
          <div className="ad-erros" role="alert">
            {errosStatus.map((e) => (
              <p key={e}>{e}</p>
            ))}
          </div>
        )}
        {visao === 'lista' ? (
          <div className="ad-tabela-wrap">
            <table className="ad-tabela">
              <thead>
                <tr>
                  <th>Semana</th>
                  <th>Pauta</th>
                  <th>Pilar / objetivo</th>
                  <th>Formato</th>
                  <th>Status</th>
                  <th>Editar</th>
                </tr>
              </thead>
              <tbody>
                {pautas.map((p) => (
                  <tr key={p.id}>
                    <td>{p.semana}</td>
                    <td>
                      <strong>{p.titulo}</strong>
                      <br />
                      {p.ganchos[0]}
                    </td>
                    <td>
                      {p.pilar}
                      <br />
                      {p.objetivo} · {p.metricaPrincipal}
                    </td>
                    <td>{p.formato}</td>
                    <td>
                      <label className="sr-only" htmlFor={`st-${p.id}`}>
                        Status de {p.titulo}
                      </label>
                      <select
                        id={`st-${p.id}`}
                        value={p.status}
                        onChange={(e) =>
                          mudarStatus(p, e.target.value as StatusPipeline)
                        }
                      >
                        {STATUS_PIPELINE.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="ad-botao ad-botao--branco"
                        onClick={() => setSelId(p.id)}
                      >
                        {p.id === sel.id ? 'Selecionada' : 'Selecionar'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="ad-calendario">
            {[1, 2, 3, 4].map((semana) => (
              <div className="ad-semana" key={semana}>
                <h3>Semana {semana}</h3>
                {pautas
                  .filter((p) => p.semana === semana)
                  .map((p) => (
                    <div className="ad-pauta-mini" key={p.id}>
                      <span className={`ad-status ad-status--${p.status}`}>
                        {p.status}
                      </span>
                      <p>
                        <strong>{p.titulo}</strong>
                        <br />
                        {p.dataPrevista || 'sem data'} · {p.formato}
                      </p>
                      <button
                        type="button"
                        className="ad-botao ad-botao--branco"
                        onClick={() => setSelId(p.id)}
                      >
                        Selecionar
                      </button>
                    </div>
                  ))}
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="ad-secao" id="gerador">
        <h2>Gerador de pauta — {sel.titulo}</h2>
        <div className="ad-grade ad-grade--2">
          {campoTexto('Título', 'titulo')}
          <div className="ad-campo">
            <label htmlFor="f-semana">Semana (1–4)</label>
            <input
              id="f-semana"
              type="number"
              min={1}
              max={4}
              value={sel.semana}
              onChange={(e) => atualizar('semana', Number(e.target.value))}
            />
          </div>
          <div className="ad-campo">
            <label htmlFor="f-data">Data prevista</label>
            <input
              id="f-data"
              type="date"
              value={sel.dataPrevista}
              onChange={(e) => atualizar('dataPrevista', e.target.value)}
            />
          </div>
          <div className="ad-campo">
            <label htmlFor="f-objetivo">Objetivo da peça</label>
            <select
              id="f-objetivo"
              value={sel.objetivo}
              onChange={(e) => atualizar('objetivo', e.target.value as Objetivo)}
            >
              {OBJETIVOS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
          <div className="ad-campo">
            <label htmlFor="f-pilar">Pilar</label>
            <select
              id="f-pilar"
              value={sel.pilar}
              onChange={(e) => atualizar('pilar', e.target.value as Pilar)}
            >
              {PILARES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          {campoTexto('Público', 'publico')}
          {campoTexto('Dor', 'dor', true)}
          {campoTexto('Formato', 'formato')}
          {campoTexto('Destino no site (rota)', 'destino')}
          {campoTexto('Métrica principal', 'metricaPrincipal')}
        </div>
        <h3>Três variantes de gancho</h3>
        <div className="ad-grade ad-grade--3">
          {sel.ganchos.map((g, i) => (
            <div className="ad-campo" key={i}>
              <label htmlFor={`gancho-${i}`}>Gancho {i + 1}</label>
              <textarea
                id={`gancho-${i}`}
                value={g}
                onChange={(e) => {
                  const ganchos = [...sel.ganchos] as Pauta['ganchos'];
                  ganchos[i] = e.target.value;
                  atualizar('ganchos', ganchos);
                }}
              />
            </div>
          ))}
        </div>
        <div className="ad-grade ad-grade--2">
          {campoTexto('Roteiro sem câmera (tela, bastidor, antes e depois)', 'roteiro', true)}
          {campoTexto('Lista de cenas', 'cenas', true)}
          {campoTexto('Texto do primeiro quadro', 'primeiroQuadro')}
          {campoTexto('Texto da capa', 'textoCapa')}
        </div>
      </section>

      <section className="ad-secao" id="legenda">
        <h2>Construtor de legenda validado</h2>
        <div className="ad-grade ad-grade--2">
          <div className="ad-campo">
            <label htmlFor="f-primeira">
              Primeira linha buscável ({sel.legendaPrimeiraLinha.length}/125)
            </label>
            <textarea
              id="f-primeira"
              maxLength={200}
              value={sel.legendaPrimeiraLinha}
              onChange={(e) =>
                atualizar('legendaPrimeiraLinha', e.target.value)
              }
              aria-describedby="primeira-contador"
            />
            <span id="primeira-contador">
              {sel.legendaPrimeiraLinha.length > 125
                ? 'Acima de 125 caracteres: encurte.'
                : 'Dentro do limite de 125 caracteres.'}
            </span>
          </div>
          {campoTexto('Corpo da legenda', 'legendaCorpo', true)}
          {campoTexto('Palavra-chave (na primeira linha)', 'palavraChave')}
          {campoTexto('Chamada única (CTA)', 'cta')}
          {campoTexto('Palavra de comentário', 'palavraComentario')}
          {campoTexto('Texto alternativo (obrigatório)', 'altText', true)}
          {campoTexto('Hashtags (máx. 5 específicas)', 'hashtags')}
        </div>
        {errosLegenda.length ? (
          <div className="ad-erros" role="alert">
            <p>
              <strong>Legenda incompleta — avanço para agendado/publicado bloqueado:</strong>
            </p>
            <ul>
              {errosLegenda.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="ad-ok" role="status">
            Legenda completa. A peça pode avançar para agendado/publicado.
          </p>
        )}
        <h3>Prévia para copiar</h3>
        <pre style={{ whiteSpace: 'pre-wrap', border: '2px solid #0a0a0a', padding: 16 }}>
          {`${sel.legendaPrimeiraLinha}\n\n${sel.legendaCorpo}\n\n${sel.cta}\nComente ${sel.palavraComentario} que eu te mando o caminho.\n\n${sel.hashtags}`}
        </pre>
      </section>

      <section className="ad-secao" id="utm">
        <h2>Construtor de UTM</h2>
        <div className="ad-grade ad-grade--3">
          {(
            [
              ['destino', 'Destino (rota)'],
              ['source', 'utm_source'],
              ['medium', 'utm_medium (bio, stories, descricao…)'],
              ['campaign', 'utm_campaign'],
              ['content', 'utm_content (vazio = id da pauta)'],
            ] as const
          ).map(([campo, rotulo]) => (
            <div className="ad-campo" key={campo}>
              <label htmlFor={`utm-${campo}`}>{rotulo}</label>
              <input
                id={`utm-${campo}`}
                value={utmForm[campo]}
                onChange={(e) =>
                  setUtmForm((u) => ({ ...u, [campo]: e.target.value }))
                }
              />
            </div>
          ))}
        </div>
        <p>
          <strong>Link final:</strong>{' '}
          <a href={linkUtm} className="text-link">
            {linkUtm}
          </a>
        </p>
        <button
          type="button"
          className="ad-botao"
          onClick={() => {
            navigator.clipboard?.writeText(linkUtm);
            setAviso('Link com UTM copiado.');
          }}
        >
          Copiar link
        </button>
      </section>

      <section className="ad-secao" id="modelos">
        <h2>Modelos visuais (branco premium, zonas seguras)</h2>
        <p>
          Prévia com o primeiro quadro e a capa da pauta selecionada. As faixas
          tracejadas são as zonas que a interface da plataforma cobre — nada
          importante mora ali.
        </p>
        <div className="ad-modelos">
          <figure>
            <div
              className="ad-modelo ad-modelo--carrossel"
              role="img"
              aria-label={sel.altText}
            >
              <div className="ad-modelo-inner">
                <span className="ad-marca">Rei das Vendas</span>
                <h3>{sel.primeiroQuadro}</h3>
                <span className="ad-rodape">{sel.textoCapa} →</span>
              </div>
              <span className="ad-zona ad-zona--topo">zona segura</span>
              <span className="ad-zona ad-zona--base">legenda/botões</span>
            </div>
            <figcaption>Carrossel 4:5</figcaption>
          </figure>
          <figure>
            <div
              className="ad-modelo ad-modelo--reel"
              role="img"
              aria-label={sel.altText}
            >
              <div className="ad-modelo-inner">
                <span className="ad-marca">Rei das Vendas</span>
                <h3>{sel.textoCapa}</h3>
                <span className="ad-rodape">{sel.cta}</span>
              </div>
              <span className="ad-zona ad-zona--topo">zona segura</span>
              <span className="ad-zona ad-zona--lado">ações</span>
              <span className="ad-zona ad-zona--base">legenda/botões</span>
            </div>
            <figcaption>Capa de Reel 9:16</figcaption>
          </figure>
        </div>
      </section>

      <section className="ad-secao" id="metricas">
        <h2>Métricas por postagem (entrada manual ou CSV)</h2>
        <p>
          Registrando para: <strong>{sel.titulo}</strong>. Compare peças na
          mesma idade: 24h, 72h ou 7 dias.
        </p>
        <div className="ad-grade ad-grade--3">
          {(
            [
              ['idadeHoras', 'Idade (24, 72 ou 168)'],
              ['alcance', 'Alcance'],
              ['pctNaoSeguidores', '% não seguidores'],
              ['tempoMedioSeg', 'Tempo médio de exibição (s)'],
              ['curtidas', 'Curtidas'],
              ['envios', 'Envios'],
              ['salvamentos', 'Salvamentos'],
              ['comentariosQualificados', 'Comentários qualificados'],
              ['visitasPerfil', 'Visitas ao perfil'],
              ['novosSeguidores', 'Novos seguidores'],
              ['cliquesUtm', 'Cliques com UTM'],
              ['conversas', 'Conversas'],
              ['leads', 'Leads'],
            ] as const
          ).map(([campo, rotulo]) => (
            <div className="ad-campo" key={campo}>
              <label htmlFor={`met-${campo}`}>{rotulo}</label>
              <input
                id={`met-${campo}`}
                type="number"
                min={0}
                value={metForm[campo] ?? ''}
                onChange={(e) =>
                  setMetForm((m) => ({ ...m, [campo]: e.target.value }))
                }
              />
            </div>
          ))}
        </div>
        <p>
          <button type="button" className="ad-botao" onClick={adicionarMetrica}>
            Registrar métrica
          </button>
        </p>
        <div className="ad-grade ad-grade--2">
          <div className="ad-campo">
            <label htmlFor="ordenar">Ordenar por taxa</label>
            <select
              id="ordenar"
              value={ordenar}
              onChange={(e) => setOrdenar(e.target.value as keyof Taxas)}
            >
              <option value="enviosPorAlcance">Envios / alcance</option>
              <option value="salvamentosPorAlcance">Salvamentos / alcance</option>
              <option value="curtidasPorAlcance">Curtidas / alcance</option>
            </select>
          </div>
          <div className="ad-campo">
            <label htmlFor="idade">Idade da peça</label>
            <select
              id="idade"
              value={idade}
              onChange={(e) => setIdade(e.target.value)}
            >
              <option value="todas">Todas</option>
              <option value="24">24 horas</option>
              <option value="72">72 horas</option>
              <option value="168">7 dias</option>
            </select>
          </div>
        </div>
        <div className="ad-tabela-wrap">
          <table className="ad-tabela">
            <thead>
              <tr>
                <th>Peça</th>
                <th>Idade</th>
                <th>Alcance</th>
                <th>Envios/alc.</th>
                <th>Salv./alc.</th>
                <th>Curtidas/alc.</th>
                <th>Conversas</th>
                <th>Leads</th>
              </tr>
            </thead>
            <tbody>
              {metricasOrdenadas.map((m) => {
                const t = taxas(m);
                return (
                  <tr key={m.id}>
                    <td>{m.titulo}</td>
                    <td>{m.idadeHoras === 168 ? '7d' : `${m.idadeHoras}h`}</td>
                    <td>{m.alcance}</td>
                    <td>{pct(t.enviosPorAlcance)}</td>
                    <td>{pct(t.salvamentosPorAlcance)}</td>
                    <td>{pct(t.curtidasPorAlcance)}</td>
                    <td>{m.conversas}</td>
                    <td>{m.leads}</td>
                  </tr>
                );
              })}
              {!metricasOrdenadas.length && (
                <tr>
                  <td colSpan={8}>
                    Nenhuma métrica registrada ainda nesta idade.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="ad-secao" id="experimentos">
        <h2>Registro de experimentos</h2>
        <p>Sem conclusão automática: a decisão é sua, registrada aqui.</p>
        <div className="ad-grade ad-grade--2">
          {(
            [
              ['hipotese', 'Hipótese'],
              ['varianteGancho', 'Variante de gancho testada (Reel de teste)'],
              ['resultado', 'Resultado observado'],
              ['decisao', 'Decisão'],
            ] as const
          ).map(([campo, rotulo]) => (
            <div className="ad-campo" key={campo}>
              <label htmlFor={`exp-${campo}`}>{rotulo}</label>
              <textarea
                id={`exp-${campo}`}
                value={expForm[campo]}
                onChange={(e) =>
                  setExpForm((f) => ({ ...f, [campo]: e.target.value }))
                }
              />
            </div>
          ))}
        </div>
        <p>
          <button
            type="button"
            className="ad-botao"
            onClick={() => {
              setExperimentos((es) => [
                ...es,
                {
                  id: `exp-${Date.now()}`,
                  ...expForm,
                  criadoEm: new Date().toISOString(),
                },
              ]);
              setExpForm({
                hipotese: '',
                varianteGancho: '',
                resultado: '',
                decisao: '',
              });
            }}
          >
            Registrar experimento
          </button>
        </p>
        {experimentos.map((e) => (
          <article key={e.id} className="ad-pauta-mini">
            <p>
              <strong>Hipótese:</strong> {e.hipotese}
              <br />
              <strong>Variante:</strong> {e.varianteGancho}
              <br />
              <strong>Resultado:</strong> {e.resultado}
              <br />
              <strong>Decisão:</strong> {e.decisao}
            </p>
          </article>
        ))}
      </section>

      <section className="ad-secao" id="reaproveitamento">
        <h2>Reaproveitamento da pauta-mãe</h2>
        <p>
          Cada formato com status individual para: <strong>{sel.titulo}</strong>
        </p>
        <div className="ad-grade ad-grade--3">
          {(
            [
              ['carrossel', 'Carrossel'],
              ['reel', 'Reel'],
              ['stories', 'Stories'],
              ['facebook', 'Postagem Facebook'],
              ['artigo', 'Rascunho de artigo'],
            ] as const
          ).map(([formato, rotulo]) => (
            <div className="ad-campo" key={formato}>
              <label htmlFor={`reap-${formato}`}>{rotulo}</label>
              <select
                id={`reap-${formato}`}
                value={sel.reaproveitamento[formato]}
                onChange={(e) =>
                  atualizar('reaproveitamento', {
                    ...sel.reaproveitamento,
                    [formato]: e.target.value as StatusPipeline,
                  })
                }
              >
                {STATUS_PIPELINE.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </section>

      <section className="ad-secao" id="stories">
        <h2>Stories diários — sempre diferentes do feed</h2>
        <p>
          Um story por dia, ligado à pauta do tema mas com ângulo de
          bastidor/interação: nunca a peça do feed repetida. Destino para o
          blog, o diagnóstico ou o WhatsApp, com UTM de stories. Publicação
          manual na plataforma; indicadores digitados por você.
        </p>
        <div className="ad-grade ad-grade--2">
          <div className="ad-campo">
            <label htmlFor="stories-inicio">Início do plano (7 dias)</label>
            <input
              id="stories-inicio"
              type="date"
              value={inicioStories}
              onChange={(e) => setInicioStories(e.target.value)}
            />
          </div>
        </div>
        <p>
          <button
            type="button"
            className="ad-botao"
            onClick={gerarStoriesDaSemana}
          >
            Gerar plano da semana a partir das pautas
          </button>
        </p>
        {!stories.length && (
          <p>Nenhum story planejado ainda. Gere o plano da semana acima.</p>
        )}
        {stories.map((s) => {
          const pauta = pautas.find((p) => p.id === s.pautaId);
          const t = taxasStory(s);
          const sugestao = decisaoStory(s, stories);
          return (
            <article key={s.id} className="ad-pauta-mini">
              <p>
                <strong>{s.data}</strong> ·{' '}
                {ROTULOS_FORMATO_STORY[s.formato]}
                {pauta ? (
                  <>
                    {' '}
                    · pauta do feed: <strong>{pauta.titulo}</strong> (story com
                    outro ângulo)
                  </>
                ) : (
                  ' · sem pauta ligada'
                )}
              </p>
              <div className="ad-grade ad-grade--3">
                <div className="ad-campo">
                  <label htmlFor={`story-formato-${s.id}`}>Formato</label>
                  <select
                    id={`story-formato-${s.id}`}
                    value={s.formato}
                    onChange={(e) =>
                      atualizarStory(
                        s.id,
                        'formato',
                        e.target.value as FormatoStory,
                      )
                    }
                  >
                    {FORMATOS_STORY.map((f) => (
                      <option key={f} value={f}>
                        {ROTULOS_FORMATO_STORY[f]}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="ad-campo">
                  <label htmlFor={`story-status-${s.id}`}>Status</label>
                  <select
                    id={`story-status-${s.id}`}
                    value={s.status}
                    onChange={(e) =>
                      atualizarStory(
                        s.id,
                        'status',
                        e.target.value as StatusStory,
                      )
                    }
                  >
                    {STATUS_STORY.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="ad-campo">
                  <label htmlFor={`story-destino-${s.id}`}>Destino</label>
                  <select
                    id={`story-destino-${s.id}`}
                    value={s.destino}
                    onChange={(e) =>
                      atualizarStory(
                        s.id,
                        'destino',
                        e.target.value as DestinoStory,
                      )
                    }
                  >
                    {DESTINOS_STORY.map((d) => (
                      <option key={d} value={d}>
                        {ROTULOS_DESTINO_STORY[d]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="ad-grade ad-grade--2">
                <div className="ad-campo">
                  <label htmlFor={`story-gancho-${s.id}`}>
                    Gancho (diferente do feed)
                  </label>
                  <textarea
                    id={`story-gancho-${s.id}`}
                    value={s.gancho}
                    onChange={(e) =>
                      atualizarStory(s.id, 'gancho', e.target.value)
                    }
                  />
                </div>
                <div className="ad-campo">
                  <label htmlFor={`story-roteiro-${s.id}`}>Roteiro curto</label>
                  <textarea
                    id={`story-roteiro-${s.id}`}
                    value={s.roteiro}
                    onChange={(e) =>
                      atualizarStory(s.id, 'roteiro', e.target.value)
                    }
                  />
                </div>
                <div className="ad-campo">
                  <label htmlFor={`story-interacao-${s.id}`}>
                    Interação (enquete/pergunta)
                  </label>
                  <input
                    id={`story-interacao-${s.id}`}
                    value={s.interacao}
                    onChange={(e) =>
                      atualizarStory(s.id, 'interacao', e.target.value)
                    }
                  />
                </div>
                <div className="ad-campo">
                  <label htmlFor={`story-utm-${s.id}`}>utm_campaign</label>
                  <input
                    id={`story-utm-${s.id}`}
                    value={s.utmCampaign}
                    onChange={(e) =>
                      atualizarStory(s.id, 'utmCampaign', e.target.value)
                    }
                  />
                </div>
              </div>
              <p>
                <strong>Link do destino:</strong>{' '}
                <a href={linkDestinoStory(s)} className="text-link">
                  {linkDestinoStory(s)}
                </a>
              </p>
              <div className="ad-grade ad-grade--3">
                {INDICADORES_STORY.map(([campo, rotulo]) => (
                  <div className="ad-campo" key={campo}>
                    <label htmlFor={`story-ind-${s.id}-${campo}`}>
                      {rotulo}
                    </label>
                    <input
                      id={`story-ind-${s.id}-${campo}`}
                      type="number"
                      min={0}
                      value={s.indicadores[campo] || ''}
                      onChange={(e) =>
                        atualizarIndicador(s.id, campo, e.target.value)
                      }
                    />
                  </div>
                ))}
              </div>
              <p>
                <strong>Taxas:</strong> respostas/visualizações{' '}
                {pct(t.respostasPorVisualizacoes)} · cliques/visualizações{' '}
                {pct(t.cliquesPorVisualizacoes)} · conversas/respostas{' '}
                {pct(t.conversasPorRespostas)} · saídas/visualizações{' '}
                {pct(t.saidasPorVisualizacoes)}
              </p>
              <p>
                <strong>Decisão sugerida:</strong> {sugestao.rotulo}.{' '}
                {sugestao.criterio}
              </p>
            </article>
          );
        })}
      </section>

      <section className="ad-secao" id="dados">
        <h2>Dados: exportar e importar CSV</h2>
        <p>
          <button type="button" className="ad-botao" onClick={exportarPautas}>
            Exportar pautas (CSV)
          </button>{' '}
          <button
            type="button"
            className="ad-botao ad-botao--branco"
            onClick={() =>
              baixar(
                'metricas.csv',
                toCsv(metricas as unknown as Record<string, unknown>[], [
                  'id', 'pautaId', 'titulo', 'publicadoEm', 'idadeHoras',
                  'alcance', 'pctNaoSeguidores', 'tempoMedioSeg', 'curtidas',
                  'envios', 'salvamentos', 'comentariosQualificados',
                  'visitasPerfil', 'novosSeguidores', 'cliquesUtm',
                  'conversas', 'leads',
                ]),
              )
            }
          >
            Exportar métricas (CSV)
          </button>{' '}
          <button
            type="button"
            className="ad-botao ad-botao--branco"
            onClick={() =>
              baixar(
                'experimentos.csv',
                toCsv(experimentos as unknown as Record<string, unknown>[], [
                  'id', 'hipotese', 'varianteGancho', 'resultado', 'decisao',
                  'criadoEm',
                ]),
              )
            }
          >
            Exportar experimentos (CSV)
          </button>{' '}
          <button
            type="button"
            className="ad-botao ad-botao--branco"
            onClick={() => baixar('stories.csv', storiesParaCsv(stories))}
          >
            Exportar stories (CSV)
          </button>
        </p>
        <div className="ad-campo">
          <label htmlFor="importar-pautas">Importar pautas (CSV)</label>
          <input
            id="importar-pautas"
            type="file"
            accept=".csv,text/csv"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void importarPautas(f);
            }}
          />
        </div>
        <div className="ad-campo">
          <label htmlFor="importar-stories">Importar stories (CSV)</label>
          <input
            id="importar-stories"
            type="file"
            accept=".csv,text/csv"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void importarStories(f);
            }}
          />
        </div>
        <p>
          <button
            type="button"
            className="ad-botao ad-botao--preto"
            onClick={() => {
              setPautas(PAUTAS_SEMENTE);
              setSelId(PAUTAS_SEMENTE[0].id);
              setAviso('Pautas restauradas para as 12 sementes do repositório.');
            }}
          >
            Restaurar 12 pautas-semente
          </button>
        </p>
      </section>
    </div>
  );
}
