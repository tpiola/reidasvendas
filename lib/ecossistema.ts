/**
 * Ecossistema Rei das Vendas — fonte única dos canais.
 * Mesma marca, mesma linguagem e mesma paleta em site e redes.
 * X @reidasvendasdigital: configuração em andamento em outra frente;
 * o link aponta para o perfil e depende de confirmação de Thiago.
 * Facebook: Página Rei das Vendas (username legado ainda em troca).
 */
export const ECOSSISTEMA = [
  {
    nome: 'Instagram',
    rotulo: '@reidasvendasdigital',
    href: 'https://www.instagram.com/reidasvendasdigital/',
  },
  {
    nome: 'Facebook',
    rotulo: 'Página Rei das Vendas',
    href: 'https://www.facebook.com/oficialtendenciamasculina',
  },
  {
    nome: 'X',
    rotulo: '@reidasvendasdigital',
    href: 'https://x.com/reidasvendasdigital',
  },
  {
    nome: 'Site',
    rotulo: 'reidasvendas.com.br',
    href: 'https://www.reidasvendas.com.br/',
  },
] as const;

export const WHATSAPP_NUMERO = '5516992333344';

/** Link direto de WhatsApp com mensagem por origem do clique. */
export function whatsappDireto(origem: string, assunto?: string): string {
  const texto =
    assunto ??
    `Olá! Vim pelo site Rei das Vendas (${origem}) e quero conversar sobre o meu negócio.`;
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
}
