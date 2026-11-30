import { useEffect, useState } from 'react';
import BarraBusca from '../../components/SearchBar';
import CardFilme from '../../components/CardFilme';
import BannerDestaques from '../../components/Banner';
import { IdsImdbDestaque } from '../../dados/Filmes';

const ChaveApiOmdb = import.meta.env.VITE_OMDB_API_KEY;

const BuscarFilmePorId = async (IdImdb, SinalAborto) => {
    const Parametros = new URLSearchParams({
        i: IdImdb,
        apikey: ChaveApiOmdb,
    });
    const Resposta = await fetch(`https://www.omdbapi.com/?${Parametros}`, {
        signal: SinalAborto,
    });

    if (!Resposta.ok) {
        throw new Error(`OMDb request failed: ${Resposta.status}`);
    }

    const Filme = await Resposta.json();
    return Filme.Response === 'True' ? Filme : null;
};

const PaginaInicial = () => {
    const [TermoBusca, DefinirTermoBusca] = useState('');
    const [FilmesDetalhados, DefinirFilmesDetalhados] = useState([]);
    const [Carregando, DefinirCarregando] = useState(true);
    const [ErroBusca, DefinirErroBusca] = useState('');

    const TratarAlteracaoBusca = (Valor) => {
        DefinirTermoBusca(Valor);
        DefinirFilmesDetalhados([]);
        DefinirCarregando(true);
        DefinirErroBusca('');
    };

    useEffect(() => {
        const Consulta = TermoBusca.trim();
        const Controlador = new AbortController();

        const CarregarFilmes = async () => {
            try {
                let IdsImdb = IdsImdbDestaque;

                if (Consulta) {
                    const Parametros = new URLSearchParams({
                        s: Consulta,
                        apikey: ChaveApiOmdb,
                    });
                    const Resposta = await fetch(`https://www.omdbapi.com/?${Parametros}`, {
                        signal: Controlador.signal,
                    });

                    if (!Resposta.ok) {
                        throw new Error(`OMDb request failed: ${Resposta.status}`);
                    }

                    const Dados = await Resposta.json();
                    IdsImdb = Dados.Response === 'True'
                        ? Dados.Search.map((Filme) => Filme.imdbID)
                        : [];
                }

                const Detalhes = await Promise.all(
                    IdsImdb.map((IdImdb) => BuscarFilmePorId(IdImdb, Controlador.signal))
                );

                DefinirFilmesDetalhados(Detalhes.filter(Boolean));
            } catch (Erro) {
                if (Erro.name !== 'AbortError') {
                    DefinirFilmesDetalhados([]);
                    DefinirErroBusca('Could not load movies. Please try again.');
                    console.error('Could not fetch movies from OMDb:', Erro);
                }
            } finally {
                if (!Controlador.signal.aborted) {
                    DefinirCarregando(false);
                }
            }
        };

        const IdTemporizador = Consulta ? setTimeout(CarregarFilmes, 500) : null;
        if (!Consulta) CarregarFilmes();

        return () => {
            if (IdTemporizador) clearTimeout(IdTemporizador);
            Controlador.abort();
        };
    }, [TermoBusca]);

    return (
        <main className="PaginaInicial">
            <BannerDestaques />
            <div className="ConteudoPrincipal">
                <section className="IntroducaoInicial">
                    <p className="RotuloDestaque">Your next movie starts here</p>
                    <h1>Find stories that stay with you.</h1>
                    <p>Explore classics, discover new releases, and find your next favorite.</p>
                </section>
                <section className="SecaoCatalogo" aria-labelledby="TituloCatalogo">
                    <div className="CabecalhoSecao">
                        <div>
                            <p className="RotuloDestaque">Explore the collection</p>
                            <h2 id="TituloCatalogo">
                                {TermoBusca.trim() ? 'Search results' : 'Featured movies'}
                            </h2>
                        </div>
                        {FilmesDetalhados.length > 0 && (
                            <span className="QuantidadeResultados">
                                {FilmesDetalhados.length} {FilmesDetalhados.length === 1 ? 'movie' : 'movies'}
                            </span>
                        )}
                    </div>
                    <BarraBusca
                        Valor={TermoBusca}
                        AoAlterar={TratarAlteracaoBusca}
                        AoLimpar={() => TratarAlteracaoBusca('')}
                        TextoPlaceholder="Search by title..."
                    />
                    {ErroBusca && <p className="MensagemCatalogo MensagemCatalogoErro" role="alert">{ErroBusca}</p>}
                    {!Carregando && !ErroBusca && FilmesDetalhados.length === 0 && (
                        <p className="MensagemCatalogo" role="status">
                            {TermoBusca.trim()
                                ? `No movies found for "${TermoBusca.trim()}".`
                                : 'No featured movies are available right now.'}
                        </p>
                    )}
                    {Carregando && (
                        <p className="MensagemCatalogo" role="status">Loading movies...</p>
                    )}
                    <div className="GradeFilmes">
                        {FilmesDetalhados.map((Filme) => (
                            <CardFilme key={Filme.imdbID} Filme={Filme} />
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
};

export default PaginaInicial;