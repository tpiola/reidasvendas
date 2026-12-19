/**
 * Modelos de site por nicho — fonte: playbooks do Canivete Suíço
 * (Google Drive do Thiago, pasta "14 Playbooks por Nicho", lidos em 16/12/2026)
 * e o playbook "06-Sites Premium".
 *
 * Honestidade: as demonstrações citadas são projetos de demonstração montados
 * com negócios reais de Franca. Não são clientes, não são casos e não trazem
 * resultado prometido. Nicho sem demonstração pública diz isso na página.
 */
export type ProjetoNicho = {
  id: string;
  nicho: string;
  /** O problema de quem procura esse negócio. */
  dor: string;
  /** O que o site desse nicho entrega (páginas e estrutura do playbook). */
  entrega: string[];
  /** Buscas locais que a página mira (SEO local do playbook). */
  buscas: string;
  /** Demonstrações já construídas nesse nicho; vazio = ainda sem demonstração. */
  demonstracoes: string[];
};

export const projetosPorNicho: ProjetoNicho[] = [
  {
    id: 'farmacia-e-drogaria',
    nicho: 'Farmácia e drogaria',
    dor: 'Quem procura quer retirada rápida, tirar dúvida com o farmacêutico e entrega no bairro, sem esperar resposta.',
    entrega: [
      'Página “Fale com o farmacêutico” com WhatsApp a um toque',
      'Entrega por bairro, com áreas e horários claros',
      'Serviços farmacêuticos: aferição, testes e vacinas',
      'Programas de laboratório e dermocosméticos em destaque',
    ],
    buscas:
      'farmácia perto de mim, farmácia aberta agora, entrega de remédio em Franca',
    demonstracoes: ['Demonstração para farmácia e drogaria'],
  },
  {
    id: 'odontologia',
    nicho: 'Odontologia',
    dor: 'Medo de dor, dúvida de preço e urgência fazem o paciente adiar. O site precisa responder antes da ligação.',
    entrega: [
      'Uma página por tratamento: implante, clareamento, ortodontia, canal',
      'Canal de urgência visível em todas as páginas',
      'Planos e convênios atendidos, sem letra miúda',
      'Equipe apresentada com CRO',
    ],
    buscas: 'dentista em Franca, implante dentário, dentista de urgência',
    demonstracoes: ['Demonstração para odontologia'],
  },
  {
    id: 'estetica-e-harmonizacao',
    nicho: 'Estética e harmonização',
    dor: 'Desconfiança sobre resultado, preço e quem aplica. Credibilidade decide antes do preço.',
    entrega: [
      'Protocolos explicados em linguagem simples',
      'Página de avaliação com agendamento pelo WhatsApp',
      'Quem aplica, com formação e registro visíveis',
      'Pacotes apresentados com condições claras',
    ],
    buscas: 'limpeza de pele em Franca, harmonização facial, depilação a laser',
    demonstracoes: ['Demonstração para estética'],
  },
  {
    id: 'academia-e-studio',
    nicho: 'Academia e studio',
    dor: 'A pessoa quer saber horário, plano e se pode experimentar antes de se comprometer.',
    entrega: [
      'Planos com valores e condições de cancelamento claros',
      'Grade de horários atualizada',
      'Agendamento de aula experimental em um toque',
      'Professores apresentados por modalidade',
    ],
    buscas: 'academia perto de mim, pilates em Franca, crossfit em Franca',
    demonstracoes: ['Demonstração para academia'],
  },
  {
    id: 'pet-shop-e-veterinaria',
    nicho: 'Pet shop e veterinária',
    dor: 'Confiança no cuidado, busca e entrega do pet e socorro rápido numa emergência.',
    entrega: [
      'Banho e tosa com agendamento online',
      'Busca e entrega por bairro atendido',
      'Veterinário com horários e canal de emergência',
      'Clube ou plano de saúde pet explicado',
    ],
    buscas:
      'pet shop em Franca, banho e tosa perto de mim, veterinário em Franca',
    demonstracoes: ['Demonstração para pet shop'],
  },
  {
    id: 'restaurante-e-delivery',
    nicho: 'Restaurante e delivery',
    dor: 'Comissão de marketplace come a margem e o cliente de recompra se perde no aplicativo dos outros.',
    entrega: [
      'Cardápio rápido, pensado no celular',
      'Pedido direto pelo WhatsApp, sem comissão de marketplace',
      'Horários de funcionamento e de entrega claros',
      'Página de eventos e encomendas',
    ],
    buscas: 'restaurante em Franca, pizzaria aberta agora, marmitex em Franca',
    demonstracoes: ['Demonstração para restaurante e delivery'],
  },
  {
    id: 'dedetizadora',
    nicho: 'Dedetizadora e controle de pragas',
    dor: 'Urgência, dúvida sobre garantia e, para empresas, o laudo que a vigilância sanitária pede.',
    entrega: [
      'Uma página por praga: barata, cupim, rato, escorpião',
      'Cidades atendidas com página própria',
      'Área para empresas e condomínios, com laudo',
      'Licença sanitária e responsável técnico visíveis',
    ],
    buscas:
      'dedetização em Franca, controle de cupim, desratização para empresa',
    demonstracoes: [],
  },
  {
    id: 'oficina-mecanica-e-auto',
    nicho: 'Oficina mecânica e auto',
    dor: 'Desconfiança de preço. Quem mostra o diagnóstico antes do orçamento ganha a confiança.',
    entrega: [
      'Serviços por sistema: freio, suspensão, revisão',
      'Orçamento com foto e vídeo do diagnóstico',
      'Garantia do serviço por escrito',
      'Agendamento de revisão com lembrete',
    ],
    buscas: 'mecânico em Franca, troca de óleo perto de mim, revisão de carro',
    demonstracoes: ['Demonstração para oficina mecânica'],
  },
  {
    id: 'advocacia',
    nicho: 'Advocacia',
    dor: 'Captação direta é proibida. Autoridade se constrói com conteúdo informativo que responde a dúvida real.',
    entrega: [
      'Áreas de atuação em páginas informativas',
      'Artigos e guias que respondem buscas reais',
      'Contato direto e discreto',
      'Conteúdo dentro do Provimento OAB 205/2021, sem mercantilização',
    ],
    buscas: 'advogado trabalhista em Franca, advogado previdenciário em Franca',
    demonstracoes: ['Demonstração para advocacia'],
  },
  {
    id: 'contabilidade',
    nicho: 'Contabilidade',
    dor: 'Quem troca de contador ou abre empresa quer resposta rápida e preço sem surpresa.',
    entrega: [
      'Página de abertura de empresa e MEI',
      'Páginas por perfil: MEI, Simples, médicos',
      'Calculadoras úteis para quem está decidindo',
      'Conteúdo dentro das normas do CFC para publicidade',
    ],
    buscas:
      'contador em Franca, abrir empresa em Franca, contabilidade para médicos',
    demonstracoes: ['Demonstração para contabilidade'],
  },
  {
    id: 'imobiliaria-e-corretor',
    nicho: 'Imobiliária e corretor',
    dor: 'Estoque de imóveis parado e visita que não acontece. O site precisa girar o estoque por bairro.',
    entrega: [
      'Busca de imóveis por bairro, preço e tipo',
      'Páginas de bairro com dados reais da região',
      'Captação de imóveis para vender ou alugar',
      'CRECI visível, dentro das normas do COFECI',
    ],
    buscas: 'casas à venda em Franca, apartamento para alugar em Franca',
    demonstracoes: ['Demonstração para imobiliária'],
  },
  {
    id: 'salao-de-beleza-e-barbearia',
    nicho: 'Salão de beleza e barbearia',
    dor: 'Agenda cheia num dia e vazia no outro, falta sem aviso e cliente que não volta.',
    entrega: [
      'Serviços e profissionais apresentados',
      'Agenda online com lembrete para reduzir falta',
      'Plano mensal para fidelizar',
      'Preços claros, sem surpresa no caixa',
    ],
    buscas: 'barbearia perto de mim, salão em Franca, manicure em Franca',
    demonstracoes: [],
  },
];
