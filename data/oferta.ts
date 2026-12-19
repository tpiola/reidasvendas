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
  /**
   * Caminho da foto real em /public. Fica null até o Thiago enviar a foto:
   * o site não usa imagem genérica, gerada ou de banco no lugar dele.
   */
  foto: null as string | null,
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
      'Monitoramento mensal de como as IAs enxergam seu negócio, correções de dados e conteúdo, site no ar e revisado, ajustes pequenos, relatório mensal e atendimento pelo WhatsApp. Não é só manutenção: é acompanhamento comercial. Coisa nova e maior entra em proposta separada.',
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
    pergunta: 'A IA vai substituir minha equipe?',
    resposta:
      'Não é esse o projeto. A automação cuida do repetitivo e do fora de horário; sua equipe fica com atendimento e venda, que é onde gente faz diferença. Quem decide quadro é você, com número na mão — meu trabalho é dar processo e medição para essa decisão ser boa.',
  },
  {
    pergunta: 'R$ 10.000 não é caro?',
    resposta:
      'É o preço de um projeto com escopo e condições por escrito: site, ficha comercial estruturada, auditoria de visibilidade, Google/Maps consistentes e WhatsApp por serviço — mais monitoramento mensal com placar por R$ 700/mês. Não é site de prateleira nem promessa de venda: se no diagnóstico eu concluir que o seu caso não precisa disso agora, digo antes de você gastar. Prazo e forma de pagamento são confirmados na conversa e registrados na proposta, antes de qualquer compromisso.',
  },
  {
    pergunta: 'Não tenho tempo para acompanhar projeto.',
    resposta:
      'O diagnóstico é uma conversa inicial, sem compromisso. Depois, você aprova escopo e o site antes de ir ao ar; o resto é execução minha e relatório mensal. Tempo de dono é o recurso mais caro da empresa — o processo foi desenhado para gastar pouco dele.',
  },
  {
    pergunta: 'Já tenho Instagram. Preciso de site?',
    resposta:
      'O Instagram descobre e conversa. O que ele não faz é responder busca no Google, guardar preço, horário e condições num endereço seu, nem ser lido com consistência por um agente de IA. Não é trocar o Instagram: é dar a ele um destino próprio.',
  },
  {
    pergunta: 'O diagnóstico é pago?',
    resposta:
      'A conversa inicial e o checklist são sem compromisso. O diagnóstico é apresentado antes de qualquer proposta, e as condições de uma auditoria profissional são confirmadas na conversa. Nada é cobrado sem escopo aprovado por escrito.',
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
