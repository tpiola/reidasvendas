import type { MetadataRoute } from 'next';
import content from '@/data/content.json';
import { articles } from '@/lib/editorial';
import { SITE } from '@/lib/site';
import { subscriptionSolutions } from '@/data/subscription-solutions';
import { produtos } from '@/data/produtos';
import { projetosPorNicho } from '@/data/projetos-nichos';
import { ARTIGOS } from '@/data/conteudo-artigos';
export default function sitemap(): MetadataRoute.Sitemap {
  // /blog é o hub canônico: ARTIGOS em /blog/[slug] e guias legados nas
  // suas routes /blog/* (uma vez só, via Set). /conteudo saiu do sitemap
  // porque redireciona permanentemente para /blog (next.config.ts).
  const paths = [
    ...new Set([
      '',
      '/planos',
      '/simulador',
      '/casos',
      '/projetos',
      ...projetosPorNicho.map((projeto) => '/projetos/' + projeto.id),
      '/vendas-para-agentes',
      '/produtos',
      ...produtos.map((produto) => '/produtos/' + produto.slug),
      ...subscriptionSolutions.map((item) => '/' + item.slug),
      '/metodo',
      '/diagnostico',
      '/comecar',
      ...ARTIGOS.map((a) => '/blog/' + a.slug),
      '/servicos',
      '/resultados',
      '/blog',
      '/faq',
      '/sobre',
      '/contato',
      '/privacidade',
      '/termos',
      ...content.services
        .filter((s) => s.slug !== 'seo-local-franca')
        .map((s) => '/servicos/' + s.slug),
      ...articles.map((a) => a.route),
    ]),
  ];
  return paths.map((path) => ({
    url: SITE + path,
    lastModified: new Date('2026-12-18T23:40:00-03:00'),
    changeFrequency: path === '/blog' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path.startsWith('/servicos') ? 0.8 : 0.6,
  }));
}
