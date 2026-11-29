import { Link } from 'react-router-dom'


const CardFilme = ({ Filme }) => {
  return (
    <Link to={`/movie/${Filme.imdbID}`} className="CartaoFilme">
        {Filme.Poster && Filme.Poster !== 'N/A' && (
          <img src={Filme.Poster} alt={`Poster for ${Filme.Title}`} />
        )}
        <h2>{Filme.Title}</h2>
        <p>Year: {Filme.Year}</p>
        {Filme.Genre && <p>Genre: {Filme.Genre}</p>}
        {Filme.imdbRating && Filme.imdbRating !== 'N/A' && (
          <p className="AvaliacaoCartaoFilme">
            <span aria-hidden="true">★</span> IMDb: {Filme.imdbRating}/10
          </p>
        )}
    </Link>
  );
};

export default CardFilme;