import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Oferta única do Design System v1.0: R$ 10.000 + R$ 700/mês.
// Nenhum teste paga, cria cliente, envia mensagem ou registra lead real.
async function rejectOptionalCookies(page: Page) {
  const choice = page.getByRole('button', {
    name: 'Rejeitar opcionais',
    exact: true,
  });
  await choice.waitFor({ state: 'visible' });
  await choice.click();
  await expect(choice).toBeHidden();
}
async function expectNoRootOverflow(page: Page) {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
}
const OLD_PRICES =
  /R\$\s?(497|997|1\.997|1\.497|2\.497|3\.997)\b|Essencial|Escala\b|Oferta em validação|mensal equivalente/;

test('home shows the single offer, honest project note and WhatsApp in every CTA', async ({
  page,
}) => {
  await page.goto('/');
  await rejectOptionalCookies(page);
  const main = page.locator('main');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'A margem fica?',
  );
  await expect(page.locator('#oferta .rv-preco-valor')).toHaveAttribute(
    'aria-label',
    'R$ 10.000 + R$ 700/mês',
  );
  await expect(main).not.toContainText(OLD_PRICES);
  await expect(main).toContainText('Vendas para pessoas');
  await expect(main).not.toContainText('CRF/SP');
  await expect(main).toContainText('Não são casos de cliente');
  await expect(page.locator('#duvidas details').first()).toHaveAttribute(
    'open',
    '',
  );
  const ctas = page.locator('main .rv-btn-amarelo, main .rv-btn-preto');
  for (const href of await ctas.evaluateAll((items) =>
    items.map((item) => item.getAttribute('href')),
  ))
    expect(href).toMatch(/^(\/go\/whatsapp\?src=|\/diagnostico\?)/);
  await expect(
    page.getByRole('link', {
      name: 'Fazer o diagnóstico de 2 minutos',
    }).first(),
  ).toBeVisible();
  await expect(main).toContainText('(16) 99233-3344');
});

test('offer page lists what is and is not included, without old plans', async ({
  page,
}) => {
  await page.goto('/planos');
  await rejectOptionalCookies(page);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Um projeto. Uma mensalidade. Sem surpresa.',
  );
  const main = page.locator('main');
  await expect(main).toContainText('Na mensalidade');
  await expect(main).toContainText('Não inclui');
  await expect(main).toContainText('Promessa de vendas');
  await expect(main).not.toContainText(OLD_PRICES);
  await expect(
    page.getByRole('link', { name: 'Pedir proposta no WhatsApp', exact: true }),
  ).toHaveAttribute('href', '/go/whatsapp?src=planos');
  await expect(
    page.getByRole('button', { name: /pagar|assinar agora/i }),
  ).toHaveCount(0);
});

test('legacy plan links open the single offer message on WhatsApp', async ({
  request,
}) => {
  const response = await request.get(
    '/go/whatsapp?plano=profissional&ciclo=anual',
    { maxRedirects: 0 },
  );
  expect(response.status()).toBe(302);
  const target = new URL(response.headers().location);
  expect(target.searchParams.get('text')).toContain('R$ 10.000 + R$ 700/mês');
  expect(target.searchParams.get('text')).not.toContain('Profissional');
});

test('checkout endpoint unavailable returns 503 and never a fake success or payment URL', async ({
  request,
}) => {
  const response = await request.post('/api/checkout', {
    headers: { origin: 'https://www.reidasvendas.com.br' },
    data: {
      planId: 'profissional',
      cycle: 'annual',
      requestId: 'c1ff638f-08cb-4fd5-bd84-0b90ef0d75e4',
      termsAccepted: true,
      website: '',
    },
  });
  expect(response.status()).toBe(503);
  expect(response.headers()['cache-control']).toContain('no-store');
  const body = await response.json();
  expect(body.error).toBeTruthy();
  expect(body).not.toHaveProperty('url');
  expect(body).not.toHaveProperty('subscriptionId');
  expect(body.ok).not.toBe(true);
});

