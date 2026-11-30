const paragrafoHero = document.getElementById("paragrafo");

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
    titulo: "",
    descricao: "",
    imagem: "",
  }
]