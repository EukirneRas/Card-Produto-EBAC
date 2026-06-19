import React, { useState } from 'react';
import styled from 'styled-components';

const CardContainer = styled.div`
  width: 260px;
  border-radius: 12px;
  padding: 20px;
  background-color: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  font-family: 'Segoe UI', Arial, sans-serif;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-4px);
  }
`;

const ImagemProduto = styled.img`
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 8px;
`;

const NomeProduto = styled.h2`
  font-size: 1.1rem;
  color: #212529;
  margin: 0;
`;

const PrecoProduto = styled.p`
  font-size: 1.3rem;
  font-weight: bold;
  color: #343a40;
  margin: 0;
`;

const BotaoAdicionar = styled.button`
  border: none;
  border-radius: 8px;
  padding: 10px 16px;
  font-size: 0.95rem;
  font-weight: 600;
  color: #ffffff;
  cursor: pointer;
  transition: background-color 0.25s ease, transform 0.1s ease;

  background-color: ${(props) => (props.adicionado ? '#198754' : '#6c757d')};

  &:hover {
    opacity: 0.9;
  }

  &:active {
    transform: scale(0.97);
  }
`;

function CardProduto({ nome, preco, imagem }) {
  const [adicionado, setAdicionado] = useState(false);

  const formatarPreco = (valor) =>
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const handleClick = () => {
    setAdicionado((estadoAtual) => !estadoAtual);
  };

  return (
    <CardContainer>
      {imagem && <ImagemProduto src={imagem} alt={nome} />}
      <NomeProduto>{nome}</NomeProduto>
      <PrecoProduto>{formatarPreco(preco)}</PrecoProduto>

      <BotaoAdicionar adicionado={adicionado} onClick={handleClick}>
        {adicionado ? 'Adicionado ✓' : 'Adicionar ao carrinho'}
      </BotaoAdicionar>
    </CardContainer>
  );
}

export default CardProduto;
