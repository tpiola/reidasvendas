import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

const mocks = vi.hoisted(() => ({
  validOrigin: vi.fn(),
  rateLimit: vi.fn(),
  serverConsent: vi.fn(),
  sendMetaConversion: vi.fn(),
  after: vi.fn(),
}));
vi.mock('../lib/server-events', () => ({
  ...mocks,
  cleanText: (value: unknown, max = 160) =>
    typeof value === 'string'
      ? value
          .replace(/[<>\x00-\x1f]/g, '')
          .trim()
          .slice(0, max)
      : '',
}));
vi.mock('next/server', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/server')>()),
  after: mocks.after,
}));
import { POST } from '../lib/api-lead';

const payload = {
  name: 'Pessoa Teste',
  email: 'pessoa@empresa.com.br',
  phone: '(16) 99999-0000',
  formType: 'lead-capture',
  contactConsent: true,
  website: '',
  eventId: '12345678-1234-1234-1234-123456789012',
  page: '/',
};
const request = (body: unknown) =>
  new NextRequest('https://www.reidasvendas.com.br/api/lead', {
    method: 'POST',
    headers: {
      origin: 'https://www.reidasvendas.com.br',
      'content-type': 'application/json',
    },
    body: JSON.stringify(body),
  });

beforeEach(() => {
  vi.clearAllMocks();
  mocks.validOrigin.mockReturnValue(true);
  mocks.rateLimit.mockResolvedValue('allowed');
  mocks.serverConsent.mockReturnValue({ analytics: false, marketing: false });
  vi.stubEnv('CRM_API_URL', 'https://crm.example.test/leads');
  vi.stubEnv('CRM_API_KEY', 'test-only');
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('lead-capture formType (home form, Frente B 2026-12-27)', () => {
  it('accepts name+email+phone without company/challenge and forwards email', async () => {
    const fetch = vi
      .fn()
      .mockResolvedValue(new Response('{"id":"lead-1"}', { status: 201 }));
    vi.stubGlobal('fetch', fetch);
    const response = await POST(request(payload));
    expect(response.status).toBe(200);
    const body = JSON.parse(fetch.mock.calls[0][1].body);
    expect(body.email).toBe('pessoa@empresa.com.br');
    expect(body.formType).toBe('lead-capture');
    expect(body.phone).toBe('5516999990000');
  });
  it('rejects lead-capture without a valid e-mail', async () => {
    const response = await POST(request({ ...payload, email: 'invalido' }));
    expect(response.status).toBe(422);
    expect((await response.json()).errors).toHaveProperty('email');
  });
  it('diagnostic contract still requires company and challenge', async () => {
    const diagnostic: Record<string, unknown> = { ...payload };
    delete diagnostic.formType;
    const response = await POST(request(diagnostic));
    expect(response.status).toBe(422);
    const errors = (await response.json()).errors;
    expect(errors).toHaveProperty('company');
    expect(errors).toHaveProperty('challenge');
  });
});
