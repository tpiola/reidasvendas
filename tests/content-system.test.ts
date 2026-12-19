import { describe, expect, it } from 'vitest';
import {
  buildUtmLink,
  canAdvanceTo,
  decisaoStory,
  extractUtm,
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
  whatsappComUtm,
  withUtm,
  type IndicadoresStory,
  type MetricaPostagem,
  type StoryDia,
} from '@/lib/content-system';
import { PAUTAS_SEMENTE } from '@/data/conteudo-pautas';
import { ARTIGOS } from '@/data/conteudo-artigos';

describe('sementes e artigos', () => {
  it('12 pautas, 4 semanas x 3, legendas válidas', () => {
    expect(PAUTAS_SEMENTE).toHaveLength(12);
    for (const semana of [1, 2, 3, 4])
      expect(PAUTAS_SEMENTE.filter((p) => p.semana === semana)).toHaveLength(3);
    for (const p of PAUTAS_SEMENTE) {
      expect(p.ganchos).toHaveLength(3);
      expect(validateLegenda(p)).toEqual([]);
      expect(p.status).toBe('ideia'); // nada publicado automaticamente
    }
  });
  it('artigos com alt, faq e serviço relacionado', () => {
    expect(ARTIGOS.length).toBeGreaterThanOrEqual(5);
    for (const a of ARTIGOS) {
      expect(a.imagemAlt.length).toBeGreaterThan(10);
      expect(a.faq.length).toBeGreaterThan(0);
      expect(a.servico.href.startsWith('/')).toBe(true);
    }
  });
});

describe('UTM', () => {
  it('extrai só rótulos seguros e preserva até o WhatsApp', () => {
    const utm = extractUtm({
      utm_source: 'instagram',
      utm_medium: 'bio',
      utm_campaign: 'conteudo_semana1',
      utm_content: '16992333344', // telefone não entra
    });
    expect(utm.utm_content).toBeUndefined();
    expect(withUtm('/diagnostico', utm)).toContain('utm_source=instagram');
    const wa = whatsappComUtm('Olá!', utm);
    expect(wa).toContain('wa.me/5516992333344');
    expect(decodeURIComponent(wa.replace(/\+/g, ' '))).toContain(
      'origem: instagram / bio / conteudo_semana1',
    );
  });
  it('constrói link final', () => {
    expect(
      buildUtmLink({
        base: 'https://www.reidasvendas.com.br',
        destino: '/comecar',
        source: 'facebook',
        medium: 'descricao',
        campaign: 'semana 2',
        content: 'pauta-04',
      }),
    ).toBe(
      'https://www.reidasvendas.com.br/comecar?utm_source=facebook&utm_medium=descricao&utm_campaign=semana_2&utm_content=pauta-04',
    );
  });
});

describe('legenda validada', () => {
  it('bloqueia agendado sem campos obrigatórios', () => {
    const p = { ...PAUTAS_SEMENTE[0], altText: '', hashtags: '#a #b #c #d #e #f' };
    expect(validateLegenda(p).length).toBeGreaterThan(0);
    expect(canAdvanceTo(p, 'agendado').length).toBeGreaterThan(0);
    expect(canAdvanceTo(p, 'roteiro')).toEqual([]);
    expect(canAdvanceTo(PAUTAS_SEMENTE[0], 'publicado')).toEqual([]);
  });
  it('primeira linha acima de 125 e sem palavra-chave falha', () => {
    const p = {
      ...PAUTAS_SEMENTE[0],
      legendaPrimeiraLinha: 'x'.repeat(126),
    };
    expect(validateLegenda(p).join(' ')).toContain('125');
  });
});

