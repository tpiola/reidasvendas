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
    'Site premium legível por pessoas e por agentes de IA',
    'Ficha comercial estruturada: serviços, preços, área e condições claros',
    'Auditoria inicial de visibilidade em IA e nas buscas locais',
    'Google, Maps e dados estruturados consistentes em todos os canais',
    'WhatsApp a um toque, com mensagem certa para cada serviço',
  ],
  mensalidadeInclui: [
    'Monitoramento mensal de visibilidade em IA, com placar simples',
    'Correções de dados e conteúdo quando o agente entende errado',
    'Site no ar, revisado e atualizado, com ajustes pequenos',
    'Relatório mensal de conversas, avaliações e correções',
    'Atendimento pelo WhatsApp',
  ],
  naoInclui: [
    'Verba e gestão de anúncios',
    'Redes sociais, fotos e vídeos',
    'Loja virtual, aplicativo ou sistema',
    'Promessa de vendas, posição no Google ou recomendação por IA',
  ],
  condicoes:
    'Escopo, prazo e condições vêm por escrito na proposta, antes de começar.',
} as const;

export const thiago = {
  nome: 'Thiago Piola',
  cargo: 'Fundador da Rei das Vendas — vendas e Business-to-Agent',
  crf: 'CRF/SP 58.519',
  cidade: 'Franca/SP',
  anosDeBalcao: 12,
  reconhecimento: 'Finalista do Farmacêutico Notável RD Saúde 2025',
} as const;

export const passos = [
  {
    numero: '01',
    titulo: 'Diagnóstico',
    texto:
      'Você conta como vende hoje e eu audito como pessoas e agentes enxergam seu negócio.',
  },
  {
    numero: '02',
    titulo: 'Projeto',
    texto:
      'Proposta por escrito, site construído para convencer pessoas e ser lido por agentes, aprovado com você.',
  },
  {
    numero: '03',
    titulo: 'No ar e monitorado',
    texto:
      'Site publicado, WhatsApp funcionando e monitoramento mensal de visibilidade em IA.',
  },
] as const;

export const duvidas = [
  {
    pergunta: 'Quanto custa?',
    resposta:
      'R$ 10.000 pelo projeto e R$ 700 por mês de monitoramento, correções e cuidado. Um preço só, sem plano escondido.',
  },
  {
    pergunta: 'O que a mensalidade cobre?',
    resposta:
      'Monitoramento mensal de como as IAs enxergam seu negócio, correções de dados e conteúdo, site no ar e revisado, ajustes pequenos, relatório mensal e atendimento pelo WhatsApp. Não é só manutenção: é vigilância comercial. Coisa nova e maior entra em proposta separada.',
  },
  {
    pergunta: 'O que é vender para agentes (B2A)?',
    resposta:
      'É preparar seu negócio para ser encontrado, entendido e comparado também pelos agentes de IA que pesquisam e montam a lista curta para o cliente. Pessoa decide; agente filtra antes. Seu site precisa convencer os dois.',
  },
  {
    pergunta: 'A IA vai recomendar meu negócio?',
    resposta:
      'Ninguém controla isso e recomendação não se compra. O que eu entrego é legibilidade: dados claros, oferta comparável, prova honesta e monitoramento mensal do que as IAs dizem sobre você, corrigindo o que estiver errado.',
  },
  {
    pergunta: 'Vocês garantem vendas ou primeiro lugar no Google?',
    resposta:
      'Não. Ninguém sério garante. O que eu entrego é um negócio fácil de achar, fácil de entender e com o contato a um toque — para pessoas e para agentes.',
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
    pergunta: 'Por que não um site bem mais barato?',
    resposta:
      'Site barato costuma entregar página bonita e parar aí: sem ficha comparável, sem consistência com Google e perfis, sem monitoramento do que as IAs dizem. Aqui o preço cobre projeto, legibilidade para pessoas e agentes e vigilância mensal — com escopo e não-inclui por escrito antes de começar. Se o diagnóstico mostrar que você não precisa disso agora, eu digo.',
  },
  {
    pergunta: 'O diagnóstico de 2 minutos é pago?',
    resposta:
      'Não. O checklist é gratuito, sem cadastro para ver o resultado, e nada é enviado a servidor. Você só leva o resultado para o WhatsApp se quiser, revisando a mensagem antes. Auditoria profissional aprofundada só existe dentro de proposta aprovada.',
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
