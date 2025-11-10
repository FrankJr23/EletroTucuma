import React, { useState } from "react";
import Modal from "react-modal";

Modal.setAppElement("#root");

export default function CartModal({ isOpen, onClose, carrinho, setCarrinho }) {
    const [metodoPagamento, setMetodoPagamento] = useState("pix");

    // Atualizar quantidade
    const handleQuantidade = (id, novaQtd) => {
        if (novaQtd <= 0) {
        setCarrinho(carrinho.filter((item) => item.id !== id));
        } else {
        setCarrinho(
            carrinho.map((item) =>
            item.id === id ? { ...item, quantidade: novaQtd } : item
            )
        );
        }
    };

    // Calcular total
    const total = carrinho?.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    ) || 0;

    const parcela = (total / 6).toFixed(2);

    return (
        <Modal
        isOpen={isOpen}
        onRequestClose={onClose}
        className="modal-content"
        overlayClassName="modal-overlay"
        >
        <div className="checkout-container">
            {/* Cabeçalho */}
            <div className="checkout-header">
            <h2>🛒 Seu Carrinho</h2>
            <button className="fechar-btn" onClick={onClose}>
                ✕
            </button>
            </div>

            {/* Conteúdo */}
            {carrinho?.length === 0 ? (
            <p className="carrinho-vazio">Carrinho vazio</p>
            ) : (
            <>
                <div className="produtos-lista">
                {carrinho.map((item) => (
                    <div key={item.id} className="produto-item">
                    <div className="produto-info">
                        <h3>{item.nome}</h3>
                        <p>R$ {item.preco.toFixed(2)}</p>
                    </div>
                    <div className="quantidade-controle">
                        <button
                        onClick={() =>
                            handleQuantidade(item.id, item.quantidade - 1)
                        }
                        >
                        -
                        </button>
                        <span>{item.quantidade}</span>
                        <button
                        onClick={() =>
                            handleQuantidade(item.id, item.quantidade + 1)
                        }
                        >
                        +
                        </button>
                    </div>
                    </div>
                ))}
                </div>

                {/* Total */}
                <div className="checkout-total">
                <h3>Total: R$ {total.toFixed(2)}</h3>
                </div>

                {/* Pagamento */}
                <div className="pagamento-opcoes">
                <h4>Forma de Pagamento:</h4>
                <label>
                    <input
                    type="radio"
                    name="pagamento"
                    value="pix"
                    checked={metodoPagamento === "pix"}
                    onChange={() => setMetodoPagamento("pix")}
                    />
                    <span>Pix (à vista)</span>
                </label>

                <label>
                    <input
                    type="radio"
                    name="pagamento"
                    value="cartao"
                    checked={metodoPagamento === "cartao"}
                    onChange={() => setMetodoPagamento("cartao")}
                    />
                    <span>Cartão de crédito (até 6x sem juros)</span>
                </label>

                {metodoPagamento === "cartao" && (
                    <p className="parcelamento">
                    💳 Parcelado em até 6x de R$ {parcela}
                    </p>
                )}
                </div>

                {/* Botões finais */}
                <div className="checkout-acoes">
                <button className="btn-fechar" onClick={onClose}>
                    Fechar
                </button>
                <button
                    className="btn-finalizar"
                    onClick={() => alert("✅ Compra finalizada com sucesso!")}
                >
                    Finalizar Compra
                </button>
                </div>
            </>
            )}
        </div>
        </Modal>
    );
}

