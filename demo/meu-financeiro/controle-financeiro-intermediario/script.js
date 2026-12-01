const descricaoInput = document.getElementById("descricao");
const valorInput = document.getElementById("valor");
const tipoInput = document.getElementById("tipo");
const categoriaInput = document.getElementById("categoria");
const dataInput = document.getElementById("data");

const adicionarBotao = document.getElementById("adicionar");
const limparTudoBotao = document.getElementById("limparTudo");

const saldoElemento = document.getElementById("saldo");
const receitasElemento = document.getElementById("receitas");
const despesasElemento = document.getElementById("despesas");

const listaElemento = document.getElementById("lista");
const vazioElemento = document.getElementById("vazio");

const quantidadeElemento = document.getElementById("quantidade");
const mensagemElemento = document.getElementById("mensagem");

const filtroElemento = document.getElementById("filtro");
const resumoCategoriasElemento = document.getElementById("resumoCategorias");


let lancamentos = [];


function carregarDados() {

  const dadosSalvos =
    localStorage.getItem("meuFinanceiro");


  if (dadosSalvos) {

    lancamentos =
      JSON.parse(dadosSalvos);

  }


  atualizarTela();

}


function salvarDados() {

  localStorage.setItem(
    "meuFinanceiro",
    JSON.stringify(lancamentos)
  );

}


function adicionarLancamento() {

  const descricao =
    descricaoInput.value.trim();

  const valor =
    Number(valorInput.value);

  const tipo =
    tipoInput.value;

  const categoria =
    categoriaInput.value;

  const data =
    dataInput.value;


  if (descricao === "") {

    mostrarMensagem(
      "Digite uma descrição.",
      "erro"
    );

    return;

  }


  if (valor <= 0 || isNaN(valor)) {

    mostrarMensagem(
      "Digite um valor válido.",
      "erro"
    );

    return;

  }


  if (data === "") {

    mostrarMensagem(
      "Escolha uma data.",
      "erro"
    );

    return;

  }


  const novoLancamento = {

    id: Date.now(),

    descricao: descricao,

    valor: valor,

    tipo: tipo,

    categoria: categoria,

    data: data

  };


  lancamentos.push(novoLancamento);


  salvarDados();

  limparFormulario();

  atualizarTela();


  mostrarMensagem(
    "Lançamento adicionado com sucesso.",
    "sucesso"
  );

}


function limparFormulario() {

  descricaoInput.value = "";
  valorInput.value = "";

  tipoInput.value = "receita";
  categoriaInput.value = "Salário";

  colocarDataHoje();

}


function colocarDataHoje() {

  const hoje =
    new Date();


  const ano =
    hoje.getFullYear();

  const mes =
    String(
      hoje.getMonth() + 1
    ).padStart(2, "0");

  const dia =
    String(
      hoje.getDate()
    ).padStart(2, "0");


  dataInput.value =
    ano + "-" + mes + "-" + dia;

}


function atualizarTela() {

  atualizarResumo();

  mostrarLancamentos();

  mostrarResumoCategorias();

}


function atualizarResumo() {

  let receitas = 0;
  let despesas = 0;


  lancamentos.forEach(
    function(item) {

      if (item.tipo === "receita") {

        receitas += item.valor;

      } else {

        despesas += item.valor;

      }

    }
  );


  const saldo =
    receitas - despesas;


  saldoElemento.textContent =
    formatarDinheiro(saldo);

  receitasElemento.textContent =
    formatarDinheiro(receitas);

  despesasElemento.textContent =
    formatarDinheiro(despesas);

}


function mostrarLancamentos() {

  listaElemento.innerHTML = "";


  let listaFiltrada =
    lancamentos;


  if (filtroElemento.value !== "todos") {

    listaFiltrada =
      lancamentos.filter(
        function(item) {

          return item.tipo ===
            filtroElemento.value;

        }
      );

  }


  listaFiltrada.sort(
    function(a, b) {

      return new Date(b.data)
        - new Date(a.data);

    }
  );


  quantidadeElemento.textContent =
    listaFiltrada.length
    + (
      listaFiltrada.length === 1
      ? " lançamento"
      : " lançamentos"
    );


  if (listaFiltrada.length === 0) {

    vazioElemento.style.display =
      "block";

    return;

  }


  vazioElemento.style.display =
    "none";


  listaFiltrada.forEach(
    function(item) {

      const div =
        document.createElement("div");


      div.classList.add("item");


      const sinal =
        item.tipo === "receita"
        ? "+"
        : "-";


      div.innerHTML =
        "<div class='item-info'>"
        + "<strong>"
        + item.descricao
        + "</strong>"
        + "<span>"
        + item.categoria
        + " • "
        + formatarData(item.data)
        + "</span>"
        + "</div>"

        + "<div class='item-valor "
        + item.tipo
        + "'>"
        + sinal
        + " "
        + formatarDinheiro(item.valor)
        + "</div>"

        + "<button class='botao-excluir'"
        + " onclick='excluirLancamento("
        + item.id
        + ")'>"
        + "×"
        + "</button>";


      listaElemento.appendChild(div);

    }
  );

}


function excluirLancamento(id) {

  lancamentos =
    lancamentos.filter(
      function(item) {

        return item.id !== id;

      }
    );


  salvarDados();

  atualizarTela();

}


function mostrarResumoCategorias() {

  resumoCategoriasElemento.innerHTML = "";


  const categorias = {};


  lancamentos.forEach(
    function(item) {

      if (item.tipo === "despesa") {

        if (!categorias[item.categoria]) {

          categorias[item.categoria] = 0;

        }


        categorias[item.categoria] +=
          item.valor;

      }

    }
  );


  const nomesCategorias =
    Object.keys(categorias);


  if (nomesCategorias.length === 0) {

    resumoCategoriasElemento.innerHTML =
      "<p>Nenhuma despesa cadastrada ainda.</p>";

    return;

  }


  nomesCategorias.forEach(
    function(nome) {

      const card =
        document.createElement("div");


      card.classList.add("categoria-card");


      card.innerHTML =
        "<span>"
        + nome
        + "</span>"
        + "<strong>"
        + formatarDinheiro(
          categorias[nome]
        )
        + "</strong>";


      resumoCategoriasElemento
        .appendChild(card);

    }
  );

}


function limparTodosDados() {

  const confirmar =
    confirm(
      "Deseja apagar todos os lançamentos?"
    );


  if (!confirmar) {

    return;

  }


  lancamentos = [];


  salvarDados();

  atualizarTela();


  mostrarMensagem(
    "Todos os dados foram apagados.",
    "sucesso"
  );

}


function mostrarMensagem(texto, tipo) {

  mensagemElemento.textContent =
    texto;


  mensagemElemento.className =
    "mensagem " + tipo;


  setTimeout(
    function() {

      mensagemElemento.textContent = "";

      mensagemElemento.className =
        "mensagem";

    },
    2500
  );

}


function formatarDinheiro(valor) {

  return valor.toLocaleString(
    "pt-BR",
    {
      style: "currency",
      currency: "BRL"
    }
  );

}


function formatarData(data) {

  const partes =
    data.split("-");


  return (
    partes[2]
    + "/"
    + partes[1]
    + "/"
    + partes[0]
  );

}


adicionarBotao.addEventListener(
  "click",
  adicionarLancamento
);


limparTudoBotao.addEventListener(
  "click",
  limparTodosDados
);


filtroElemento.addEventListener(
  "change",
  mostrarLancamentos
);


colocarDataHoje();

carregarDados();
