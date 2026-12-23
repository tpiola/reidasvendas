import Link from 'next/link';
import { brl, oferta } from '@/data/oferta';

export default function Oferta({
  headingLevel = 2,
  src = 'oferta',
}: {
  headingLevel?: 1 | 2;
  src?: string;
}) {
  const Titulo = headingLevel === 1 ? 'h1' : 'h2';
  const Sub = headingLevel === 1 ? 'h2' : 'h3';
  return (
    <section
      id="oferta"
      className="rv-secao rv-preto rv-oferta"
      aria-labelledby="oferta-title"
    >
      <div className="rv-wrap">
        <Titulo id="oferta-title" className="rv-titulo rv-titulo-amarelo">
          Um projeto. Uma mensalidade. Sem surpresa.
        </Titulo>
        <div className="rv-oferta-grid">
          <div className="rv-preco sombra-dura">
            <p className="rv-preco-rotulo">{oferta.nome}</p>
            <p className="rv-preco-valor" aria-label={oferta.rotulo}>
              <span>
                {brl(oferta.projeto)} <small>uma vez — o projeto</small>
              </span>
              <span className="rv-preco-mais">
                + {brl(oferta.mensalidade)}/mês{' '}
                <small>recorrente — monitoramento e cuidado</small>
              </span>
            </p>
            <p className="rv-preco-nota">
              O valor único constrói site, ficha comercial e consistência em
              Google, Maps e perfis. A mensalidade mantém vigilância de
              visibilidade em IA, correções, placar mensal e atendimento no
              WhatsApp. {oferta.condicoes}
            </p>
            <a
              className="rv-btn rv-btn-amarelo rv-btn-grande"
              href={`/go/whatsapp?src=${src}`}
              data-event="cta_click"
              data-placement={src}
              data-destination="proposta"
            >
              Pedir proposta no WhatsApp
            </a>
            <p className="rv-preco-nota">
              Você recebe escopo, prazo e condições por escrito antes de
              decidir — pedir proposta não contrata nada. Não é para quem quer
              só um site bonito sem monitoramento. Antes de decidir,{' '}
              <Link
                href="/diagnostico?utm_source=site&utm_medium=oferta&utm_campaign=revamp-2026-12"
                data-event="cta_click"
                data-placement="oferta"
                data-destination="diagnostico"
              >
                faça o diagnóstico gratuito de 2 minutos
              </Link>{' '}
              e veja sua etapa mais fraca.
            </p>
          </div>
          <div className="rv-listas">
            <div>
              <Sub>No projeto — pagamento único</Sub>
              <ul>
                {oferta.projetoInclui.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <Sub>Na mensalidade — recorrente</Sub>
              <ul>
                {oferta.mensalidadeInclui.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rv-nao">
              <Sub>Não inclui</Sub>
              <ul>
                {oferta.naoInclui.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
