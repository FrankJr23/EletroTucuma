import './App.css';
import React, { useState } from 'react';
import CardProduto from './components/CardProduto/CardProduto';
import CartModal from './components/CartModal/CartModal';
import { produtos } from './data/produtos.js';

const App = () => {
  const [carrinho, setCarrinho] = useState([]);
  const [termoPesquisa, setTermoPesquisa] = useState('');
  const [modalAberto, setModalAberto] = useState(false);

  const handleAdicionarAoCarrinho = (produtoAdicionar) => {
    const itemExistente = carrinho.find(item => item.id === produtoAdicionar.id);
    if (itemExistente) {
      setCarrinho(
        carrinho.map(item =>
          item.id === produtoAdicionar.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        )
      );
    } else {
      setCarrinho([...carrinho, { ...produtoAdicionar, quantidade: 1 }]);
    }
  };

  const handleRemoverItem = (id) => {
    setCarrinho(carrinho.filter(item => item.id !== id));
  };

  const handleAlterarQuantidade = (id, novaQuantidade) => {
    setCarrinho(
      carrinho.map(item =>
        item.id === id ? { ...item, quantidade: novaQuantidade } : item
      )
    );
  };

  const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);

  const produtosFiltrados = produtos.filter(produto =>
    produto.nome.toLowerCase().includes(termoPesquisa.toLowerCase())
  );

  return (
    <div className="loja-virtual">
      <header className="loja-header-v2">
        <div className="loja-logo">Eletro Tucumã</div>

        <div className="search-bar-container">
          <input
            type="text"
            placeholder="Pesquisar..."
            className="search-input"
            aria-label="Pesquisar produtos"
            value={termoPesquisa}
            onChange={(e) => setTermoPesquisa(e.target.value)}
          />
          <button className="search-button">🔍</button>
        </div>

        <div
          className="carrinho-icon"
          role="button"
          onClick={() => setModalAberto(true)}
        >
          🛒
          <span className="carrinho-count">{totalItens}</span>
        </div>
      </header>

      <div className="secao-titulo">
        <h2>ELETRODOMÉSTICOS</h2>
      </div>

      <main className="catalogo" role="region">
        {produtosFiltrados.map((produto) => (
          <CardProduto
            key={produto.id}
            produto={produto}
            onAdicionar={handleAdicionarAoCarrinho}
          />
        ))}
      </main>

      <footer className="loja-footer">
        <p>© 2025 Eletro Tucumã - Todos os direitos reservados. <br />Desenvolvido por ThinkTech</p>
      </footer>

      {modalAberto && (
        <CartModal
          isOpen={modalAberto}
          onClose={() => setModalAberto(false)}
          carrinho={carrinho}
          setCarrinho={setCarrinho}
        />
      )}
    </div>
  );
};

export default App;

