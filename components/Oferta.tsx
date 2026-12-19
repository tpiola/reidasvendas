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
              <span>{brl(oferta.projeto)}</span>
              <span className="rv-preco-mais">
                + {brl(oferta.mensalidade)}/mês
              </span>
            </p>
            <p className="rv-preco-nota">{oferta.condicoes}</p>
            <a
              className="rv-btn rv-btn-amarelo rv-btn-grande"
              href={`/go/whatsapp?src=${src}`}
              data-event="click_cta_proposta"
            >
              Pedir proposta
            </a>
          </div>
          <div className="rv-listas">
            <div>
              <Sub>No projeto</Sub>
              <ul>
                {oferta.projetoInclui.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <Sub>Na mensalidade</Sub>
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