test('checkout review shows the single offer without confirming a purchase', async ({
  page,
}) => {
  for (const route of [
    '/checkout',
    '/checkout?plano=profissional&ciclo=anual',
  ]) {
    await page.goto(route);
    const main = page.locator('main');
    await expect(main).toContainText('R$ 10.000 + R$ 700/mês');
    await expect(main).toContainText('Este site não faz cobrança');
    await expect(main).not.toContainText(OLD_PRICES);
    await expect(
      page.getByRole('link', { name: 'Pedir proposta no WhatsApp' }),
    ).toHaveAttribute('href', /^\/go\/whatsapp/);
  }
});

test('customer entry and onboarding disclose limits and do not expose a fake private portal', async ({
  page,
}) => {
  await page.goto('/area-do-cliente?session_id=cs_test_fake');
  await expect(page.locator('main')).toContainText(
    'não disponibiliza um painel público com dados ou faturas de clientes',
  );
  await expect(
    page.locator(
      'main input[type="password"], main [data-customer-id], main table',
    ),
  ).toHaveCount(0);
  await expect(page.locator('main')).toContainText('verifica a titularidade');
  await page
    .getByRole('link', { name: /Ver checklist de implantação/ })
    .click();
  await expect(page).toHaveURL(/\/onboarding$/);
  await expect(page.locator('main')).toContainText(
    'Abrir esta página não confirma assinatura, pagamento',
  );
  await expect(page.locator('main')).toContainText(
    'Não envie senha, token ou cartão',
  );
  await expect(page.locator('main input, main textarea')).toHaveCount(0);
  const urls = await page
    .locator('main a[href]')
    .evaluateAll((elements) =>
      elements.map((element) => (element as HTMLAnchorElement).href),
    );
  for (const href of urls) {
    const query = new URL(href).searchParams;
    expect(
      [...query.keys()].some((key) =>
        /nome|name|email|phone|telefone|whatsapp|senha|password|token|cartao|card/i.test(
          key,
        ),
      ),
    ).toBe(false);
  }
});

test('deep-flow metadata has stable canonical paths and transactional pages remain noindex', async ({
  request,
}) => {
  for (const item of [
    { path: '/planos', route: '/planos', noindex: false },
    { path: '/diagnostico', route: '/diagnostico', noindex: false },
    {
      path: '/checkout?plano=profissional&ciclo=anual',
      route: '/checkout',
      noindex: true,
    },
    { path: '/area-do-cliente', route: '/area-do-cliente', noindex: true },
    { path: '/onboarding', route: '/onboarding', noindex: true },
  ]) {
    const response = await request.get(item.path);
    expect(response.status(), item.path).toBe(200);
    const html = await response.text();
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    expect(canonical).toBe(`https://www.reidasvendas.com.br${item.route}`);
    expect((html.match(/<h1(?:\s|>)/g) || []).length).toBe(1);
    const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1];
    expect(robots?.includes('noindex')).toBe(item.noindex);
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('https://www.reidasvendas.com.br/planos');
  for (const path of ['/checkout', '/area-do-cliente', '/onboarding'])
    expect(sitemap).not.toContain(path);
});

for (const width of [320, 390]) {
  test(`offer, checkout and home fit ${width}px with touchable CTAs`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/', '/planos', '/checkout', '/diagnostico']) {
      await page.goto(route);
      if (route === '/') await rejectOptionalCookies(page);
      await expectNoRootOverflow(page);
    }
    await page.goto('/');
    for (const cta of await page.locator('main .rv-btn').all())
      expect((await cta.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    await expect(page.locator('.rv-hero .rv-btn-extrato')).toBeInViewport();
  });
}

for (const route of ['/', '/planos', '/checkout']) {
  test(`offer accessibility baseline ${route}`, async ({ page }) => {
    await page.goto(route);
    await rejectOptionalCookies(page);
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      result.violations.map((item) => ({
        id: item.id,
        impact: item.impact,
        nodes: item.nodes.map((node) => node.target),
      })),
    ).toEqual([]);
  });
}
