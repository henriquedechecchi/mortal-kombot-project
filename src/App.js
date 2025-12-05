import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import EsqueciSenha from './components/EsqueciSenha';
import ListaPersonagens from './components/ListaPersonagens';
import DetalhePersonagem from './components/DetalhePersonagem';
import Pesquisar from './components/Pesquisar';
import Header from './components/Header'; // Opcional, mas recomendado

function App() {
  return (
    <Router>
      <Header /> {/* Componente de navegação em todas as páginas */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/esqueci-senha" element={<EsqueciSenha />} />
          <Route path="/personagens" element={<ListaPersonagens />} />
          {/* Rota com parâmetro dinâmico para o ID do lutador */}
          <Route path="/personagens/:id" element={<DetalhePersonagem />} />
          <Route path="/pesquisar" element={<Pesquisar />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;