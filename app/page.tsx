/* eslint-disable @next/next/no-html-link-for-pages -- WhatsApp route handlers require full navigation and a fresh event ID, without prefetch. */
import JsonLd from '@/components/JsonLd';
import HeroMedia from '@/components/HeroMedia';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import Oferta from '@/components/Oferta';
import portfolio from '@/data/portfolio.json';
import { produtos } from '@/data/produtos';
import Link from 'next/link';
import { duvidas, passos, thiago, WHATSAPP_DISPLAY } from '@/data/oferta';
import { metadata as createMetadata, SITE, homeSchema } from '@/lib/site';
import { ARTIGOS, tempoLeitura } from '@/data/conteudo-artigos';

export const metadata = createMetadata(
  'Negócio local em Franca achado, entendido e chamado',
  'Seu cliente pesquisou, comparou e chamou o concorrente? Diagnóstico gratuito de 2 minutos para negócio local em Franca ser achado, entendido e chamado — por pessoas e pelos agentes de IA delas. R$ 10.000 + R$ 700/mês.',
  '/',
);

const projetosNoAr = portfolio.filter((project) => project.online);
const DIAG = '/diagnostico?utm_source=site&utm_medium=hero&utm_campaign=revamp-2026-12';

const cenas = [
  {
    titulo: 'A escala fecha. A margem, não.',
    texto:
      'Equipe, custo e operação apertam todo mês — e cada cliente que não chega vira custo fixo sem receita do outro lado. Presença comercial não é enfeite: é a parte da operação que traz a conversa antes do balcão.',
    ponte: 'O diagnóstico mostra onde a conversa está vazando.',
  },
  {
    titulo: 'Ele pesquisou no celular. Chamou o concorrente.',
    texto:
      'O cliente comparou horário, serviço, preço e avaliação em segundos — e chamou quem apareceu claro primeiro. Você nem soube que perdeu essa venda.',
    ponte: 'Ser achado e entendido vem antes de ser escolhido.',
  },
  {
    titulo: 'Você é o gargalo: tudo passa por você.',
    texto:
      'Preço, dúvida, horário, endereço: as mesmas perguntas o dia inteiro, enquanto a venda de verdade espera. Informação clara no lugar certo devolve tempo do dono.',
    ponte: 'Site, Google e WhatsApp dizendo a mesma coisa, sem você repetir.',
  },
];

const mecanismo = [
  {
    nome: 'Acha',
    cliente: 'Pesquisa o serviço e a cidade no celular.',
    entrega:
      'Site, Google e perfis com nome, horário, área e telefone consistentes — a mesma informação em todo lugar.',
  },
  {
    nome: 'Confia',
    cliente: 'Compara serviço, preço, processo e prova.',
    entrega:
      'Ficha comercial clara, perguntas respondidas antes da conversa e prova honesta, sem número inventado.',
  },
  {
    nome: 'Chama',
    cliente: 'Toca e fala com você, sem labirinto.',
    entrega:
      'WhatsApp a um toque, com a mensagem já contextualizada por serviço e origem do clique.',
  },
];