describe('métricas por taxas e CSV', () => {
  const base: MetricaPostagem = {
    id: 'a', pautaId: 'pauta-01', titulo: 'A', publicadoEm: '2026-12-19',
    idadeHoras: 24, alcance: 1000, pctNaoSeguidores: 40, tempoMedioSeg: 12,
    curtidas: 50, envios: 30, salvamentos: 20, comentariosQualificados: 3,
    visitasPerfil: 40, novosSeguidores: 5, cliquesUtm: 10, conversas: 2,
    leads: 1,
  };
  it('calcula e ordena por taxa na mesma idade', () => {
    const b = { ...base, id: 'b', titulo: 'B', alcance: 100, envios: 10 };
    const c = { ...base, id: 'c', titulo: 'C', idadeHoras: 72 as const, envios: 900 };
    expect(taxas(base).enviosPorAlcance).toBeCloseTo(0.03);
    expect(ordenarPorTaxa([base, b, c], 'enviosPorAlcance', 24).map((m) => m.id))
      .toEqual(['b', 'a']);
  });
  it('CSV ida e volta com ponto e vírgula e aspas', () => {
    const csv = toCsv([{ titulo: 'A; "B"', semana: 1 }], ['titulo', 'semana']);
    expect(parseCsv(csv)).toEqual([{ titulo: 'A; "B"', semana: '1' }]);
  });
});

describe('stories: taxas', () => {
  it('calcula respostas, cliques, conversas e saídas por base certa', () => {
    const t = taxasStory({
      visualizacoes: 200, respostas: 10, cliques: 8, saidas: 20, conversas: 4,
    });
    expect(t.respostasPorVisualizacoes).toBeCloseTo(0.05);
    expect(t.cliquesPorVisualizacoes).toBeCloseTo(0.04);
    expect(t.conversasPorRespostas).toBeCloseTo(0.4);
    expect(t.saidasPorVisualizacoes).toBeCloseTo(0.1);
  });
  it('divisão por zero é 0, nunca NaN', () => {
    const zero: IndicadoresStory = {
      visualizacoes: 0, respostas: 0, cliques: 0, saidas: 0, conversas: 0,
    };
    expect(Object.values(taxasStory(zero))).toEqual([0, 0, 0, 0]);
    expect(
      taxasStory({ ...zero, visualizacoes: 100 }).conversasPorRespostas,
    ).toBe(0);
  });
});

describe('stories: decisão pela mediana do próprio histórico', () => {
  const story = (id: string, ind: Partial<IndicadoresStory>): StoryDia => ({
    id, data: '2026-12-21', formato: 'bastidor', gancho: 'g', roteiro: 'r',
    interacao: 'enquete', destino: 'blog', utmCampaign: 'stories_teste',
    status: 'medido',
    indicadores: {
      visualizacoes: 100, respostas: 10, cliques: 10, saidas: 10,
      conversas: 5, ...ind,
    },
  });
  // Histórico com medianas: respostas 10%, cliques 10%, conversas/respostas
  // 50%, saídas 10%.
  const historico = [story('h1', {}), story('h2', {}), story('h3', {})];

  it('sem histórico medido suficiente, aguarda dados (sem conclusão)', () => {
    const s = decisaoStory(story('novo', {}), [story('h1', {})]);
    expect(s.decisao).toBe('aguardar-dados');
    expect(s.criterio).toContain('pelo menos 3');
    expect(s.criterio).toContain('não conclusão automática');
    expect(decisaoStory(story('z', { visualizacoes: 0 }), historico).decisao)
      .toBe('aguardar-dados');
  });
  it('na mediana ou acima, sem saída alta: repetir formato', () => {
    const s = decisaoStory(
      story('bom', { respostas: 15, cliques: 12, saidas: 8, conversas: 8 }),
      historico,
    );
    expect(s.decisao).toBe('repetir-formato');
    expect(s.historicoUsado).toBe(3);
    expect(s.medianas.respostasPorVisualizacoes).toBeCloseTo(0.1);
  });
  it('clique ok e resposta fraca: trocar interação', () => {
    expect(
      decisaoStory(story('x', { respostas: 2, cliques: 15 }), historico)
        .decisao,
    ).toBe('trocar-interacao');
    // Responde mas não vira conversa também é interação.
    expect(
      decisaoStory(
        story('y', { respostas: 20, cliques: 15, conversas: 1 }), historico,
      ).decisao,
    ).toBe('trocar-interacao');
  });
  it('entrada fraca sem saída extrema: ajustar gancho', () => {
    expect(
      decisaoStory(story('x', { respostas: 4, cliques: 4, saidas: 11 }), historico)
        .decisao,
    ).toBe('ajustar-gancho');
  });
  it('saída acima de 1,5x a mediana com resposta e clique fracos: aposentar', () => {
    const s = decisaoStory(
      story('x', { respostas: 2, cliques: 2, saidas: 30 }), historico,
    );
    expect(s.decisao).toBe('aposentar');
    expect(s.criterio).toContain('1,5×');
  });
  it('o próprio story não entra no histórico dele', () => {
    const alvo = story('alvo', { respostas: 15, cliques: 12, saidas: 8 });
    expect(decisaoStory(alvo, [...historico, alvo]).historicoUsado).toBe(3);
  });
});

