// Registros iniciais do catálogo (o preço final não é guardado no objeto)
let produtos = [
  { id: 1, nome: "Bola de futebol", categoria: "Bolas", modalidade: "Futebol", preco: 80, desconto: 25, imagem: "img/foto-bola-futebol.jpg" },
  { id: 2, nome: "Bola de vôlei", categoria: "Bolas", modalidade: "Vôlei", preco: 100, desconto: 10, imagem: "img/foto-bola-volei.jpg" },
  { id: 3, nome: "Joelheira esportiva", categoria: "Proteção", modalidade: "Vôlei", preco: 40, desconto: 0, imagem: "img/joelheira-voleibol.jpg" },
  { id: 4, nome: "Corda de treino", categoria: "Treinamento", modalidade: "Condicionamento", preco: 20, desconto: 20, imagem: "img/corda-treino.jpg" }
];

const listaProdutos = document.querySelector("#listaProdutos");
const mensagemVazio = document.querySelector("#mensagemVazio");
const totalProdutos = document.querySelector("#totalProdutos");
const produtosExibidos = document.querySelector("#produtosExibidos");
const totalBolas = document.querySelector("#totalBolas");
const mensagemGeral = document.querySelector("#mensagemGeral");
const nomeProduto = document.querySelector("#nomeProduto");
const categoriaProduto = document.querySelector("#categoriaProduto");
const modalidadeProduto = document.querySelector("#modalidadeProduto");
const precoProduto = document.querySelector("#precoProduto");
const descontoProduto = document.querySelector("#descontoProduto");
let proximoId = 5;
const buscaProduto = document.querySelector("#buscaProduto");
const filtroCategoria = document.querySelector("#filtroCategoria");
const tituloFormulario = document.querySelector("#tituloFormulario");
const botaoSalvar = document.querySelector("#botaoSalvar");
const botaoCancelar = document.querySelector("#botaoCancelar");
const modalExclusao = document.querySelector("#modalExclusao");
const textoExclusao = document.querySelector("#textoExclusao");
const botaoConfirmarExclusao = document.querySelector("#botaoConfirmarExclusao");
let idEmEdicao = null;
let idParaExcluir = null;
const formularioProduto = document.querySelector("#formularioProduto");
const botaoFormulario = document.querySelector("#botaoFormulario");

function atualizarBotaoFormulario() {
  const estaOculto = formularioProduto.classList.contains("d-none");
  botaoFormulario.textContent = estaOculto ? "Mostrar formulário" : "Ocultar formulário";
  botaoFormulario.setAttribute("aria-expanded", String(!estaOculto));
}

// Mostra ou oculta o formulário sem apagar o que foi digitado
function alternarFormulario() {
  formularioProduto.classList.toggle("d-none");
  atualizarBotaoFormulario();
}

// Destaca ou limpa o campo e devolve o resultado da validação
function marcarCampo(campo, estaValido) {
  campo.classList.toggle("is-invalid", !estaValido);
  campo.setAttribute("aria-invalid", String(!estaValido));
  return estaValido;
}

function validarTexto(campo) {
  return marcarCampo(campo, campo.value.trim().length >= 2);
}

function validarCategoria() {
  const categoria = categoriaProduto.value;
  const estaValida = categoria === "Bolas" || categoria === "Proteção" || categoria === "Treinamento";
  return marcarCampo(categoriaProduto, estaValida);
}

// O campo vazio é verificado antes, para não ser tratado como zero
function validarNumero(campo, maximo) {
  const texto = campo.value.trim();
  const numero = Number(texto);
  const estaValido = texto !== "" && Number.isFinite(numero) && numero >= 0 && numero <= maximo;
  return marcarCampo(campo, estaValido);
}

function validarFormulario() {
  const nomeValido = validarTexto(nomeProduto);
  const categoriaValida = validarCategoria();
  const modalidadeValida = validarTexto(modalidadeProduto);
  const precoValido = validarNumero(precoProduto, Number.MAX_VALUE);
  const descontoValido = validarNumero(descontoProduto, 100);

  return nomeValido && categoriaValida && modalidadeValida && precoValido && descontoValido;
}

function mostrarMensagem(texto, tipo) {
  mensagemGeral.textContent = texto;
  mensagemGeral.className = "alert alert-" + tipo;
}

function limparErros() {
  marcarCampo(nomeProduto, true);
  marcarCampo(categoriaProduto, true);
  marcarCampo(modalidadeProduto, true);
  marcarCampo(precoProduto, true);
  marcarCampo(descontoProduto, true);
  mensagemGeral.className = "alert d-none";
  mensagemGeral.textContent = "";
}

function lerFormulario() {
  return {
    nome: nomeProduto.value.trim(),
    categoria: categoriaProduto.value,
    modalidade: modalidadeProduto.value.trim(),
    preco: Number(precoProduto.value),
    desconto: Number(descontoProduto.value)
  };
}

function encerrarEdicao() {
  idEmEdicao = null;
  formularioProduto.reset();
  limparErros();
  formularioProduto.classList.remove("modo-edicao");
  tituloFormulario.textContent = "Cadastro";
  botaoSalvar.textContent = "Cadastrar produto";
  botaoCancelar.classList.add("d-none");
}

