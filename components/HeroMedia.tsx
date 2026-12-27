/**
 * HeroMedia — slot de vídeo ACIMA do hero (Frente B, 2026-12-27).
 *
 * ESTADO ATUAL: nenhum asset de vídeo real existe no repo
 * (public/ não contém .mp4/.webm/.mov — verificado em 2026-12-27).
 * Por isso NENHUM <video> é renderizado: o componente mostra o
 * fallback editorial (poster = marca + tese) e o slot fica pronto.
 *
 * PARA ATIVAR O VÍDEO (passo único, quando houver vídeo real do Thiago):
 * 1. Grave o vídeo real (rosto/tela, sem asset inventado ou de banco
 *    genérico) e exporte .webm + .mp4, hero ≤ 150KB no mobile
 *    (orçamento do DESIGN.md) — nunca autoplay com som; no mobile,
 *    sem autoplay (Módulo 02).
 * 2. Coloque os arquivos em public/video/hero.webm e public/video/hero.mp4
 *    e um poster real em public/video/hero-poster.webp.
 * 3. Troque HERO_VIDEO para o objeto abaixo e faça o deploy do PR.
 */
const HERO_VIDEO: {
  webm: string;
  mp4: string;
  poster: string;
} | null = null; // <- preencher quando o vídeo real existir (ver acima)

export default function HeroMedia() {
  if (HERO_VIDEO) {
    return (
      <div className="rv-hero-media" data-hero-media>
        <video
          className="rv-hero-video"
          poster={HERO_VIDEO.poster}
          muted
          playsInline
          preload="metadata"
          aria-label="Vídeo de apresentação Rei das Vendas"
        >
          <source src={HERO_VIDEO.webm} type="video/webm" />
          <source src={HERO_VIDEO.mp4} type="video/mp4" />
        </video>
      </div>
    );
  }
  return (
    <div
      className="rv-hero-media rv-hero-media-fallback"
      data-hero-media="fallback"
      role="img"
      aria-label="Rei das Vendas — vendas para pessoas, preparado para agentes"
    >
      <img
        src="/logo/rei-mark.svg"
        alt=""
        width="56"
        height="56"
        aria-hidden="true"
      />
      <p className="rv-hero-media-tese">
        Vendas para pessoas. <span>Preparado para agentes.</span>
      </p>
    </div>
  );
}
