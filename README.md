# Card Produto — CSS-in-JS com Styled Components

Projeto desenvolvido para o módulo de **CSS-in-JS**, aplicando os conceitos de:
- CSS-in-JS (estilos escritos em JavaScript via template literals)
- Styled Components (`styled.div`, `styled.button`, etc.)
- Estilização dinâmica baseada em props

## Como rodar

```bash
npm install
npm run dev
```

Depois acesse o endereço exibido no terminal (geralmente `http://localhost:5173`).

## Estrutura

```
src/
  CardProduto.jsx   -> Componente do card (nome, preço, botão) + estilos
  App.jsx           -> Página que renderiza vários CardProduto com dados estáticos
  main.jsx          -> Ponto de entrada da aplicação
```

## Destaques de implementação

### 1. CSS-in-JS com Styled Components
Todos os estilos de `CardProduto` (`CardContainer`, `ImagemProduto`, `NomeProduto`,
`PrecoProduto`, `BotaoAdicionar`) são definidos com `styled.<tag>` usando template
literals, em vez de classes CSS externas.

### 2. Estilização dinâmica do botão
O componente `BotaoAdicionar` recebe a prop `adicionado` (boolean):

```js
const BotaoAdicionar = styled.button`
  background-color: ${(props) => (props.adicionado ? '#198754' : '#6c757d')};
`;
```

- `adicionado = true`  → verde (`#198754`)
- `adicionado = false` → cinza (`#6c757d`)

O estado é controlado com `useState`, alternando ao clicar no botão.

### 3. Organização e boas práticas
- Cada elemento estilizado tem nome próprio em PascalCase, indicando sua função
  (`CardContainer`, `PrecoProduto`, `BotaoAdicionar`...).
- Estilos definidos próximos ao componente que os usa, mas claramente separados
  do JSX/lógica.
- Dados de produto centralizados em um array estático em `App.jsx`, facilmente
  substituível por dados de uma API no futuro.
