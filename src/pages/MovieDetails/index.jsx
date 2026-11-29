import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const ChaveApiOmdb = '5262455f';

const DetalhesFilme = () => {
  const { id: IdFilme } = useParams();
  const [Resultado, DefinirResultado] = useState(null);

  useEffect(() => {
    const Controlador = new AbortController();

    const BuscarDetalhes = async () => {
      try {
        const Parametros = new URLSearchParams({
          i: IdFilme,
          apikey: ChaveApiOmdb,
        });
        const Resposta = await fetch(`https://www.omdbapi.com/?${Parametros}`, {
          signal: Controlador.signal,
        });

        if (!Resposta.ok) {
          throw new Error(`OMDb request failed: ${Resposta.status}`);
        }

        const Dados = await Resposta.json();
        if (Dados.Response !== 'True') {
          throw new Error(Dados.Error || 'Could not find this movie.');
        }

        console.log('Movie details:', Dados);
        DefinirResultado({ Id: IdFilme, Filme: Dados });
      } catch (Erro) {
        if (Erro.name !== 'AbortError') {
          console.error('Could not fetch movie details:', Erro);
          DefinirResultado({ Id: IdFilme, Erro: Erro.message });
        }
      }
    };

    BuscarDetalhes();

    return () => Controlador.abort();
  }, [IdFilme]);

  const ResultadoAtual = Resultado?.Id === IdFilme ? Resultado : null;
  if (!ResultadoAtual) {
    return (
      <main className="PaginaDetalhes">
        <p className="MensagemDetalhes">Loading movie details...</p>
      </main>
    );
  }
  if (ResultadoAtual.Erro) {
    return (
      <main className="PaginaDetalhes">
        <p className="MensagemDetalhes MensagemDetalhesErro">{ResultadoAtual.Erro}</p>
        <Link to="/" className="LinkVoltar">Back to home</Link>
      </main>
    );
  }

  const Filme = ResultadoAtual.Filme;

  return (
    <main className="PaginaDetalhes">
      <Link to="/" className="LinkVoltar">← Back to collection</Link>
      <article className="DetalhesFilme">
        <div className="DetalhesFilmeCartaz">
          {Filme.Poster && Filme.Poster !== 'N/A' ? (
            <img src={Filme.Poster} alt={`Poster for ${Filme.Title}`} />
          ) : (
            <div className="CartazIndisponivel">Poster unavailable</div>
          )}
        </div>
        <div className="DetalhesFilmeConteudo">
          <p className="RotuloDestaque">{Filme.Type} · {Filme.Year}</p>
          <h1>{Filme.Title}</h1>
          <p className="DetalhesFilmeMetadados">
            {Filme.Runtime} <span>·</span> {Filme.Rated}
          </p>
          <div className="AvaliacaoFilme">
            <span aria-hidden="true">★</span>
            <strong>{Filme.imdbRating}</strong>
            <span>/ 10 on IMDb</span>
            {Filme.imdbVotes && Filme.imdbVotes !== 'N/A' && (
              <span>· {Filme.imdbVotes} votes</span>
            )}
          </div>
          <p className="DetalhesFilmeGenero">{Filme.Genre}</p>
          <section className="DetalhesFilmeSinopse">
            <h2>Synopsis</h2>
            <p>{Filme.Plot}</p>
          </section>
          <div className="CreditosFilme">
            <div>
              <span>Director</span>
              <strong>{Filme.Director}</strong>
            </div>
            <div>
              <span>Cast</span>
              <strong>{Filme.Actors}</strong>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
};

export default DetalhesFilme;