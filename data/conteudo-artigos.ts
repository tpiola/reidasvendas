import type { Pilar } from '@/lib/content-system';

/**
 * Artigos editoriais do Blog (hub canônico /blog; /conteudo redireciona
 * permanentemente para cá — ver redirects em next.config.ts): educativos,
 * de processo, sem casos, depoimentos, números ou promessas inventados.
 * Cada um liga para uma página de serviço/produto e para o diagnóstico.
 * `respostaDireta` (GEO): 2–3 frases citáveis derivadas da descrição,
 * sem fato novo, com entidades claras (quem/o quê/onde/para quem).
 */

export type Artigo = {
  slug: string;
  titulo: string;
  descricao: string;
  respostaDireta: string;
  pilar: Pilar;
  categoria: string;
  publicadoEm: string;
  atualizadoEm: string;
  imagemAlt: string;
  secoes: { titulo: string; paragrafos: string[] }[];
  checklist: string[];
  faq: { pergunta: string; resposta: string }[];
  servico: { rotulo: string; href: string };
};

export const ARTIGOS: Artigo[] = [
  {
    slug: 'rede-social-nao-substitui-site',
    respostaDireta:
      'Rede social não substitui o endereço próprio do negócio local: o perfil ajuda a ser visto, e a página própria ajuda a ser encontrado, entendido e chamado. Neste guia da Rei das Vendas, de Thiago Piola em Franca/SP, você vê o papel de cada um sem depender de uma conta só.',
    titulo: 'Rede social não substitui o endereço próprio do seu negócio',
    descricao:
      'Perfil ajuda a ser visto; página própria ajuda a ser encontrado, entendido e chamado. Entenda o papel de cada um sem depender de uma conta só.',
    pilar: 'Venda local sem depender só de rede social',
    categoria: 'Presença própria',
    publicadoEm: '2026-12-19',
    atualizadoEm: '2026-12-19',
    imagemAlt:
      'Ilustração editorial com coroa amarela sobre fundo preto e o título do artigo em branco.',
    secoes: [
      {
        titulo: 'Vitrine alugada e endereço próprio',
        paragrafos: [
          'A rede social é onde muita gente descobre um negócio local. Ela é rápida, visual e familiar. O problema é tratar o perfil como se fosse a empresa inteira: o alcance muda, a conta pode ser limitada e a informação importante fica enterrada entre posts antigos.',
          'A página própria cumpre outro papel. Ela guarda, num endereço que você controla, o que o cliente precisa para decidir: o que você vende, para quem, onde atende, horário, condições e o caminho para conversar. Um não elimina o outro; cada um faz a sua parte.',
        ],
      },
      {
        titulo: 'O que precisa estar no endereço próprio',
        paragrafos: [
          'Comece pelo básico verificável: nome igual ao do mapa e do perfil, endereço e área atendida, horário atualizado, telefone e WhatsApp corretos, serviços descritos com clareza e uma chamada única para o próximo passo.',
          'Depois, organize o conteúdo que responde às dúvidas antes da conversa: processo, prazos, o que está incluído, o que não está e perguntas frequentes. Cliente bem informado chama com contexto — e conversa com contexto vende melhor do que conversa no escuro.',
        ],
      },
      {
        titulo: 'Como ligar os dois sem retrabalho',
        paragrafos: [
          'A peça curta na rede social desperta e ensina uma coisa por vez. O artigo no site aprofunda. A página de começo organiza os caminhos: diagnóstico, conteúdo ou conversa. Cada link carrega a origem, para você saber de onde veio cada conversa sem depender de achismo.',
          'Nada disso promete alcance, posição no Google ou vendas. É infraestrutura: quando alguém procura, a informação está lá, consistente e fácil de usar — para pessoas e para os agentes de IA que elas usam para pesquisar.',
        ],
      },
    ],
    checklist: [
      'Nome, endereço, horário e telefone iguais em site, mapa e perfil',
      'Serviços descritos com clareza, sem promessa vaga',
      'Um próximo passo visível: diagnóstico, conteúdo ou WhatsApp',
      'Link da bio apontando para página própria com origem rastreável',
    ],
    faq: [
      {
        pergunta: 'Preciso sair das redes sociais?',
        resposta:
          'Não. A proposta é somar: a rede social descobre e conversa; a página própria sustenta a informação e recebe quem pesquisa fora dela.',
      },
      {
        pergunta: 'Um site garante clientes?',
        resposta:
          'Não. Nenhum site honesto garante venda ou posição. Ele remove fricção e organiza a informação para quem já está procurando decidir com segurança.',
      },
    ],
    servico: { rotulo: 'Conhecer o produto Sites', href: '/produtos/sites' },
  },
  {
    slug: 'checklist-acha-confia-chama',
    respostaDireta:
      'Para saber se o cliente te acha, confia e chama, confira nessa ordem: ser achado, gerar confiança e facilitar o contato. É o diagnóstico simples de presença digital para negócio local explicado pela Rei das Vendas (Thiago Piola, Franca/SP).',
    titulo: 'Seu cliente te acha, confia e chama? Um checklist em três etapas',
    descricao:
      'Diagnóstico simples de presença digital para negócio local: ser achado, gerar confiança e facilitar o contato — nessa ordem.',
    pilar: 'Diagnóstico de presença digital',
    categoria: 'Diagnóstico',
    publicadoEm: '2026-12-19',
    atualizadoEm: '2026-12-19',
    imagemAlt:
      'Ilustração editorial com três etapas numeradas sobre fundo preto e destaque amarelo.',
    secoes: [
      {
        titulo: 'Etapa 1 — Acha',
        paragrafos: [
          'Antes de confiar, o cliente precisa encontrar. Ele pesquisa o nome, o serviço e a cidade; olha o mapa, o horário e o endereço. Se o dado básico está desencontrado entre site, mapa e perfil, a jornada trava no primeiro passo.',
          'Confira o trio horário, endereço e telefone nos três lugares. Corrija na fonte, não no print: cada plataforma tem um cadastro que alimenta o que o cliente vê.',
        ],
      },
      {
        titulo: 'Etapa 2 — Confia',
        paragrafos: [
          'Encontrado o negócio, o cliente compara. Ele procura clareza: o que é vendido, para quem, como funciona, quanto custa ou como o preço é formado, e o que acontece depois do primeiro contato.',
          'Confiança não nasce de adjetivo. Nasce de informação consistente, processo explicado e limites declarados — inclusive o que você não promete.',
        ],
      },
      {
        titulo: 'Etapa 3 — Chama',
        paragrafos: [
          'Por fim, o caminho até a conversa precisa ser curto: WhatsApp visível, mensagem que já abre com contexto e resposta em horário declarado. Cada clique extra e cada dúvida sem resposta cobram um cliente.',
          'O checklist interativo do site transforma essas três etapas em resultado na tela, para você priorizar a correção certa em vez de mexer em tudo ao mesmo tempo.',
        ],
      },
    ],
    checklist: [
      'Horário, endereço e telefone consistentes',
      'Serviços e processo explicados em linguagem simples',
      'Preço ou forma de formação do preço sem letra miúda',
      'WhatsApp visível com mensagem de contexto',
    ],
    faq: [
      {
        pergunta: 'Por onde começo se tudo está bagunçado?',
        resposta:
          'Pela etapa que trava primeiro: normalmente o dado básico (acha). Depois clareza (confia) e só então o caminho do contato (chama).',
      },
      {
        pergunta: 'O checklist substitui uma auditoria?',
        resposta:
          'Não. Ele organiza a autoavaliação e a conversa inicial. Auditoria profissional, quando fizer sentido, começa após proposta aprovada.',
      },
    ],
    servico: { rotulo: 'Fazer o checklist interativo', href: '/diagnostico' },
  },
  {
    slug: 'jornada-do-post-ao-whatsapp',
    respostaDireta:
      'Antes de chamar no WhatsApp, o cliente pesquisa, compara e decide. Este artigo da Rei das Vendas (Thiago Piola, Franca/SP) mapeia essas etapas para o negócio local e o que a empresa controla em cada uma.',
    titulo: 'Do post ao WhatsApp: a jornada que acontece antes da conversa',
    descricao:
      'O cliente pesquisa, compara e decide muito antes de chamar. Mapeie as etapas e o que a sua empresa controla em cada uma.',
    pilar: 'Jornada do comprador até o WhatsApp',
    categoria: 'Jornada do comprador',
    publicadoEm: '2026-12-19',
    atualizadoEm: '2026-12-19',
    imagemAlt:
      'Ilustração editorial com setas ligando post, pesquisa, comparação e conversa.',
    secoes: [
      {
        titulo: 'A conversa é o fim da jornada, não o começo',
        paragrafos: [
          'Quem chama no WhatsApp geralmente já viu o post, visitou o perfil, pesquisou o nome, leu avaliações e comparou alternativas. Quando a conversa começa, boa parte da decisão já foi tomada com a informação que estava disponível.',
          'Isso muda a pergunta. Em vez de só pensar no que postar, vale perguntar: o que o cliente encontra quando pesquisa meu nome fora da rede social?',
        ],
      },
      {
        titulo: 'O que você controla em cada etapa',
        paragrafos: [
          'Na descoberta, a peça curta ensina uma coisa e aponta para um destino. Na pesquisa, o mapa e a página própria respondem com dado consistente. Na comparação, processo, condições e perguntas frequentes reduzem o risco percebido. No contato, o caminho curto e a resposta rápida fecham o ciclo.',
          'Nenhuma etapa isolada faz milagre. O ganho está em não perder o cliente por fricção evitável em nenhuma delas.',
        ],
      },
      {
        titulo: 'Medir a jornada sem se enganar',
        paragrafos: [
          'Curtida mostra aplauso; envio mostra recomendação; salvamento mostra intenção de rever; conversa mostra oportunidade. Comparar peças por taxas — envios por alcance, salvamentos por alcance — e na mesma idade evita concluir além do dado.',
          'Com origem nos links, você sabe qual peça gerou qual conversa. Sem origem, sobra opinião.',
        ],
      },
    ],
    checklist: [
      'Peça curta com uma lição e um destino',
      'Página própria respondendo às dúvidas da comparação',
      'Link com origem para saber de onde veio a conversa',
      'Medição por taxas e mesma idade, sem conclusão automática',
    ],
    faq: [
      {
        pergunta: 'Postar preço resolve a jornada?',
        resposta:
          'Preço ajuda quando é claro, mas o cliente também compara processo, prazo, confiança e facilidade de contato. A jornada inteira precisa estar respondida.',
      },
      {
        pergunta: 'Como sei qual post gerou conversa?',
        resposta:
          'Com parâmetros de origem no link (UTM) preservados até o clique final e registro manual das conversas por peça.',
      },
    ],
    servico: { rotulo: 'Ver a página de começo', href: '/comecar' },
  },
  {
    slug: 'dados-consistentes-para-pessoas-e-agentes',
    respostaDireta:
      'Nome, endereço, horário, serviços e contato precisam bater em todo lugar. Essa consistência ajuda o cliente — e o agente de IA que pesquisa por ele — a entender o negócio local, como explica a Rei das Vendas, de Thiago Piola em Franca/SP.',
    titulo: 'Dados consistentes para pessoas e agentes de IA',
    descricao:
      'Nome, endereço, horário, serviços e contato precisam bater em todo lugar. Consistência ajuda o cliente — e o agente que pesquisa por ele — a entender seu negócio.',
    pilar: 'Diagnóstico de presença digital',
    categoria: 'Vendas para agentes',
    publicadoEm: '2026-12-19',
    atualizadoEm: '2026-12-19',
    imagemAlt:
      'Ilustração editorial com campos de cadastro alinhados e marca de conferência amarela.',
    secoes: [
      {
        titulo: 'O agente lê o que você publicou',
        paragrafos: [
          'Cada vez mais, a pesquisa do cliente passa por um agente de IA que lê páginas, mapas e perfis e resume opções. Esse agente não inventa o seu negócio: ele trabalha com o que está publicado — e tropeça no que está desencontrado.',
          'Telefone antigo num lugar, horário diferente em outro e serviço descrito de três jeitos geram insegurança para a pessoa e ruído para o agente.',
        ],
      },
      {
        titulo: 'Consistência é trabalho de cadastro, não de truque',
        paragrafos: [
          'O caminho é simples de descrever e exige disciplina: uma fonte de verdade para nome, endereço, horário, área atendida, serviços e contato; revisão periódica dos lugares onde o cliente pesquisa; página própria com a informação estruturada e legível.',
          'Isso não garante recomendação por IA nem posição em busca. Garante apenas que, quando alguém — pessoa ou agente — procurar entender seu negócio, encontre a mesma resposta.',
        ],
      },
      {
        titulo: 'Vendas para pessoas, preparado para agentes',
        paragrafos: [
          'A tese do Rei das Vendas é essa ordem: primeiro vender bem para pessoas, com clareza e confiança; e, ao mesmo tempo, deixar a casa legível para os agentes que elas usam.',
          'A página de vendas para agentes detalha o checklist de prontidão e o monitoramento mensal, sem prometer o que não se controla.',
        ],
      },
    ],
    checklist: [
      'Uma fonte de verdade para os dados do negócio',
      'Revisão de site, mapa e perfis com a mesma informação',
      'Serviços e área atendida descritos sem ambiguidade',
      'Nenhuma promessa de recomendação ou posição',
    ],
    faq: [
      {
        pergunta: 'Isso faz a IA recomendar minha empresa?',
        resposta:
          'Ninguém pode prometer isso honestamente. Consistência remove ruído e facilita o entendimento; a recomendação depende de fatores fora do seu controle.',
      },
      {
        pergunta: 'Preciso de um site novo para isso?',
        resposta:
          'Nem sempre. Às vezes corrigir cadastros e organizar a página existente já resolve a maior parte do ruído. O diagnóstico indica a prioridade.',
      },
    ],
    servico: { rotulo: 'Ler vendas para agentes', href: '/vendas-para-agentes' },
  },
  {
    slug: 'conteudo-que-ensina-uma-coisa-por-vez',
    respostaDireta:
      'Conteúdo eficiente para negócio local ensina uma coisa por vez e tem destino próprio: gancho, lição em três passos, exemplo identificado e chamada única. É a estrutura simples da Rei das Vendas (Thiago Piola, Franca/SP) para produzir em lote sendo uma pessoa só.',
    titulo: 'Conteúdo que ensina uma coisa por vez — e tem destino',
    descricao:
      'Estrutura simples para produzir em lote sendo uma pessoa só: gancho, lição em três passos, exemplo identificado e chamada única para o destino próprio.',
    pilar: 'Bastidor e antes e depois',
    categoria: 'Produção de conteúdo',
    publicadoEm: '2026-12-19',
    atualizadoEm: '2026-12-19',
    imagemAlt:
      'Ilustração editorial com quatro blocos empilhados: gancho, lição, exemplo e chamada.',
    secoes: [
      {
        titulo: 'Uma peça, uma lição',
        paragrafos: [
          'Conteúdo genérico tenta dizer tudo e não ensina nada. A peça que funciona escolhe uma dor, uma lição e um próximo passo. O primeiro quadro carrega o gancho; o restante entrega a lição sem rodeio.',
          'Exemplo ajuda, desde que identificado: exemplo fictício se declara fictício, bastidor próprio se mostra como próprio. Prova inventada destrói a confiança que o conteúdo deveria construir.',
        ],
      },
      {
        titulo: 'Produção em lote para uma pessoa só',
        paragrafos: [
          'Quem tem pouco tempo produz em lote: uma sessão para pautas e ganchos, outra para roteiros e criativos, outra para legendas e links com origem. O pipeline por status — ideia, roteiro, criativo, legenda, agendado, publicado, medido — mostra onde cada peça está sem depender da memória.',
          'Cada pauta-mãe pode gerar carrossel, Reel, Stories, postagem para o Facebook e rascunho de artigo, com status individual por formato. Reaproveitar estrutura não é repetir texto: é a mesma lição em roupas diferentes.',
        ],
      },
      {
        titulo: 'Legenda que se encontra',
        paragrafos: [
          'A primeira linha da legenda carrega a palavra-chave que o cliente buscaria, em até 125 caracteres. Depois, uma chamada única, uma palavra de comentário, texto alternativo para acessibilidade e no máximo cinco hashtags específicas.',
          'É disciplina de formulário, não inspiração: campo obrigatório preenchido, peça pronta para agendar.',
        ],
      },
    ],
    checklist: [
      'Gancho no primeiro quadro, lição em três passos',
      'Exemplo identificado, sem prova inventada',
      'Primeira linha buscável com palavra-chave',
      'Chamada única para destino próprio com origem',
    ],
    faq: [
      {
        pergunta: 'Preciso aparecer na câmera?',
        resposta:
          'Não. Tela, bastidor e antes e depois sustentam a maior parte das pautas de negócio local, com roteiro e legenda bem feitos.',
      },
      {
        pergunta: 'Quantas hashtags devo usar?',
        resposta:
          'Poucas e específicas. Neste método, no máximo cinco, ligadas ao tema e à cidade quando fizer sentido.',
      },
    ],
    servico: { rotulo: 'Conhecer social media', href: '/produtos/social-media' },
  },
  {
    slug: 'diagnostico-antes-da-proposta',
    respostaDireta:
      'Diagnóstico vem antes da proposta: escuta, checklist, prioridade e proposta por escrito. Neste artigo, a Rei das Vendas, de Thiago Piola em Franca/SP, mostra o caminho do primeiro contato ao escopo fechado para negócio local — e o que ele não promete.',
    titulo: 'Diagnóstico antes da proposta: o processo, sem letra miúda',
    descricao:
      'Escuta, checklist, prioridade e proposta por escrito. Como funciona o caminho do primeiro contato ao escopo fechado — e o que ele não promete.',
    pilar: 'Processo e oferta',
    categoria: 'Processo',
    publicadoEm: '2026-12-19',
    atualizadoEm: '2026-12-19',
    imagemAlt:
      'Ilustração editorial com quatro etapas do processo em linha sobre fundo preto.',
    secoes: [
      {
        titulo: 'Não se indica sem escutar',
        paragrafos: [
          'Proposta antes de diagnóstico é chute com preço. O processo começa escutando o cenário: o que você vende, onde o cliente trava e o que já está em operação.',
          'O checklist acha–confia–chama organiza essa escuta e aponta a prioridade. Às vezes é dado básico; às vezes é clareza de oferta; às vezes é o caminho até a conversa.',
        ],
      },
      {
        titulo: 'Escopo e condições por escrito',
        paragrafos: [
          'Com a prioridade definida, a proposta descreve entrega, prazo, condições e o que fica de fora. A oferta oficial do projeto de site e a mensalidade aparecem na página de produtos; tráfego, social media e consultoria são definidos por diagnóstico e proposta.',
          'Nenhuma etapa promete venda, alcance ou posição. O compromisso é com processo, clareza e medição honesta do que foi feito.',
        ],
      },
      {
        titulo: 'Depois da entrega, medição por taxas',
        paragrafos: [
          'Conteúdo e presença se medem por taxas e conversas, comparando peças na mesma idade. O registro de experimentos guarda hipótese, variante testada, resultado e decisão — sem conclusão automática além do dado.',
          'É assim que uma pessoa só, com pouco tempo, mantém o sistema andando: lote semanal, checklist e número que significa alguma coisa.',
        ],
      },
    ],
    checklist: [
      'Escuta e checklist antes de qualquer proposta',
      'Prioridade única definida com o cliente',
      'Escopo, prazo e condições por escrito',
      'Medição por taxas, sem promessa de resultado',
    ],
    faq: [
      {
        pergunta: 'A conversa inicial contrata alguma coisa?',
        resposta:
          'Não. A conversa inicial define o caminho; qualquer auditoria ou projeto só começa após proposta aprovada.',
      },
      {
        pergunta: 'Onde vejo preço?',
        resposta:
          'A oferta oficial do projeto de site está na página de produtos. Os demais serviços são definidos por diagnóstico e proposta por escrito.',
      },
    ],
    servico: { rotulo: 'Ver produtos e oferta', href: '/produtos' },
  },
];

export function artigoPorSlug(slug: string): Artigo | undefined {
  return ARTIGOS.find((a) => a.slug === slug);
}

export function tempoLeitura(a: Artigo): number {
  const palavras = a.secoes
    .flatMap((s) => s.paragrafos)
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(palavras / 180));
}
