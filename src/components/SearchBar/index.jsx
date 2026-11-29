


const BarraBusca = ({
  Valor,
  AoAlterar,
  TextoPlaceholder = 'Search...',
  AoLimpar,
}) => {
  return (
    <div className="BarraBuscaContainer">
      <input
        type="text"
        className="CampoBusca"
        value={Valor}
        onChange={(Evento) => AoAlterar(Evento.target.value)}
        placeholder={TextoPlaceholder}
        aria-label="Search movies by title"
      />

      {Valor && AoLimpar && (
        <button
          type="button"
          className="BotaoLimpar"
          onClick={AoLimpar}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default BarraBusca;