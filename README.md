# Loja Movimento Esportivo

Catálogo de produtos esportivos em página única, com cadastro, consulta,
edição e exclusão.

Projeto final de **Desenvolvimento Front-End II** (IFPI - Campus São Raimundo Nonato).

## Integrantes
- Pedro Henrique Costa Ribeiro Lopes
- Lucas Ribeiro Paes Landim

## Funcionalidades
- Cadastro de produtos com validação dos campos
- Edição, com opção de cancelar
- Exclusão, com janela de confirmação
- Busca por nome e filtro por categoria (Bolas, Proteção e Treinamento)
- Cálculo automático do preço final com desconto, em reais
- Contadores de produtos cadastrados, exibidos e de bolas
- Formulário que pode ser mostrado ou ocultado

## Tecnologias
- HTML5
- CSS3
- JavaScript, com manipulação do DOM
- Bootstrap 5.3.3 (via CDN)
- Fonte Public Sans (Google Fonts)

## Como executar
1. Clone o repositório:
   ```bash
   git clone https://github.com/PedroLupus/projeto_10_movimento_esportivo.git
   ```
2. Abra o arquivo `index.html` no navegador.

É necessário ter internet para carregar o Bootstrap e a fonte.

## Estrutura
```
├── index.html      # Estrutura da página
├── css/style.css   # Estilos
├── js/script.js    # Lógica do catálogo
└── README.md
```

## Roteiro de demonstração
1. Tente salvar o formulário vazio para ver a validação.
2. Cadastre um produto com desconto e confira o preço final.
3. Busque o produto pelo nome e filtre por categoria.
4. Edite o produto e salve as alterações.
5. Exclua o produto e confirme na janela.

## Limitação
Os dados ficam apenas na memória: ao recarregar a página, o catálogo volta
aos quatro produtos iniciais.
