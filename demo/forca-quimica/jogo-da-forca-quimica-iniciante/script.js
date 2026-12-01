const bancoPalavras = {

  elementos: [
    {
      palavra: "hidrogenio",
      dica: "É o elemento químico mais leve da tabela periódica."
    },
    {
      palavra: "oxigenio",
      dica: "Elemento essencial para a respiração."
    },
    {
      palavra: "carbono",
      dica: "Elemento presente em todos os seres vivos."
    },
    {
      palavra: "ferro",
      dica: "Metal cujo símbolo químico é Fe."
    },
    {
      palavra: "sodio",
      dica: "Elemento presente no sal de cozinha."
    },
    {
      palavra: "calcio",
      dica: "Elemento importante para ossos e dentes."
    },
    {
      palavra: "cloro",
      dica: "Elemento usado no tratamento da água."
    }
  ],

  laboratorio: [
    {
      palavra: "bequer",
      dica: "Recipiente de laboratório usado para misturar líquidos."
    },
    {
      palavra: "pipeta",
      dica: "Instrumento usado para medir ou transferir líquidos."
    },
    {
      palavra: "proveta",
      dica: "Recipiente graduado usado para medir volumes."
    },
    {
      palavra: "funil",
      dica: "Objeto usado para transferir líquidos ou realizar filtrações."
    },
    {
      palavra: "balanca",
      dica: "Equipamento usado para medir massa."
    },
    {
      palavra: "termometro",
      dica: "Instrumento utilizado para medir temperatura."
    }
  ],

  conceitos: [
    {
      palavra: "atomo",
      dica: "Unidade básica que forma a matéria."
    },
    {
      palavra: "molecula",
      dica: "Conjunto de dois ou mais átomos ligados."
    },
    {
      palavra: "mistura",
      dica: "Formada pela união física de duas ou mais substâncias."
    },
    {
      palavra: "reacao",
      dica: "Processo em que substâncias se transformam em outras."
    },
    {
      palavra: "materia",
      dica: "Tudo aquilo que possui massa e ocupa espaço."
    },
    {
      palavra: "solucao",
      dica: "Mistura homogênea formada por soluto e solvente."
    },
    {
      palavra: "elemento",
      dica: "Substância formada por átomos com o mesmo número de prótons."
    }
  ]

};


const menu = document.getElementById("menu");
const jogo = document.getElementById("jogo");

const palavraElemento = document.getElementById("palavra");
const dicaElemento = document.getElementById("dica");
const tecladoElemento = document.getElementById("teclado");

const errosElemento = document.getElementById("erros");
const usadasElemento = document.getElementById("usadas");

const mensagemElemento = document.getElementById("mensagem");

const reiniciarBotao = document.getElementById("reiniciar");

const nomeCategoriaElemento = document.getElementById("nomeCategoria");
const vitoriasElemento = document.getElementById("vitorias");

const partesCorpo = document.querySelectorAll(".parte-corpo");


let categoriaAtual = "";

let palavraEscolhida = "";
let dicaEscolhida = "";

let letrasCorretas = [];
let letrasUsadas = [];

let erros = 0;
let vitorias = 0;


function comecarJogo(categoria) {

  categoriaAtual = categoria;

  menu.classList.add("escondido");
  jogo.classList.remove("escondido");

  if (categoria === "elementos") {
    nomeCategoriaElemento.textContent = "Elementos Químicos";
  }

  if (categoria === "laboratorio") {
    nomeCategoriaElemento.textContent = "Laboratório";
  }

  if (categoria === "conceitos") {
    nomeCategoriaElemento.textContent = "Conceitos Básicos";
  }

  if (categoria === "misturado") {
    nomeCategoriaElemento.textContent = "Modo Misturado";
  }

  iniciarRodada();
}


function voltarMenu() {

  jogo.classList.add("escondido");
  menu.classList.remove("escondido");

}


function pegarListaPalavras() {

  if (categoriaAtual === "misturado") {

    return [
      ...bancoPalavras.elementos,
      ...bancoPalavras.laboratorio,
      ...bancoPalavras.conceitos
    ];

  }

  return bancoPalavras[categoriaAtual];

}


