import { describe, expect, it } from 'vitest';
import {
  buildUtmLink,
  canAdvanceTo,
  extractUtm,
  ordenarPorTaxa,
  parseCsv,
  taxas,
  toCsv,
  validateLegenda,
  whatsappComUtm,
  withUtm,
  type MetricaPostagem,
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
