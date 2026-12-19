import type { Pauta, Pilar } from '@/lib/content-system';

/**
 * Sementes editáveis: 12 pautas, 4 semanas × 3, uma pessoa só.
 * Nada é publicado automaticamente. Edite aqui ou no /admin/conteudo
 * (o painel guarda a cópia de trabalho no navegador e exporta CSV).
 * Sem casos, depoimentos, números ou promessas inventados.
 */

const reap = () =>
  ({
    carrossel: 'ideia',
    reel: 'ideia',
    stories: 'ideia',
    facebook: 'ideia',
    artigo: 'ideia',
  }) as Pauta['reaproveitamento'];

type Seed = Omit<Pauta, 'id' | 'status' | 'reaproveitamento' | 'dataPrevista'>;

const seeds: Seed[] = [
  {
    semana: 1,
    titulo: 'Rede social aluga atenção; o site é o endereço próprio',
    pilar: 'Venda local sem depender só de rede social' as Pilar,
    objetivo: 'descoberta',
    publico: 'Dono de negócio local que só vende pelo Instagram',
    dor: 'Se a conta cai ou o alcance some, o cliente não acha a empresa',
    ganchos: [
      'Seu Instagram some amanhã. Seu cliente te acha onde?',
      'Rede social é vitrine alugada. Cadê seu endereço?',
      'Quem só tem perfil não tem destino próprio.',
    ],
    formato: 'Reel sem câmera (tela)',
    roteiro:
      'Tela: busca o nome de um negócio fictício de exemplo, mostra perfil sem site, depois mostra uma página própria com endereço, horário e WhatsApp. Fecha com o checklist do site.',
    cenas: '1) Busca na tela. 2) Perfil sem destino. 3) Página própria. 4) Chamada para o diagnóstico.',
    primeiroQuadro: 'SEU INSTAGRAM SOME AMANHÃ. E AÍ?',
    textoCapa: 'Vitrine alugada x endereço próprio',
    legendaPrimeiraLinha:
      'Site para negócio local: o endereço próprio que a rede social não substitui.',
    legendaCorpo:
      'Perfil ajuda a ser visto. Página própria ajuda a ser encontrado, entendido e chamado — inclusive por quem pesquisa fora da rede social. Faça o checklist gratuito no link da bio e veja onde seu cliente trava.',
    palavraChave: 'site para negócio local',
    cta: 'Faça o checklist no link da bio (/comecar).',
    palavraComentario: 'ENDEREÇO',
    altText:
      'Tela de celular mostrando busca por negócio local e, ao lado, página própria com botão de WhatsApp.',
    hashtags: '#negociolocal #franca #siteprofissional #vendaslocais',
    destino: '/comecar',
    metricaPrincipal: 'envios/alcance',
  },
  {
    semana: 1,
    titulo: 'Checklist: seu cliente te acha, confia e chama?',
    pilar: 'Diagnóstico de presença digital' as Pilar,
    objetivo: 'salvamento',
    publico: 'Dono que não sabe por que o WhatsApp não toca',
    dor: 'Presença espalhada, informação desencontrada, caminho longo até chamar',
    ganchos: [
      'Acha. Confia. Chama. Em qual etapa você perde o cliente?',
      'Três perguntas que mostram onde sua venda trava.',
      'Não é falta de post. É fricção no caminho.',
    ],
    formato: 'Carrossel 4:5 (6 cards)',
    roteiro:
      'Card 1 gancho. Cards 2–4: acha (busca, mapa, horário), confia (prova, clareza, preço/processo), chama (WhatsApp visível, resposta rápida). Card 5: como pontuar. Card 6: checklist completo no site.',
    cenas: 'Cards estáticos com um item de conferência por card.',
    primeiroQuadro: 'ACHA. CONFIA. CHAMA.',
    textoCapa: 'Checklist de presença digital',
    legendaPrimeiraLinha:
      'Presença digital de negócio local em 3 etapas: achar, confiar e chamar.',
    legendaCorpo:
      'Salve para conferir com calma. O checklist interativo completo, com resultado na tela, está no link da bio. Sem promessa mágica: é diagnóstico para priorizar a correção certa.',
    palavraChave: 'presença digital',
    cta: 'Responda o checklist no link da bio (/diagnostico).',
    palavraComentario: 'CHECKLIST',
    altText:
      'Carrossel com três etapas numeradas: ser achado, gerar confiança e facilitar o contato no WhatsApp.',
    hashtags: '#presencadigital #negociolocal #diagnostico #franca',
    destino: '/diagnostico',
    metricaPrincipal: 'salvamentos/alcance',
  },
  {
    semana: 1,
    titulo: 'Bastidor: arrumando a casa antes de postar mais',
    pilar: 'Bastidor e antes e depois' as Pilar,
    objetivo: 'descoberta',
    publico: 'Empreendedor que posta sem destino',
    dor: 'Conteúdo sem página de destino vira esforço sem medição',
    ganchos: [
      'Antes de postar mais, eu arrumei o destino.',
      'Bastidor real: bio, link e página de começo.',
      'Post sem destino é conversa sem endereço.',
    ],
    formato: 'Reel bastidor (tela + narração ou legenda)',
    roteiro:
      'Mostra a tela editando a bio, o link /comecar com três caminhos e o parâmetro de origem no link. Sem mostrar dados de cliente. Fecha explicando por que medir por origem.',
    cenas: '1) Bio antes. 2) Link novo. 3) Três caminhos. 4) Origem no link.',
    primeiroQuadro: 'ANTES DE POSTAR MAIS, ARRUME O DESTINO.',
    textoCapa: 'Bastidor: link da bio com destino',
    legendaPrimeiraLinha:
      'Link da bio para negócio local: três caminhos claros, sem labirinto.',
    legendaCorpo:
      'Diagnóstico, conteúdo ou conversa: quem chega da rede social escolhe em segundos. O resto é medir de onde veio cada conversa.',
    palavraChave: 'link da bio',
    cta: 'Veja como ficou em /comecar pelo link da bio.',
    palavraComentario: 'DESTINO',
    altText:
      'Gravação de tela mostrando a edição da bio e a página com três opções: diagnóstico, conteúdo e WhatsApp.',
    hashtags: '#bastidor #negociolocal #instagramparanegocios',
    destino: '/comecar',
    metricaPrincipal: 'visitas ao perfil',
  },
  {
    semana: 2,
    titulo: 'A jornada até o WhatsApp tem mais etapas do que parece',
    pilar: 'Jornada do comprador até o WhatsApp' as Pilar,
    objetivo: 'envio',
    publico: 'Dono que acha que postar preço basta',
    dor: 'Cliente pesquisa, compara e só chama quem responde às dúvidas antes',
    ganchos: [
      'Ele já decidiu antes de abrir seu WhatsApp.',
      'O clique no WhatsApp é o fim, não o começo.',
      'Entre o post e a conversa existe uma jornada inteira.',
    ],
    formato: 'Carrossel 4:5 (7 cards)',
    roteiro:
      'Mapeia: vê o post, visita o perfil, pesquisa o nome, lê avaliações, compara, procura preço/processo, chama. Um card por etapa com o que a empresa controla em cada uma.',
    cenas: 'Cards com a etapa e a pergunta que o cliente faz nela.',
    primeiroQuadro: 'ELE JÁ DECIDIU ANTES DO WHATSAPP.',
    textoCapa: 'Jornada do comprador local',
    legendaPrimeiraLinha:
      'Jornada do comprador local: do post ao WhatsApp, etapa por etapa.',
    legendaCorpo:
      'Envie para o sócio que acha que basta postar. Cada etapa pede uma informação clara em algum lugar que você controla — de preferência, na sua página própria.',
    palavraChave: 'jornada do comprador',
    cta: 'Mapeie a sua no diagnóstico do link da bio.',
    palavraComentario: 'JORNADA',
    altText:
      'Diagrama simples com setas ligando post, perfil, pesquisa, comparação e conversa no WhatsApp.',
    hashtags: '#jornadadocomprador #vendaslocais #negociolocal',
    destino: '/conteudo',
    metricaPrincipal: 'envios/alcance',
  },
  {
    semana: 2,
    titulo: 'O que um agente de IA lê no seu negócio (e o que ele não inventa)',
    pilar: 'Diagnóstico de presença digital' as Pilar,
    objetivo: 'descoberta',
    publico: 'Dono curioso sobre IA recomendando empresas',
    dor: 'Informação inconsistente entre site, mapa e redes confunde pessoas e agentes',
    ganchos: [
      'Um agente de IA lê seu negócio como um cliente apressado.',
      'Se o dado está desencontrado, ninguém recomenda com segurança.',
      'Vendas para pessoas. Preparado para agentes.',
    ],
    formato: 'Reel sem câmera (tela)',
    roteiro:
      'Mostra campos que precisam bater: nome, endereço, horário, serviços, área atendida e contato. Explica que consistência ajuda a ser entendido, sem prometer recomendação nem posição.',
    cenas: '1) Campos desencontrados (exemplo fictício). 2) Campos alinhados. 3) Página de vendas para agentes.',
    primeiroQuadro: 'O AGENTE LÊ O QUE VOCÊ PUBLICOU.',
    textoCapa: 'Preparado para agentes de IA',
    legendaPrimeiraLinha:
      'Vendas para agentes: dados consistentes para ser entendido por pessoas e IA.',
    legendaCorpo:
      'Nenhuma promessa de recomendação: o trabalho é deixar a informação clara, consistente e verificável em todos os lugares onde o cliente pesquisa.',
    palavraChave: 'vendas para agentes',
    cta: 'Leia a página /vendas-para-agentes pelo link da bio.',
    palavraComentario: 'AGENTE',
    altText:
      'Tela comparando informações desencontradas de uma empresa fictícia com as mesmas informações alinhadas.',
    hashtags: '#iadavendas #negociolocal #presencadigital',
    destino: '/vendas-para-agentes',
    metricaPrincipal: 'curtidas/alcance',
  },
  {
    semana: 2,
    titulo: 'Promoção boa também some sem página e caminho curto',
    pilar: 'Venda local sem depender só de rede social' as Pilar,
    objetivo: 'conversa',
    publico: 'Lojista que anuncia oferta só nos Stories',
    dor: 'Oferta some em 24h, sem prova, sem página, sem caminho até a compra',
    ganchos: [
      'Promoção boa também some.',
      'Story acaba. A oferta precisa de endereço.',
      'Oferta sem página vira print perdido.',
    ],
    formato: 'Carrossel 4:5 (5 cards)',
    roteiro:
      'Card 1 gancho. Card 2: o que some com o Story. Card 3: página da oferta com condições claras. Card 4: caminho curto até o WhatsApp. Card 5: conversa sobre o seu caso.',
    cenas: 'Cards com antes (story) e depois (página) de exemplo fictício.',
    primeiroQuadro: 'PROMOÇÃO BOA TAMBÉM SOME.',
    textoCapa: 'Oferta com página própria',
    legendaPrimeiraLinha:
      'Oferta de negócio local precisa de página, condição clara e caminho curto.',
    legendaCorpo:
      'Rede social avisa. A página sustenta a oferta, responde às dúvidas e leva ao WhatsApp com a origem identificada.',
    palavraChave: 'oferta',
    cta: 'Converse pelo WhatsApp no link da bio (/comecar).',
    palavraComentario: 'OFERTA',
    altText:
      'Comparação entre um story temporário de promoção e uma página permanente com condições e botão de WhatsApp.',
    hashtags: '#promocao #lojista #negociolocal #franca',
    destino: '/comecar',
    metricaPrincipal: 'conversas',
  },
  {
    semana: 3,
    titulo: 'Não se indica sem escutar: diagnóstico antes da proposta',
    pilar: 'Processo e oferta' as Pilar,
    objetivo: 'conversa',
    publico: 'Dono que já recebeu proposta genérica de site',
    dor: 'Medo de pagar por entrega que não resolve o gargalo real',
    ganchos: [
      'Não se indica sem escutar.',
      'Proposta antes de diagnóstico é chute com preço.',
      'Primeiro o gargalo. Depois a entrega.',
    ],
    formato: 'Reel bastidor (quadro branco ou tela)',
    roteiro:
      'Desenha o fluxo: escuta, checklist, prioridade, proposta por escrito com escopo e condições. Deixa claro o que o processo não promete.',
    cenas: '1) Escuta. 2) Checklist. 3) Prioridade. 4) Proposta por escrito.',
    primeiroQuadro: 'NÃO SE INDICA SEM ESCUTAR.',
    textoCapa: 'Diagnóstico antes da proposta',
    legendaPrimeiraLinha:
      'Diagnóstico de presença digital antes de qualquer proposta de site.',
    legendaCorpo:
      'O processo começa entendendo onde o cliente trava: achar, confiar ou chamar. Só depois vem escopo, prazo e condição por escrito.',
    palavraChave: 'diagnóstico',
    cta: 'Comece pelo checklist em /diagnostico no link da bio.',
    palavraComentario: 'ESCUTA',
    altText:
      'Quadro com quatro etapas desenhadas: escuta, checklist, prioridade e proposta por escrito.',
    hashtags: '#diagnostico #processo #negociolocal',
    destino: '/diagnostico',
    metricaPrincipal: 'conversas',
  },
  {
    semana: 3,
    titulo: 'Antes e depois de uma página de começo (exemplo próprio)',
    pilar: 'Bastidor e antes e depois' as Pilar,
    objetivo: 'salvamento',
    publico: 'Quem usa agregador de links genérico',
    dor: 'Página de links sem marca, sem medição e sem caminho claro',
    ganchos: [
      'Troquei o agregador genérico por uma página própria.',
      'Antes: lista de links. Depois: três caminhos.',
      'Link da bio também é página de venda.',
    ],
    formato: 'Carrossel antes/depois (exemplo do próprio site)',
    roteiro:
      'Mostra a estrutura antes (lista longa) e depois (três caminhos com origem rastreável), usando só o próprio site como exemplo, sem inventar resultado.',
    cenas: 'Cards alternando antes e depois da própria página /comecar.',
    primeiroQuadro: 'ANTES: LISTA. DEPOIS: CAMINHO.',
    textoCapa: 'Antes e depois do link da bio',
    legendaPrimeiraLinha:
      'Página de link da bio própria: marca, medição e três caminhos claros.',
    legendaCorpo:
      'Salve a estrutura: diagnóstico para quem quer avaliar, conteúdo para quem quer aprender, WhatsApp para quem quer conversar. Cada clique com origem.',
    palavraChave: 'link da bio',
    cta: 'Veja a página em /comecar e copie a estrutura, não o texto.',
    palavraComentario: 'ESTRUTURA',
    altText:
      'Comparação da página de links antiga, com muitos botões, com a nova página de três caminhos.',
    hashtags: '#linkdabio #antesedepois #negociolocal',
    destino: '/comecar',
    metricaPrincipal: 'salvamentos/alcance',
  },
  {
    semana: 3,
    titulo: 'Horário, endereço e telefone: o trio que precisa bater',
    pilar: 'Diagnóstico de presença digital' as Pilar,
    objetivo: 'salvamento',
    publico: 'Negócio com informação desencontrada no mapa e nas redes',
    dor: 'Cliente liga no número errado ou chega com a loja fechada',
    ganchos: [
      'Três dados desencontrados custam cliente toda semana.',
      'Confira hoje: horário, endereço, telefone.',
      'Confiança começa no dado básico certo.',
    ],
    formato: 'Carrossel checklist (5 cards)',
    roteiro:
      'Um card por dado, onde conferir (site, mapa, perfil) e como corrigir na fonte. Fecha com o checklist completo.',
    cenas: 'Cards de conferência com caixa de seleção visual.',
    primeiroQuadro: 'HORÁRIO. ENDEREÇO. TELEFONE.',
    textoCapa: 'O trio que precisa bater',
    legendaPrimeiraLinha:
      'Presença digital local começa com horário, endereço e telefone consistentes.',
    legendaCorpo:
      'Salve e confira nos três lugares onde o cliente pesquisa. Dado básico errado quebra a confiança antes da conversa começar.',
    palavraChave: 'presença digital',
    cta: 'Checklist completo em /diagnostico pelo link da bio.',
    palavraComentario: 'TRIO',
    altText:
      'Lista de conferência com três itens marcados: horário de funcionamento, endereço e telefone.',
    hashtags: '#presencadigital #googlemaps #negociolocal',
    destino: '/diagnostico',
    metricaPrincipal: 'salvamentos/alcance',
  },
  {
    semana: 4,
    titulo: 'Conteúdo que ensina uma coisa por vez',
    pilar: 'Venda local sem depender só de rede social' as Pilar,
    objetivo: 'salvamento',
    publico: 'Dono que não sabe o que postar',
    dor: 'Post genérico não ensina, não salva e não gera conversa',
    ganchos: [
      'Um post, uma lição, um próximo passo.',
      'Quem ensina uma coisa por vez é lembrado.',
      'Conteúdo bom cabe num salvamento.',
    ],
    formato: 'Reel sem câmera (tela com diagrama)',
    roteiro:
      'Mostra a estrutura: gancho no primeiro quadro, lição em três passos, exemplo fictício identificado e chamada única para o conteúdo completo no site.',
    cenas: '1) Gancho. 2) Três passos. 3) Exemplo. 4) Chamada para /conteudo.',
    primeiroQuadro: 'UM POST. UMA LIÇÃO.',
    textoCapa: 'Conteúdo que ensina',
    legendaPrimeiraLinha:
      'Conteúdo para negócio local: uma lição por peça, com destino próprio.',
    legendaCorpo:
      'A peça curta desperta; o artigo no site aprofunda; o diagnóstico transforma leitura em conversa. É assim que a central de conteúdo trabalha.',
    palavraChave: 'conteúdo',
    cta: 'Leia a central em /conteudo pelo link da bio.',
    palavraComentario: 'LIÇÃO',
    altText:
      'Diagrama com quatro blocos: gancho, lição em três passos, exemplo e chamada para o artigo.',
    hashtags: '#conteudo #negociolocal #marketinglocal',
    destino: '/conteudo',
    metricaPrincipal: 'salvamentos/alcance',
  },
  {
    semana: 4,
    titulo: 'Do clique à conversa: o que medir sem se enganar',
    pilar: 'Jornada do comprador até o WhatsApp' as Pilar,
    objetivo: 'envio',
    publico: 'Dono que olha só curtida',
    dor: 'Curtida não mostra envio, salvamento nem conversa',
    ganchos: [
      'Curtida é aplauso. Envio é recomendação.',
      'Meça por taxa, não por vaidade.',
      'Alcance sem conversa é só barulho bonito.',
    ],
    formato: 'Carrossel 4:5 (6 cards)',
    roteiro:
      'Define envios/alcance, salvamentos/alcance e conversas; mostra comparar peças na mesma idade (24h, 72h, 7 dias) sem concluir além do dado.',
    cenas: 'Cards com a fórmula e o que ela indica, sem números inventados.',
    primeiroQuadro: 'CURTIDA É APLAUSO. ENVIO É RECOMENDAÇÃO.',
    textoCapa: 'Métricas por taxas',
    legendaPrimeiraLinha:
      'Métricas de conteúdo local por taxas: envios, salvamentos e conversas.',
    legendaCorpo:
      'Envie para quem decide pelo número de curtidas. Taxa compara peças de tamanhos diferentes e conversa mostra o que virou oportunidade real.',
    palavraChave: 'métricas',
    cta: 'Veja o método na central /conteudo pelo link da bio.',
    palavraComentario: 'TAXA',
    altText:
      'Cards com três fórmulas: envios divididos pelo alcance, salvamentos pelo alcance e conversas geradas.',
    hashtags: '#metricas #conteudo #negociolocal',
    destino: '/conteudo',
    metricaPrincipal: 'envios/alcance',
  },
  {
    semana: 4,
    titulo: 'Como funciona o projeto, sem letra miúda escondida',
    pilar: 'Processo e oferta' as Pilar,
    objetivo: 'conversa',
    publico: 'Dono avaliando contratar site e presença comercial',
    dor: 'Insegurança sobre escopo, mensalidade e o que está incluído',
    ganchos: [
      'Escopo por escrito antes de qualquer pagamento.',
      'Projeto e mensalidade: o que cada um cobre.',
      'Sem promessa de posição. Com processo claro.',
    ],
    formato: 'Reel bastidor (tela com a página de produtos)',
    roteiro:
      'Percorre a página de produtos, mostra onde o preço oficial aparece e reforça: diagnóstico primeiro, proposta por escrito, sem garantia de venda ou posição.',
    cenas: '1) Página de produtos. 2) Oferta oficial. 3) Diagnóstico. 4) WhatsApp.',
    primeiroQuadro: 'ESCOPO POR ESCRITO. SEM LETRA MIÚDA.',
    textoCapa: 'Processo e oferta claros',
    legendaPrimeiraLinha:
      'Site profissional para negócio local com escopo e condições por escrito.',
    legendaCorpo:
      'O caminho é diagnóstico, prioridade e proposta. Preço e condições ficam na página oficial e na proposta, sem surpresa depois.',
    palavraChave: 'site profissional',
    cta: 'Converse pelo WhatsApp em /comecar no link da bio.',
    palavraComentario: 'PROCESSO',
    altText:
      'Tela da página de produtos do Rei das Vendas com a oferta oficial e o botão de conversa no WhatsApp.',
    hashtags: '#siteprofissional #negociolocal #franca',
    destino: '/produtos',
    metricaPrincipal: 'conversas',
  },
];

export const PAUTAS_SEMENTE: Pauta[] = seeds.map((s, i) => ({
  ...s,
  id: `pauta-${String(i + 1).padStart(2, '0')}`,
  dataPrevista: '',
  status: 'ideia',
  reaproveitamento: reap(),
}));
