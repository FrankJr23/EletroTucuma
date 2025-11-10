import React from 'react';
import './CardProduto.css';

const CardProduto = ({ produto, onAdicionar }) => {
    const { nome, preco, descricao, imagemUrl, altText } = produto;

    const handleAdicionarAoCarrinho = () => {
        onAdicionar(produto);
    };

    const precoFormatado = preco.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });

    return (
        <article className="card-produto">
        <div className="card-image-container">
            <img 
            src={imagemUrl}
            alt={altText}
            className="card-image"
            loading="lazy"
            />
        </div>
        
        <div className="card-content">
            <h3 className="card-nome">{nome}</h3>
            
            <p className="card-descricao">{descricao}</p>
            
            <p className="card-preco">
            <strong>{precoFormatado}</strong>
            </p>
            
            <button 
            onClick={handleAdicionarAoCarrinho}
            className="card-botao-carrinho"
            >
            Adicionar ao carrinho
            </button>
        </div>
        </article>
    );
};

export default CardProduto;