import { ImageResponse } from 'next/og';
import { artigoPorSlug } from '@/data/conteudo-artigos';

export const alt = 'Rei das Vendas — central de conteúdo';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Imagem de compartilhamento gerada por modelo (identidade do site). */
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artigo = artigoPorSlug(slug);
  const titulo = artigo?.titulo ?? 'Central de conteúdo';
  const categoria = artigo?.categoria ?? 'Rei das Vendas';
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0A0A0A',
          color: '#FFFFFF',
          padding: 64,
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            fontSize: 26,
            letterSpacing: 4,
            textTransform: 'uppercase',
          }}
        >
          <div style={{ width: 44, height: 16, background: '#FFD400' }} />
          Rei das Vendas · {categoria}
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            lineHeight: 1.08,
            textTransform: 'uppercase',
            maxWidth: 1020,
          }}
        >
          {titulo}
        </div>
        <div style={{ fontSize: 28, color: '#FFD400', fontWeight: 700 }}>
          reidasvendas.com.br/conteudo
        </div>
      </div>
    ),
    size,
  );
}