function iniciarEdicao(id) {
  const produto = produtos.find(function (item) {
    return item.id === id;
  });

  limparErros();
  idEmEdicao = id;
  nomeProduto.value = produto.nome;
  categoriaProduto.value = produto.categoria;
  modalidadeProduto.value = produto.modalidade;
  precoProduto.value = produto.preco;
  descontoProduto.value = produto.desconto;

  formularioProduto.classList.remove("d-none");
  formularioProduto.classList.add("modo-edicao");
  atualizarBotaoFormulario();
  tituloFormulario.textContent = "Editando produto de ID " + id;
  botaoSalvar.textContent = "Salvar alterações";
  botaoCancelar.classList.remove("d-none");
  nomeProduto.focus();
}

function cadastrarProduto(dados) {
  produtos.push({ id: proximoId, ...dados });
  proximoId++;
  formularioProduto.reset();
  mostrarMensagem("Produto cadastrado com sucesso!", "success");
}

// Altera somente o produto do ID selecionado
function salvarEdicao(dados) {
  for (const produto of produtos) {
    if (produto.id === idEmEdicao) {
      produto.nome = dados.nome;
      produto.categoria = dados.categoria;
      produto.modalidade = dados.modalidade;
      produto.preco = dados.preco;
      produto.desconto = dados.desconto;
    }
  }

  encerrarEdicao();
  mostrarMensagem("Alterações salvas com sucesso!", "success");
}

function enviarFormulario(evento) {
  evento.preventDefault();

  if (!validarFormulario()) {
    mostrarMensagem("Corrija os campos destacados.", "danger");
    return;
  }

  if (idEmEdicao === null) {
    cadastrarProduto(lerFormulario());
  } else {
    salvarEdicao(lerFormulario());
  }

  exibirProdutos();
  nomeProduto.focus();
}

function abrirModalExclusao(produto) {
  idParaExcluir = produto.id;
  textoExclusao.textContent = "Deseja excluir o produto \"" + produto.nome + "\" (ID " + produto.id + ")?";
  bootstrap.Modal.getOrCreateInstance(modalExclusao).show();
}

function confirmarExclusao() {
  if (idParaExcluir === null) {
    return;
  }

  produtos = produtos.filter(function (produto) {
    return produto.id !== idParaExcluir;
  });

  if (idEmEdicao === idParaExcluir) {
    encerrarEdicao();
  }

  idParaExcluir = null;
  exibirProdutos();
  mostrarMensagem("Produto excluído com sucesso!", "success");
  bootstrap.Modal.getOrCreateInstance(modalExclusao).hide();
}

function cancelarExclusao() {
  idParaExcluir = null;
}

botaoCancelar.addEventListener("click", encerrarEdicao);
botaoConfirmarExclusao.addEventListener("click", confirmarExclusao);
modalExclusao.addEventListener("hidden.bs.modal", cancelarExclusao);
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
  const capa = criarElemento("div", "capa", "");
  capa.dataset.categoria = produto.categoria;
  capa.setAttribute("aria-hidden", "true");

  // Produtos sem foto própria (cadastrados no formulário) usam a foto da categoria, definida no CSS
  if (produto.imagem) {
    capa.style.backgroundImage = "url(\"" + produto.imagem + "\")";
  }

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

  const botaoEditar = criarElemento("button", "btn btn-outline-laranja flex-fill", "Editar");
  const botaoExcluir = criarElemento("button", "btn btn-outline-secondary flex-fill", "Excluir");
  botaoEditar.type = "button";
  botaoExcluir.type = "button";
  botaoEditar.addEventListener("click", function () {
    iniciarEdicao(produto.id);
  });
  botaoExcluir.addEventListener("click", function () {
    abrirModalExclusao(produto);
  });
  const acoes = criarElemento("div", "d-flex gap-2", "");
  acoes.append(botaoEditar, botaoExcluir);
  corpo.append(acoes);

  card.append(capa, corpo);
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

// Devolve uma nova lista, sem alterar o array original
function filtrarProdutos() {
  const termo = buscaProduto.value.trim().toLowerCase();
  const categoria = filtroCategoria.value;

  return produtos.filter(function (produto) {
    const atendeNome = produto.nome.toLowerCase().includes(termo);
    const atendeCategoria = categoria === "" || produto.categoria === categoria;
    return atendeNome && atendeCategoria;
  });
}

function exibirProdutos() {
  const produtosFiltrados = filtrarProdutos();
  listaProdutos.textContent = "";

  for (const produto of produtosFiltrados) {
    listaProdutos.append(criarCard(produto));
  }

  mensagemVazio.textContent = produtos.length === 0 ? "Nenhum produto cadastrado no catálogo." : "Nenhum produto encontrado.";
  mensagemVazio.classList.toggle("d-none", produtosFiltrados.length > 0);
  atualizarContadores(produtosFiltrados.length);
}

buscaProduto.addEventListener("input", exibirProdutos);
filtroCategoria.addEventListener("change", exibirProdutos);

exibirProdutos();
