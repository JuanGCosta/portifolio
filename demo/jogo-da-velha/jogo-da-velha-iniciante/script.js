const menu = document.getElementById("menu");
const jogo = document.getElementById("jogo");

const botaoComecar = document.getElementById("botaoComecar");
const voltarMenu = document.getElementById("voltarMenu");
const novaPartida = document.getElementById("novaPartida");
const zerarPlacar = document.getElementById("zerarPlacar");

const jogador1Input = document.getElementById("jogador1");
const jogador2Input = document.getElementById("jogador2");

const nomeX = document.getElementById("nomeX");
const nomeO = document.getElementById("nomeO");

const pontosXElemento = document.getElementById("pontosX");
const pontosOElemento = document.getElementById("pontosO");
const empatesElemento = document.getElementById("empates");

const turnoElemento = document.getElementById("turno");
const mensagemElemento = document.getElementById("mensagem");

const casas = document.querySelectorAll(".casa");


let jogadorX = "Jogador X";
let jogadorO = "Jogador O";

let jogadorAtual = "X";

let tabuleiro = [
  "", "", "",
  "", "", "",
  "", "", ""
];

let jogoTerminou = false;

let pontosX = 0;
let pontosO = 0;
let empates = 0;


const combinacoesVitoria = [

  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],

  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],

  [0, 4, 8],
  [2, 4, 6]

];


function comecarJogo() {

  jogadorX = jogador1Input.value;

  jogadorO = jogador2Input.value;


  if (jogadorX === "") {

    jogadorX = "Jogador X";

  }


  if (jogadorO === "") {

    jogadorO = "Jogador O";

  }


  nomeX.textContent = jogadorX;
  nomeO.textContent = jogadorO;


  menu.classList.add("escondido");

  jogo.classList.remove("escondido");


  iniciarPartida();

}


function iniciarPartida() {

  tabuleiro = [
    "", "", "",
    "", "", "",
    "", "", ""
  ];


  jogadorAtual = "X";

  jogoTerminou = false;


  mensagemElemento.textContent = "";

  mensagemElemento.className = "mensagem";


  casas.forEach(function(casa) {

    casa.textContent = "";

    casa.classList.remove(
      "x",
      "o",
      "vencedora"
    );

  });


  atualizarTurno();

}


function jogar(indice, casa) {

  if (jogoTerminou) {

    return;

  }


  if (tabuleiro[indice] !== "") {

    return;

  }


  tabuleiro[indice] = jogadorAtual;

  casa.textContent = jogadorAtual;


  if (jogadorAtual === "X") {

    casa.classList.add("x");

  } else {

    casa.classList.add("o");

  }


  verificarResultado();

}


function verificarResultado() {

  for (let combinacao of combinacoesVitoria) {

    const a = combinacao[0];
    const b = combinacao[1];
    const c = combinacao[2];


    if (
      tabuleiro[a] !== ""
      &&
      tabuleiro[a] === tabuleiro[b]
      &&
      tabuleiro[a] === tabuleiro[c]
    ) {

      jogoTerminou = true;


      casas[a].classList.add("vencedora");
      casas[b].classList.add("vencedora");
      casas[c].classList.add("vencedora");


      if (jogadorAtual === "X") {

        pontosX++;

        pontosXElemento.textContent = pontosX;

        mensagemElemento.textContent =
          jogadorX + " venceu!";

      } else {

        pontosO++;

        pontosOElemento.textContent = pontosO;

        mensagemElemento.textContent =
          jogadorO + " venceu!";

      }


      mensagemElemento.classList.add("vitoria");

      turnoElemento.textContent = "Partida encerrada";

      return;

    }

  }


  if (!tabuleiro.includes("")) {

    jogoTerminou = true;

    empates++;

    empatesElemento.textContent = empates;


    mensagemElemento.textContent =
      "A partida terminou empatada!";

    mensagemElemento.classList.add("empate");

    turnoElemento.textContent = "Partida encerrada";

    return;

  }


  trocarJogador();

}


function trocarJogador() {

  if (jogadorAtual === "X") {

    jogadorAtual = "O";

  } else {

    jogadorAtual = "X";

  }


  atualizarTurno();

}


function atualizarTurno() {

  if (jogadorAtual === "X") {

    turnoElemento.textContent =
      "Vez de " + jogadorX + " (X)";

  } else {

    turnoElemento.textContent =
      "Vez de " + jogadorO + " (O)";

  }

}


function limparPlacar() {

  pontosX = 0;
  pontosO = 0;
  empates = 0;


  pontosXElemento.textContent = 0;
  pontosOElemento.textContent = 0;
  empatesElemento.textContent = 0;


  iniciarPartida();

}


casas.forEach(function(casa) {

  casa.addEventListener(
    "click",
    function() {

      const indice =
        Number(casa.dataset.indice);

      jogar(indice, casa);

    }
  );

});


botaoComecar.addEventListener(
  "click",
  comecarJogo
);


novaPartida.addEventListener(
  "click",
  iniciarPartida
);


zerarPlacar.addEventListener(
  "click",
  limparPlacar
);


voltarMenu.addEventListener(
  "click",
  function() {

    jogo.classList.add("escondido");

    menu.classList.remove("escondido");

  }
);
