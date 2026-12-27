# Rei das Vendas

Site institucional e comercial da Rei das Vendas — presença comercial para negócios locais de Franca/SP serem achados, entendidos e chamados por pessoas e por agentes de IA. Tese da marca: **vendas para pessoas, preparado para agentes (B2A)**.

Produção: [reidasvendas.com.br](https://reidasvendas.com.br)

## Oferta pública

Uma oferta só, definida em `data/oferta.ts` (fonte única de preço):

- Projeto do site: **R$ 10.000** (pagamento único)
- Monitoramento e cuidado: **R$ 700/mês**

Tráfego pago, social media e consultoria não têm preço publicado: escopo e valor saem de diagnóstico e proposta por escrito. O site não realiza cobrança — a contratação começa pela proposta aprovada; pagamento por Mercado Pago ou Pix. Sem promessa de vendas, de posição no Google ou de recomendação por IA, em nenhuma página.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | Next.js 16.4.6 (App Router, RSC) |
| UI | React 19.3.1, TypeScript 5.9.3 (strict) |
| Estilos | CSS próprio em `styles/` + Tailwind CSS 4 (utilitários pontuais) |
| Testes | Vitest 4 (unitários), Playwright 1.64 (e2e + acessibilidade com axe) |
| Qualidade | ESLint 9, Prettier 3, Lighthouse CI |
| Pacotes | pnpm 11.25.0 |
| Deploy | Vercel (região `gru1`), projeto `reidasvendas` |

## Como rodar

Pré-requisitos: Node.js compatível com o Next 16 e pnpm 11.

```sh
pnpm install --frozen-lockfile
pnpm dev        # desenvolvimento em http://localhost:3000
```

Comandos de verificação (os mesmos do CI `quality`):

```sh
pnpm check      # tsc --noEmit
pnpm lint       # eslint
pnpm test       # vitest run
pnpm build      # next build
pnpm e2e        # playwright test
pnpm budget     # orçamento de performance (scripts/check-performance-budget.mjs)
pnpm readiness  # checagem de prontidão sem imprimir secrets
```

Variáveis de ambiente: copie `.env.example` e preencha apenas o que for ativar. Nunca versione secrets. Sem `CRM_API_URL`/`CRM_API_KEY`, o `POST /api/lead` responde 503 e os formulários caem para o WhatsApp — comportamento esperado, não erro. Sem `ADMIN_USER`/`ADMIN_PASSWORD`, a área `/admin/conteudo` responde 503 de propósito.

## Estrutura

```text
app/          rotas (home, diagnóstico, planos, blog, projetos por nicho,
              vendas-para-agentes, comecar, privacidade, termos, área do cliente),
              APIs (lead, pagamentos legado) e sitemap/robots
components/   shell, navegação, formulários (lead, diagnóstico, orçamento) e módulos
data/         oferta, produtos, projetos e conteúdo — dados tipados, sem CMS
lib/          consentimento/LGPD, tracking, WhatsApp, telefone BR, API de lead
styles/       CSS da marca (rei.css, revamp.css, conteudo.css) e tokens
public/       fontes, imagens, llms.txt e ativos estáticos
tests/        unitários (Vitest) e e2e/acessibilidade (Playwright)
scripts/      readiness e orçamento de performance
docs/         estado atual, estratégia, deploy e evidências
proxy.ts      middleware: domínio/HTTPS e noindex de preview
```

## Padrão visual

Regido pelo DESIGN.md da marca e pelo Módulo 02: preto `#0A0A0A`, branco/off-white, amarelo `#FFD400` apenas como acento e CTA; Archivo Black nos títulos e Inter no texto; sem degradê, sem glassmorphism genérico, sem emoji como ícone. Motion só com CSS nativo (`transform`/`opacity`, `prefers-reduced-motion` respeitado). Gates: Lighthouse mobile ≥ 90, LCP ≤ 2,5s, CLS ≤ 0,1.

## Conteúdo e prova

- Nenhum cliente, depoimento, case ou número de resultado inventado.
- Projetos próprios e demonstrações por nicho são rotulados como demonstração nas páginas.
- Demonstração nunca é apresentada como caso de cliente.

## Deploy

Push na `main` publica em produção via integração GitHub → Vercel. Toda mudança entra por pull request com o CI `quality` verde e preview da Vercel revisado antes do merge. Apex `reidasvendas.com.br` é o domínio de produção.

## Documentação

- `docs/ESTADO-ATUAL.md` — estado vigente do site e do ecossistema
- `docs/CONFIGURACOES.md` — configurações, pendências de ativação e preço público
- `docs/DEPLOY.md` — deploy e checklist
- `docs/PRIVACIDADE-MENSURACAO.md` — consentimento e mensuração
- `AGENTS.md` — regras de trabalho neste repositório