function iniciarRodada() {

  const lista = pegarListaPalavras();

  const numeroAleatorio =
    Math.floor(Math.random() * lista.length);

  palavraEscolhida =
    lista[numeroAleatorio].palavra;

  dicaEscolhida =
    lista[numeroAleatorio].dica;


  letrasCorretas = [];
  letrasUsadas = [];

  erros = 0;


  dicaElemento.textContent = dicaEscolhida;

  errosElemento.textContent = erros;

  usadasElemento.textContent = "nenhuma";


  mensagemElemento.textContent = "";

  mensagemElemento.className = "mensagem";


  esconderCorpo();

  criarTeclado();

  mostrarPalavra();

}


function criarTeclado() {

  tecladoElemento.innerHTML = "";

  const alfabeto =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ";


  for (let letra of alfabeto) {

    const botao =
      document.createElement("button");


    botao.textContent = letra;


    botao.addEventListener(
      "click",
      function() {

        escolherLetra(
          letra.toLowerCase(),
          botao
        );

      }
    );


    tecladoElemento.appendChild(botao);

  }

}


function mostrarPalavra() {

  palavraElemento.innerHTML = "";


  for (let letra of palavraEscolhida) {

    const caixa =
      document.createElement("div");


    caixa.classList.add("letra-palavra");


    if (letrasCorretas.includes(letra)) {

      caixa.textContent = letra;

    } else {

      caixa.textContent = "";

    }


    palavraElemento.appendChild(caixa);

  }

}


function escolherLetra(letra, botao) {

  if (letrasUsadas.includes(letra)) {

    return;

  }


  letrasUsadas.push(letra);

  botao.disabled = true;


  if (palavraEscolhida.includes(letra)) {

    letrasCorretas.push(letra);

  } else {

    erros++;

    errosElemento.textContent = erros;

    mostrarParteCorpo();

  }


  usadasElemento.textContent =
    letrasUsadas
      .map(function(letra) {

        return letra.toUpperCase();

      })
      .join(", ");


  mostrarPalavra();

  verificarJogo();

}


function mostrarParteCorpo() {

  if (erros > 0) {

    partesCorpo[erros - 1]
      .style.display = "block";

  }

}


function esconderCorpo() {

  partesCorpo.forEach(
    function(parte) {

      parte.style.display = "none";

    }
  );

}


function verificarJogo() {

  let ganhou = true;


  for (let letra of palavraEscolhida) {

    if (!letrasCorretas.includes(letra)) {

      ganhou = false;

    }

  }


  if (ganhou) {

    mensagemElemento.textContent =
      "Muito bem! Você acertou a palavra!";

    mensagemElemento.classList.add("vitoria");


    vitorias++;

    vitoriasElemento.textContent = vitorias;


    desativarTeclado();

  }


  if (erros === 6) {

    mensagemElemento.textContent =
      "Fim de jogo! A palavra era: "
      + palavraEscolhida.toUpperCase();


    mensagemElemento.classList.add("derrota");


    mostrarPalavraCompleta();

    desativarTeclado();

  }

}


function mostrarPalavraCompleta() {

  palavraElemento.innerHTML = "";


  for (let letra of palavraEscolhida) {

    const caixa =
      document.createElement("div");


    caixa.classList.add("letra-palavra");

    caixa.textContent = letra;


    palavraElemento.appendChild(caixa);

  }

}


function desativarTeclado() {

  const botoes =
    tecladoElemento.querySelectorAll("button");


  botoes.forEach(
    function(botao) {

      botao.disabled = true;

    }
  );

}


reiniciarBotao.addEventListener(
  "click",
  iniciarRodada
);


document.addEventListener(
  "keydown",
  function(evento) {

    if (jogo.classList.contains("escondido")) {

      return;

    }


    const letra =
      evento.key.toLowerCase();


    if (letra.length !== 1) {

      return;

    }


    if (
      !"abcdefghijklmnopqrstuvwxyz"
        .includes(letra)
    ) {

      return;

    }


    const botoes =
      tecladoElemento.querySelectorAll("button");


    botoes.forEach(
      function(botao) {

        if (
          botao.textContent.toLowerCase() === letra
          &&
          !botao.disabled
        ) {

          botao.click();

        }

      }
    );

  }
);
