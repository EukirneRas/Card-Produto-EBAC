import React from 'react';
import styled from 'styled-components';
import CardProduto from './CardProduto.jsx';

const PaginaContainer = styled.div`
  min-height: 100vh;
  background-color: #f1f3f5;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
`;

const Titulo = styled.h1`
  font-family: 'Segoe UI', Arial, sans-serif;
  color: #212529;
`;

const ListaCards = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
`;

const produtos = [
  {
    id: 1,
    nome: 'Tênis Esportivo Runner',
    preco: 299.9,
    imagem: 'https://placehold.co/260x160?text=Tenis',
  },
  {
    id: 2,
    nome: 'Fone de Ouvido Bluetooth',
    preco: 149.5,
    imagem: 'https://placehold.co/260x160?text=Fone',
  },
  {
    id: 3,
    nome: 'Mochila Notebook 15"',
    preco: 189.0,
    imagem: 'https://placehold.co/260x160?text=Mochila',
  },
];

function App() {
  return (
    <PaginaContainer>
      <Titulo>Catálogo de Produtos</Titulo>
      <ListaCards>
        {produtos.map((produto) => (
          <CardProduto
            key={produto.id}
            nome={produto.nome}
            preco={produto.preco}
            imagem={produto.imagem}
          />
        ))}
      </ListaCards>
    </PaginaContainer>
  );
}

export default App;
