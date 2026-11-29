import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Cabecalho from "./components/Header";
import PaginaInicial from "./pages/Home";
import Catalogo from "./pages/Catalog";
import DetalhesFilme from "./pages/MovieDetails";
import Rodape from "./components/Footer";
import Users from "./pages/Users";

const ConteudoAplicacao = () => {
  const Localizacao = useLocation();
  const EstaNaSelecaoDeUsuarios = Localizacao.pathname === "/";

  return (
    <div>
      {!EstaNaSelecaoDeUsuarios && <Cabecalho />}
      <Routes>
        <Route path="/" element={<Users />} />
        <Route path="/home" element={<PaginaInicial />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/movie/:id" element={<DetalhesFilme />} />
      </Routes>
      {!EstaNaSelecaoDeUsuarios && <Rodape />}
    </div>
  );
};

const Aplicacao = () => (
  <BrowserRouter>
    <ConteudoAplicacao />
  </BrowserRouter>
);
    
export default Aplicacao;