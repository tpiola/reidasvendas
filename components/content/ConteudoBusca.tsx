'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { PILARES, withUtm, type Utm } from '@/lib/content-system';

export type ArtigoResumo = {
  slug: string;
  titulo: string;
  descricao: string;
  pilar: string;
  categoria: string;
  minutos: number;
};

export default function ConteudoBusca({
  artigos,
  utm,
  totalGuias = 0,
}: {
  artigos: ArtigoResumo[];
  utm: Utm;
  totalGuias?: number;
}) {
  const [busca, setBusca] = useState('');
  const [pilar, setPilar] = useState<string>('todos');
  const visiveis = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return artigos.filter(
      (a) =>
        (pilar === 'todos' || a.pilar === pilar) &&
        (!q ||
          `${a.titulo} ${a.descricao} ${a.categoria} ${a.pilar}`
            .toLowerCase()
            .includes(q)),
    );
  }, [artigos, busca, pilar]);

  return (
    <>
      <div className="ct-busca">
        <label htmlFor="busca-conteudo">Buscar no blog</label>
        <input
          id="busca-conteudo"
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Ex.: WhatsApp, diagnóstico, jornada…"
        />
        <div className="ct-filtros" role="group" aria-label="Filtrar por pilar">
          {['todos', ...PILARES].map((p) => (
            <button
              key={p}
              type="button"
              className="ct-filtro"
              aria-pressed={pilar === p}
              onClick={() => setPilar(p)}
            >
              {p === 'todos' ? 'Todos os pilares' : p}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="ct-contagem">
        {visiveis.length}{' '}
        {visiveis.length === 1 ? 'artigo' : 'artigos'} nesta busca
        {totalGuias > 0
          ? ` · mais ${totalGuias} guias abaixo · ${artigos.length + totalGuias} publicações no total.`
          : '.'}
      </p>
      <div className="ct-grade">
        {visiveis.map((a) => (
          <article className="ct-artigo-card ct-reveal" key={a.slug}>
            <p className="ct-meta">
              {a.categoria} · {a.minutos} min de leitura
              <br />
              {a.pilar}
            </p>
            <h2>
              <Link href={withUtm(`/blog/${a.slug}`, utm)}>{a.titulo}</Link>
            </h2>
            <p>{a.descricao}</p>
            <Link className="text-link" href={withUtm(`/blog/${a.slug}`, utm)}>
              Ler o artigo →
            </Link>
          </article>
        ))}
        {!visiveis.length && (
          <p>
            Nada encontrado para essa busca. Tente outra palavra ou fale com a
            gente pelo diagnóstico.
          </p>
        )}
      </div>
    </>
  );
}
