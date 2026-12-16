# Configurações obrigatórias — Rei das Vendas

Registro de 16/12/2026, junto da página /projetos e dos 4 produtos
(/produtos, /produtos/sites, /produtos/trafego-pago,
/produtos/social-media, /produtos/consultoria).
Nenhum ID, token ou dado jurídico foi inventado: o que depende do dono
está marcado como pendente e o site funciona sem ele, sem fingir medição.

## SEO e compartilhamento (pronto no código)

- Metadados por página via `lib/site.ts` (`metadata()`): título, descrição,
  canonical em https://www.reidasvendas.com.br, Open Graph e Twitter card
  com imagem /og/og-1200x630.png, locale pt_BR.
- Sitemap em `app/sitemap.ts`, incluindo /projetos, /produtos e os
  4 produtos. Robots em `app/robots.ts`. Manifest em `app/manifest.ts`.
- Dados estruturados: Organization e WebSite no layout; ProfessionalService,
  Person (Thiago Piola, CRF/SP 58.519) e FAQ na home; BreadcrumbList,
  ItemList, Service e FAQPage nas páginas novas.
- Verificação de domínio preparada por variável de ambiente (abaixo).

## Medição (preparada, aguardando IDs do dono)

O código lê as variáveis e só ativa com consentimento. Sem ID, nada é
carregado e nenhuma métrica é alegada.

| Variável | Para quê | Estado |
|---|---|---|
| `NEXT_PUBLIC_GA4_ID` | Google Analytics 4 | pendente: ID do dono |
| `NEXT_PUBLIC_META_PIXEL_ID` | Pixel da Meta | pendente: ID do dono |
| `META_CAPI_ACCESS_TOKEN` | Conversions API (servidor) | pendente |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Search Console | pendente |
| `NEXT_PUBLIC_META_DOMAIN_VERIFICATION` | Verificação de domínio Meta | pendente |
| `NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS` | Vercel Analytics/Speed Insights (`true` liga) | opcional |

Eventos já instrumentados: page_view, view_hero, scroll_50, scroll_90,
click_cta_*, form_start, form_submit, lead_created e clique de WhatsApp
com event_id. Clique no WhatsApp não é mensagem enviada nem venda.

## Formulários e leads

- Formulário completo de diagnóstico/orçamento
  (`components/OrcamentoForm.tsx`, em /contato e nas páginas de produto):
  nome, empresa, nicho, cidade, WhatsApp com máscara e validação, e-mail,
  site atual opcional, serviço de interesse, faturamento aproximado
  opcional, mensagem e consentimento LGPD. Envio honesto: monta a
  mensagem e abre o WhatsApp (16) 99233-3344 preenchido para a pessoa
  revisar e enviar. Nenhum dado fica guardado no site.
- Formulário guiado de /diagnostico (`components/DiagnosticForm.tsx`):
  sem CRM configurado, também prepara a conversa no WhatsApp. Com
  `CRM_API_URL`, `CRM_API_KEY`, `UPSTASH_REDIS_REST_URL`,
  `UPSTASH_REDIS_REST_TOKEN` e `RATE_LIMIT_SALT`, envia para /api/lead
  com honeypot e limite de taxa. CRM segue pendente de configuração.

## Acessibilidade e performance

- Foco visível amarelo sobre preto, skip link, aria-labels, erros de
  formulário ligados por aria-describedby e foco no primeiro campo inválido.
- Animações: scroll reveal (IntersectionObserver), parallax leve e tilt 3D
  só com hover fino; tudo desligado com `prefers-reduced-motion`.
  Sem biblioteca de animação: CSS e o `components/Experience.tsx` existente.
- Fontes locais (Archivo Black, Archivo, Inter), imagens estáticas abaixo
  da dobra e orçamento de JS da home vigiado por `pnpm budget`.
- Portão de qualidade: `pnpm check`, `pnpm lint`, `pnpm test`,
  `pnpm build`, `pnpm audit` e o workflow Quality gates no PR.

## Identidade e jurídico (pendente do dono)

- `BUSINESS_LEGAL_NAME`, `BUSINESS_CNPJ` e `PRIVACY_CONTACT_EMAIL`:
  preencher só com dados reais confirmados. Rodapé segue sem CNPJ até lá.
- Foto real do Thiago: `data/oferta.ts` → `thiago.foto`. Até lá, monograma;
  nunca imagem genérica no lugar dele.
- Pagamentos (Stripe) seguem fechados até aprovação de oferta e termos:
  `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_MODE`,
  `SUBSCRIPTIONS_OFFER_APPROVED`, `SUBSCRIPTIONS_TERMS_APPROVED`.

## Preços públicos

- Único preço público: Projeto Rei das Vendas, R$ 10.000 + R$ 700/mês
  (`data/oferta.ts`). Tráfego pago, social media e consultoria não têm
  preço publicado: diagnóstico e proposta por escrito. Preços sugeridos
  em documentos do Drive que não foram aprovados pelo dono não vão ao site.
