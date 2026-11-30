import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const ChaveApiOmdb = import.meta.env.VITE_OMDB_API_KEY;
const IdsImdbBanner = ['tt0111161', 'tt0068646', 'tt0468569'];

const BannerDestaques = () => {
    const [Filmes, DefinirFilmes] = useState([]);
    const [IndiceFilme, DefinirIndiceFilme] = useState(0);

    useEffect(() => {
        const Controlador = new AbortController();

        const CarregarFilmes = async () => {
            try {
                const Resultados = await Promise.all(
                    IdsImdbBanner.map(async (IdImdb) => {
                        const Parametros = new URLSearchParams({
                            i: IdImdb,
                            apikey: ChaveApiOmdb,
                        });
                        const Resposta = await fetch(
                            `https://www.omdbapi.com/?${Parametros}`,
                            { signal: Controlador.signal }
                        );

                        if (!Resposta.ok) {
                            throw new Error(`OMDb request failed: ${Resposta.status}`);
                        }

                        const Filme = await Resposta.json();
                        return Filme.Response === 'True' ? Filme : null;
                    })
                );

                DefinirFilmes(Resultados.filter(Boolean));
            } catch (Erro) {
                if (Erro.name !== 'AbortError') {
                    console.error('Could not load featured movies:', Erro);
                }
            }
        };

        CarregarFilmes();
        return () => Controlador.abort();
    }, []);

    const FilmeAtual = Filmes[IndiceFilme];
    const MudarFilme = (Direcao) => {
        DefinirIndiceFilme((IndiceAtual) => (
            (IndiceAtual + Direcao + Filmes.length) % Filmes.length
        ));
    };

    return (
        <section className="Banner" aria-label="Featured movies">
            {FilmeAtual && (
                <>
                    <Link
                        to={`/movie/${FilmeAtual.imdbID}`}
                        className="BannerFilmeDestaque"
                        aria-label={`View details for ${FilmeAtual.Title}`}
                    >
                        <img
                            src={FilmeAtual.Poster}
                            alt={`Poster for ${FilmeAtual.Title}`}
                        />
                        <span className="BannerInformacoes">
                            <strong>{FilmeAtual.Title}</strong>
                            <span>{FilmeAtual.Year} · {FilmeAtual.Genre}</span>
                        </span>
                    </Link>
                    {Filmes.length > 1 && (
                        <>
                            <button
                                type="button"
                                className="BannerSeta BannerSetaAnterior"
                                onClick={() => MudarFilme(-1)}
                                aria-label="Previous movie"
                            >
                                <span aria-hidden="true">‹</span>
                            </button>
                            <button
                                type="button"
                                className="BannerSeta BannerSetaProximo"
                                onClick={() => MudarFilme(1)}
                                aria-label="Next movie"
                            >
                                <span aria-hidden="true">›</span>
                            </button>
                        </>
                    )}
                </>
            )}
        </section>
    );
};

export default BannerDestaques;