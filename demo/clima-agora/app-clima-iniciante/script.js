const cidadeInput = document.getElementById("cidadeInput");
const buscarBotao = document.getElementById("buscarBotao");

const mensagem = document.getElementById("mensagem");
const resultado = document.getElementById("resultado");

const nomeCidade = document.getElementById("nomeCidade");
const dataAtual = document.getElementById("dataAtual");

const temperatura = document.getElementById("temperatura");
const descricao = document.getElementById("descricao");
const sensacao = document.getElementById("sensacao");

const umidade = document.getElementById("umidade");
const vento = document.getElementById("vento");

const maxima = document.getElementById("maxima");
const minima = document.getElementById("minima");

const iconeClima = document.getElementById("iconeClima");
const previsao = document.getElementById("previsao");


function descricaoClima(codigo) {

  if (codigo === 0) {
    return "Céu limpo";
  }

  if (codigo === 1 || codigo === 2) {
    return "Parcialmente nublado";
  }

  if (codigo === 3) {
    return "Nublado";
  }

  if (codigo === 45 || codigo === 48) {
    return "Neblina";
  }

  if (
    codigo === 51 ||
    codigo === 53 ||
    codigo === 55
  ) {
    return "Garoa";
  }

  if (
    codigo === 61 ||
    codigo === 63 ||
    codigo === 65
  ) {
    return "Chuva";
  }

  if (
    codigo === 71 ||
    codigo === 73 ||
    codigo === 75
  ) {
    return "Neve";
  }

  if (
    codigo === 80 ||
    codigo === 81 ||
    codigo === 82
  ) {
    return "Pancadas de chuva";
  }

  if (codigo === 95) {
    return "Tempestade";
  }

  return "Tempo variável";

}


function iconeDoClima(codigo) {

  if (codigo === 0) {
    return "☀️";
  }

  if (codigo === 1 || codigo === 2) {
    return "🌤️";
  }

  if (codigo === 3) {
    return "☁️";
  }

  if (codigo === 45 || codigo === 48) {
    return "🌫️";
  }

  if (
    codigo >= 51 &&
    codigo <= 67
  ) {
    return "🌧️";
  }

  if (
    codigo >= 71 &&
    codigo <= 77
  ) {
    return "❄️";
  }

  if (
    codigo >= 80 &&
    codigo <= 82
  ) {
    return "🌦️";
  }

  if (codigo >= 95) {
    return "⛈️";
  }

  return "🌤️";

}


async function buscarCidade() {

  const cidade = cidadeInput.value.trim();


  if (cidade === "") {

    mensagem.textContent =
      "Digite o nome de uma cidade.";

    mensagem.classList.add("erro");

    resultado.classList.add("escondido");

    return;

  }


  mensagem.textContent =
    "Buscando informações...";

  mensagem.classList.remove("erro");


  try {

    const urlCidade =
      "https://geocoding-api.open-meteo.com/v1/search"
      + "?name="
      + encodeURIComponent(cidade)
      + "&count=1"
      + "&language=pt"
      + "&format=json";


    const respostaCidade =
      await fetch(urlCidade);


    const dadosCidade =
      await respostaCidade.json();


    if (
      !dadosCidade.results ||
      dadosCidade.results.length === 0
    ) {

      mensagem.textContent =
        "Cidade não encontrada.";

      mensagem.classList.add("erro");

      resultado.classList.add("escondido");

      return;

    }


    const local =
      dadosCidade.results[0];


    const latitude =
      local.latitude;

    const longitude =
      local.longitude;


    const urlClima =
      "https://api.open-meteo.com/v1/forecast"
      + "?latitude="
      + latitude
      + "&longitude="
      + longitude
      + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m"
      + "&daily=weather_code,temperature_2m_max,temperature_2m_min"
      + "&timezone=auto"
      + "&forecast_days=5";


    const respostaClima =
      await fetch(urlClima);


    const dadosClima =
      await respostaClima.json();


    mostrarClima(
      local,
      dadosClima
    );


  } catch (erro) {

    mensagem.textContent =
      "Não foi possível buscar o clima.";

    mensagem.classList.add("erro");

    resultado.classList.add("escondido");

  }

}


function mostrarClima(local, clima) {

  mensagem.textContent = "";

  resultado.classList.remove("escondido");


  nomeCidade.textContent =
    local.name
    + (local.admin1 ? ", " + local.admin1 : "");


  const hoje =
    new Date();


  dataAtual.textContent =
    hoje.toLocaleDateString(
      "pt-BR",
      {
        weekday: "long",
        day: "2-digit",
        month: "long"
      }
    );


  temperatura.textContent =
    Math.round(
      clima.current.temperature_2m
    )
    + "°";


  sensacao.textContent =
    Math.round(
      clima.current.apparent_temperature
    )
    + "°C";


  umidade.textContent =
    clima.current.relative_humidity_2m
    + "%";


  vento.textContent =
    Math.round(
      clima.current.wind_speed_10m
    )
    + " km/h";


  const codigo =
    clima.current.weather_code;


  descricao.textContent =
    descricaoClima(codigo);


  iconeClima.textContent =
    iconeDoClima(codigo);


  maxima.textContent =
    Math.round(
      clima.daily.temperature_2m_max[0]
    )
    + "°C";


  minima.textContent =
    Math.round(
      clima.daily.temperature_2m_min[0]
    )
    + "°C";


  mostrarPrevisao(clima.daily);

}


function mostrarPrevisao(dados) {

  previsao.innerHTML = "";


  for (
    let i = 0;
    i < dados.time.length;
    i++
  ) {

    const data =
      new Date(
        dados.time[i] + "T12:00:00"
      );


    const nomeDia =
      data.toLocaleDateString(
        "pt-BR",
        {
          weekday: "short"
        }
      );


    const card =
      document.createElement("div");


    card.classList.add("dia-card");


    card.innerHTML =
      "<p>"
      + nomeDia
      + "</p>"
      + "<span class='icone-dia'>"
      + iconeDoClima(
          dados.weather_code[i]
        )
      + "</span>"
      + "<strong>"
      + Math.round(
          dados.temperature_2m_max[i]
        )
      + "° / "
      + Math.round(
          dados.temperature_2m_min[i]
        )
      + "°</strong>";


    previsao.appendChild(card);

  }

}


buscarBotao.addEventListener(
  "click",
  buscarCidade
);


cidadeInput.addEventListener(
  "keydown",
  function(evento) {

    if (evento.key === "Enter") {

      buscarCidade();

    }

  }
);
