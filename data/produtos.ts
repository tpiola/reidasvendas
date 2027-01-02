/**
 * Os 4 produtos da Rei das Vendas, nomeados pelo dono em 16/12/2026:
 * sites, tráfego pago, social media e consultoria, vendidos com mensalidade.
 *
 * Preço: só o site tem preço público aprovado (data/oferta.ts).
 * Tráfego, social media e consultoria não têm preço publicado: o caminho é
 * diagnóstico e proposta por escrito. Nada aqui promete resultado garantido.
 */
export type Produto = {
  slug: string;
  nome: string;
  chamada: string;
  problema: string;
  custoDeEsperar: string;
  entrega: string[];
  comoFunciona: { titulo: string; texto: string }[];
  paraQuem: string[];
  naoPromete: string;
  faq: { pergunta: string; resposta: string }[];
  /** Só o site mostra a oferta oficial; os demais usam diagnóstico. */
  mostrarOferta: boolean;
};

export const produtos: Produto[] = [
  {
    slug: 'sites',
    nome: 'Sites',
    chamada: 'O vendedor que trabalha quando você dorme.',
    problema:
      'O cliente procura no Google, não acha seu negócio ou acha uma página fraca, e chama o concorrente. Instagram sozinho não responde busca, não mostra endereço com rota e não passa o mesmo peso de um site próprio.',
    custoDeEsperar:
      'Cada busca sem resposta é um cliente que já estava pronto para comprar e foi para outro. Invisível na busca, seu negócio depende só de indicação e de quem passa na porta.',
    entrega: [
      'Site premium feito para o seu nicho, legível por pessoas e agentes de IA',
      'Ficha comercial estruturada: serviços, preços, área e condições claros',
      'Auditoria de visibilidade em IA e nas buscas locais',
      'Google, Maps e dados estruturados consistentes em todos os canais',
      'WhatsApp a um toque, com mensagem certa para cada serviço',
      'Monitoramento mensal de visibilidade em IA, com relatório e correções',
    ],
    comoFunciona: [
      {
        titulo: 'Conversa e diagnóstico',
        texto:
          'Você conta como vende hoje. Eu escuto antes de indicar, como no balcão.',
      },
      {
        titulo: 'Projeto e aprovação',
        texto:
          'Proposta por escrito, site construído no modelo do seu nicho e aprovado com você antes de ir ao ar.',
      },
      {
        titulo: 'No ar e cuidado todo mês',
        texto:
          'Site publicado, WhatsApp funcionando, ajustes pequenos e relatório mensal do que foi feito.',
      },
    ],
    paraQuem: [
      'Negócio local que vive de cliente da própria cidade',
      'Quem só tem Instagram e perde busca no Google',
      'Quem tem site antigo, lento ou que não gera conversa',
    ],
    naoPromete:
      'Não prometo primeiro lugar no Google nem venda garantida. Entrego um site bem feito, fácil de achar e com o contato a um toque.',
    faq: [
      {
        pergunta: 'Quanto custa o site?',
        resposta:
          'R$ 10.000 pelo projeto e R$ 700 por mês de monitoramento de visibilidade em IA, correções e cuidado. Um preço só, sem plano escondido.',
      },
      {
        pergunta: 'O domínio fica no meu nome?',
        resposta:
          'Fica. O domínio é do seu negócio, e acesso, prazo e cancelamento vêm por escrito antes de começar.',
      },
      {
        pergunta: 'Já tenho site. Preciso começar do zero?',
        resposta:
          'Não necessariamente. Primeiro vejo o que dá para aproveitar. Só refaço o que tiver motivo claro.',
      },
    ],
    mostrarOferta: true,
  },
  {
    slug: 'trafego-pago',
    nome: 'Tráfego pago',
    chamada: 'Anúncio para quem já está procurando o que você vende.',
    problema:
      'Impulsionar post no escuro queima verba. Sem página de destino, sem medir conversa e sem mirar a busca certa, o anúncio vira gasto, não cliente.',
    custoDeEsperar:
      'Enquanto seu negócio não aparece, o concorrente aparece na busca e no feed do seu bairro todos os dias. Atenção local é disputada; quem não entra, não é lembrado.',
    entrega: [
      'Campanhas no Google e nas redes sociais mirando sua cidade e seu nicho',
      'Página de destino preparada para transformar clique em conversa no WhatsApp',
      'Medição de conversa iniciada, não só de clique',
      'Ajuste contínuo de público, texto e verba com relatório claro',
      'Verba de mídia separada e explícita na proposta, sem surpresa',
    ],
    comoFunciona: [
      {
        titulo: 'Diagnóstico antes da verba',
        texto:
          'Entendo sua oferta, sua região e o que já está em operação. Sem base, não recomendo anunciar.',
      },
      {
        titulo: 'Campanha pequena e medida',
        texto:
          'Começamos com escopo e verba definidos por escrito, medindo conversa real no WhatsApp.',
      },
      {
        titulo: 'Ajuste e relatório',
        texto:
          'O que traz conversa recebe mais força; o que não traz, corta. Você vê os números todo mês.',
      },
    ],
    paraQuem: [
      'Negócio com oferta clara e capacidade de atender mais cliente',
      'Quem já tem site ou página que converte e quer acelerar',
      'Quem quer parar de impulsionar sem saber o retorno',
    ],
    naoPromete:
      'Não prometo retorno garantido nem número de clientes. Anúncio amplifica o que já funciona; o trabalho é medir, ajustar e não queimar sua verba.',
    faq: [
      {
        pergunta: 'Quanto custa o tráfego pago?',
        resposta:
          'Depende do escopo e da verba de mídia, que é separada do serviço. O caminho é o diagnóstico: você recebe proposta por escrito antes de decidir.',
      },
      {
        pergunta: 'Preciso ter site antes de anunciar?',
        resposta:
          'Ajuda muito. Anúncio sem página de destino perde conversa. No diagnóstico eu digo com franqueza se você está pronto ou o que falta.',
      },
      {
        pergunta: 'A conta de anúncios fica no meu nome?',
        resposta:
          'Fica. Conta, verba e acessos são do seu negócio, com propriedade definida por escrito.',
      },
    ],
    mostrarOferta: false,
  },
  {
    slug: 'social-media',
    nome: 'Social media',
    chamada: 'Presença que ensina, prova e chama para a conversa.',
    problema:
      'Postar quando dá, sem linha editorial, não constrói autoridade. O perfil vira vitrine parada e o cliente não entende por que escolher você.',
    custoDeEsperar:
      'Seu cliente decide no feed antes de decidir na loja. Perfil parado passa a impressão de negócio parado, mesmo com a casa cheia.',
    entrega: [
      'Linha editorial do seu nicho: conteúdo que ensina e levanta consciência',
      'Calendário de posts com formato pensado para Facebook e Instagram',
      'Textos e legendas escritos para gerar conversa, não só curtida',
      'Bio, destaques e link organizados para levar ao WhatsApp',
      'Leitura mensal do que funcionou: alcance, salvamento e conversa',
    ],
    comoFunciona: [
      {
        titulo: 'Posicionamento',
        texto:
          'Definimos o que seu negócio ensina, para quem e com qual voz. Sem copiar concorrente.',
      },
      {
        titulo: 'Produção e calendário',
        texto:
          'Conteúdo produzido em lote, aprovado por você e publicado com constância.',
      },
      {
        titulo: 'Conversa e ajuste',
        texto:
          'Comentário e direct viram conversa; o que gera resposta ganha mais espaço no mês seguinte.',
      },
    ],
    paraQuem: [
      'Negócio que depende de confiança e indicação',
      'Quem posta sem estratégia ou parou de postar',
      'Quem quer autoridade no nicho sem virar refém do feed',
    ],
    naoPromete:
      'Não prometo seguidor comprado nem viralização. Construo presença constante e honesta, que é o que sustenta venda local.',
    faq: [
      {
        pergunta: 'Quanto custa o social media?',
        resposta:
          'Depende do volume de conteúdo e dos canais. Você recebe proposta por escrito depois do diagnóstico, sem preço escondido.',
      },
      {
        pergunta: 'Vocês postam por mim?',
        resposta:
          'Produzo, você aprova e a publicação segue o calendário combinado. Nada vai ao ar sem sua aprovação.',
      },
      {
        pergunta: 'Preciso aparecer em vídeo?',
        resposta:
          'Ajuda, mas não é obrigatório para começar. Existem formatos que ensinam sem expor você, e a gente escolhe juntos.',
      },
    ],
    mostrarOferta: false,
  },
  {
    slug: 'consultoria',
    nome: 'Consultoria',
    chamada: 'Olhar de balcão e de negócio, sem enrolação.',
    problema:
      'Você sabe que perde venda em algum ponto (atendimento, preço, presença digital, processo), mas não sabe onde mexer primeiro com o tempo e o dinheiro que tem.',
    custoDeEsperar:
      'Sem prioridade clara, o dinheiro vai para a ferramenta da moda e o gargalo continua o mesmo. Tempo de dono é o recurso mais caro da empresa.',
    entrega: [
      'Diagnóstico do funil: atração, atendimento, proposta e recompra',
      'Plano de ação priorizado, com o que fazer primeiro e o que ignorar',
      'Treinamento de atendimento que encanta, vindo de 12 anos vendendo todos os dias',
      'Revisão de oferta, preço e presença digital',
      'Acompanhamento mensal com metas e leitura de resultado',
    ],
    comoFunciona: [
      {
        titulo: 'Escuta e diagnóstico',
        texto:
          'Conversa franca sobre números, rotina e gargalos. Sem relatório bonito para enfeitar gaveta.',
      },
      {
        titulo: 'Plano com prioridade',
        texto:
          'Você recebe o plano por escrito: o que atacar primeiro, com prazo e responsável.',
      },
      {
        titulo: 'Execução acompanhada',
        texto:
          'Acompanhamento mensal para ajustar rota e cobrar o combinado, no seu ritmo de dono.',
      },
    ],
    paraQuem: [
      'Dono de negócio local que faz tudo e não tem tempo de pensar',
      'Farmácia e varejo que querem vender mais no balcão e no digital',
      'Quem já investe em marketing e não sabe o que está funcionando',
    ],
    naoPromete:
      'Não prometo faturamento garantido. Entrego clareza, prioridade e acompanhamento de quem vende há 12 anos e estuda como agentes compram.',
    faq: [
      {
        pergunta: 'Quanto custa a consultoria?',
        resposta:
          'Depende do escopo e do acompanhamento. Começa pelo diagnóstico e você recebe proposta por escrito antes de decidir.',
      },
      {
        pergunta: 'É presencial ou à distância?',
        resposta:
          'Encontros presenciais podem ser combinados quando fizer sentido; o atendimento é à distância, com o mesmo plano e acompanhamento para todo o Brasil.',
      },
      {
        pergunta: 'Você executa ou só orienta?',
        resposta:
          'Oriento e acompanho a execução. Quando a solução é site, tráfego ou social media, a Rei das Vendas também executa, com proposta separada e clara.',
      },
    ],
    mostrarOferta: false,
  },
];

export function produtoPorSlug(slug: string): Produto | undefined {
  return produtos.find((produto) => produto.slug === slug);
}
