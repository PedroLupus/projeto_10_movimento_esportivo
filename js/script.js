// Registros iniciais do catálogo (o preço final não é guardado no objeto)
const produtos = [
  { id: 1, nome: "Bola de futebol", categoria: "Bolas", modalidade: "Futebol", preco: 80, desconto: 25 },
  { id: 2, nome: "Bola de vôlei", categoria: "Bolas", modalidade: "Vôlei", preco: 100, desconto: 10 },
  { id: 3, nome: "Joelheira esportiva", categoria: "Proteção", modalidade: "Vôlei", preco: 40, desconto: 0 },
  { id: 4, nome: "Corda de treino", categoria: "Treinamento", modalidade: "Condicionamento", preco: 20, desconto: 20 }
];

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
