import { useEffect, useState } from 'react';
import BarraBusca from '../../components/SearchBar';
import CardFilme from '../../components/CardFilme';
import { FilmesPorCategoria, IdsImdbDestaque } from '../../dados/Filmes';

const ChaveApiOmdb = import.meta.env.VITE_OMDB_API_KEY; //tive varios problemas com a api, a recomendacao da IA foi criar o env local
const Categorias = ['All', ...Object.keys(FilmesPorCategoria)];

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

const Catalogo = () => {
    const [TermoBusca, DefinirTermoBusca] = useState('');
    const [FilmesDetalhados, DefinirFilmesDetalhados] = useState([]);
    const [CategoriaSelecionada, DefinirCategoriaSelecionada] = useState('All');
    const [Carregando, DefinirCarregando] = useState(true);
    const [ErroBusca, DefinirErroBusca] = useState('');
    const [PaginaBusca, DefinirPaginaBusca] = useState(1);
    const [PaginaCatalogo, DefinirPaginaCatalogo] = useState(1);
    const [TotalResultadosBusca, DefinirTotalResultadosBusca] = useState(0);

    const TratarAlteracaoBusca = (Valor) => {
        DefinirTermoBusca(Valor);
        DefinirFilmesDetalhados([]);
        DefinirCategoriaSelecionada('All');
        DefinirCarregando(true);
        DefinirErroBusca('');
        DefinirPaginaBusca(1);
        DefinirPaginaCatalogo(1);
        DefinirTotalResultadosBusca(0);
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
                        page: String(PaginaBusca),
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
                    DefinirTotalResultadosBusca(
                        Dados.Response === 'True' ? Number(Dados.totalResults) : 0
                    );
                } else {
                    DefinirTotalResultadosBusca(0);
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
    }, [TermoBusca, PaginaBusca]);

    const TemBusca = Boolean(TermoBusca.trim());
    const FilmesVisiveis = !TemBusca && CategoriaSelecionada !== 'All'
        ? FilmesDetalhados.filter((Filme) =>
            FilmesPorCategoria[CategoriaSelecionada].includes(Filme.imdbID)
        )
        : FilmesDetalhados;
    const TotalPaginasBusca = Math.ceil(TotalResultadosBusca / 10);
    const TotalPaginasCatalogo = Math.ceil(FilmesVisiveis.length / 10);
    const TotalPaginas = TemBusca ? TotalPaginasBusca : TotalPaginasCatalogo;
    const PaginaAtual = TemBusca ? PaginaBusca : PaginaCatalogo;
    const FilmesDaPagina = TemBusca
        ? FilmesVisiveis
        : FilmesVisiveis.slice((PaginaCatalogo - 1) * 10, PaginaCatalogo * 10);
    const QuantidadeResultados = TemBusca ? TotalResultadosBusca : FilmesVisiveis.length;

    const MudarPagina = (NovaPagina) => {
        if (NovaPagina < 1 || NovaPagina > TotalPaginas) return;

        if (TemBusca) {
            DefinirPaginaBusca(NovaPagina);
            DefinirFilmesDetalhados([]);
            DefinirCarregando(true);
            DefinirErroBusca('');
        } else {
            DefinirPaginaCatalogo(NovaPagina);
        }
    };

    return (
        <main className="PaginaCatalogo">
            <div className="ConteudoPrincipal">
                <BarraBusca
                    Valor={TermoBusca}
                    AoAlterar={TratarAlteracaoBusca}
                    AoLimpar={() => TratarAlteracaoBusca('')}
                    TextoPlaceholder="Search by title..."
                />
                <section className="SecaoCatalogo" aria-labelledby="TituloCatalogo">
                    <div className="CabecalhoSecao">
                        <div>
                            <h1 id="TituloCatalogo">
                                {TermoBusca.trim() ? 'Search results' : 'Featured movies'}
                            </h1>
                        </div>
                        {FilmesDetalhados.length > 0 && (
                            <span className="QuantidadeResultados">
                                {QuantidadeResultados} {QuantidadeResultados === 1 ? 'movie' : 'movies'}
                            </span>
                        )}
                    </div>
                    {!TermoBusca.trim() && (
                        <div className="FiltrosCategorias" aria-label="Filter movies by genre">
                            {Categorias.map((Categoria) => (
                                <button
                                    key={Categoria}
                                    type="button"
                                    className={CategoriaSelecionada === Categoria
                                        ? 'BotaoCategoria BotaoCategoriaAtivo'
                                        : 'BotaoCategoria'}
                                    aria-pressed={CategoriaSelecionada === Categoria}
                                    onClick={() => {
                                        DefinirCategoriaSelecionada(Categoria);
                                        DefinirPaginaCatalogo(1);
                                    }}
                                >
                                    {Categoria}
                                </button>
                            ))}
                        </div>
                    )}
                    {ErroBusca && <p className="MensagemCatalogo MensagemCatalogoErro" role="alert">{ErroBusca}</p>}
                    {!Carregando && !ErroBusca && FilmesVisiveis.length === 0 && (
                        <p className="MensagemCatalogo" role="status">
                            {TermoBusca.trim()
                                ? `No movies found for "${TermoBusca.trim()}".`
                                : 'No movies found in this category.'}
                        </p>
                    )}
                    {Carregando && (
                        <p className="MensagemCatalogo" role="status">Loading movies...</p>
                    )}
                    <div className="GradeFilmes">
                        {FilmesDaPagina.map((Filme) => (
                            <CardFilme key={Filme.imdbID} Filme={Filme} />
                        ))}
                    </div>
                    {TotalPaginas > 1 && !Carregando && !ErroBusca && (
                        <nav className="ControlesPaginacao" aria-label="Movie pages">
                            <button
                                type="button"
                                className="BotaoPaginacao"
                                onClick={() => MudarPagina(PaginaAtual - 1)}
                                disabled={PaginaAtual === 1}
                            >
                                Previous
                            </button>
                            <span>Page {PaginaAtual} of {TotalPaginas}</span>
                            <button
                                type="button"
                                className="BotaoPaginacao"
                                onClick={() => MudarPagina(PaginaAtual + 1)}
                                disabled={PaginaAtual === TotalPaginas}
                            >
                                Next
                            </button>
                        </nav>
                    )}
                </section>
            </div>
        </main>
    );
};

export default Catalogo;