export default function Home() {
  return (
    <div className="rv-home">
      {/* 0. Slot de vídeo acima do hero — sem asset real no repo,
          HeroMedia renderiza o fallback editorial (ver componente). */}
      <HeroMedia />
      {/* 1. Hero — "A conta chegou": site como extrato de margem.
          Âncora visual sem foto: coroa + extrato preto + tela real do
          diagnóstico. Nenhum valor inventado no extrato. */}
      <section className="rv-hero" aria-labelledby="home-title" data-hero>
        <div className="rv-wrap rv-hero-grid">
          <div className="rv-hero-copy">
            <p className="rv-selo">Rei das Vendas · Franca/SP · negócio local</p>
            <p className="rv-hero-tese">
              Vendas para pessoas. Preparado para agentes.
            </p>
            <h1 id="home-title">
              Sua loja vende.
              <span className="rv-linha">
                A <em>margem</em> fica?
              </span>
            </h1>
            <p className="rv-hero-sub">
              Com a discussão da escala 5x2 e a reforma tributária no
              horizonte, cada venda precisa sobrar — não só entrar. E o
              cliente que pesquisou, comparou e chamou o concorrente não
              aparece em extrato nenhum. Construímos a presença comercial do
              seu negócio para ser achado, entendido e chamado — pela pessoa
              e pelo agente de IA que pesquisa por ela. Vendas para pessoas.
              Preparado para agentes.
            </p>
            <div className="rv-hero-acao">
              <Link
                className="rv-btn rv-btn-extrato"
                href={DIAG}
                data-event="cta_click"
                data-placement="home_hero"
                data-destination="diagnostico"
              >
                Fazer o diagnóstico de 2 minutos
              </Link>
              <a className="rv-hero-zap" href="/go/whatsapp?src=home_hero">
                Falar no WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </div>
            <p className="rv-cta-espera">
              <strong>2 minutos · grátis · sem cadastro.</strong> Você sai com
              o placar Acha → Confia → Chama e a prioridade nº 1 para corrigir
              primeiro. Depois, só se quiser, leva o resultado para o WhatsApp
              — sem compromisso e sem proposta automática.
            </p>
            <p className="rv-hero-prova">
              12 anos vendendo em Franca · preço fechado por escrito · sem
              promessa de venda ou de posição no Google.
            </p>
          </div>
          <div className="rv-hero-visual">
            <div className="rv-extrato">
              <div className="rv-extrato-topo">
                <img
                  src="/logo/rei-mark.svg"
                  alt=""
                  width="72"
                  height="72"
                  fetchPriority="high"
                  aria-hidden="true"
                />
                <p>
                  Extrato do dono
                  <span>Franca · SP · comércio local</span>
                </p>
              </div>
              <dl className="rv-extrato-linhas">
                <div><dt>Venda</dt><dd>entra</dd></div>
                <div><dt>Imposto</dt><dd>sai</dd></div>
                <div><dt>Folha</dt><dd>sai</dd></div>
                <div><dt>Custo fixo</dt><dd>sai</dd></div>
                <div className="rv-extrato-sobra">
                  <dt>Sobra</dt><dd aria-label="interrogação">?</dd>
                </div>
              </dl>
              <p className="rv-extrato-nota">
                Sem número inventado: o diagnóstico mostra onde a conversa —
                e a margem — está vazando.
              </p>
              <p className="rv-coroa-faixa">Acha → Confia → Chama</p>
            </div>
            <figure className="rv-aparelho sombra-dura">
              <div className="rv-aparelho-tela">
                <p className="rv-aparelho-topo">
                  Diagnóstico <span>2 min · grátis</span>
                </p>
                <p className="rv-aparelho-pergunta">
                  Seu cliente te acha, confia e chama?
                </p>
                <ul className="rv-aparelho-etapas">
                  <li>
                    <span>Acha</span>
                    <span className="rv-barra"><i style={{ width: '33%' }} /></span>
                    <strong>1/3</strong>
                  </li>
                  <li>
                    <span>Confia</span>
                    <span className="rv-barra"><i style={{ width: '66%' }} /></span>
                    <strong>2/3</strong>
                  </li>
                  <li>
                    <span>Chama</span>
                    <span className="rv-barra"><i style={{ width: '8%' }} /></span>
                    <strong>0/3</strong>
                  </li>
                </ul>
                <p className="rv-aparelho-prioridade">
                  Prioridade nº 1: <strong>Chama</strong> — WhatsApp visível e
                  mensagem com contexto.
                </p>
                <p className="rv-aparelho-botao">Levar resultado para o WhatsApp</p>
              </div>
              <figcaption>
                Tela do diagnóstico real — resultado de exemplo, não é caso de
                cliente.
              </figcaption>
            </figure>
          </div>
        </div>
        <div className="rv-wrap">
          <aside className="rv-ficha rv-ficha-faixa" aria-label="Resumo em 10 segundos">
            <p className="rv-ficha-topo">Em 10 segundos</p>
            <dl>
              <div>
                <dt>Para quem</dt>
                <dd>Negócio local de Franca e região que vende pelo WhatsApp</dd>
              </div>
              <div>
                <dt>O mecanismo</dt>
                <dd>Acha → Confia → Chama, medido no diagnóstico</dd>
              </div>
              <div>
                <dt>Quanto, sem letra miúda</dt>
                <dd className="rv-ficha-preco">
                  R$ 10.000 <small>uma vez, o projeto</small>
                  <span>+ R$ 700/mês <small>monitoramento e cuidado</small></span>
                </dd>
              </div>
              <div>
                <dt>É para você se</dt>
                <dd>
                  Você quer ser achado antes do concorrente — não é site avulso
                  sem monitoramento.
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* 1b. Captura rápida de lead — nome + e-mail + WhatsApp (LGPD),
          destino: POST /api/lead existente (formType 'lead-capture'). */}
      <section
        className="rv-secao rv-lead"
        aria-labelledby="lead-title"
        data-reveal
      >
        <div className="rv-wrap">
          <h2 id="lead-title" className="rv-titulo">
            Prefere que eu <mark>chame você?</mark>
          </h2>
          <p className="rv-lead-sub">
            Deixe nome, e-mail e WhatsApp. Eu respondo pessoalmente — sem
            robô de agência e sem proposta automática.
          </p>
          <LeadCaptureForm
            crmEnabled={
              !!(
                process.env.CRM_API_URL &&
                process.env.CRM_API_KEY &&
                process.env.UPSTASH_REDIS_REST_URL &&
                process.env.UPSTASH_REDIS_REST_TOKEN &&
                process.env.RATE_LIMIT_SALT
              )
            }
          />
        </div>
      </section>

      {/* 2. Espelho da dor — bento assimétrico */}
      <section className="rv-secao rv-branco" aria-labelledby="dor-title">
        <div className="rv-wrap">
          <h2 id="dor-title" className="rv-titulo">
            Três cenas que o dono <mark>conhece.</mark>
          </h2>
          <div className="rv-dor-bento">
            {cenas.map((cena, i) => (
              <article
                key={cena.titulo}
                className={`rv-cena${i === 0 ? ' rv-cena--larga' : ''}`}
                data-reveal
              >
                <p className="rv-cena-num" aria-hidden="true">
                  Cena {String(i + 1).padStart(2, '0')}
                </p>
                <h3>{cena.titulo}</h3>
                <p>{cena.texto}</p>
                <p className="rv-cena-ponte">{cena.ponte}</p>
              </article>
            ))}
          </div>
          <p className="rv-projetos-mais">
            Sem urgência inventada e sem estatística de palco: se uma dessas
            cenas é a sua semana, o{' '}
            <Link href="/diagnostico?utm_source=site&utm_medium=dor&utm_campaign=revamp-2026-12" data-event="cta_click" data-placement="home_dor" data-destination="diagnostico">
              diagnóstico de 2 minutos
            </Link>{' '}
            aponta a etapa mais fraca do seu negócio.
          </p>
        </div>
      </section>

      {/* 3. Mecanismo Acha → Confia → Chama */}
      <section id="mecanismo" className="rv-secao rv-preto" aria-labelledby="mecanismo-title">
        <div className="rv-wrap">
          <h2 id="mecanismo-title" className="rv-titulo">
            Acha. Confia. <mark>Chama.</mark>
          </h2>
          <p className="rv-aviso">
            Uma taxonomia só — no diagnóstico, no blog e na entrega. Cada etapa
            tem o que o cliente faz e o que o seu negócio controla.
          </p>
          <ol className="rv-mecanismo">
            {mecanismo.map((etapa, i) => (
              <li key={etapa.nome} data-reveal>
                <span className="rv-passo-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{etapa.nome}</h3>
                <p>
                  <strong>O cliente:</strong> {etapa.cliente}
                </p>
                <p>
                  <strong>Entregamos:</strong> {etapa.entrega}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. B2A — segunda camada */}
      <section id="pessoa-agente" className="rv-secao rv-branco" aria-labelledby="pessoa-agente-title">
        <div className="rv-wrap">
          <h2 id="pessoa-agente-title" className="rv-titulo">
            E quando quem pesquisa por ele <mark>é um agente?</mark>
          </h2>
          <p className="rv-aviso">
            Cada vez mais, o cliente pergunta para uma IA antes de procurar
            você. A pessoa decide; o agente filtra antes. Quem não está legível
            para essa comparação pode nem entrar na conversa — e recomendação
            de IA não se compra, ninguém sério garante.
          </p>
          <div className="rv-compara">
            <div className="rv-compara-col" data-reveal>
              <h3>O que a pessoa compara</h3>
              <ul>
                <li>Confiança no rosto, na história e no atendimento</li>
                <li>Preço claro, sem surpresa depois</li>
                <li>Facilidade de chamar no WhatsApp e ser respondido</li>
                <li>Avaliações e indicação de quem já comprou</li>
              </ul>
            </div>
            <div className="rv-compara-col rv-compara-agente" data-reveal>
              <h3>O que o agente compara</h3>
              <ul>
                <li>Dados estruturados: serviço, preço, área, horário e condições</li>
                <li>Consistência entre site, Google, Maps e redes sociais</li>
                <li>Avaliações recentes e reputação verificável</li>
                <li>Próximo passo em um toque, sem login e sem fricção</li>
              </ul>
            </div>
          </div>
          <p className="rv-projetos-mais">
            <Link href="/vendas-para-agentes" prefetch={false} data-event="cta_click" data-placement="home_b2a" data-destination="b2a">
              Entenda vendas para agentes (B2A)
            </Link>{' '}
            em português simples, com o checklist de prontidão — ou{' '}
            <a href="/go/whatsapp?src=home_b2a">pergunte no WhatsApp</a> como o
            seu negócio aparece hoje.
          </p>
        </div>
      </section>

      {/* 5. Prova honesta */}
      <section id="projetos" className="rv-secao rv-branco" aria-labelledby="projetos-title">
        <div className="rv-wrap">
          <h2 id="projetos-title" className="rv-titulo">
            Prova honesta, <mark>sem case inventado.</mark>
          </h2>
          <p className="rv-aviso">
            Projetos próprios do Thiago, no ar. Não são casos de cliente. As
            demonstrações por nicho são modelos rotulados — servem para você
            ver o padrão de entrega, não para fingir resultado.
          </p>
          <ol className="rv-projetos">
            {projetosNoAr.map((project, index) => (
              <li key={project.id} className="rv-projeto" data-reveal>
                <figure className="rv-projeto-tela sombra-dura rv-tilt">
                  <div className="rv-projeto-barra" aria-hidden="true">
                    <span className="rv-projeto-marca" />
                    <span>{new URL(project.url).hostname}</span>
                  </div>
                  {project.screenshot ? (
                    <img
                      src={project.screenshot.src}
                      width={project.screenshot.width}
                      height={project.screenshot.height}
                      loading="lazy"
                      decoding="async"
                      alt={`Página inicial de ${project.title}, capturada em ${new Date(`${project.screenshot.capturedAt}T12:00:00`).toLocaleDateString('pt-BR')}`}
                    />
                  ) : (
                    <div className="rv-projeto-capa" aria-hidden="true">
                      <span>{project.title}</span>
                    </div>
                  )}
                </figure>
                <div className="rv-projeto-info">
                  <p className="rv-selo">Projeto próprio no ar — demonstração</p>
                  <h3>
                    <span className="rv-projeto-num">
                      {String(index + 1).padStart(2, '0')}
                    </span>{' '}
                    {project.title}
                  </h3>
                  <p>{project.category}.</p>
                  <a
                    className="rv-btn rv-btn-linha"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver projeto ${project.title}, em nova aba`}
                  >
                    Ver projeto
                  </a>
                </div>
              </li>
            ))}
          </ol>
          <div className="rv-comparativo" data-reveal>
            <p className="rv-selo">Demonstração ilustrativa — não é cliente nem medição</p>
            <h3>O que o cliente compara em segundos</h3>
            <div className="rv-comparativo-grid">
              <figure className="rv-mock rv-mock--antes">
                <figcaption>Presença genérica</figcaption>
                <div className="rv-mock-tela" aria-hidden="true">
                  <p className="rv-mock-titulo rv-mock-titulo--fraco">Bem-vindo ao nosso site</p>
                  <p>Horário? Preço? Área atendida? Não aparece.</p>
                  <p>Telefone escondido no rodapé.</p>
                  <span className="rv-mock-botao rv-mock-botao--fraco">Saiba mais</span>
                </div>
                <p>O cliente volta para a busca — e chama quem respondeu primeiro.</p>
              </figure>
              <figure className="rv-mock rv-mock--padrao">
                <figcaption>Padrão Rei das Vendas</figcaption>
                <div className="rv-mock-tela" aria-hidden="true">
                  <p className="rv-mock-titulo">Serviço, preço e horário claros</p>
                  <p>Ficha comparável para pessoa e agente.</p>
                  <p>WhatsApp a um toque, com contexto.</p>
                  <span className="rv-mock-botao">Chamar no WhatsApp</span>
                </div>
                <p>Acha, confia e chama — sem labirinto e sem promessa inventada.</p>
              </figure>
            </div>
          </div>
          <div className="rv-placar" data-reveal>
            <p className="rv-selo">Exemplo ilustrativo do formato — não é resultado de cliente</p>
            <h3>O placar mensal que a mensalidade entrega</h3>
            <table>
              <caption className="rv-sr">
                Exemplo ilustrativo do placar mensal de visibilidade
              </caption>
              <thead>
                <tr>
                  <th scope="col">Pergunta feita às IAs</th>
                  <th scope="col">O que responderam</th>
                  <th scope="col">Correção do mês</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>“Quem vende [serviço] em Franca?”</td>
                  <td>Seu negócio citado, horário antigo</td>
                  <td>Horário corrigido em site e perfis</td>
                </tr>
                <tr>
                  <td>“Quanto custa [serviço]?”</td>
                  <td>Preço não encontrado</td>
                  <td>Ficha de preço publicada e estruturada</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="rv-projetos-mais">
            Quer ver o modelo do seu tipo de negócio?{' '}
            <Link href="/projetos" prefetch={false} data-event="cta_click" data-placement="home_prova" data-destination="projetos">Demonstrações de site por nicho</Link> —
            farmácia, odontologia, estética, academia, restaurante e mais,
            sempre rotuladas como demonstração.
          </p>
        </div>
      </section>

      {/* 6. Fundador — assinatura e manifesto, sem foto: a coroa e a
          tipografia editorial são a presença. Nenhum placeholder. */}
      <section id="thiago" className="rv-secao rv-branco" aria-labelledby="thiago-title">
        <div className="rv-wrap rv-thiago">
          <div className="rv-manifesto sombra-dura">
            <img
              src="/logo/rei-mark.svg"
              alt=""
              width="120"
              height="120"
              loading="lazy"
              aria-hidden="true"
            />
            <p className="rv-manifesto-anos">
              {thiago.anosDeBalcao} anos
              <span>de balcão em Franca</span>
            </p>
            <p className="rv-manifesto-assinatura">
              {thiago.nome}
              <span>fundador · Rei das Vendas · Franca/SP</span>
            </p>
          </div>
          <div className="rv-thiago-texto">
            <h2 id="thiago-title">
              Antes de ser dono, eu sou <mark>vendedor.</mark>
            </h2>
            <p>
              São {thiago.anosDeBalcao} anos vendendo todos os dias, olho no
              olho, em Franca. Quem atende é quem vende: você fala comigo, não
              com um robô de agência.
            </p>
            <p>
              Aprendi que venda boa começa ouvindo — e que agora quem ouve
              primeiro pode ser um agente de IA comparando você com o
              concorrente. Criei a Rei das Vendas para o comércio local vender
              para pessoas e estar preparado para os agentes que compram por
              elas.
            </p>
            <ul className="rv-selos" aria-label="Autoridade">
              <li>{thiago.anosDeBalcao} anos de venda diária</li>
              <li>Vendas + Business-to-Agent</li>
              <li>Franca/SP, com WhatsApp direto {WHATSAPP_DISPLAY}</li>
            </ul>
            <p className="rv-fundador-acao">
              <a className="text-link" href="/go/whatsapp?src=home_fundador">
                Falar direto com o Thiago no WhatsApp →
              </a>
              <span>
                A mensagem já abre com espaço para seu ramo e cidade — você
                revisa antes de enviar.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* 7. Oferta única */}
      <Oferta src="home_oferta" />

      {/* 8. Como funciona */}
      <section className="rv-secao rv-preto" aria-labelledby="como-title">
        <div className="rv-wrap">
          <h2 id="como-title" className="rv-titulo">
            Como <mark>funciona.</mark>
          </h2>
          <ol className="rv-passos">
            {passos.map((passo) => (
              <li key={passo.numero} data-reveal>
                <span className="rv-passo-num" aria-hidden="true">
                  {passo.numero}
                </span>
                <div>
                  <h3>{passo.titulo}</h3>
                  <p>{passo.texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="rv-projetos-mais">
            Comece pelo passo 1 sem custo:{' '}
            <Link href="/diagnostico?utm_source=site&utm_medium=como-funciona&utm_campaign=revamp-2026-12" data-event="cta_click" data-placement="home_como_funciona" data-destination="diagnostico">
              diagnóstico de 2 minutos
            </Link>
            . Proposta, prazo e cancelamento sempre por escrito, antes de
            começar.
          </p>
        </div>
      </section>

      {/* 9. Produtos secundários */}
      <section id="produtos" className="rv-secao rv-branco" aria-labelledby="produtos-title">
        <div className="rv-wrap">
          <h2 id="produtos-title" className="rv-titulo">
            Quatro produtos. Um objetivo: <mark>vender mais.</mark>
          </h2>
          <p className="rv-aviso">
            Só o site tem preço público aprovado; tráfego pago, social media e
            consultoria vão por diagnóstico e proposta por escrito — sem preço
            inventado.
          </p>
          <ol className="rv-produtos-lista">
            {produtos.map((produto, index) => (
              <li key={produto.slug} data-reveal>
                <Link href={`/produtos/${produto.slug}`} className="rv-produto-linha" prefetch={false} data-event="cta_click" data-placement="home_produtos" data-destination="produto">
                  <span className="rv-projeto-num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="rv-produto-nome">{produto.nome}</span>
                  <span className="rv-produto-chamada">{produto.chamada}</span>
                  <span className="rv-produto-ficha">
                    {produto.mostrarOferta
                      ? 'R$ 10.000 uma vez (projeto) + R$ 700/mês (monitoramento de visibilidade em IA)'
                      : 'Diagnóstico e proposta por escrito · sem preço inventado'}
                  </span>
                  <span className="rv-produto-seta" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 10. Blog */}
      <section className="rv-secao rv-branco" aria-labelledby="blog-title">
        <div className="rv-wrap">
          <h2 id="blog-title" className="rv-titulo">
            Aprenda no <mark>blog.</mark> Depois, diagnostique.
          </h2>
          <ul className="evo-blog-lista">
            {ARTIGOS.slice(0, 4).map((a) => (
              <li key={a.slug} data-reveal>
                <Link href={`/blog/${a.slug}`} prefetch={false} data-event="cta_click" data-placement="home_blog" data-destination="blog">
                  {a.titulo}
                  <span>{tempoLeitura(a)} min</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="rv-projetos-mais">
            <Link href="/blog" prefetch={false} data-event="cta_click" data-placement="home_blog" data-destination="blog">Ver todos os artigos e guias</Link> — os mesmos
            temas das postagens, aprofundados e buscáveis.
          </p>
        </div>
      </section>

      {/* 11. FAQ de objeções */}
      <section id="duvidas" className="rv-secao rv-branco" aria-labelledby="duvidas-title">
        <div className="rv-wrap rv-duvidas">
          <h2 id="duvidas-title" className="rv-titulo">Dúvidas frequentes.</h2>
          <div className="rv-faq">
            {duvidas.map((item, index) => (
              <details key={item.pergunta} open={index === 0}>
                <summary>{item.pergunta}</summary>
                <p>{item.resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CTA final único */}
      <section className="rv-cta-final" aria-labelledby="cta-title">
        <div className="rv-wrap">
          <h2 id="cta-title">Descubra onde sua venda trava. Em 2 minutos.</h2>
          <p className="rv-cta-final-sub">
            2 minutos, grátis e sem cadastro: placar Acha → Confia → Chama e
            prioridade nº 1 na tela. Depois você decide se leva o resultado
            para o WhatsApp {WHATSAPP_DISPLAY} — sem compromisso.
          </p>
          <div className="rv-cta-final-acao">
            <Link
              className="rv-btn rv-btn-preto rv-btn-grande"
              href="/diagnostico?utm_source=site&utm_medium=cta-final&utm_campaign=revamp-2026-12"
              data-event="cta_click"
              data-placement="home_final"
              data-destination="diagnostico"
            >
              Fazer o diagnóstico de 2 minutos
            </Link>
            <a className="rv-cta-final-zap" href="/go/whatsapp?src=home_final">
              Ou falar direto no WhatsApp →
            </a>
          </div>
        </div>
      </section>

      <JsonLd data={homeSchema()} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': SITE + '/#faq',
          mainEntity: duvidas.map((item) => ({
            '@type': 'Question',
            name: item.pergunta,
            acceptedAnswer: { '@type': 'Answer', text: item.resposta },
          })),
        }}
      />
    </div>
  );
}
