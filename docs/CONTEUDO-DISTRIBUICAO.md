# Infraestrutura de conteúdo e distribuição — 19/12/2026

Pedido do dono (Thiago Piola) em 19/12/2026: ligar Instagram e Facebook a um
destino próprio no site, com produção em lote para uma pessoa só e medição
por taxas. Implementação local, **sem deploy, sem PR e sem publicação** —
aguarda aprovação do dono.

## Auditoria antes de codar (o que existia e foi reutilizado)

- **Stack:** Next.js 16 App Router, React 19, TypeScript strict, Tailwind 4 +
  CSS de componentes, pnpm. Deploy Vercel (`vercel.json`, região gru1).
- **Rotas existentes reutilizadas:** `/diagnostico` (formulário com LGPD e
  WhatsApp), `/blog` + artigos editoriais, `/produtos`, `/vendas-para-agentes`,
  `/go/whatsapp` (origem sanitizada), sitemap/robots dinâmicos.
- **Componentes/estilos:** identidade #FFD400/#0A0A0A/branco, Archivo Black +
  Archivo + Inter locais, cantos retos (`styles/rei.css`, `tokens.css`).
  Novo CSS isolado em `styles/conteudo.css`, importado só nas rotas novas.
- **Analytics:** consentimento default denied (`lib/consent.tsx`,
  `lib/tracking.ts`); GA4/Pixel só com IDs via env — seguem ausentes, eventos
  preparados e inertes. Nenhum ID inventado.
- **Git:** branch `main`, remote `origin` = tpiola/reidasvendas. A árvore já
  estava suja com o trabalho B2A não commitado (18 arquivos + `/vendas-para-agentes`);
  nada foi revertido nem sobrescrito. Por isso **não houve commit**: commitar
  misturaria o trabalho B2A de terceiros com este. Decisão do dono/parent.
- **Sem backend/auth/banco novos:** arquitetura local-first (abaixo).

## Arquitetura mínima (local-first)

- Público: rotas estáticas/dinâmicas leves, sem banco.
- Interno `/admin/conteudo`: protegido por **HTTP Basic Auth no `proxy.ts`**
  via `ADMIN_USER`/`ADMIN_PASSWORD`. Sem as variáveis em produção → **503**
  sem expor o painel. Em dev local sem variáveis → abre com aviso na tela.
- Dados do painel em **localStorage** do navegador, com exportação/importação
  **CSV** (pautas, métricas, experimentos, stories). Sementes editáveis no repo:
  `data/conteudo-pautas.ts` (12 pautas) e `data/conteudo-artigos.ts` (6 artigos).
- **Meta API:** nenhuma integração fingida. Padrão é entrada manual/CSV.
  API oficial só atrás de variáveis de ambiente e permissões reais futuras
  (`META_CAPI_*` já documentadas no `.env.example`), sem raspagem e sem
  automação contra os termos das plataformas. Agendamento nas plataformas
  continua manual onde não houver suporte oficial.

## Rotas criadas

| Rota | O que faz |
|---|---|
| `/comecar` | Link da bio: diagnóstico, conteúdo, WhatsApp; UTMs preservadas até o clique final (inclusive na mensagem do WhatsApp) |
| `/conteudo` | Central por pilar, busca interna, categorias, tempo de leitura, CTA diagnóstico |
| `/conteudo/[slug]` | Artigo com canonical, JSON-LD Article + FAQPage, OG image gerada (`next/og`), relacionados, CTA WhatsApp com UTM, alt obrigatório |
| `/diagnostico` | Ganhou o checklist interativo "Seu cliente te acha, confia e chama?" com resultado na tela, captura opcional com consentimento LGPD e envio do resultado pelo WhatsApp (sem fingir envio a servidor); formulário anterior preservado |
| `/admin/conteudo` | Pipeline (lista/calendário), gerador de pauta, legenda validada, UTM, modelos visuais 4:5 e 9:16 com zonas seguras, métricas por taxas 24h/72h/7d, experimentos, reaproveitamento, stories diários (`#stories`), CSV |

SEO técnico: sitemap com `/comecar`, `/conteudo` e artigos; `/admin/` fora do
sitemap e no `robots.txt`; links internos artigo ↔ serviço/diagnóstico;
nenhuma página fina em massa por cidade/nicho.

## Rotina semanal em lote (uma pessoa, blocos de 45 min)

1. **Bloco 1 — Pautas:** no pipeline, escolha as 3 da semana; ajuste gancho,
   roteiro sem câmera e cenas no gerador. Status → `roteiro`.
2. **Bloco 2 — Criativo:** monte carrossel/Reel usando os modelos visuais
   (zonas seguras); status → `criativo`. Marque o reaproveitamento por formato.
