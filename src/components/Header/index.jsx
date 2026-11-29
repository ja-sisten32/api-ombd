import { Link } from 'react-router-dom'

const Cabecalho = () => {
    return (
        <header className="CabecalhoSite">
            <Link to="/" className="CabecalhoSiteMarca" aria-label="Go to homepage">
                <img className="CabecalhoSiteLogo" src="/logo.png" alt="Site logo" />
            </Link>

            <nav className="CabecalhoSiteNavegacao" aria-label="Main navigation">
                <Link to="/home">Home</Link>
                <Link to="/catalogo">Catalog</Link>
            </nav>
        </header>
    )
}

export default Cabecalho;