import type { MetadataRoute } from 'next';
import content from '@/data/content.json';
import { articles } from '@/lib/editorial';
import { SITE } from '@/lib/site';
import { subscriptionSolutions } from '@/data/subscription-solutions';
import { produtos } from '@/data/produtos';
import { ARTIGOS } from '@/data/conteudo-artigos';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '',
    '/planos',
    '/simulador',
    '/casos',
    '/projetos',
    '/vendas-para-agentes',
    '/produtos',
    ...produtos.map((produto) => '/produtos/' + produto.slug),
    ...subscriptionSolutions.map((item) => '/' + item.slug),
    '/metodo',
    '/diagnostico',
    '/comecar',
    '/conteudo',
    ...ARTIGOS.map((a) => '/conteudo/' + a.slug),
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
  ].map((path) => ({
    url: SITE + path,
    lastModified: new Date('2026-12-18T23:40:00-03:00'),
    changeFrequency: path === '/blog' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path.startsWith('/servicos') ? 0.8 : 0.6,
  }));
}
