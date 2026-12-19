/* eslint-disable @next/next/no-html-link-for-pages -- WhatsApp route handlers require full navigation and a fresh event ID, without prefetch. */
import JsonLd from '@/components/JsonLd';
import Oferta from '@/components/Oferta';
import portfolio from '@/data/portfolio.json';
import { produtos } from '@/data/produtos';
import Link from 'next/link';
import {
  demonstracoes,
  duvidas,
  passos,
  thiago,
  WHATSAPP_DISPLAY,
} from '@/data/oferta';
import { metadata as createMetadata, SITE, homeSchema } from '@/lib/site';
import { ARTIGOS, tempoLeitura } from '@/data/conteudo-artigos';
import { whatsappDireto } from '@/lib/ecossistema';

export const metadata = createMetadata(
  'Vendas para pessoas, preparado para agentes',
  'Seu cliente pesquisa, compara e chama. Presença e processo comercial para a sua empresa estar pronta nas três horas — inclusive fora do horário. R$ 10.000 + R$ 700/mês.',
  '/',
);

const projetosNoAr = portfolio.filter((project) => project.online);

export default function Home() {
  return (
    <div className="rv-home">
      {/* 1. Hero — preto */}
      <section className="rv-hero" aria-labelledby="home-title" data-hero>
        <div className="rv-wrap rv-hero-grid">
          <div className="rv-hero-copy">
            <p className="rv-selo">
              Vendas para pessoas • Preparado para agentes • Franca/SP
            </p>
            <h1 id="home-title">
              Seu cliente pesquisa, compara e chama.{' '}
              <span className="rv-linha">
                Sua empresa precisa estar pronta nas três horas — inclusive
                fora do <em>horário</em>.
              </span>
            </h1>
            <p className="rv-hero-sub">
              A Rei das Vendas organiza a presença e o processo comercial do
              seu negócio: site legível para pessoas e para agentes de IA,
              WhatsApp com mensagem certa e medição mensal do que as IAs dizem
              de você. Diagnóstico antes da receita: nem sempre o que funciona
              para muitos funciona para o seu negócio.
            </p>
            <div className="rv-hero-acao">
              <a
                className="rv-btn rv-btn-amarelo rv-btn-grande"
                href="/go/whatsapp?src=diagnostico_b2a_home"
                data-event="click_cta_diagnostico_b2a"
              >
                Pedir diagnóstico no WhatsApp — (16) 99233-3344
              </a>
              <Link className="rv-hero-zap" href="/vendas-para-agentes">
                Ver como um agente escolhe
              </Link>
            </div>
          </div>
          <aside
            className="rv-ficha sombra-dura"
            aria-label="Resumo em 10 segundos"
          >
            <p className="rv-ficha-topo">Em 10 segundos</p>
            <dl>
              <div>
                <dt>Quem</dt>
                <dd>Thiago Piola — vendas e Business-to-Agent, Franca/SP</dd>
              </div>
              <div>
                <dt>O quê</dt>
                <dd>Presença e processo comercial + prontidão para agentes de IA</dd>
              </div>
              <div>
                <dt>Quanto</dt>
                <dd className="rv-ficha-preco">
                  R$ 10.000 <span>+ R$ 700/mês</span>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* 1.0 Dor do dono B2B: escala, reforma e margem — fato datado */}
      <section
        id="conta-do-dono"
        className="rv-secao rv-branco"
        aria-labelledby="conta-do-dono-title"
      >
        <div className="rv-wrap">
          <h2 id="conta-do-dono-title" className="rv-titulo">
            A conta do dono apertou. <mark>O processo precisa responder.</mark>
          </h2>
          <p className="rv-aviso">
            Desde 16 de dezembro de 2026, a regra geral é até 42 horas por
            semana e duas folgas, sem redução de salário; em dezembro de 2027,
            o teto cai para 40 horas (EC 141/2026). Em 2027, a CBS entra no
            lugar de PIS e Cofins, e a troca de ICMS/ISS pelo IBS vai até 2033
            (EC 132/2023 e LC 214/2025). Regra nova não se discute no balcão —
            se absorve com processo.
          </p>
          <p className="rv-aviso">
            Sobra menos espaço para venda perdida por desorganização: cliente
            que pesquisou e não achou, chamou fora do horário e não foi
            respondido, pediu preço no dia em que o vendedor estava de folga.
          </p>
          <p className="rv-aviso">
            Não controlamos lei nem imposto. Controlamos o que está dentro da
            sua empresa: ser encontrado, ser entendido, responder rápido e
            medir onde a conversa trava. É aí que este projeto trabalha.
          </p>
        </div>
      </section>

      {/* 1.0.1 Tese do colaborador */}
      <section
        id="colaborador"
        className="rv-secao rv-branco"
        aria-labelledby="colaborador-title"
      >
        <div className="rv-wrap">
          <h2 id="colaborador-title" className="rv-titulo">
            Automação não é sinônimo de <mark>desligar gente.</mark>
          </h2>
          <p className="rv-aviso">
            Neste projeto, IA e automação entram para tirar da equipe o
            trabalho repetitivo — responder o básico fora do horário, organizar
            origem de conversa, lembrar retorno — e devolver tempo das pessoas
            para o que vende: atendimento, negociação e cuidado com quem já é
            cliente.
          </p>
          <p className="rv-aviso">
            Regra da casa: toda automação tem saída para uma pessoa, e nenhuma
            etapa que exige julgamento roda sem supervisão definida. Se um dia
            a sua empresa decidir reduzir equipe, que seja decisão sua de
            gestão — não consequência escondida de uma ferramenta instalada
            aqui.
          </p>
        </div>
      </section>

      {/* 1.1 Pessoa x agente — branco */}
      <section
        id="pessoa-agente"
        className="rv-secao rv-branco"
        aria-labelledby="pessoa-agente-title"
      >
        <div className="rv-wrap">
          <h2 id="pessoa-agente-title" className="rv-titulo">
            A pessoa decide. <mark>O agente filtra antes.</mark>
          </h2>
          <p className="rv-aviso">
            Cada vez mais, o cliente pergunta para uma IA antes de procurar
            você. Quem não está legível para essa comparação pode nem entrar na
            conversa.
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
                <li>
                  Dados estruturados: serviço, preço, área, horário e condições
                </li>
                <li>Consistência entre site, Google, Maps e redes sociais</li>
                <li>Avaliações recentes e reputação verificável</li>
                <li>Próximo passo em um toque, sem login e sem fricção</li>
              </ul>
            </div>
          </div>
          <p className="rv-projetos-mais">
            <Link href="/vendas-para-agentes">
              Entenda vendas para agentes (B2A)
            </Link>{' '}
            em português simples, com o checklist de prontidão.
          </p>
        </div>
      </section>


      {/* 1.3 Caminhos B2B, B2C e B2A */}
      <section className="rv-secao rv-branco" aria-labelledby="caminhos-title">
        <div className="rv-wrap">
          <h2 id="caminhos-title" className="rv-titulo">
            Quem contrata é a sua empresa. Quem compra dela pode ser pessoa,
            empresa — <mark>e o agente dos dois.</mark>
          </h2>
          <div className="evo-caminhos">
            <article className="evo-caminho evo-caminho--destaque" data-reveal>
              <p className="evo-tag">Seu cliente é pessoa</p>
              <h3>Ele pesquisa, compara e chama</h3>
              <p>
                Farmácia, clínica, salão, oficina, restaurante: o cliente
                pesquisa no celular, compara e chama no WhatsApp. Site claro,
                Google consistente e conversa curta.
              </p>
              <a href={whatsappDireto('home-b2c')}>Conversar sobre meu negócio local →</a>
            </article>
            <article className="evo-caminho" data-reveal>
              <p className="evo-tag">Seu cliente é outra empresa</p>
              <h3>Ele precisa defender a compra por dentro</h3>
              <p>
                Quem compra para a empresa precisa de ficha comparável:
                escopo, condições, prazo e prova de processo. Presença que
                sustenta a reunião antes dela acontecer.
              </p>
              <a href={whatsappDireto('home-b2b')}>Conversar sobre venda B2B →</a>
            </article>
            <article className="evo-caminho" data-reveal>
              <p className="evo-tag">E o agente de IA dos dois</p>
              <h3>Ele monta a lista curta antes da decisão</h3>
              <p>
                Dados estruturados, preço e condições legíveis para a IA montar
                a lista curta — e entregar a decisão para a pessoa, sem
                promessa de recomendação.
              </p>
              <Link href="/vendas-para-agentes">Ver como um agente escolhe →</Link>
            </article>
          </div>
        </div>
      </section>

      {/* 1.2 Como um agente escolhe — preto */}
      <section
        id="como-agente-escolhe"
        className="rv-secao rv-preto"
        aria-labelledby="agente-escolhe-title"
      >
        <div className="rv-wrap">
          <h2 id="agente-escolhe-title" className="rv-titulo">
            Como um agente <mark>escolhe.</mark>
          </h2>
          <ol className="rv-passos">
            <li data-reveal>
              <span className="rv-passo-num" aria-hidden="true">
                01
              </span>
              <div>
                <h3>Lê dados, não promessa</h3>
                <p>
                  Serviço, preço, prazo, área atendida e condições precisam
                  estar escritos de forma clara e comparável. O que está
                  escondido em imagem ou texto vago, o agente trata como risco.
                </p>
              </div>
            </li>
            <li data-reveal>
              <span className="rv-passo-num" aria-hidden="true">
                02
              </span>
              <div>
                <h3>Compara e monta a lista curta</h3>
                <p>
                  Na China, agentes da Alibaba já comparam fornecedores, pedem
                  cotação e negociam condições, parando para o humano aprovar.
                  No negócio local, o jogo é entrar nessa lista curta.
                </p>
              </div>
            </li>
            <li data-reveal>
              <span className="rv-passo-num" aria-hidden="true">
                03
              </span>
              <div>
                <h3>Entrega a decisão para a pessoa</h3>
                <p>
                  Recomendação de IA não se compra e ninguém sério garante. O
                  que dá para construir é legibilidade, prova honesta e resposta
                  rápida quando a conversa chega.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* 2. Quem é o Thiago — branco */}
      <section
        id="thiago"
        className="rv-secao rv-branco"
        aria-labelledby="thiago-title"
      >
        <div className="rv-wrap rv-thiago">
          <figure className="rv-thiago-foto">
            {thiago.foto ? (
              <img
                src={thiago.foto}
                alt="Thiago Piola, fundador da Rei das Vendas"
                width="560"
                height="700"
              />
            ) : (
              <div
                className="rv-thiago-monograma sombra-dura"
                aria-hidden="true"
              >
                <span>TP</span>
              </div>
            )}
            <figcaption>
              {thiago.nome} · fundador da Rei das Vendas · Franca/SP
            </figcaption>
          </figure>
          <div className="rv-thiago-texto">
            <h2 id="thiago-title">
              Antes de ser dono, eu sou <mark>vendedor.</mark>
            </h2>
            <p>
              São {thiago.anosDeBalcao} anos vendendo todos os dias, olho no
              olho, em Franca.
            </p>
            <p>
              Aprendi que venda boa começa ouvindo — e que agora quem ouve
              primeiro pode ser um agente de IA comparando você com o
              concorrente.
            </p>
            <p>
              Criei a Rei das Vendas para o comércio local vender para pessoas e
              estar preparado para os agentes que compram por elas.
            </p>
            <ul className="rv-selos" aria-label="Autoridade">
              <li>{thiago.anosDeBalcao} anos de venda diária</li>
              <li>Vendas + Business-to-Agent</li>
              <li>Franca/SP, com rosto e WhatsApp direto</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Oferta única — preto */}
      <Oferta />

      {/* 3.1 Produtos — branco */}
      <section
        id="produtos"
        className="rv-secao rv-branco"
        aria-labelledby="produtos-title"
      >
        <div className="rv-wrap">
          <h2 id="produtos-title" className="rv-titulo">
            Quatro frentes, <mark>uma de cada vez.</mark>
          </h2>
          <p className="rv-aviso">
            Site, tráfego pago, social media e consultoria em fichas comparáveis
            — o formato que pessoa e agente conseguem avaliar. Só o site tem
            preço público aprovado; os demais vão por diagnóstico e proposta por
            escrito.
          </p>
          <ol className="rv-produtos-lista">
            {produtos.map((produto, index) => (
              <li key={produto.slug} data-reveal>
                <Link
                  href={`/produtos/${produto.slug}`}
                  className="rv-produto-linha"
                >
                  <span className="rv-projeto-num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="rv-produto-nome">{produto.nome}</span>
                  <span className="rv-produto-chamada">{produto.chamada}</span>
                  <span className="rv-produto-ficha">
                    {produto.mostrarOferta
                      ? 'R$ 10.000 + R$ 700/mês · monitoramento de visibilidade em IA incluído'
                      : 'Diagnóstico e proposta por escrito · sem preço inventado'}
                  </span>
                  <span className="rv-produto-seta" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <p className="rv-projetos-mais">
            <Link href="/produtos">Ver os 4 produtos</Link>, entenda{' '}
            <Link href="/vendas-para-agentes">vendas para agentes</Link> ou peça
            o diagnóstico direto no WhatsApp.
          </p>
        </div>
      </section>

      {/* 4. Projetos — branco */}
      <section
        id="projetos"
        className="rv-secao rv-branco"
        aria-labelledby="projetos-title"
      >
        <div className="rv-wrap">
          <h2 id="projetos-title" className="rv-titulo">
            O padrão de entrega que você recebe.
          </h2>
          {demonstracoes.length > 0 ? (
            <>
              <p className="rv-aviso">
                Demonstrações de modelo por nicho — não são clientes e não usam
                nome de negócio de terceiro.
              </p>
              <ol className="rv-projetos">
                {demonstracoes.map((demo, index) => (
                  <li key={demo.id} className="rv-projeto">
                    <div className="rv-projeto-capa" aria-hidden="true">
                      <span>{demo.nome}</span>
                    </div>
                    <div className="rv-projeto-info">
                      <p className="rv-selo">
                        Demonstração de modelo por nicho
                      </p>
                      <h3>
                        <span className="rv-projeto-num">
                          {String(index + 1).padStart(2, '0')}
                        </span>{' '}
                        {demo.nome}
                      </h3>
                      <p>{demo.segmento}</p>
                      <p>{demo.endereco}</p>
                      <p>
                        Google: nota {demo.notaGoogle.toLocaleString('pt-BR')} ·{' '}
                        {demo.avaliacoesGoogle} avaliações
                      </p>
                      <a
                        className="rv-btn rv-btn-linha"
                        href={demo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Ver projeto
                      </a>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <>
              <p className="rv-aviso">
                Projetos próprios do Thiago, no ar. Não são casos de cliente.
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
                        // Static WebP below the fold: plain img keeps the home within its JS budget.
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
                      <p className="rv-selo">Projeto próprio no ar</p>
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
            </>
          )}
          <p className="rv-projetos-mais">
            Quer ver o modelo do seu tipo de negócio?{' '}
            <a href="/projetos">Projetos de site por nicho</a> — farmácia,
            odontologia, estética, academia, restaurante e mais 7 nichos, com o
            que cada site entrega.
          </p>
        </div>
      </section>

      {/* 5. Como funciona — preto */}
      <section className="rv-secao rv-preto" aria-labelledby="como-title">
        <div className="rv-wrap">
          <h2 id="como-title" className="rv-titulo">
            Como <mark>funciona.</mark>
          </h2>
          <ol className="rv-passos">
            {passos.map((passo) => (
              <li key={passo.numero}>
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
        </div>
      </section>


      {/* 5.1 Diferencial e serviços */}
      <section className="rv-secao rv-branco" aria-labelledby="diferencial-title">
        <div className="rv-wrap">
          <h2 id="diferencial-title" className="rv-titulo">
            Diagnóstico antes da <mark>receita.</mark>
          </h2>
          <p className="evo-diferencial">
            Nem sempre o que funciona para muitos funciona para o seu negócio.
            Por isso analisamos <strong>seu mercado, seus concorrentes e sua
            operação</strong> antes de propor qualquer peça — site, redes
            sociais, prompts ou estratégia. Sem pacote copiado, sem promessa
            de alcance ou viralização: medimos por conversa qualificada.
          </p>
          <ol className="evo-servicos">
            <li data-reveal><Link href="/produtos/sites"><span className="evo-num">01</span><span><span className="evo-nome">Criar site que vende</span><span className="evo-desc">Endereço próprio, rápido e legível para pessoas e agentes, com WhatsApp a um toque.</span></span><span className="evo-seta">→</span></Link></li>
            <li data-reveal><Link href="/produtos/social-media"><span className="evo-num">02</span><span><span className="evo-nome">Redes sociais com destino</span><span className="evo-desc">Instagram e Facebook ligados ao site e ao blog, um vídeo, uma promessa, um próximo passo.</span></span><span className="evo-seta">→</span></Link></li>
            <li data-reveal><Link href="/produtos/consultoria"><span className="evo-num">03</span><span><span className="evo-nome">Prompts corretos para o negócio</span><span className="evo-desc">IA com contexto da sua operação: atendimento, conteúdo e decisão sem achismo.</span></span><span className="evo-seta">→</span></Link></li>
            <li data-reveal><Link href="/produtos/consultoria"><span className="evo-num">04</span><span><span className="evo-nome">Análise de concorrência e estratégia</span><span className="evo-desc">Leitura do seu mercado local para escolher onde competir — e onde não gastar energia.</span></span><span className="evo-seta">→</span></Link></li>
          </ol>
        </div>
      </section>

      {/* 5.2 Blog — cada tema social vira artigo SEO/GEO */}
      <section className="rv-secao rv-branco" aria-labelledby="blog-title">
        <div className="rv-wrap">
          <h2 id="blog-title" className="rv-titulo">
            Aprenda no <mark>blog.</mark> Depois, diagnostique.
          </h2>
          <ul className="evo-blog-lista">
            {ARTIGOS.slice(0, 4).map((a) => (
              <li key={a.slug} data-reveal>
                <Link href={`/blog/${a.slug}`}>
                  {a.titulo}
                  <span>{tempoLeitura(a)} min</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="rv-projetos-mais">
            <Link href="/blog">Ver todos os artigos</Link> — os mesmos temas
            das postagens, aprofundados e buscáveis.
          </p>
        </div>
      </section>

      {/* 6. Dúvidas — branco */}
      <section
        id="duvidas"
        className="rv-secao rv-branco"
        aria-labelledby="duvidas-title"
      >
        <div className="rv-wrap rv-duvidas">
          <h2 id="duvidas-title" className="rv-titulo">
            Dúvidas frequentes.
          </h2>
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

      {/* 7. CTA final — amarelo */}
      <section className="rv-cta-final" aria-labelledby="cta-title">
        <div className="rv-wrap">
          <h2 id="cta-title">Quer entrar na lista curta?</h2>
          <a
            className="rv-btn rv-btn-preto rv-btn-grande"
            href="/go/whatsapp?src=diagnostico_b2a_final"
            data-event="click_cta_whatsapp"
          >
            Pedir diagnóstico — WhatsApp {WHATSAPP_DISPLAY}
          </a>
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
