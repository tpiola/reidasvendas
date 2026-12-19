import { NextResponse, type NextRequest } from 'next/server';

const productionHosts = new Set([
  'reidasvendas.com.br',
  'www.reidasvendas.com.br',
]);

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/**
 * /admin protegido de verdade: HTTP Basic Auth via ADMIN_USER/ADMIN_PASSWORD.
 * Sem as variáveis em produção, responde 503 sem expor o painel.
 * Em dev local sem variáveis, permite com aviso na própria tela do admin.
 */
function adminGate(request: NextRequest): NextResponse | null {
  if (!request.nextUrl.pathname.startsWith('/admin')) return null;
  const user = process.env.ADMIN_USER;
  const password = process.env.ADMIN_PASSWORD;
  if (!user || !password) {
    if (process.env.NODE_ENV === 'production') {
      return new NextResponse(
        '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Admin não configurado</title></head><body><h1>Área interna não configurada</h1><p>Defina ADMIN_USER e ADMIN_PASSWORD nas variáveis de ambiente da Vercel para liberar o painel. Nenhum dado é exibido sem essa configuração.</p></body></html>',
        {
          status: 503,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'X-Robots-Tag': 'noindex, nofollow',
            'Cache-Control': 'private, no-store',
          },
        },
      );
    }
    return null; // dev local: aviso visível na tela do admin
  }
  const header = request.headers.get('authorization') || '';
  const [scheme, encoded] = header.split(' ');
  let ok = false;
  if (scheme === 'Basic' && encoded) {
    try {
      const decoded = atob(encoded);
      const sep = decoded.indexOf(':');
      ok =
        sep > 0 &&
        safeEqual(decoded.slice(0, sep), user) &&
        safeEqual(decoded.slice(sep + 1), password);
    } catch {
      ok = false;
    }
  }
  if (!ok) {
    return new NextResponse('Autenticação necessária.', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Rei das Vendas Admin", charset="UTF-8"',
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'private, no-store',
      },
    });
  }
  return null;
}

/** Next 16: proxy replaces middleware.ts and uses Node.js. No session or PII processing here. */
export function proxy(request: NextRequest) {
  const gate = adminGate(request);
  if (gate) return gate;
  const url = request.nextUrl.clone();
  const host = url.hostname.toLowerCase();
  if (productionHosts.has(host)) {
    const forwardedProtocol = request.headers
      .get('x-forwarded-proto')
      ?.split(',')[0]
      ?.trim();
    const effectiveProtocol =
      forwardedProtocol ?? url.protocol.replace(':', '');
    if (host !== 'www.reidasvendas.com.br' || effectiveProtocol === 'http') {
      url.protocol = 'https:';
      url.hostname = 'www.reidasvendas.com.br';
      url.port = '';
      return NextResponse.redirect(url, 308);
    }
  }
  const response = NextResponse.next();
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  if (process.env.VERCEL_ENV === 'preview') {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  }
  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|logo/|icons/|og/|fonts/).*)',
  ],
};