3. **Bloco 3 — Legenda + link:** preencha a legenda validada (o painel bloqueia
   agendar sem primeira linha buscável, palavra-chave, CTA, palavra de
   comentário, alt e máx. 5 hashtags), gere o link UTM da peça e cole na
   bio/Stories/descrição. Status → `agendado` (agendamento na plataforma é manual).
4. **Publicação (manual):** poste, responda comentários com a palavra de
   comentário e leve para `/comecar` ou `/diagnostico`.
5. **Medição (24h/72h/7d):** registre os números da plataforma no painel;
   compare por envios/alcance, salvamentos/alcance e curtidas/alcance na
   mesma idade. Status → `medido`. Experimento de gancho vai para o registro
   de experimentos, com decisão sua — sem conclusão automática.
6. **Backup:** exporte os CSVs ao fim da semana.

## Stories diários (sempre diferentes do feed)

Seção `#stories` do `/admin/conteudo`. Regra central: **o story nunca repete
a peça do feed**. Cada dia referencia uma pauta (mesmo tema), mas com ângulo
próprio de bastidor/interação — gancho, roteiro curto tela a tela e uma
interação (enquete ou pergunta) escritos para o story, não copiados do post.

- **Gerar o plano:** escolha a data de início e clique em “Gerar plano da
  semana a partir das pautas”. Saem 7 dias com formatos rotacionando
  (bastidor, enquete, diagnóstico rápido, prova de processo,
  pergunta-resposta, CTA WhatsApp), pautas ciclando na ordem do pipeline e
  destino alternando entre `/blog`, `/diagnostico` e WhatsApp, sempre com
  UTM `utm_source=instagram&utm_medium=stories` e
  `utm_campaign=stories_AAAA_MM_DD_formato`. Gerar de novo substitui só os
  dias do novo plano; o histórico medido de outras datas fica.
- **Editar:** formato, status (`ideia → roteiro → pronto → publicado →
  medido`), destino, gancho, roteiro, interação e campanha são editáveis por
  dia. O link final do destino aparece pronto para colar no story.
- **Rotina diária (manual):** revise o story do dia no bloco de produção,
  publique manualmente na plataforma (sem automação), responda as respostas
  e, no dia seguinte, digite os indicadores que a plataforma mostra:
  visualizações, respostas, cliques, saídas e conversas. Status → `medido`.
- **Backup:** exporte/importe `stories.csv` na seção de dados, junto aos
  demais CSVs. Tudo continua em localStorage; nada sai do navegador sem
  ação explícita.

### Regra de decisão por taxas (sugestão, não conclusão)

O painel calcula respostas/visualizações, cliques/visualizações,
conversas/respostas e saídas/visualizações (denominador zero = 0) e compara
cada taxa com a **mediana do próprio histórico medido** (outros stories com
visualizações). Sem visualizações no story ou com menos de 3 stories medidos
no histórico, a sugestão é **aguardar dados** — não há base para comparar.

| Situação vs. mediana própria | Sugestão |
|---|---|
| Respostas, cliques e conversas/respostas na mediana ou acima, saídas sem passar da mediana | Repetir o formato |
| Cliques ok e respostas fracas, ou respostas ok e conversas/respostas fraco | Trocar a interação (enquete/pergunta é o elo fraco) |
| Respostas e/ou cliques abaixo, sem saída extrema | Ajustar o gancho (primeira tela) |
| Respostas e cliques abaixo e saídas acima de 1,5× a mediana | Aposentar este ângulo |

É sugestão com critério declarado na tela, sem promessa de viralização e sem
conclusão automática definitiva: contexto do dia (horário, feriado, tema)
pode explicar um desvio, e a decisão final é do dono.

## O que ficou manual (de propósito)

- Publicar/agendar no Instagram e Facebook; responder comentários e DMs.
- Coletar métricas nas plataformas e registrar (ou importar CSV).
- Definir `ADMIN_USER`/`ADMIN_PASSWORD` na Vercel e os IDs GA4/Pixel.
- Trocar o link da bio para `/comecar` com UTM (ex.:
  `?utm_source=instagram&utm_medium=bio&utm_campaign=conteudo`).

## Decisões que precisam da aprovação do dono

1. Definir `ADMIN_USER`/`ADMIN_PASSWORD` na Vercel (senão `/admin` fica 503).
2. IDs GA4/Pixel (site segue sem medir sem eles).
3. Abrir PR e fazer deploy desta entrega junto com o trabalho B2A já na árvore.
4. Preços de tráfego/social/consultoria seguem sem publicação (só a oferta
   oficial R$ 10.000 + R$ 700/mês onde já estava).
