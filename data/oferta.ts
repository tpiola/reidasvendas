/**
 * Oferta única da Rei das Vendas — definida pelo dono no Design System v1.0 (06/12/2026).
 * Substitui os planos Essencial/Profissional/Escala, que não devem mais aparecer no site.
 * Fonte única para home, /planos, /checkout, schema e llms.txt.
 */
export const WHATSAPP_DISPLAY = '(16) 99233-3344';
export const WHATSAPP_TEL = '+5516992333344';

export const oferta = {
  nome: 'Projeto Rei das Vendas',
  projeto: 10000,
  mensalidade: 700,
  /** Formato obrigatório do Design System, seção 5.4. */
  rotulo: 'R$ 10.000 + R$ 700/mês',
  projetoInclui: [
    'Site profissional feito para o seu negócio',
    'Textos diretos, escritos e revisados com você',
    'WhatsApp a um toque, em todas as páginas',
    'Base de SEO local: Google, Maps e dados estruturados',
    'Pensado no celular primeiro',
  ],
  mensalidadeInclui: [
    'Site no ar, revisado e atualizado',
    'Ajustes pequenos de texto, foto e informação',
    'Relatório mensal do que foi feito',
    'Atendimento pelo WhatsApp',
  ],
  naoInclui: [
    'Verba e gestão de anúncios',
    'Redes sociais, fotos e vídeos',
    'Loja virtual, aplicativo ou sistema',
    'Promessa de vendas, contatos ou posição no Google',
  ],
  condicoes:
    'Escopo, prazo e condições vêm por escrito na proposta, antes de começar.',
} as const;

export const thiago = {
  nome: 'Thiago Piola',
  cargo: 'Farmacêutico e fundador da Rei das Vendas',
  crf: 'CRF/SP 58.519',
  cidade: 'Franca/SP',
  anosDeBalcao: 12,
  reconhecimento: 'Finalista do Farmacêutico Notável RD Saúde 2025',
  /**
   * Caminho da foto real em /public. Fica null até o Thiago enviar a foto:
   * o site não usa imagem genérica, gerada ou de banco no lugar dele.
   */
  foto: null as string | null,
} as const;

export const passos = [
  {
    numero: '01',
    titulo: 'Conversa',
    texto: 'Você conta como vende hoje. Eu escuto antes de indicar.',
  },
  {
    numero: '02',
    titulo: 'Projeto',
    texto: 'Proposta por escrito, site construído e aprovado com você.',
  },
  {
    numero: '03',
    titulo: 'No ar vendendo',
    texto: 'Site publicado, WhatsApp funcionando e cuidado todo mês.',
  },
] as const;

export const duvidas = [
  {
    pergunta: 'Quanto custa?',
    resposta:
      'R$ 10.000 pelo projeto e R$ 700 por mês para manter o site no ar e cuidado. Um preço só, sem plano escondido.',
  },
  {
    pergunta: 'O que a mensalidade cobre?',
    resposta:
      'Site no ar, revisão, ajustes pequenos de texto, foto e informação, relatório mensal e atendimento pelo WhatsApp. Coisa nova e maior entra em proposta separada.',
  },
  {
    pergunta: 'Vocês garantem vendas ou primeiro lugar no Google?',
    resposta:
      'Não. Ninguém sério garante. O que eu entrego é um site bem feito, fácil de achar e com o contato a um toque.',
  },
  {
    pergunta: 'Já tenho site. Preciso começar do zero?',
    resposta:
      'Não necessariamente. Primeiro vejo o que dá para aproveitar. Só refaço o que tiver motivo claro.',
  },
  {
    pergunta: 'O domínio fica no meu nome?',
    resposta:
      'Fica. O domínio é do seu negócio. Acesso, prazo e cancelamento ficam por escrito antes de começar.',
  },
  {
    pergunta: 'Atende só Franca?',
    resposta:
      'O foco é o comércio local de Franca e região. Negócios de outras cidades também são atendidos à distância.',
  },
] as const;

/** Demonstrações com negócios reais de Franca (Design System, seção 6.4).
 * Cada item precisa de dados conferidos no Google antes de entrar aqui.
 * Nunca inventar nome, nota, avaliações ou endereço. */
export type Demonstracao = {
  id: string;
  nome: string;
  segmento: string;
  endereco: string;
  notaGoogle: number;
  avaliacoesGoogle: number;
  url: string;
  imagem?: string;
};
export const demonstracoes: Demonstracao[] = [];

export function brl(valor: number): string {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  });
}