describe('stories: plano de 7 dias diferente do feed', () => {
  const plano = gerarPlanoStories(PAUTAS_SEMENTE.slice(0, 3), '2026-12-28');

  it('7 dias consecutivos, cruzando o mês, formatos rotacionando', () => {
    expect(plano).toHaveLength(7);
    expect(plano.map((s) => s.data)).toEqual([
      '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31',
      '2027-01-01', '2027-01-02', '2027-01-03',
    ]);
    expect(new Set(plano.map((s) => s.formato)).size).toBe(6);
    for (let i = 1; i < plano.length; i++)
      expect(plano[i].formato).not.toBe(plano[i - 1].formato);
    expect(plano.every((s) => s.status === 'ideia')).toBe(true);
    expect(plano.every((s) => s.indicadores.visualizacoes === 0)).toBe(true);
  });
  it('referencia a pauta com ângulo próprio, nunca repetindo a peça do feed', () => {
    for (const s of plano) {
      const pauta = PAUTAS_SEMENTE.find((p) => p.id === s.pautaId);
      expect(pauta).toBeDefined();
      expect(s.gancho).not.toBe(pauta!.titulo);
      expect(s.gancho).not.toBe(pauta!.primeiroQuadro);
      expect(s.gancho).toContain(pauta!.titulo); // mesmo tema, outro ângulo
      expect(s.roteiro).toContain('Não repita a peça do feed');
      expect(s.interacao.length).toBeGreaterThan(10);
    }
  });
  it('destinos blog/diagnóstico/WhatsApp com UTM de stories', () => {
    expect(new Set(plano.map((s) => s.destino))).toEqual(
      new Set(['blog', 'diagnostico', 'whatsapp']),
    );
    for (const s of plano) {
      expect(s.utmCampaign).toMatch(/^stories_\d{4}_\d{2}_\d{2}_/);
      const link = linkDestinoStory(s);
      if (s.destino === 'whatsapp') {
        expect(link).toContain('wa.me/5516992333344');
        expect(decodeURIComponent(link.replace(/\+/g, ' ')))
          .toContain('origem: instagram / stories');
      } else {
        expect(link).toContain(
          s.destino === 'blog' ? '/blog?' : '/diagnostico?',
        );
        expect(link).toContain('utm_medium=stories');
        expect(link).toContain(`utm_campaign=${s.utmCampaign}`);
      }
    }
  });
  it('sem pautas gera plano genérico declarado; data inválida falha', () => {
    const semPautas = gerarPlanoStories([], '2026-12-21');
    expect(semPautas).toHaveLength(7);
    expect(semPautas.every((s) => s.pautaId === undefined)).toBe(true);
    expect(() => gerarPlanoStories([], '21/12/2026')).toThrow(RangeError);
    expect(() => gerarPlanoStories([], '2026-02-30')).toThrow(RangeError);
  });
  it('CSV de stories ida e volta, com indicadores', () => {
    const medido: StoryDia = {
      ...plano[0],
      status: 'medido',
      gancho: 'Gancho; com "aspas"',
      indicadores: {
        visualizacoes: 120, respostas: 9, cliques: 6, saidas: 15,
        conversas: 3,
      },
    };
    expect(parseStoriesCsv(storiesParaCsv([medido]))).toEqual([medido]);
    expect(parseStoriesCsv('data;gancho\nsem-data;x')).toEqual([]);
  });
});
