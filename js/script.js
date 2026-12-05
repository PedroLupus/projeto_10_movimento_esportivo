// Registros iniciais do catálogo (o preço final não é guardado no objeto)
const produtos = [
  { id: 1, nome: "Bola de futebol", categoria: "Bolas", modalidade: "Futebol", preco: 80, desconto: 25 },
  { id: 2, nome: "Bola de vôlei", categoria: "Bolas", modalidade: "Vôlei", preco: 100, desconto: 10 },
  { id: 3, nome: "Joelheira esportiva", categoria: "Proteção", modalidade: "Vôlei", preco: 40, desconto: 0 },
  { id: 4, nome: "Corda de treino", categoria: "Treinamento", modalidade: "Condicionamento", preco: 20, desconto: 20 }
];

const listaProdutos = document.querySelector("#listaProdutos");
const mensagemVazio = document.querySelector("#mensagemVazio");
const totalProdutos = document.querySelector("#totalProdutos");
const produtosExibidos = document.querySelector("#produtosExibidos");
const totalBolas = document.querySelector("#totalBolas");
const formularioProduto = document.querySelector("#formularioProduto");
const botaoFormulario = document.querySelector("#botaoFormulario");

// Mostra ou oculta o formulário sem apagar o que foi digitado
function alternarFormulario() {
  formularioProduto.classList.toggle("d-none");
  const estaOculto = formularioProduto.classList.contains("d-none");

  botaoFormulario.textContent = estaOculto ? "Mostrar formulário" : "Ocultar formulário";
  botaoFormulario.setAttribute("aria-expanded", String(!estaOculto));
}

// Impede o recarregamento da página (o cadastro será feito em uma próxima etapa)
function enviarFormulario(evento) {
  evento.preventDefault();
}

botaoFormulario.addEventListener("click", alternarFormulario);
formularioProduto.addEventListener("submit", enviarFormulario);

function calcularPrecoFinal(preco, desconto) {
  return preco - preco * desconto / 100;
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Cria um elemento com classes e texto
function criarElemento(tag, classes, texto) {
  const elemento = document.createElement(tag);
  elemento.className = classes;
  elemento.textContent = texto;
  return elemento;
}

function criarCard(produto) {
  const coluna = criarElemento("div", "col-12 col-sm-6 col-lg-3", "");
  const card = criarElemento("article", "card h-100", "");
  const corpo = criarElemento("div", "card-body d-flex flex-column", "");

  if (produto.desconto > 0) {
    corpo.append(criarElemento("span", "badge selo-desconto align-self-start mb-2", produto.desconto + "% OFF"));
  }

  const precoFinal = calcularPrecoFinal(produto.preco, produto.desconto);

  corpo.append(
    criarElemento("h3", "card-title h5", produto.nome),
    criarElemento("p", "mb-1", "Categoria: " + produto.categoria),
    criarElemento("p", "mb-1", "Modalidade: " + produto.modalidade),
    criarElemento("p", "mb-1 text-secondary", "Preço original: " + formatarMoeda(produto.preco)),
    criarElemento("p", "mb-1 text-secondary", "Desconto: " + produto.desconto + "%"),
    criarElemento("p", "preco-final fs-4 fw-bold mt-auto", "Preço final: " + formatarMoeda(precoFinal))
  );

  // As ações de editar e excluir serão ativadas em uma próxima etapa
  const botaoEditar = criarElemento("button", "btn btn-outline-laranja mb-2", "Editar");
  const botaoExcluir = criarElemento("button", "btn btn-laranja", "Excluir");
  botaoEditar.type = "button";
  botaoExcluir.type = "button";
  botaoEditar.disabled = true;
  botaoExcluir.disabled = true;
  corpo.append(botaoEditar, botaoExcluir);

  card.append(corpo);
  coluna.append(card);
  return coluna;
}

function atualizarContadores(quantidadeExibida) {
  let quantidadeBolas = 0;

  for (const produto of produtos) {
    if (produto.categoria === "Bolas") {
      quantidadeBolas++;
    }
  }

  totalProdutos.textContent = "Total cadastrado: " + produtos.length;
  produtosExibidos.textContent = "Exibidos: " + quantidadeExibida;
  totalBolas.textContent = "Bolas cadastradas: " + quantidadeBolas;
}

function exibirProdutos() {
  listaProdutos.textContent = "";

  for (const produto of produtos) {
    listaProdutos.append(criarCard(produto));
  }

  mensagemVazio.classList.toggle("d-none", produtos.length > 0);
  atualizarContadores(produtos.length);
}

exibirProdutos();
