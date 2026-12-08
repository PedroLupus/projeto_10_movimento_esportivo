<div align="center">

# 🏆 Loja Movimento Esportivo

**Catálogo de produtos esportivos em página única, com cadastro, consulta, edição e exclusão.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5.3.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)

⚽ Bolas &nbsp;•&nbsp; 🛡️ Proteção &nbsp;•&nbsp; 🏋️ Treinamento

Projeto final de **Desenvolvimento Front-End II** · IFPI - Campus São Raimundo Nonato

[Repositório](https://github.com/PedroLupus/projeto_10_movimento_esportivo): https://github.com/PedroLupus/projeto_10_movimento_esportivo

</div>

---

## 👥 Integrantes e participação

| Integrante | Participação |
|---|---|
| **Pedro Henrique Costa Ribeiro Lopes** | Estrutura inicial, cards, preços e contadores, busca e filtro, atualização do visual |
| **Lucas Ribeiro Paes Landim** | Formulário, cadastro com validação, edição, exclusão e fotos dos produtos |
| *Apoio de IA (Claude)* | README, estilo dos botões e proposta do novo visual |

## 🎯 Campo e contador específicos
- Campo específico: **Modalidade** (`modalidade`)
- Contador específico: **Bolas cadastradas: N**

## ✨ Funcionalidades
- Cadastro de produtos com validação dos campos
- Edição, com opção de cancelar
- Exclusão, com janela de confirmação
- Busca por nome e filtro por categoria (Bolas, Proteção e Treinamento)
- Cálculo automático do preço final com desconto, em reais
- Contadores de produtos cadastrados, exibidos e de bolas
- Formulário que pode ser mostrado ou ocultado

## 🧩 Recursos do Bootstrap utilizados
Navbar recolhível, container e grid, formulários, botões, cards, badges,
alerts e modal. O Bootstrap é carregado por **CDN**, portanto depende de internet.

## 🛠️ Tecnologias
- HTML5
- CSS3
- JavaScript, com manipulação do DOM
- Bootstrap 5.3.3 (via CDN)
- Fonte Public Sans (Google Fonts)

## 🚀 Como executar
1. Clone o repositório:
   ```bash
   git clone https://github.com/PedroLupus/projeto_10_movimento_esportivo.git
   ```
2. Abra o arquivo `index.html` no navegador.

É necessário ter internet para carregar o Bootstrap e a fonte.

## 📁 Estrutura
```
├── index.html      # Estrutura da página
├── css/style.css   # Estilos
├── js/script.js    # Lógica do catálogo
├── img/            # Fotos dos produtos
└── README.md
```

## 🎬 Roteiro de demonstração
1. Tente salvar o formulário vazio para ver a validação.
2. Cadastre um produto com desconto e confira o preço final.
3. Busque o produto pelo nome e filtre por categoria.
4. Edite o produto e salve as alterações.
5. Exclua o produto e confirme na janela.

## ⚠️ Limitação
Os dados ficam apenas na memória: ao recarregar a página, o catálogo volta
aos quatro produtos iniciais.

## ✅ Roteiro de testes

| Caso | Ação | Resultado esperado | Resultado observado |
|---|---|---|---|
| 1 | Abrir o sistema | 4 cards; total 4; exibidos 4; contador 2; sem aviso de lista vazia | OK: 4 cards; total 4, exibidos 4, bolas 2; aviso de lista vazia oculto. |
| 2 | Enviar o formulário vazio | Mensagens nos campos; nenhum cadastro | OK: os cinco campos vazios mostram erro; continuam 4 cards. |
| 3 | Preço −1 e desconto 101 | Dois erros junto aos campos; dados mantidos | OK: erro em preco e desconto; os dados digitados permanecem nos campos. |
| 4 | Preço 0 e desconto 0; depois desconto 100 | Aceitos; com 100%, preço final R$ 0,00 | OK: os dois produtos foram aceitos; o segundo mostra preco final R$ 0,00. |
| 5 | Cadastrar em Proteção ou Treinamento: preço 240, desconto 25 | ID 5; R$ 180,00; total 5; contador 2 | OK: ID 5; preco final R$ 180,00; total 5, bolas 2. Titulo da edicao mostra ID 5. |
| 6 | Buscar " BOLA " | Bola de futebol e Bola de vôlei | OK: os dois produtos de bola aparecem; exibidos 2. |
| 7 | Manter a busca e escolher Proteção | Nenhum card; "Nenhum produto encontrado." | OK: nenhum card; aparece "Nenhum produto encontrado." |
| 8 | Limpar a busca e voltar para Todas | Lista completa, sem duplicados | Divergencia no roteiro: aparecem 5 cards, sem repeticao, pois o produto do teste 5 continua cadastrado. Nao ha F5 entre os testes 5 e 8; recarregue para voltar aos 4 produtos iniciais. |
| 9 | Digitar um nome, ocultar e reabrir o formulário | Texto continua no campo | OK: o texto permanece no campo apos ocultar e mostrar o formulario. |
| 10 | Editar um produto inicial e salvar | Modo de edição identificado; mesmo ID e quantidade | OK: edicao do ID 1 indicada; preco final R$ 40,00; total 4. |
| 11 | Editar o nome e cancelar | Dados originais mantidos | OK: cancelar mantem o nome original no card. |
| 12 | Excluir: cancelar e depois confirmar | Cancelar mantém; confirmar remove só aquele ID | OK: cancelar mantem o produto; confirmar remove somente o selecionado. |
| 13 | Dois produtos com o mesmo nome: editar um e excluir o outro | Cada ação afeta só o ID escolhido | OK: editar alterou somente a modalidade da Rede escolhida; excluir removeu somente a outra Rede. |
| 14 | Com busca ativa, tirar um produto de Bolas; excluir um produto em edição | Contador diminui 1; edição termina e formulário limpa | OK: contador de bolas caiu para 1 e depois 0; edicao terminou e formulario ficou limpo. |
| 15 | Excluir todos e cadastrar outro | Contadores 0 e aviso; novo ID maior que os anteriores | OK: catalogo vazio com aviso e contadores 0; novo produto em Protecao resulta em total 1 e bolas 0. |
| 16 | 375 px e 1280 px, teclado, navbar e modal | Legível, acessível pelo teclado, sem rolagem horizontal | OK: sem rolagem horizontal em 375 px e 1280 px; menu abre. Tab, Shift+Tab, Enter e Esc permitem navegar, cadastrar e fechar o modal; foco visivel. |
