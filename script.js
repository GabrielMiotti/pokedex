let form = document.getElementById("form")
let campo = document.getElementById("nome");
let aviso = document.getElementById("aviso");
let resultado = document.getElementById("resultado");
let contador = 0;

// pega o pokemon da api
function buscarPokemon(nome) {
  return fetch("https://pokeapi.co/api/v2/pokemon/" + nome)
    .then(resposta => {
      if (!resposta.ok) {
        throw new Error("nao achou");
      }

      return resposta.json();
    });
}

// buscarPokemon("pikachu").then(d => console.log(d))

// faz a carta
function mostrarCarta(dados) {

  let p = dados;

  let nome = p.name
  nome = nome[0].toUpperCase() + nome.slice(1);

  let altura = p.height / 10
  let peso = p.weight/10;
  //let imagem = p.sprites.front_default;

  let tipos = "";
  for (let i = 0; i < p.types.length; i++) {
    tipos += '<span class="tipo">' + p.types[i].type.name + '</span>';
  }

  let stats = "";
  for (let j = 0; j < p.stats.length; j++) {

    let s = p.stats[j];

    if( s.stat.name == "hp" || s.stat.name == "attack" || s.stat.name == "defense" || s.stat.name == "speed" ){

      stats += "<div class='stat'>" + s.stat.name + ": <b>" + s.base_stat + "</b>" +
      "<div class='barra'><div class='preenchido' style='width:" + s.base_stat / 2 + "%'></div></div></div>";

    }

  }

  console.log(stats);

  resultado.innerHTML = "<div class='carta'>" +
    "<h2>" + nome + "</h2>" +
    "<span class='numero'>#" + p.id + "</span>" +
    "<img src='" + p.sprites.other["official-artwork"].front_default + "'>" +
    "<div>" + tipos + "</div>" +
    "<div class='medidas'>" +
      "<div><b>" + altura + " m</b><br>Altura</div>" +
      "<div><b>" + peso + " kg</b><br>Peso</div>" +
    "</div>" + stats + "</div>";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let texto = campo.value.trim().toLowerCase();
  aviso.innerHTML = "";

  if (texto == "") {

    aviso.innerHTML = "digita um nome ai";
    campo.focus()

    return;
  }

  aviso.innerHTML = "Carregando...";

  buscarPokemon(texto)
    .then((pokemon) => {
      console.log(pokemon);

      aviso.innerHTML = "";
      mostrarCarta(pokemon);
      campo.focus();
    })
    .catch((erro) => {

      console.log(erro.message);

      resultado.innerHTML = "";
      aviso.innerHTML = "Pokémon " + texto + " não encontrado, tenta outro...";
      campo.focus();
    });
});
