
import { Link } from 'react-router-dom';

const Rodape = () => {
    const AnoAtual = new Date().getFullYear();

    return (
        <footer className="Rodape">
            <div className="RodapeConteudo">
                <div className="RodapeMarca">
                    <Link to="/" className="RodapeLogo" aria-label="CinePonto home">
                        <img src="/logo.png" alt="CinePonto" />
                    </Link>
                    <p className="RodapeDescricao">
                        Find your next favorite movie, from timeless classics to hidden gems.
                    </p>
                </div>

                <div className="RodapeColuna">
                    <h2 className="RodapeTitulo">Explore</h2>
                    <nav className="RodapeLinks" aria-label="Footer navigation">
                        <Link to="/">Home</Link>
                        <Link to="/catalogo">Catalog</Link>
                    </nav>
                </div>

                <div className="RodapeColuna">
                    <h2 className="RodapeTitulo">Movie data</h2>
                    <p className="RodapeAviso">
                        Movie information and posters are provided by{' '}
                        <a href="https://www.omdbapi.com/" target="_blank" rel="noreferrer">
                            OMDb API
                        </a>
                        . Rights belong to their respective owners.
                    </p>
                </div>
            </div>

            <div className="RodapeInferior">
                <span>© {AnoAtual} CinePonto</span>
                <span>Made for movie lovers.</span>
            </div>
        </footer>
    );
}

export default Rodape;