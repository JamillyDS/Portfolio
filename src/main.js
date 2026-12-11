const paragrafoHero = document.getElementById("paragrafo");

const containerProjetos = document.getElementById("cards-projetos");

const frases = [
  "Desenvolvedora Front-End.",
  "Desenvolvedora Mobile.",
  "Desenvolvedora de Sistemas.",
];

let iFrase = 0;
let iLetra = 0;
let apagando = false;

function animarTexto() {
  const palavraAtual = frases[iFrase];

  if (apagando) {
    paragrafoHero.textContent = palavraAtual.substring(0, iLetra - 1);
    iLetra--;
  } else {
    paragrafoHero.textContent = palavraAtual.substring(0, iLetra + 1);
    iLetra++;
  }

  let velocidade = apagando ? 50 : 100;

  if (!apagando && iLetra === palavraAtual.length) {
    velocidade = 2000;
    apagando = true;
  } else if (apagando && iLetra === 0) {
    apagando = false;
    iFrase = (iFrase + 1) % frases.length;
    velocidade = 500;
  }

  // CORREÇÃO: Chamar animarTexto em vez de digitar
  setTimeout(animarTexto, velocidade);
}

// Iniciar a animação
animarTexto();

let projetos = [
  {
    titulo: "Cake Universe Web Site",
    descricao: "Site para divulgação de bolos para encomenda, projeto ficticio de desenvlvimento web.",
    imagem: "../imgs/cakesUniverseProject1.png",
    gitHub: "https://github.com/JamillyDS/cakeUniverse-web",
  },
  {
    titulo: "Titulo 2",
    descricao: "ipsum",
    imagem: "https://",
    gitHub: "https://",
  },
  {
    titulo: "Titulo 3",
    descricao: "ipsum",
    imagem: "https://",
    gitHub: "https://",
  },
  {
    titulo: "Titulo 4",
    descricao: "ipsum",
    imagem: "https://",
    gitHub: "https://",
  },
  {
    titulo: "Titulo 5",
    descricao: "ipsum",
    imagem: "https://",
    gitHub: "https://",
  },
  {
    titulo: "Titulo 6",
    descricao: "ipsum",
    imagem: "https://",
    gitHub: "https://",
  },
];

document.querySelector("#lista-projetos").innerHTML = projetos
  .map(
    (p) => `
    <a href="${p.gitHub}" target="_blank" class="card-link">
      <div>
        <img src="${p.imagem}" alt="${p.titulo}">
        <h3>${p.titulo}</h3>
        <p>${p.descricao}</p>
      </div>
    </a>
  `,
  )
  .join("");

const btnCV = document.getElementById("cv");

btnCV.addEventListener("click", () => {
  alert("Função Ainda em Produção 🥲")
})